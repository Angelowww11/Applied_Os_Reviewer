const assert=require('node:assert/strict'),fs=require('node:fs');
const {input,methods}=require('../tools/build_calculations.cjs'),M=require('../engine.js');
const html=fs.readFileSync('calculations.html','utf8');
const rr=[[0,2,'P1'],[2,3,'P2'],[3,5,'P3'],[5,7,'P1'],[7,9,'P4'],[9,11,'P3'],[11,13,'P1'],[13,14,'P4'],[14,15,'P3'],[15,16,'P1']];
assert.deepEqual(M.cpu(input,'rr',2,'low').segments.map(s=>[s.start,s.end,s.id]),rr);
for(const [method] of methods){
 const r=M.cpu(input,method,2,'low');
 // Independent one-millisecond scheduling oracle for the five non-RR methods.
 if(method!=='rr'){
  const remaining=input.map(p=>p.burst),first=Array(4).fill(null),completion=Array(4).fill(null);let current=null;
  for(let t=0;t<16;t++){
   const ready=input.map((p,i)=>i).filter(i=>input[i].arrival<=t&&remaining[i]>0);
   const key=i=>method==='fcfs'?input[i].arrival:method==='sjf'||method==='srtf'?remaining[i]:input[i].priority;
   ready.sort((a,b)=>key(a)-key(b)||input[a].arrival-input[b].arrival||a-b);
   if(current===null||remaining[current]===0)current=ready[0];
   else if(['pp','srtf'].includes(method)&&key(ready[0])<key(current))current=ready[0];
   first[current]??=t;remaining[current]--;if(!remaining[current])completion[current]=t+1;
  }
  r.rows.forEach((p,i)=>{assert.equal(p.first,first[i]);assert.equal(p.completion,completion[i]);});
 }
 r.rows.forEach(p=>{const slices=r.segments.filter(s=>s.id===p.id);assert.equal(slices.reduce((n,s)=>n+s.end-s.start,0),p.burst);assert.equal(p.turnaround,p.completion-p.arrival);assert.equal(p.waiting,p.turnaround-p.burst);assert.equal(p.response,p.first-p.arrival);});
 assert.equal(r.busy,16);assert.equal(r.finish,16);assert.equal(r.utilization,100);assert.equal(r.throughput,.25);
 assert.ok(html.includes(`id="${method}"`));
}
const rrResult=M.cpu(input,'rr',2,'low');assert.equal(rrResult.avgWaiting,6.5);assert.equal(rrResult.avgTurnaround,10.5);assert.equal(rrResult.avgResponse,1.5);
assert.ok((html.match(/Original input table — unchanged/g)||[]).length>35);
assert.ok(!/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(html));assert.ok(!/<(?:button|input)\b/.test(html));assert.ok(!html.includes('katex-error'));
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);
for(const m of html.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(m[1]),'Missing anchor '+m[1]);
for(const file of ['index.html','reviewer.html','simple-notes.html'])assert.ok(fs.readFileSync(file,'utf8').includes('href="calculations.html"'));
console.log('Calculation guide passed: independent schedule checks, RR turns, all time measures, repeated tables, links and rendered equations.');
