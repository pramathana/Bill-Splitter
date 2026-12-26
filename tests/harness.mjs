// Pulls the receipt rules out of an index.html so they can run in Node.
import fs from 'node:fs';
export function load(html){
 const a=html.indexOf('const near='),b=html.indexOf('const ERR='),c=html.match(/const CUR=\{.*\};/)[0];
 if(a<0||b<0)throw Error('reader not found');
 return new Function('S',c+html.slice(a,b)+';return{kind,parseReceipt,combine,...(typeof readLines==="undefined"?{}:{readLines,guessCurrency})}')}
export const page=new URL('../index.html',import.meta.url);
export const html=f=>fs.readFileSync(f,'utf8');
export const plainLines=r=>r.lines.map(t=>({t:t.replace(/\t+/g,' '),c:90}));
// Differences between what was read and what the receipt says; an empty list is a pass.
export function diff(got,r){
 const w=r.want,e=[],n=v=>Math.round((v||0)*100)/100,norm=s=>String(s).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu,'');
 if(got.currency!==r.cur)e.push(`currency ${got.currency}`);
 if(got.items.length!==w.items.length)e.push(`${got.items.length} dishes, not ${w.items.length}: ${got.items.map(i=>`${i.name} x${i.qty} ${i.total}`).join('; ')}`);
 else w.items.forEach(([nm,q,p,off=0],i)=>{const g=got.items[i];if(norm(g.name)!==norm(nm))e.push(`name "${g.name}", not "${nm}"`);if(g.qty!==q)e.push(`${nm}: quantity ${g.qty}, not ${q}`);if(n(g.total)!==p)e.push(`${nm}: ${g.total}, not ${p}`);if(n(g.off)!==off)e.push(`${nm}: off ${g.off}, not ${off}`)});
 for(const[k,g]of[['disc','discount'],['svc','service'],['tax','tax'],['other','other'],['total','total']])if(n(got[g])!==w[k])e.push(`${g} ${n(got[g])}, not ${w[k]}`);
 if(!got.sure)e.push('not sure');return e}
