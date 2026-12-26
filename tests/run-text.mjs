// node tests/run-text.mjs: every receipt as clean text through the receipt rules.
import {receipts,idr,menuWords} from './receipts.mjs';import {load,html,page,plainLines,diff} from './harness.mjs';
const p=load(html(page))({cur:'IDR'});let bad=0;const all=[...receipts,...idr];
for(const r of all){let e;try{e=diff(p.readLines(plainLines(r)),r)}catch(x){e=['CRASH '+x.stack]}if(e.length){bad++;console.log('FAIL',r.id,'\n   ',e.join('\n    '))}}
const words=menuWords.filter(w=>p.kind(w));if(words.length){bad++;console.log('Dishes taken for a label:',words.map(w=>w+' = '+p.kind(w)).join(', '))}
console.log(`${all.length} receipts, ${bad} failures`);process.exitCode=bad?1:0;
