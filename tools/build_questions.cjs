/* Build reviewed concepts and deterministic numerical cases from the course's tested engine. */
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const root=path.join(__dirname,'..');
global.window={};require('../course.js');require('../sources.js');
const M=require('../engine.js');
const lessons=Object.fromEntries(window.OS_COURSE.map(l=>[l.id,l]));
const questions=[];
const num=n=>Number(Number(n).toFixed(4)).toString();
function add(module,lesson,prompt,answer,wrong,explanation,extra={}){
 const l=lessons[lesson];assert(l&&l.module===module,lesson);
 assert.equal(new Set([answer,...wrong]).size,4,prompt);
 questions.push({id:`m${module}q${questions.filter(q=>q.module===module).length+1}`,module,lesson,topic:l.title,pages:l.pages,prompt,answer,choices:[answer,...wrong],explanation,kind:'concept',...extra});
}
let moduleId=0;
for(const line of fs.readFileSync(path.join(__dirname,'quiz-source.txt'),'utf8').split(/\r?\n/)){
 if(!line.trim()||line.startsWith('#'))continue;
 if(/^\[\d\]$/.test(line)){moduleId=Number(line[1]);continue;}
 const fields=line.split('|');assert.equal(fields.length,7,line);
 const [lesson,prompt,answer,a,b,c,explanation]=fields;
 add(moduleId,lesson,prompt,answer,[a,b,c],explanation,{kind:/\b(?:A |An |Two |Several |Someone |One |Why |After |During |Which conclusion|Which action|Which operation|What happens|What remains|Can one|Does a)/.test(prompt)?'application':'concept'});
}
function numeric(module,lesson,prompt,value,unit,steps,extra={},candidates=[]){
 const answer=`${num(value)}${unit?' '+unit:''}`;
 const alternatives=[...candidates,value+1,value+2,value>0?value/2:3,value*2+3,value+3.5].filter(Number.isFinite).map(n=>`${num(Math.max(0,n))}${unit?' '+unit:''}`);
 const wrong=[...new Set(alternatives)].filter(x=>x!==answer).slice(0,3);
 add(module,lesson,prompt,answer,wrong,steps.at(-1),{kind:'calculation',steps,...extra,exact:value,unit});
}
// CPU: six policies, six cases each. One burst per process; no I/O or switch cost.
const algorithms=['fcfs','sjf','srtf','priority','pp','rr'];
for(const [ai,algorithm] of algorithms.entries())for(let i=0;i<6;i++){
 const input=[{id:'P1',arrival:i%2,burst:4+i,priority:3},{id:'P2',arrival:1+i%3,burst:2+i%2,priority:1},{id:'P3',arrival:2+i%2,burst:3+i%3,priority:2}];
 const r=M.cpu(input,algorithm,2,'low');
 const metric=i%3;const value=[r.avgWaiting,r.avgTurnaround,r.avgResponse][metric];
 const label=['average waiting time','average turnaround time','average response time'][metric];
 const lesson={fcfs:'fcfs',sjf:'sjf',srtf:'srtf',priority:'priority-np',pp:'priority-p',rr:'round-robin'}[algorithm];
 const timeline=r.segments.map(s=>`${s.id}: ${s.start}–${s.end}`).join('; ');
 const detail=r.rows.map(p=>metric===0?`${p.id}: WT = CT − AT − BT = ${p.completion} − ${p.arrival} − ${p.burst} = ${p.waiting} ms.`:metric===1?`${p.id}: TAT = CT − AT = ${p.completion} − ${p.arrival} = ${p.turnaround} ms.`:`${p.id}: RT = first start − AT = ${p.first} − ${p.arrival} = ${p.response} ms.`);
 const labelAlgorithm={fcfs:'FCFS',sjf:'Nonpreemptive SJF',srtf:'SRTF',priority:'Nonpreemptive priority',pp:'Preemptive priority',rr:'Round Robin'}[algorithm];
 const priority=['priority','pp'].includes(algorithm);
 const conditions=['One CPU burst per process; no I/O; zero switching cost.',priority?'Smaller priority numbers rank higher.':null,['srtf','pp'].includes(algorithm)?'An equal-ranked arrival does not preempt the current process.':null,algorithm==='rr'?'Quantum: 2 ms. Boundary arrivals join before an unfinished slice is requeued.':'Other ties use arrival, then input order.'].filter(Boolean).join('\n');
 numeric(2,lesson,`${labelAlgorithm} case ${i+1}: What is the ${label}?`,value,'ms',[`Build the timeline: ${timeline}.`,...detail,`Add the three ${label.replace('average ','')} values and divide by 3: ${num(value)} ms.`],{
 given:conditions,
 table:{headers:['Process','Arrival (ms)','Burst (ms)',...(priority?['Priority']:[])],rows:input.map(p=>[p.id,p.arrival,p.burst,...(priority?[p.priority]:[])])},timeline:r.segments,fixture:{type:'cpu',input,algorithm,quantum:2,metric}
 },[r.avgWaiting,r.avgTurnaround,r.avgResponse,r.rows[0].completion,r.finish/3]);
}
// Memory: translation, bounds, fixed admission, tail waste, and address fields.
for(let i=0;i<4;i++){
 const pageSize=2**(3+i),address=pageSize*(i%4)+pageSize-3,table=[5,2,6,1];
 const r=M.paging({address,pageSize,processSize:pageSize*4,memorySize:pageSize*8,table});
 const steps=[`Page = floor(${address}/${pageSize}) = ${r.page}.`,`Offset = ${address} mod ${pageSize} = ${r.offset} bytes.`,`Page ${r.page} maps to frame ${r.frame}.`,`Physical address = ${r.frame} × ${pageSize} + ${r.offset} = ${r.physical} bytes.`];
 for(const [field,label,unit] of [['page','page number',''],['offset','page offset','bytes'],['physical','physical address','bytes']])numeric(3,'paging-address',`Paging case ${i+1}: What is the ${label}?`,r[field],unit,steps,{given:`Byte-addressed system. Logical address ${address} bytes; page size ${pageSize} bytes; process size ${pageSize*4} bytes; memory size ${pageSize*8} bytes. Pages 0, 1, 2, 3 map to frames 5, 2, 6, 1.`,fixture:{type:'paging',address,pageSize,table,field}},[address,Math.floor(address/pageSize),address%pageSize,r.frame*pageSize]);
}
for(let i=0;i<8;i++){
 const base=300+i*111,limit=40+i*5,offset=i%3===0?limit:limit-3,r=M.segment(base,limit,offset);
 const answer=r.valid?`${r.physical} bytes`:'Invalid offset';
 const wrong=r.valid?[`${base+limit} bytes`,`${offset} bytes`,'Invalid offset']:[`${base+offset} bytes`,`${base} bytes`,`${base+offset-1} bytes`];
 add(3,'segmentation',`Segment case ${i+1}: base ${base} bytes, length ${limit} bytes, offset ${offset} bytes. What is the result?`,answer,wrong,r.valid?'The offset is below the length, so add it to the selected base.':'The offset equals the length. Reject it before using the computed sum.',{kind:'calculation',steps:[`Check 0 ≤ ${offset} < ${limit}: ${r.valid?'true':'false'}.`,r.valid?`Physical address = ${base} + ${offset} = ${r.physical} bytes.`:'A length is a count, so its last valid offset is length − 1.'],fixture:{type:'segment',base,limit,offset}});
}
for(let i=0;i<8;i++){
 const partitions=[8,12,6,10],jobs=[5+i%4,9,4+i%3],policy=['first','best','worst'][i%3],r=M.fixed(partitions,jobs,policy,true),field=i%2?'resident':'internal';
 numeric(3,field==='internal'?'fragmentation':'fixed-fit',`Fixed-partition case ${i+1}: What is the ${field==='internal'?'internal fragmentation':'useful resident memory'}?`,r[field],'KiB',[`Apply ${policy} fit in queue order with strict FCFS admission.`,`Admitted useful memory = ${r.resident} KiB.`,`Internal fragmentation = occupied partition capacity − useful resident memory = ${r.internal} KiB.`,`The requested ${field==='internal'?'internal waste':'resident data'} is ${r[field]} KiB. Empty partitions remain free capacity.`],{given:`Partitions in address order: ${partitions.join(', ')} KiB. Jobs in queue order: ${jobs.join(', ')} KiB. One job occupies a whole fixed partition. OS excluded; do not bypass a blocked head.`,fixture:{type:'fixed',partitions,jobs,policy,field}},[r.resident,r.internal,partitions.reduce((a,b)=>a+b),jobs.reduce((a,b)=>a+b)]);
}
for(let i=0;i<4;i++){
 const size=1025+i*713,pageSize=512,pages=Math.ceil(size/pageSize),waste=pages*pageSize-size;
 numeric(3,'paging-waste',`Tail-waste case ${i+1}: A process needs ${size} bytes with 512-byte pages. How many bytes are unused in its final allocated page?`,waste,'bytes',[`Pages needed = ceil(${size}/512) = ${pages}.`,`Allocated capacity = ${pages} × 512 = ${pages*512} bytes.`,`Tail waste = ${pages*512} − ${size} = ${waste} bytes.`],{fixture:{type:'waste',size,pageSize}},[size%pageSize,pages,512]);
}
for(let i=0;i<4;i++){
 const bits=4+i,pageSize=2**bits;
 numeric(3,'address-bits',`Address-field case ${i+1}: In a byte-addressed system, ${pageSize}-byte pages need how many offset bits?`,bits,'bits',[`The offset selects one of ${pageSize} byte positions.`,`2^b = ${pageSize}, so b = log2(${pageSize}) = ${bits} bits.`],{fixture:{type:'bits',pageSize}},[pageSize,bits+1,bits-1]);
}
// Replacement: complete per-reference traces make every answer inspectable.
const strings=[[1,2,3,1,4,2,5,1],[0,1,2,0,3,1,4,0],[2,3,2,1,5,2,4,1],[4,1,2,4,3,1,5,2],[1,2,1,3,4,2,5,1],[3,0,1,3,2,0,4,3],[5,2,1,2,3,5,4,1],[0,2,4,0,1,2,3,4],[2,1,0,2,3,1,4,0],[3,2,1,3,4,2,0,1],[1,3,5,1,2,3,4,5],[4,0,2,4,1,0,3,2]];
for(const algorithm of ['fifo','lru','opt'])for(const [i,refs] of strings.entries()){
 const frames=i%2+2,r=M.replacement(refs,frames,algorithm),rate=i%3===1,value=rate?r.hits/refs.length*100:r.faults;
 const rule={fifo:'FIFO: hits do not refresh load age.',lru:'LRU: update recency on every use.',opt:'Optimal: compare the next future use.'}[algorithm];
 numeric(4,{fifo:'fifo-pages',lru:'lru-pages',opt:'optimal-pages'}[algorithm],`${algorithm.toUpperCase()} trace ${i+1}: What is the ${rate?'hit percentage':'page-fault count'}?`,value,rate?'%':'faults',[`Start with ${frames} empty frame slots. Each absent-page load counts as a fault.`,...r.steps.map((s,j)=>`Reference ${j+1}: ${refs[j]}. ${s.reason}`),`Faults ${r.faults} + hits ${r.hits} = ${refs.length} references.`,rate?`Hit rate = ${r.hits}/${refs.length} × 100 = ${num(value)}%.`:`The total is ${r.faults} faults.`],{given:`${frames} initially empty frames.\nReferences: ${refs.join(', ')}.\n${rule}\nEqual victim rank uses the first frame slot.`,fixture:{type:'replacement',refs,frames,algorithm,rate}},rate?[r.faults/refs.length*100,r.hits,100]:[r.hits,r.faults-frames,refs.length]);
}
// Disk travel: all six policies use the same fully stated movement conventions.
const diskCases=[{head:50,refs:[82,20,145,63,5],direction:'up'},{head:85,refs:[10,120,45,180,70],direction:'down'},{head:40,refs:[90,15,130,55,7],direction:'up'}];
for(const algorithm of ['fcfs','sstf','scan','look','cscan','clook'])for(const [i,c] of diskCases.entries()){
 const r=M.disk(c.refs,c.head,199,algorithm,c.direction,true);
 numeric(5,'disk-'+algorithm,`${({cscan:'C-SCAN',clook:'C-LOOK'}[algorithm]||algorithm.toUpperCase())} case ${i+1}: What is total head movement?`,r.total,'tracks',[...r.steps.map(s=>`${s.from} → ${s.to}: |${s.to} − ${s.from}| = ${s.distance} tracks.`),`Add every traveled leg: ${r.total} tracks. The endpoint or wrap is not an additional request.`],{given:`Tracks 0–199. Initial head ${c.head}; initial direction ${c.direction.toUpperCase()}. Queue: ${c.refs.join(', ')}. All requests are pending. Count circular jumps. Use queue order for equal-distance SSTF ties. Stop when all requests are served. SCAN reaches an endpoint when it must reverse; LOOK reverses at a pending extreme.`,fixture:{type:'disk',...c,algorithm}},[Math.abs(c.refs.at(-1)-c.head),r.total/c.refs.length,r.total-1]);
}
for(let i=0;i<12;i++){
 const fileSize=1100+i*331,blockSize=i%2?1024:512,pointerSize=4,blocks=1001+i*47,r=M.storage({fileSize,blockSize,pointerSize,blocks}),type=i%4;
 const fields=['linked','contiguousWaste','indexCapacity','bitmapBytes'],labels=['linked data blocks needed','contiguous final-block waste','single-index data capacity','free-space bitmap size'],units=['blocks','bytes','bytes','bytes'];
 const steps=[`Contiguous blocks = ceil(${fileSize}/${blockSize}) = ${r.contiguous}.`,`Linked payload per block = ${blockSize} − ${pointerSize} = ${r.payload} bytes; linked blocks = ceil(${fileSize}/${r.payload}) = ${r.linked}.`,`One index holds floor(${blockSize}/${pointerSize}) = ${r.indexEntries} pointers, addressing ${r.indexCapacity} data bytes.`,`Bitmap = ceil(${blocks}/8) = ${r.bitmapBytes} bytes.`,`Requested ${labels[type]}: ${r[fields[type]]} ${units[type]}.`];
 numeric(5,type===3?'free-space':'file-overhead',`Storage case ${i+1}: What is the ${labels[type]}?`,r[fields[type]],units[type],steps,{given:`File ${fileSize} bytes. Blocks ${blockSize} bytes. A linked block stores a 4-byte next pointer INSIDE the block. A separate single-level index block uses 4-byte pointers. Disk has ${blocks} blocks, with one bitmap bit per block.`,fixture:{type:'storage',fileSize,blockSize,pointerSize,blocks,field:fields[type]}},[Math.ceil(fileSize/blockSize),fileSize%blockSize,Math.ceil(blocks/8),r.indexEntries]);
}
for(let i=0;i<6;i++){
 const rpm=[3600,5400,7200,10000,12000,15000][i],r=M.storage({rpm,seek:4,transferBytes:4000,rateMB:100}),access=i%2===1,value=access?r.access:r.rotation;
 numeric(5,'disk-geometry',`HDD timing case ${i+1}: What is the ${access?'modeled access time':'mean rotational latency'}?`,value,'ms',[`One revolution = 60,000/${rpm} = ${num(r.revolution)} ms.`,`Mean rotation = one half-revolution = ${num(r.rotation)} ms.`,`Transfer = 4,000/(100 × 1,000,000) × 1,000 = ${num(r.transfer)} ms.`,access?`Access = 4 + ${num(r.rotation)} + ${num(r.transfer)} = ${num(r.access)} ms.`:`The requested mean rotational latency is ${num(r.rotation)} ms.`],{given:`Rotational disk at ${rpm} RPM; random sector position (uniform rotation). Mean seek 4 ms. Transfer 4,000 bytes at 100 decimal MB/s. Ignore other overhead; round only the final answer.`,fixture:{type:'timing',rpm,access}},[r.revolution,r.rotation,r.access,4+r.revolution]);
}
questions.sort((a,b)=>a.module-b.module||Number(a.id.split('q')[1])-Number(b.id.split('q')[1]));
for(let m=1;m<=6;m++){
 const deck=questions.filter(q=>q.module===m);assert.equal(deck.length,60,`Module ${m}`);assert.equal(new Set(deck.map(q=>q.prompt)).size,60);
}
require('./answer-feedback.cjs')(questions);
fs.writeFileSync(path.join(root,'questions.js'),'/* Reviewed concept, situation, and calculation questions. Build: node tools/build_questions.cjs */\nwindow.OS_QUESTIONS='+JSON.stringify(questions)+';\n');
console.log(`Built ${questions.length} questions: 60 per module, ${questions.filter(q=>q.kind==='calculation').length} traced calculation cases.`);
