// one still, and any errors the page raised: node shot.mjs <url> <width> <height> <scale> <out.png> [js to run first; its value is printed]
import {spawn} from 'node:child_process';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
const [url,W,H,SC,out,js='1']=process.argv.slice(2);const port=9800+Math.floor(Math.random()*150),dir=fs.mkdtempSync(path.join(os.tmpdir(),'sketch-chrome-'));
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new',`--remote-debugging-port=${port}`,`--user-data-dir=${dir}`,'--hide-scrollbars','--no-first-run','--disable-gpu','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let ws,id=0;const wait={};
const send=(method,params={},sessionId)=>new Promise((res,rej)=>{const i=++id;wait[i]=[res,rej];ws.send(JSON.stringify({id:i,method,params,sessionId}))});
try{let info;for(let k=0;k<60;k++){try{info=await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();break}catch{await sleep(250)}}
  ws=new WebSocket(info.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
  const errs=[];ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.method==='Runtime.exceptionThrown')errs.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')errs.push(m.params.args.map(x=>x.value||x.description).join(' '));if(m.method==='Network.loadingFailed')errs.push('failed to load: '+m.params.errorText);if(m.id&&wait[m.id]){m.error?wait[m.id][1](new Error(m.error.message)):wait[m.id][0](m.result);delete wait[m.id]}};
  const {targetId}=await send('Target.createTarget',{url:'about:blank'}),{sessionId}=await send('Target.attachToTarget',{targetId,flatten:true});
  const S=(m,p)=>send(m,p,sessionId);
  await S('Emulation.setDeviceMetricsOverride',{width:+W,height:+H,deviceScaleFactor:+SC,mobile:false});await S('Page.enable');await S('Runtime.enable');await S('Network.enable');await S('Page.navigate',{url});await sleep(2500);
  const r=await S('Runtime.evaluate',{expression:js,awaitPromise:true,returnByValue:true});console.log(JSON.stringify(r.result.value??r.exceptionDetails?.text));await sleep(500);
  console.log(errs.length?'PAGE ERRORS:\n'+errs.join('\n'):'no page errors');const {data}=await S('Page.captureScreenshot',{format:'png'});fs.writeFileSync(out,Buffer.from(data,'base64'))}finally{try{ws&&ws.close()}catch{}chrome.kill();try{fs.rmSync(dir,{recursive:true,force:true})}catch{}}
