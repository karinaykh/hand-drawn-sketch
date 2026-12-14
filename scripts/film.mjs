// Films a piece frame by frame: asks the page for each moment (its own clock, so every frame is exact), saves PNGs, then ffmpeg joins them.
// usage: node film.mjs <url> <width> <height> <scale> <outdir> [fps] [hold seconds at the end]
import {spawn} from 'node:child_process';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
const [url,W,H,SC,out,FPS='30',HOLD='1.6']=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
const port=9400+Math.floor(Math.random()*400),dir=fs.mkdtempSync(path.join(os.tmpdir(),'sketch-chrome-'));
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new',`--remote-debugging-port=${port}`,`--user-data-dir=${dir}`,'--hide-scrollbars','--no-first-run','--disable-gpu','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws,id=0;const wait={};
const send=(method,params={},sessionId)=>new Promise((res,rej)=>{const i=++id;wait[i]=[res,rej];ws.send(JSON.stringify({id:i,method,params,sessionId}))});
try{
  let info;for(let k=0;k<60;k++){try{info=await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();break}catch{await sleep(250)}}
  ws=new WebSocket(info.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&wait[m.id]){m.error?wait[m.id][1](new Error(m.error.message)):wait[m.id][0](m.result);delete wait[m.id]}};
  const {targetId}=await send('Target.createTarget',{url:'about:blank'}),{sessionId}=await send('Target.attachToTarget',{targetId,flatten:true});
  const S=(m,p)=>send(m,p,sessionId),ev=async x=>{const r=await S('Runtime.evaluate',{expression:x,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw new Error(JSON.stringify(r.exceptionDetails).slice(0,300));return r.result.value};
  await S('Emulation.setDeviceMetricsOverride',{width:+W,height:+H,deviceScaleFactor:+SC,mobile:false});
  await S('Page.enable');await S('Page.navigate',{url});
  for(let k=0;k<80;k++){if(await ev("!!(document.querySelector('.stage')&&document.querySelector('.stage')._t)"))break;await sleep(250)}
  const end=await ev("document.querySelector('.stage')._t(0).end"),n=Math.ceil(end*FPS),hold=Math.round(HOLD*FPS);
  for(let f=0;f<=n+hold;f++){const t=Math.min(end,f/FPS);await ev(`document.querySelector('.stage')._t(${t});new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))`);
    const {data}=await S('Page.captureScreenshot',{format:'png'});fs.writeFileSync(`${out}/f${String(f).padStart(4,'0')}.png`,Buffer.from(data,'base64'))}
  console.log('frames',n+hold+1,'end',end);
}finally{try{ws&&ws.close()}catch{}chrome.kill();try{fs.rmSync(dir,{recursive:true,force:true})}catch{}}
