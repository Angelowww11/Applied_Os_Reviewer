const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
global.window={};require('../course.js');require('../sources.js');require('../questions.js');
const reference=require('../tools/note-facts.cjs'),details=require('../tools/source-details.cjs');
global.document={addEventListener(){}};require('../quiz.js');
const bank=window.OS_QUESTIONS,lessons=window.OS_COURSE,ids=new Set();
const near=(a,b)=>assert(Math.abs(a-b)<.000001,`${a} != ${b}`);
const lookup=Object.fromEntries(lessons.map(l=>[l.id,l]));
assert.equal(bank.length,360);
for(let module=1;module<=6;module++)assert.equal(bank.filter(q=>q.module===module).length,60);
for(const q of bank){assert(!ids.has(q.id));ids.add(q.id);assert.equal(q.choices.length,4);assert.equal(new Set(q.choices).size,4);assert(q.choices.includes(q.answer));assert(lookup[q.lesson]);assert.equal(lookup[q.lesson].module,q.module);assert(q.pages[0]>=1&&q.pages[1]<=window.OS_SOURCES[q.module-1].pages.length);assert(q.explanation.trim());assert(!/printed demo|what code does|how many .*module insert|which .*module uses/i.test(q.prompt));assert(!JSON.stringify(q).includes('\ufffd'));}
// Independent tick-level CPU oracle. This does not call engine.js.
function cpuOracle(f){
 const jobs=f.input.map((p,i)=>({...p,i,remaining:p.burst,first:null,completion:null}));
 let time=0,complete=0,current=null,queue=[],slice=0;const entered=new Set();
 while(complete<jobs.length){
  const arrivals=jobs.filter(p=>p.arrival<=time&&!entered.has(p.id)).sort((a,b)=>a.arrival-b.arrival||a.i-b.i);
  arrivals.forEach(p=>{entered.add(p.id);queue.push(p);});
  if(f.algorithm==='rr'){
   if(current&&(current.remaining===0||slice===f.quantum)){if(current.remaining>0)queue.push(current);current=null;slice=0;}
   if(!current)current=queue.shift()||null;
  }else{
   const preempt=['srtf','pp'].includes(f.algorithm);
   if(current?.remaining===0)current=null;
   if(!current||preempt){
    const ready=jobs.filter(p=>p.arrival<=time&&p.remaining>0);
    const key=p=>['sjf','srtf'].includes(f.algorithm)?p.remaining:['priority','pp'].includes(f.algorithm)?p.priority:p.arrival;
    ready.sort((a,b)=>key(a)-key(b)||(preempt&&a===current?-1:preempt&&b===current?1:0)||a.arrival-b.arrival||a.i-b.i);
    current=ready[0]||null;
   }
  }
  if(!current){time++;continue;}
  current.first??=time;current.remaining--;slice++;time++;
  if(current.remaining===0){current.completion=time;complete++;}
 }
 return jobs.reduce((sum,p)=>sum+(f.metric===0?p.completion-p.arrival-p.burst:f.metric===1?p.completion-p.arrival:p.first-p.arrival),0)/jobs.length;
}
function replacementOracle(f){
 const resident=[],last=new Map();let faults=0;
 f.refs.forEach((p,i)=>{
  if(!resident.includes(p)){
   faults++;
   if(resident.length===f.frames){
    let victim=0;
    if(f.algorithm==='lru'){for(let j=1;j<resident.length;j++)if(last.get(resident[j])<last.get(resident[victim]))victim=j;}
    if(f.algorithm==='opt'){
     const next=x=>{const n=f.refs.indexOf(x,i+1);return n<0?Infinity:n;};
     for(let j=1;j<resident.length;j++)if(next(resident[j])>next(resident[victim]))victim=j;
    }
    resident.splice(victim,1);
   }
   resident.push(p);
  }
  last.set(p,i);
 });
 return f.rate?(f.refs.length-faults)/f.refs.length*100:faults;
}
function diskOracle(f){
 const low=f.refs.filter(x=>x<f.head).sort((a,b)=>a-b),high=f.refs.filter(x=>x>=f.head).sort((a,b)=>a-b);let order=[];
 if(f.algorithm==='fcfs')order=f.refs;
 if(f.algorithm==='sstf'){
  const pending=[...f.refs];let head=f.head;
  while(pending.length){let best=0;for(let i=1;i<pending.length;i++)if(Math.abs(pending[i]-head)<Math.abs(pending[best]-head))best=i;head=pending.splice(best,1)[0];order.push(head);}
 }
 if(f.algorithm==='scan')order=f.direction==='up'?[...high,199,...low.toReversed()]:[...low.toReversed(),0,...high];
 if(f.algorithm==='look')order=f.direction==='up'?[...high,...low.toReversed()]:[...low.toReversed(),...high];
 if(f.algorithm==='cscan')order=f.direction==='up'?[...high,199,0,...low]:[...low.toReversed(),0,199,...high.toReversed()];
 if(f.algorithm==='clook')order=f.direction==='up'?[...high,...low]:[...low.toReversed(),...high.toReversed()];
 return order.reduce((s,x,i)=>s+Math.abs(x-(i?order[i-1]:f.head)),0);
}
let numeric=0;
for(const q of bank.filter(q=>q.fixture)){
 const f=q.fixture;let expected;
 if(f.type==='cpu')expected=cpuOracle(f);
 if(f.type==='paging'){const p=Math.floor(f.address/f.pageSize),d=f.address%f.pageSize;expected={page:p,offset:d,physical:f.table[p]*f.pageSize+d}[f.field];}
 if(f.type==='segment'){assert.equal(q.answer,f.offset>=f.limit?'Invalid offset':`${f.base+f.offset} bytes`);numeric++;continue;}
 if(f.type==='fixed'){
  const available=[...f.partitions];let resident=0,internal=0;
  for(const size of f.jobs){const suitable=available.map((capacity,i)=>({capacity,i})).filter(x=>x.capacity>=size);if(!suitable.length)break;if(f.policy==='best')suitable.sort((a,b)=>a.capacity-b.capacity||a.i-b.i);if(f.policy==='worst')suitable.sort((a,b)=>b.capacity-a.capacity||a.i-b.i);const slot=suitable[0];resident+=size;internal+=slot.capacity-size;available[slot.i]=-1;}
  expected=f.field==='resident'?resident:internal;
 }
 if(f.type==='waste')expected=Math.ceil(f.size/f.pageSize)*f.pageSize-f.size;
 if(f.type==='bits')expected=Math.log2(f.pageSize);
 if(f.type==='replacement')expected=replacementOracle(f);
 if(f.type==='disk')expected=diskOracle(f);
 if(f.type==='storage')expected={linked:Math.ceil(f.fileSize/(f.blockSize-f.pointerSize)),contiguousWaste:Math.ceil(f.fileSize/f.blockSize)*f.blockSize-f.fileSize,indexCapacity:Math.floor(f.blockSize/f.pointerSize)*f.blockSize,bitmapBytes:Math.ceil(f.blocks/8)}[f.field];
 if(f.type==='timing')expected=30000/f.rpm+(f.access?4+.04:0);
 assert(Number.isFinite(expected),q.id);near(q.exact,expected);numeric++;
}
assert.equal(numeric,144);
// Preserve unrelated progress and reject malformed or obsolete quiz sessions.
const clean=window.OSQuiz.clean;
assert.equal(clean({count:999}).count,60);assert.equal(clean({count:-3}).count,1);
assert.equal(clean({session:{ids:['retired'],cursor:0,options:{},answers:{}}}).session,null);
const q=bank[0],valid={ids:[q.id],cursor:0,options:{[q.id]:q.choices},answers:{[q.id]:q.answer}};
assert(clean({session:valid}).session);
assert.equal(clean({session:{...valid,options:{[q.id]:['bad']}}}).session,null);
assert.equal(clean({session:{...valid,ids:['constructor']}}).session,null);
assert.equal(clean({module:{toString:3},count:{valueOf:2,toString:3}}).module,'all');
const html=fs.readFileSync(path.join(__dirname,'../reviewer.html'),'utf8');
const decode=s=>s.replace(/<[^>]*>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
const plain=decode(html),normalized=s=>s.replace(/\s+/g,' ').trim();
for(const l of lessons){
 const values=[l.title,l.idea,l.pitfall,l.example.given,reference.results[l.id]||l.example.result,...l.blocks.flatMap(b=>[b.title,b.text]),...l.example.steps.flatMap(s=>[s.title,s.math,s.why]),...reference.facts(l).flat()];
 for(const value of values)assert(plain.includes(normalized(value)),`${l.id}: Missing original teaching text: ${value.slice(0,80)}`);
 assert(html.includes(`id="${l.id}"`));
}
assert.equal((html.match(/<math /g)||[]).length,27+details.sections.flatMap(s=>s.math||[]).length);
assert.equal((html.match(/class="language-python"/g)||[]).length,4);
assert.equal((html.match(/class="review-original"/g)||[]).length,6);
assert(!/katex-error/.test(html));
const css=fs.readFileSync(path.join(__dirname,'../assets/katex/katex.min.css'),'utf8');
for(const match of css.matchAll(/url\(([^)]+)\)/g))assert(fs.existsSync(path.join(__dirname,'../assets/katex',match[1].replace(/["']/g,''))),`Missing math font ${match[1]}`);
console.log(`Validated 360 questions, ${numeric} independently recomputed cases, session bounds, and explanations, worked steps, and factual references from 47 lessons.`);
