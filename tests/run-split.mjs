// node tests/run-split.mjs: splits one receipt per currency by hand in the real page; shares must add up to the last cent.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';import {chromium} from 'playwright-core';import {receipts,idr} from './receipts.mjs';
const here=path.dirname(fileURLToPath(import.meta.url)),b=await chromium.launch({channel:'chrome'}),page=pathToFileURL(path.join(here,'../index.html')).href;fs.mkdirSync(path.join(here,'shots'),{recursive:true});let bad=0;const errs=[];const fresh=async()=>{const p=await(await b.newContext({viewport:{width:390,height:844}})).newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(page);return p};
const minor={JPY:0,IDR:0},num=(s,c)=>{const d=minor[c]??2,neg=/[-−]/.test(s);return(neg?-1:1)*Math.round(+s.replace(/[^\d]/g,''))/10**d};
await Promise.all([...new Map([...idr,...receipts].map(r=>[r.cur,r])).values()].map(async r=>{const p=await fresh(),w=r.want,c=r.cur;
 await p.selectOption('#pick',c);await p.fill('#newp','Ana, Budi, Citra');await p.click('#addf button');
 for(const[n,q,v]of w.items){await p.click('#add');const i=p.locator('.item').last();await i.locator('[data-dish]').fill(n);await i.locator('[data-qty]').fill(String(q));await i.locator('[data-price]').fill(String(v))}
 await p.evaluate(()=>document.getElementById('more').open=true);
 for(const[id,v]of[['disc',w.disc],['svc',w.svc],['tax',w.tax],['extra',w.other],['printed',w.total]])if(v){await p.fill('#'+id,(minor[c]??2)?v.toFixed(2):String(v));await p.locator('#'+id).blur()}
 await p.click('#edit');const all=p.locator('[data-all]');for(let k=0;k<await all.count();k++)k%3===2?await p.locator('[data-w]').nth(k).click():await all.nth(k).click();
 await p.selectOption('#round','0');const shares=(await p.locator('.p .big').allTextContents()).map(s=>num(s,c)),sum=Math.round(shares.reduce((a,v)=>a+v,0)*100)/100,match=await p.textContent('#match'),head=await p.textContent('#head');
 const ok=match==='Matches the receipt'&&sum===w.total;if(!ok)bad++;console.log(ok?'ok   ':'WRONG',c,'|',await p.locator('dd.big').first().textContent(),'| shares',shares.join(' + '),'=',sum,'|',head,'|',match,'| rounding',(await p.locator('#round option').allTextContents()).join(' '));
 if(['SGD','JPY'].includes(c))await p.screenshot({path:path.join(here,`shots/split-${c}.png`),fullPage:true});await p.context().close()}));
const p=await fresh();
await p.setViewportSize({width:1280,height:900});await p.screenshot({path:path.join(here,'shots/start-wide.png')});await p.setViewportSize({width:390,height:844});await p.screenshot({path:path.join(here,'shots/start-phone.png')});
if(errs.length){bad++;console.log(errs)}console.log(bad?bad+' failures':'all currencies split exactly');await b.close();process.exitCode=bad?1:0;
