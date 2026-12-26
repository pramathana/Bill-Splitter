// node tests/run-photo.mjs [part of an id ...]: every receipt as a tilted, shadowed photo through the real page in Chrome.
// SITE=https://... tests a published copy instead of the files here. PHOTOS=folder tests your own pictures and prints what was read.
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright-core';import {receipts,idr} from './receipts.mjs';import {diff} from './harness.mjs';
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.join(here,'..'),shots=path.join(here,'shots');fs.mkdirSync(shots,{recursive:true});
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(root,u==='/'?process.env.PAGE||'index.html':u);if(!f.startsWith(path.join(root))||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
 r.writeHead(200,{'content-type':f.endsWith('.html')?'text/html':f.endsWith('.js')?'text/javascript':'application/octet-stream'});if(process.env.DUMP&&u==='/')return r.end(fs.readFileSync(f,'utf8').replace(/ P\.push\(p\);/,' P.push(p);(window.__P||=[]).push({lang,tight,rough,legible:p.legible,D:p.D.map(d=>({lines:d.lines.map(l=>({words:l.words.map(w=>({text:w.text,confidence:w.confidence,bbox:w.bbox}))}))}))});'));fs.createReadStream(f).pipe(r)});
await new Promise(k=>srv.listen(0,'127.0.0.1',k));const site=process.env.SITE||`http://127.0.0.1:${srv.address().port}/`;
const b=await chromium.launch({channel:'chrome',headless:true});
const esc=s=>s.replace(/[&<>]/g,c=>'&#'+c.charCodeAt(0)+';');
async function photo(r,i){const p=await b.newPage({viewport:{width:1500,height:2000}}),tilt=[-3,2,0,4,-1.5][i%5],font=/[\u3040-\u9fff]/.test(r.lines.join())?'MS Gothic':/[\u0e00-\u0e7f]/.test(r.lines.join())?'Leelawadee UI':['Consolas','Courier New','Arial'][i%3];
 const rows=r.lines.map((l,n)=>{const c=l.split('\t');return c.length<2?`<div style="${n<5&&!/^\d+ /.test(l)?'text-align:center':''}">${esc(l)}</div>`:`<div class="r"><span>${esc(c[0])}</span>${c.slice(1).map(x=>`<span class="n">${esc(x)}</span>`).join('')}</div>`}).join('');
 await p.setContent(`<style>body{margin:0;height:2000px;background:repeating-linear-gradient(92deg,#6b4a2f 0 38px,#74523a 38px 61px,#5e4027 61px 90px);display:grid;place-items:center;perspective:2600px;overflow:hidden}
 #p{width:820px;background:#f6f4ee;padding:60px 56px;font:${font==='Courier New'?'bold ':''}31px/1.55 "${font}",monospace;color:#2b2b2b;transform:rotateX(9deg) rotateY(${i%2?5:-5}deg) rotate(${tilt}deg) scale(${Math.min(1,1700/((r.lines.length*48)+140))});box-shadow:0 20px 50px #0009;filter:blur(.5px)}
 .r{display:flex;gap:18px;white-space:nowrap}.r span:first-child{flex:1}.n{min-width:70px;text-align:right}
 #s{position:absolute;inset:0;background:linear-gradient(${60+i*31}deg,#0000 40%,#0000004d 75%)}</style><div id="p">${rows}</div><div id="s"></div>`);
 const f=path.join(shots,r.id+'.jpg');await p.screenshot({path:f,type:'jpeg',quality:82});await p.close();return f}
async function read(f,pick){const c=await b.newContext(),p=await c.newPage(),errs=[];p.on('pageerror',e=>{errs.push(e.message);c.close()});await p.goto(site);
 if(pick)await p.selectOption('#pick',pick);const t=Date.now();await p.setInputFiles('#file',f);await p.waitForFunction(()=>/^(Found|No dishes|Reading the photo failed|That file|The photo reader)/.test(document.getElementById('stat').textContent),null,{timeout:+process.env.WAIT||90000});
 const S=await p.evaluate(()=>JSON.parse(localStorage.getItem('dinner-split-1'))),stat=await p.textContent('#stat'),match=await p.textContent('#match');if(process.env.DUMP)fs.writeFileSync(path.join(process.env.DUMP,path.basename(f)+'.json'),JSON.stringify(await p.evaluate(()=>window.__P||[])));await c.close();if(!S)return{S:{cur:'-',items:[]},stat,match,errs,sec:Math.round((Date.now()-t)/1000)};
 return{S,stat,match,errs,sec:Math.round((Date.now()-t)/1000)}}
const got=({S,match})=>({currency:S.cur,items:S.items.map(i=>({name:i.n,qty:i.q,total:i.p,off:i.off})),discount:S.disc,service:S.svc,tax:S.tax,other:S.extra,total:S.printed,sure:match==='Matches the receipt'});
const show=x=>`${x.S.cur} | ${x.S.items.map(i=>`${i.n||'?'} x${i.q} ${i.p}${i.off?' (off '+i.off+')':''}`).join('; ')} | disc ${x.S.disc} svc ${x.S.svc} tax ${x.S.tax} other ${x.S.extra} total ${x.S.printed} | ${x.match}`;
const pool=async(n,jobs)=>{const q=jobs.map((j,i)=>[j,i]);await Promise.all(Array.from({length:n},async()=>{for(let x;x=q.shift();)await x[0](x[1])}))};
const N=+process.env.JOBS||4;
if(process.env.PHOTOS)await pool(N,fs.readdirSync(process.env.PHOTOS).filter(f=>/\.(jpe?g|png|webp)$/i.test(f)).filter(f=>!process.argv[2]||process.argv.slice(2).some(w=>f.includes(w))).map(f=>async()=>{const x=await read(path.join(process.env.PHOTOS,f),process.env.PICK);if(process.env.OUT)fs.writeFileSync(path.join(process.env.OUT,f+'.json'),JSON.stringify(x));console.log(`## ${f} ${x.sec}s\n   ${show(x)}\n   ${x.stat}${x.errs.length?'\n   ERR '+x.errs:''}`)}));
else{const want=process.argv.slice(2),list=[...receipts,...idr].filter(r=>!want.length||want.some(w=>r.id.includes(w)));let bad=0,money=0;
 await pool(N,list.map(r=>async i=>{const f=await photo(r,i);let e,x;try{x=await read(f,process.env.PICK?r.cur:'');e=[...diff(got(x),r),...x.errs]}catch(err){e=[err.message]}
  const hard=e.filter(m=>!/^name|not sure/.test(m));if(e.length)bad++;if(hard.length)money++;console.log(`${!e.length?'ok   ':hard.length?'WRONG':'names'} ${r.id} ${x?.sec}s${e.length?'\n    '+e.join('\n    ')+'\n    '+x?.stat:''}`)}));
 console.log(`${list.length} photos: ${list.length-bad} fully right, ${bad-money} with only a name off, ${money} with a wrong amount, quantity or currency`);process.exitCode=money?1:0}
await b.close();srv.close();
