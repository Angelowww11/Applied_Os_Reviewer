const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const tools=require('../question-tools.js'),root=path.resolve(__dirname,'..');
const lookup=Object.fromEntries(Array.from({length:60},(_,i)=>['q'+i,{choices:['a'+i,'b'+i,'c'+i,'d'+i]}]));
const options=Object.fromEntries(Object.entries(lookup).map(([id,q])=>[id,[...q.choices]]));
const ids=Object.keys(lookup),input={ids,cursor:2,options,lockedIndices:[0,1,3,8]};
const original=JSON.stringify({input,lookup});
let seed=91;const rng=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
for(let trial=0;trial<250;trial++){
 const result=tools.shuffleRemaining(input,lookup,rng);
 assert.equal(result.ids.length,60);assert.deepEqual([...result.ids].sort(),[...ids].sort());assert(result.changed);
 for(const i of [0,1,3,8]){assert.equal(result.ids[i],ids[i]);assert.deepEqual(result.options[ids[i]],options[ids[i]]);}
 for(const id of ids)assert.deepEqual([...result.options[id]].sort(),[...lookup[id].choices].sort());
 assert.equal(JSON.stringify({input,lookup}),original,'Do not mutate the question bank or the input session');
}
const one={ids:['q0'],cursor:0,options:{q0:options.q0},lockedIndices:[]};
const single=tools.shuffleRemaining(one,lookup,()=>.999999);
assert(single.changed);assert.notDeepEqual(single.options.q0,options.q0,'One question can still shuffle its choices');
const completed={...one,lockedIndices:[0]};
assert.equal(tools.remainingCount(completed),0);assert.equal(tools.shuffleRemaining(completed,lookup).changed,false);
const loop={ids:['q0','q1','q0','q2','q0'],cursor:1,options,lockedIndices:[0,1]};
const mixed=tools.shuffleRemaining(loop,lookup,()=>.2);
assert.deepEqual(mixed.ids.slice(0,2),loop.ids.slice(0,2));assert.deepEqual([...mixed.ids].sort(),[...loop.ids].sort());
assert.deepEqual(mixed.options.q0,options.q0,'Repeated answered IDs keep their recorded choice order');
const entry=fs.readFileSync(path.join(root,'index.html'),'utf8');
const script=entry.indexOf('question-tools.js?');
assert(script>=0&&script<entry.indexOf(entry.includes('quiz.js?')?'src="quiz.js?':'src="app.js?'),'Load question tools before the app');
assert(entry.includes('question-tools.css?'));
console.log('PASS: 250 partial-session shuffles, fixed answered positions and choices, immutable banks, one-question shuffling, repeated training-loop IDs, completed sessions, and script loading order.');
