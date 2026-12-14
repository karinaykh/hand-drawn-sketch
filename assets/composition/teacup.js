// THE TEACUP, shared by the animated piece (how-a-drawing-is-made.html) and the still (readme-still.html).
// Load ../rough.js and ../kit.js first.
// TEACUP.cup, TEACUP.photo and TEACUP.dashes each draw into a parent group.
//
// Drawn from a photograph: "Peterhof service 03.jpg" on Wikimedia Commons (a wide porcelain teacup on its saucer, seen from a little above).
// Proportions read from it: the rim is 1.0 wide; the cup is 0.67 as tall as the rim is wide; the foot is half the rim's width and very low;
// the bowl is round, widest at the rim; the saucer is 1.6 times the rim's width; the handle is a little over half the cup's height
// and stands out by a fifth of the rim's width; the rim is an ellipse about 2.6 times wider than it is tall.
// Three features: a wide round bowl on a small foot, an ear-shaped handle, a wide saucer.
// Own space: the front of the foot is 0,0; x right; y down; the rim is 92 units wide.
// The same numbers serve every stage, which is the point of the piece.
//
// Timing: pass o.st = {t, speed} and every stroke is given its start and length for the clock (kit.js, strokes). Without o.st the cup is a still.
const TEACUP=(()=>{
  const PI=Math.PI;
  const BODY='M-46,-62 C-46,-38 -39,-15 -24,-5 L-24,0 Q0,6 24,0 L24,-5 C39,-15 46,-38 46,-62';
  // the points, in the order a hand would mark them: the rim, the handle, the foot, the saucer
  const PTS=[[-46,-62],[0,-79],[46,-62],[0,-45],[45,-52],[65,-44],[34,-21],[-24,-5],[24,-5],[0,3],[-75,-4],[0,25],[75,-4]];
  const ellPath=(cx,cy,rx,ry)=>`M${cx-rx},${cy} A${rx},${ry} 0 1 1 ${cx+rx},${cy} A${rx},${ry} 0 1 1 ${cx-rx},${cy}`;

  // stage: 'points' | 'clean' | 'hand' | 'shade' | 'done' | 'layers' (everything at once) | 'photo' (the small cup inside the print)
  function cup(K,parent,x,y,s,tilt,stage,o){
    const {hand,loop,hat,scrib,blankPath,ell,poly,seg,grp,el}=K,wf=o.wf||1,af=o.af||1,st=o.st;
    const g=grp(parent,x,y,s,tilt),has=(...a)=>a.includes(stage);
    const put=(n,opt)=>{g.appendChild(n);if(st)K.strokes(n,st,opt);return n};
    const patches=!has('points'),cleanOn=has('clean','layers'),inkOn=has('hand','shade','done','layers','photo'),tone=has('shade','done','layers','photo'),extras=has('done','layers');
    const T0=st?st.t:0,cleanAt=T0+.18,cleanFor=o.cleanFor||.5;
    // the hand's pen: widths and looseness are scaled down when the cup is shown large
    const pen=(d,w,p={})=>put(hand(d,w*wf,{...p,amp:(p.amp==null?1.3:p.amp)*af,over:(p.over==null?3:p.over)*af}));
    // the computer's line: plain shapes, one even width, every corner closed, both sides the same. In the film all of it arrives at once, at one even speed.
    const cl=d=>{const n=el('path');n.setAttribute('d',d);n.setAttribute('fill','none');n.setAttribute('stroke',o.blue);n.setAttribute('stroke-width',o.cw||1.5);n.setAttribute('stroke-linecap','round');g.appendChild(n);
      if(st){n.setAttribute('pathLength','1');n.classList.add('st');n.style.setProperty('--w',cleanAt.toFixed(2)+'s');n.style.setProperty('--d',cleanFor+'s')}return n};
    const toneOpt={speed:o.toneSpeed,gap:0};

    // the saucer and its well
    if(patches)put(blankPath(poly(ell(0,-4,75,29,0,2*PI,30))+'Z'));
    if(cleanOn){cl(ellPath(0,-4,75,29));cl(ellPath(0,-3,50,18.5))}
    if(inkOn){pen(loop(1,-4,76,29,511,{ex:o.big?.1:.14,miss:o.big?.03:.06}),2,{amp:1.2,over:0,step:10});
      pen(poly(ell(1,-3,51,19,-.1*PI,1.07*PI,18)),1.1,{amp:.9,over:2,second:false})}
    // the cup's shadow on the saucer
    if(tone)put(hat([26,5],[66,-6],[20,13],[58,9],5,506),toneOpt);
    // the handle: it does not quite meet the cup
    if(cleanOn){cl('M45,-52 C72,-62 76,-30 34,-21');cl('M45,-44 C62,-50 64,-32 39,-27')}
    if(inkOn){pen('M46,-54 C73,-65 78,-31 36,-20',1.9,{amp:1.4,over:2});pen('M47,-45 C63,-51 65,-33 41,-27',1.2,{amp:.8,over:1,second:false})}
    // the bowl: the left side stands a little taller, and the outline is left open at the bottom right
    if(patches)put(blankPath(BODY+' Z'));
    if(cleanOn){cl(BODY);cl('M-24,-5 Q0,0 24,-5')}
    if(inkOn){pen('M-47,-64 C-47,-39 -40,-16 -25,-6',2,{amp:1.8,over:3});
      pen('M-26,-6 L-25,0',1.6,{amp:.3,over:1});
      pen('M-25,0 Q0,7 22,1',1.8,{amp:.8,over:3});
      pen('M-24,-5 Q-1,0 21,-4',1,{amp:.6,over:1,second:false});
      pen('M45,-60 C45,-38 40,-19 28,-9',2,{amp:1.8,over:4});
      pen('M24,-4 L23,-1',1.5,{amp:.3,over:1,second:false});
      // the left side, gone over again: one restated line
      pen('M-50,-50 C-49,-37 -45,-24 -38,-15',1,{amp:.8,over:0,second:false})}
    // hatching on the side turned away from the light
    if(tone)put(hat([25,-44],[17,-9],[44,-46],[29,-11],6,505),toneOpt);
    // the rim
    if(patches)put(blankPath(poly(ell(0,-62,46,17,0,2*PI,30))+'Z'));
    if(cleanOn)cl(ellPath(0,-62,46,17));
    if(inkOn)pen(loop(0,-62,46.5,17,512,{ex:.13}),1.8,{amp:.8,over:0,step:8});
    // the one touch of colour: tea, scribbled a little off its outline
    if(tone){const c=scrib(poly(ell(0,-60,39.5,12.5,0,2*PI,24))+'Z',o.tea,{gap:2.6,w:1.6,ang:-42});c.setAttribute('transform','translate(.8,.6)');
      if(st&&o.wipeFills){c.firstChild.classList.add('wipe');put(c,{wipe:.3})}else put(c,toneOpt)}
    // the final touches, drawn last and unhurried: the table under the saucer, then the steam
    if(stage==='done')[[[-66,32],[-14,36]],[[46,31],[102,34]]].forEach(([p,q])=>put(hand(seg(p,q),1.2*wf,{stroke:o.grey,amp:.6,over:0,second:false}),{speed:o.touchSpeed||260}));
    // steam: uneven curls, and one short flick
    if(extras)[['M-13,-85 C-22,-95 -5,-103 -13,-116',1.3],['M5,-87 C-4,-100 15,-107 6,-124',1.5],['M21,-84 C15,-91 25,-97 20,-105',1.1],['M12,-112 C15,-115 13,-118 15,-121',.9]].forEach(([d,w])=>put(hand(d,w*wf,{stroke:o.grey,amp:1.5*af,over:2*af,step:9,second:false}),{speed:o.touchSpeed||260}));
    // the points. In the film they are marked one at a time; under the computer's line they are already there.
    if(has('points','clean','layers')){const r=(o.dot||3)*(stage==='points'?1:.72);
      (stage==='points'?PTS.concat([[0,-33]]):PTS).forEach(([px,py],i)=>{const c=el('circle');c.setAttribute('cx',px);c.setAttribute('cy',py);c.setAttribute('r',r);c.setAttribute('fill',o.blue);g.appendChild(c);
        if(st){c.classList.add('fl');c.style.setProperty('--w',(stage==='points'?T0+.15+i*.11:T0).toFixed(2)+'s')}})}
    if(stage==='points'){const a=el('line');a.setAttribute('x1',0);a.setAttribute('x2',0);a.setAttribute('y1',-90);a.setAttribute('y2',34);a.setAttribute('stroke',o.blue);a.setAttribute('stroke-width',.9);a.setAttribute('stroke-dasharray','3 4');a.setAttribute('opacity',.7);
      if(st){const w=el('g');w.classList.add('fl');w.style.setProperty('--w',T0.toFixed(2)+'s');w.appendChild(a);g.insertBefore(w,g.firstChild)}else g.insertBefore(a,g.firstChild)}
    if(st){if(stage==='points')st.t=T0+.15+PTS.length*.11+.2;if(stage==='clean')st.t=cleanAt+cleanFor}
    return g}

  // the photograph: a print stuck down with one piece of tape, the cup inside it small, with the tone of a photograph behind it
  function photo(K,parent,x,y,s,tilt,o){
    const {grp,edges,scrib}=K,g=grp(parent,x,y,s,tilt),st=o.st,put=(n,opt)=>{g.appendChild(n);if(st)K.strokes(n,st,opt);return n};
    put(edges([[-84,-96],[84,-96],[84,16],[-84,16],[-84,-96]],21,{w:1.5,over:2.2,r:.7}));
    {const t=scrib('M-75,-87 L75,-87 L75,7 L-75,7 Z',o.grey,{gap:4.3,w:.95,ang:-38,r:1.2});if(st)t.firstChild.classList.add('wipe');put(t,{wipe:.55})}
    cup(K,g,-3,-15,.7,0,'photo',{...o,wf:1.05,af:.6,wipeFills:true});
    put(edges([[-15,-103],[16,-106],[17,-90],[-14,-87],[-15,-103]],22,{w:1,over:.8,r:.6}));
    return g}

  // a dashed path: separate dashes of different lengths, each drawn with the pen
  function dashes(K,svg,parent,d,seed,st){
    const r=K.rnd(seed),p=K.el('path');p.setAttribute('d',d);svg.appendChild(p);const L=p.getTotalLength();let l=3;
    while(l<L-5){const len=6+r()*5.5,a=p.getPointAtLength(l),b=p.getPointAtLength(Math.min(L,l+len)),n=K.hand(`M${a.x.toFixed(1)},${a.y.toFixed(1)} L${b.x.toFixed(1)},${b.y.toFixed(1)}`,1.3+r()*.5,{amp:.5,over:0,step:6,second:false});
      parent.appendChild(n);if(st)K.strokes(n,st,{speed:300,gap:.03});l+=len+7+r()*6.5}
    p.remove()}

  return {cup,photo,dashes,PTS}})();
