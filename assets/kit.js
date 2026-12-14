// THE SKETCH KIT for the hand-drawn-sketch skill: every drawing helper in one place.
// Load rough.js first, then this file, then:
//   const K = sketchKit(svg, {ink, paper});
//   const {hand, blank, loop, hat, grp} = K;
// Each helper RETURNS a node (or a path string, where it says so). Nothing is put on the page until you append it.
// The helpers were worked out on pieces made with this skill.
// Rules kept here: every rough.js call passes a seed, there is no Math.random, and comments stand on their own lines.
//
// Options: ink    the pen's colour (default: the --ink CSS variable)
//          paper  the paper's colour (default: the --paper CSS variable)
//          soft   the grey of hatching (default oklch(52% .014 60))
//          seed   the seed of the pen's wander (default 77); change it to get a different hand
function sketchKit(svg,opts={}){
  const NS='http://www.w3.org/2000/svg',rc=rough.svg(svg),css=n=>getComputedStyle(svg).getPropertyValue(n).trim();
  const ink=opts.ink||css('--ink'),paper=opts.paper||css('--paper'),soft=opts.soft||'oklch(52% .014 60)';
  const el=n=>document.createElementNS(NS,n);

  // rnd(seed): random numbers that repeat exactly for the same seed, so the drawing is identical on every load and in every frame.
  // Call it once to get a generator, then call the generator: const r=rnd(5); r() gives a number from 0 to 1.
  const rnd=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

  // ---------- POINTS AND PATHS (these return numbers or path strings, not nodes)
  // lerp(p, q, k): the point a fraction k of the way from p to q.
  const lerp=(p,q,k)=>[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k];
  // pt(p): a point written as "x,y" for a path string.
  const pt=p=>p[0].toFixed(1)+','+p[1].toFixed(1);
  // seg(p, q): a straight path from p to q.
  const seg=(p,q)=>`M${pt(p)} L${pt(q)}`;
  // bowed(a, b, k): a path from a to b that bends sideways by k units. Alternate the sign of k round a shape.
  const bowed=(a,b,k)=>{const dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy)||1;return `M${pt(a)} Q${((a[0]+b[0])/2-dy/m*k).toFixed(1)},${((a[1]+b[1])/2+dx/m*k).toFixed(1)} ${pt(b)}`};
  // poly(points): one continuous path through a list of points. Add 'Z' to close it.
  const poly=pts=>'M'+pts.map(pt).join(' L');
  // ell(cx, cy, rx, ry, a0, a1, n): a list of n+1 points on an ellipse between two angles.
  // Angle 0 is the right end, a quarter turn is the near side (y grows downward). n defaults to 18.
  const ell=(cx,cy,rx,ry,a0,a1,n=18)=>{const pts=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;pts.push([cx+rx*Math.cos(a),cy+ry*Math.sin(a)])}return pts};
  // grp(parent, x, y, scale, tilt): a new group appended to parent, placed at x,y, scaled, and tilted by tilt degrees.
  const grp=(parent,tx,ty,s,rot)=>{const g=el('g');g.setAttribute('transform',`translate(${tx},${ty}) rotate(${rot||0}) scale(${s||1})`);parent.appendChild(g);return g};

  // ---------- THE PEN
  // hand(d, w, o): draws ONE continuous SVG path d at line width w as a hand would. The line wanders a little to either side,
  // starts and ends a touch past the path, and a line wider than 1.3 gets a second, shorter pass over the middle.
  // Several M pieces in one call are joined into a scribble: call hand once per stroke.
  // Options o: stroke (colour, default ink), amp (how far the line wanders, default 1.3), over (overshoot at each end, default 3),
  //            step (distance between wobbles, default 15), second:false (one pass only), r (roughness, default .35).
  const probe=el('path');probe.setAttribute('fill','none');probe.setAttribute('stroke','none');svg.appendChild(probe);const hr=rnd(opts.seed||77);
  const hand=(d,w,o={})=>{probe.setAttribute('d',d);const Lh=probe.getTotalLength(),n=Math.max(3,Math.round(Lh/(o.step||15))),amp=o.amp==null?1.3:o.amp,over=o.over==null?3:o.over,g=el('g');
    const pass=(a,from,to)=>{const p1=hr()*6.28,p2=hr()*6.28,pts=[];for(let i=0;i<=n;i++){const t=from+(to-from)*i/n,l=t*Lh,p=probe.getPointAtLength(l),q=probe.getPointAtLength(Math.min(Lh,l+1)),b=probe.getPointAtLength(Math.max(0,l-1)),tx=(q.x-b.x)||1,ty=q.y-b.y,m=Math.hypot(tx,ty)||1,k=a*(Math.sin(t*5.3+p1)*.6+Math.sin(t*12.1+p2)*.4),e=i===0?-over*(from===0?1:0):i===n?over*(to===1?1:0):0;
        pts.push([p.x-ty/m*k+tx/m*e,p.y+tx/m*k+ty/m*e])}return pts};
    g.appendChild(rc.curve(pass(amp,0,1),{stroke:o.stroke||ink,strokeWidth:w,roughness:o.r==null?.35:o.r,seed:Math.round(hr()*9999)+1,disableMultiStroke:true}));
    if(o.second!==false&&w>1.3)g.appendChild(rc.curve(pass(amp*1.25,.1+hr()*.08,.9-hr()*.08),{stroke:o.stroke||ink,strokeWidth:w*.75,roughness:o.r==null?.35:o.r,seed:Math.round(hr()*9999)+1,disableMultiStroke:true}));
    return g};

  // edges(points, seed, o): straight edges for a building or a frame. It lays the paper first, then draws each edge as its own doubled
  // rough line that runs a little past its corner, by a different amount at each corner. Repeat the first point at the end to close the shape.
  // Options o: over (overshoot, default 3.5), w (line width, default 2.5), r (roughness, default .95), b (bowing, default 1).
  const edges=(pts,seed,o={})=>{const g=el('g'),ov=o.over==null?3.5:o.over;g.appendChild(rc.polygon(pts,{stroke:'none',fill:paper,fillStyle:'solid',roughness:0,seed}));
    for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,ux=(b[0]-a[0])/d,uy=(b[1]-a[1])/d,e1=ov*(.3+((seed*7+i*13)%10)/10),e2=ov*(.3+((seed*3+i*17)%10)/10);
      g.appendChild(rc.line(a[0]-ux*e1,a[1]-uy*e1,b[0]+ux*e2,b[1]+uy*e2,{stroke:ink,seed:seed*10+i,strokeWidth:o.w||2.5,roughness:o.r||.95,bowing:o.b||1}))}return g};

  // ---------- ROUND THINGS
  // loop(cx, cy, rx, ry, seed, o): the PATH of a round thing drawn by hand. It goes a tenth past its start and misses it by a few units.
  // It returns a path string; draw it with hand(loop(...), width, {over:0}).
  // Options o: a0 (starting angle, default just past the left end), ex (how far past the start it runs, default .1 of a turn),
  //            miss (how far the end drifts from the start, default .09 of the radius), rot (rotation in radians).
  const loop=(cx,cy,rx,ry,sd,o={})=>{const r=rnd(sd),a0=(o.a0==null?Math.PI*1.05:o.a0)+(r()-.5)*.5,n=22,ex=o.ex==null?.1:o.ex,dr=(o.miss==null?.09:o.miss)*(r()<.5?-1:1),sq=1+(r()-.5)*.12,ro=o.rot||0,co=Math.cos(ro),si=Math.sin(ro);let d='';
    for(let i=0;i<=n;i++){const t=i/n,an=a0+t*Math.PI*2*(1+ex),k=1+dr*t+Math.sin(an*2+sd)*.03,x=Math.cos(an)*rx*k*sq,y=Math.sin(an)*ry*k/sq;d+=(i?' L':'M')+(cx+x*co-y*si).toFixed(1)+','+(cy+x*si+y*co).toFixed(1)}return d};
  // ring(cx, cy, rx, ry, w, o): the same idea drawn in one call (the loop the French pastry was drawn with). One turn and a tenth at line width w,
  // drifting outward so the end misses the start. It needs no seed and returns the drawn node.
  // Options o: a0 (starting angle, default -2.2), turn (turns, default 1.09), drift (outward drift, default .045), ph (phase of its unevenness),
  //            and the pen's amp (default 1), over (default 2), step (default 12), stroke, second.
  const ring=(cx,cy,rx,ry,w,o={})=>{const a0=o.a0==null?-2.2:o.a0,turn=o.turn||1.09,dr=o.drift==null?.045:o.drift,ph=o.ph||0,n=40,pts=[];
    for(let i=0;i<=n;i++){const k=i/n,a=a0+k*turn*6.2832,r=1+dr*k+.018*Math.sin(2*a+ph);pts.push([cx+rx*r*Math.cos(a),cy+ry*r*Math.sin(a)])}
    return hand(poly(pts),w,{amp:o.amp==null?1:o.amp,over:o.over==null?2:o.over,step:o.step||12,stroke:o.stroke,second:o.second})};

  // ---------- PAPER, HATCHING AND COLOUR
  // blank(points): a patch of paper for a list of points, laid first so nothing behind shows through a shape.
  // Always the full closed shape, even when the outline is left open.
  const blank=pts=>rc.polygon(pts,{stroke:'none',fill:paper,fillStyle:'solid',roughness:0,seed:1});
  // blankPath(d): the same patch of paper for any closed path, curved or not.
  const blankPath=d=>rc.path(d,{seed:1,stroke:'none',fill:paper,fillStyle:'solid',roughness:0});
  // The path-based fills below take their seeds from this counter, so each fill differs and all repeat exactly on every load.
  let seedCount=300;const nextSeed=()=>++seedCount;
  // shade(points, seed): even hatching for a shaded side given as a list of points, in the soft grey.
  const shade=(pts,seed)=>rc.polygon(pts,{seed,stroke:'none',fill:soft,fillStyle:'hachure',hachureGap:4.5,fillWeight:1,hachureAngle:-58,roughness:1.3});
  // hatch(d, colour, o): hatching for a shaded side given as any closed path.
  // Options o: gap (default 4.2), w (weight of each line, default 1), ang (angle, default -52), r (roughness, default 1.5).
  const hatch=(d,col,o={})=>rc.path(d,{seed:nextSeed(),stroke:'none',fill:col,fillStyle:'hachure',hachureGap:o.gap||4.2,fillWeight:o.w||1,hachureAngle:o.ang==null?-52:o.ang,roughness:o.r==null?1.5:o.r});
  // hat(p0, p1, q0, q1, n, seed, colour): uneven hatching between two edges, the edge p0 to p1 and the edge q0 to q1, about n lines.
  // The gaps differ, some lines stop short and a few run past. Each line is a pen stroke, so it suits a loose drawing better than shade or hatch.
  // The lines slant, because each one ends a little further back along the second edge than it started on the first. Colour defaults to the soft grey.
  const hat=(p0,p1,q0,q1,n,sd,col)=>{const r=rnd(sd),g=el('g');let t=.05+r()*.05;for(let i=0;i<n&&t<.96;i++){const a=lerp(p0,p1,t),b=lerp(q0,q1,Math.max(0,t-.3+(r()-.5)*.1)),s=r()<.3?.12+r()*.3:-.08*r(),e=r()<.3?.55+r()*.3:1+r()*.14;
      g.appendChild(hand(seg(lerp(a,b,s),lerp(a,b,e)),.8,{stroke:col||soft,amp:.5,over:0,step:12,second:false}));t+=(1/n)*(.5+r()*1.05)}return g};
  // scrib(d, colour, o): a scribbled patch of colour (a dense zigzag) for any closed path.
  // Options o: gap (default 2.1), w (weight of each line, default 1.7), ang (angle, default -40), r (roughness, default 1.5).
  const scrib=(d,col,o={})=>rc.path(d,{seed:nextSeed(),stroke:'none',fill:col,fillStyle:'zigzag',hachureGap:o.gap||2.1,fillWeight:o.w||1.7,hachureAngle:o.ang==null?-40:o.ang,roughness:o.r==null?1.5:o.r});

  // =====================================================================
  // ONLY FOR ANIMATION. A still uses nothing below this line.
  // These two prepare strokes for the clock (items, put, frame), which stays in the piece itself: see assets/starter.html.
  // The page's CSS must hide strokes until the clock reaches them: .st{stroke-dasharray:1 2;stroke-dashoffset:1;opacity:0} .fl,.wipe{opacity:0}
  // =====================================================================
  // strokes(node, st, opt): cuts what was just drawn into single pen strokes and gives each a start (--w) and a length (--d), in drawing order.
  // st is {t: the running time in seconds, speed: units of line per second} and is moved on by each call.
  // Two passes over the same line are drawn together. A fill with no stroke appears at the current time; a fill with class wipe is wiped in.
  // Options opt: speed (for this call only), gap (pause after each stroke, default .03 s), wipe (seconds a wipe takes, default .7).
  const strokes=(node,st,opt={})=>{const speed=opt.speed||st.speed;[...node.querySelectorAll('path')].forEach(p=>{
    if(p.classList.contains('wipe')){const d=opt.wipe||.7;p.style.setProperty('--w',st.t.toFixed(2)+'s');p.style.setProperty('--d',d+'s');st.t+=d*.8;return}
    if(p.getAttribute('stroke')==='none'){p.classList.add('fl');p.style.setProperty('--w',st.t.toFixed(2)+'s');return}
    const seen=[];p.getAttribute('d').split(/(?=M)/).filter(d=>d.trim()).forEach(d=>{const q=p.cloneNode();q.setAttribute('d',d);p.before(q);const len=q.getTotalLength(),a=q.getPointAtLength(0);
      const twin=seen.find(s=>Math.hypot(s.x-a.x,s.y-a.y)<9&&Math.abs(s.len-len)<Math.max(8,len*.2));let w,dur;
      if(twin){w=twin.w;dur=twin.dur}else{dur=Math.max(.07,len/speed);w=st.t;st.t+=dur+(opt.gap==null?.03:opt.gap)}
      seen.push({x:a.x,y:a.y,len,w,dur});q.setAttribute('pathLength','1');q.classList.add('st');q.style.setProperty('--w',w.toFixed(2)+'s');q.style.setProperty('--d',dur.toFixed(2)+'s')});p.remove()});return node};
  // fitTime(group, end): rescales the starts and lengths of everything in a group so that the group ends at the time end, in seconds.
  const fitTime=(g,end)=>{const els=[...g.querySelectorAll('.st,.wipe,.fl')],num=(e,k)=>parseFloat(e.style.getPropertyValue(k))||0;if(!els.length)return;
    const t0=Math.min(...els.map(e=>num(e,'--w'))),t1=Math.max(...els.map(e=>num(e,'--w')+num(e,'--d'))),f=(end-t0)/(t1-t0);
    els.forEach(e=>{e.style.setProperty('--w',(t0+(num(e,'--w')-t0)*f).toFixed(3)+'s');if(e.style.getPropertyValue('--d'))e.style.setProperty('--d',Math.max(.03,num(e,'--d')*f).toFixed(3)+'s')})};

  return {rc,el,ink,paper,soft,rnd,lerp,pt,seg,bowed,poly,ell,grp,hand,edges,loop,ring,blank,blankPath,shade,hatch,hat,scrib,strokes,fitTime};
}
