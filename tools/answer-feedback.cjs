/* Add reviewed, choice-specific teaching without changing the original questions. */
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const M=require('../engine.js');
const n=value=>Number(Number(value).toFixed(4)).toString();
const same=(a,b)=>Math.abs(a-b)<0.00006;
function numerical(q){
 const f=q.fixture,wrong=q.choices.filter(x=>x!==q.answer),reasons={};
 let rule,correct,steps=[...q.steps],describe=()=>'';
 if(f.type==='cpu'){
  const r=M.cpu(f.input,f.algorithm,f.quantum,'low');
  const names=['waiting time','turnaround time','response time'];
  const fields=['waiting','turnaround','response'];
  const means=[r.avgWaiting,r.avgTurnaround,r.avgResponse];
  const formulas=['completion − arrival − burst','completion − arrival','first start − arrival'];
  const values=r.rows.map(p=>p[fields[f.metric]]),sum=values.reduce((a,b)=>a+b,0);
  rule=`Measure each process's ${names[f.metric]} as ${formulas[f.metric]}. Then divide their sum by ${r.rows.length}.`;
  correct=`The timeline gives ${names[f.metric]} values ${values.map(n).join(', ')} ms. Their mean is (${values.map(n).join(' + ')}) ÷ ${r.rows.length} = ${q.answer}.`;
  steps[steps.length-1]=`Average ${names[f.metric]} = (${values.map(n).join(' + ')}) ÷ ${r.rows.length} = ${n(sum)} ÷ ${r.rows.length} = ${q.answer}. Round only the final answer.`;
  describe=v=>{
   const other=means.findIndex((mean,i)=>i!==f.metric&&same(mean,v));
   if(other>=0)return `This value matches the average ${names[other]}. The question asks for average ${names[f.metric]}, which uses ${formulas[f.metric]}.`;
   if(same(v,r.rows[0].completion))return `This value matches ${r.rows[0].id}'s completion timestamp. A single completion timestamp is not the requested average ${names[f.metric]}.`;
   if(same(v,r.finish/3))return `This value divides the timeline's final timestamp by 3. Instead, calculate each process's ${names[f.metric]} before averaging.`;
   return `An average of ${n(v)} ms would require a total of about ${n(v*r.rows.length)} ms across these ${r.rows.length} processes. Their actual ${names[f.metric]} values sum to ${n(sum)} ms. Divide that sum by ${r.rows.length}.`;
  };
 }
 if(f.type==='paging'){
  const page=Math.floor(f.address/f.pageSize),offset=f.address%f.pageSize,frame=f.table[page],physical=frame*f.pageSize+offset;
  const equation={page:`floor(${f.address} ÷ ${f.pageSize}) = ${page}`,offset:`${f.address} mod ${f.pageSize} = ${offset} bytes`,physical:`${frame} × ${f.pageSize} + ${offset} = ${physical} bytes`};
  rule={page:'Divide the logical address by the page size and take the whole-number quotient. Do not use the byte offset or physical frame base.',offset:'Take the logical address modulo the page size. Translation changes the page number to a frame number but preserves this offset.',physical:'Find the logical page and offset first. Look up that page\'s frame, then calculate frame × page size + offset.'}[f.field];
  correct=`The requested ${f.field==='page'?'page number':f.field==='offset'?'page offset':'physical address'} is ${equation[f.field]}. Page ${page} maps to frame ${frame}.`;
  describe=v=>{
   if(f.field!=='physical'&&same(v,physical))return 'This is the translated physical address. The question asks for a component of the logical address instead.';
   if(same(v,frame*f.pageSize))return `This is frame ${frame}'s starting address. It omits the within-page offset ${offset} and is not the requested result.`;
   if(same(v,f.address))return `This is the original logical address. Split it into page and offset before using the page-table mapping.`;
   if(f.field!=='page'&&same(v,page))return `This is the logical page number ${page}, not the requested ${f.field==='offset'?'within-page offset':'physical byte address'}.`;
   if(f.field!=='offset'&&same(v,offset))return `This is the within-page offset ${offset}. The question asks for the ${f.field==='page'?'page number':'complete physical address'}.`;
   return f.field==='page'?`The whole-number quotient is ${page}, not ${n(v)}: ${page} × ${f.pageSize} ≤ ${f.address} < ${(page+1)*f.pageSize}. The page index is zero-based.`:f.field==='offset'?`The remainder is ${offset}, not ${n(v)}: ${f.address} = ${page} × ${f.pageSize} + ${offset}. The offset is a zero-based byte displacement.`:`The mapped frame starts at ${frame*f.pageSize} bytes. Add offset ${offset} to get ${physical} bytes, not ${n(v)} bytes.`;
  };
 }
 if(f.type==='segment'){
  const valid=f.offset<f.limit;
  rule=`The valid offsets are 0 through ${f.limit-1}. Check 0 ≤ offset < ${f.limit} before adding the base ${f.base}.`;
  correct=valid?`The offset ${f.offset} is below ${f.limit}. Physical address = ${f.base} + ${f.offset} = ${q.answer}.`:`The offset ${f.offset} equals the length ${f.limit}. It is outside 0–${f.limit-1}, so the result is Invalid offset.`;
  describe=(v,text)=>{
   if(!valid)return `The offset fails the strict upper-bound check. Reporting ${text} would accept or silently alter an invalid request; do not translate it.`;
   if(text==='Invalid offset')return `The offset ${f.offset} is within 0–${f.limit-1}. The access passes this segment-bounds check.`;
   if(same(v,f.base+f.limit))return `This adds the segment length instead of the requested offset. The translated address uses ${f.base} + ${f.offset}.`;
   if(same(v,f.offset))return 'This reports only the logical offset. Add the selected segment base after the successful bounds check.';
   return '';
  };
 }
 if(f.type==='fixed'){
  const available=f.partitions.map((capacity,i)=>({capacity,i}));let resident=0,internal=0;const admissions=[],wastes=[];
  steps=[`Use ${f.policy} fit with strict FCFS admission. Give each admitted job one complete fixed partition.`];
  for(const [j,size] of f.jobs.entries()){
   const suitable=available.filter(p=>p.capacity>=size);
   if(f.policy==='best')suitable.sort((a,b)=>a.capacity-b.capacity||a.i-b.i);
   if(f.policy==='worst')suitable.sort((a,b)=>b.capacity-a.capacity||a.i-b.i);
   const p=suitable[0];
   if(!p){steps.push(`Job ${j+1} needs ${size} KiB. No free partition fits, so stop admission. Do not bypass this job.`);break;}
   steps.push(`Job ${j+1}: place ${size} KiB in partition ${p.i+1} (${p.capacity} KiB). Internal waste = ${p.capacity} − ${size} = ${p.capacity-size} KiB.`);
   admissions.push(size);wastes.push(p.capacity-size);resident+=size;internal+=p.capacity-size;p.capacity=-1;
  }
  const total=f.partitions.reduce((a,b)=>a+b,0),occupied=resident+internal;
  steps.push(`Useful resident memory = ${admissions.join(' + ')} = ${resident} KiB.`,`Internal fragmentation = ${wastes.join(' + ')} = ${internal} KiB.`,`Unused partition capacity = ${total} − ${occupied} = ${total-occupied} KiB. This is free capacity, not internal fragmentation.`);
  rule=f.field==='internal'?'Count unused space only inside occupied partitions. Sum partition size minus job size for the admitted jobs.':'Sum only the admitted jobs\' useful sizes. Do not include their internal waste or free partitions.';
  correct=f.field==='internal'?`The admitted jobs leave ${wastes.join(' + ')} = ${internal} KiB inside their occupied partitions.`:`The admitted jobs contain ${admissions.join(' + ')} = ${resident} KiB of useful resident data.`;
  describe=v=>{
   if(f.field==='internal'&&same(v,resident))return `This is useful resident memory (${resident} KiB). The question asks for the unused interior of occupied partitions (${internal} KiB).`;
   if(f.field==='resident'&&same(v,internal))return `This is internal fragmentation (${internal} KiB), not useful resident data (${resident} KiB).`;
   if(same(v,total))return `This is the entire user-partition capacity (${total} KiB). It includes free capacity and internal waste, not just the requested quantity.`;
   if(same(v,f.jobs.reduce((a,b)=>a+b,0))&&f.field==='resident')return 'This totals every submitted job, including any blocked job. Only jobs admitted by the specified placement and queue rules count as resident.';
   return `The admitted job sizes are ${admissions.join(', ')} KiB, with partition-interior wastes ${wastes.join(', ')} KiB. ${f.field==='internal'?'Add the wastes':'Add the job sizes'} to get ${q.answer}; ${n(v)} KiB does not match that sum.`;
  };
 }
 if(f.type==='waste'){
  const pages=Math.ceil(f.size/f.pageSize),used=f.size%f.pageSize;
  rule='Allocate a whole final page. Tail waste equals allocated page capacity minus useful process bytes.';
  correct=`ceil(${f.size} ÷ ${f.pageSize}) = ${pages} pages. Tail waste = ${pages} × ${f.pageSize} − ${f.size} = ${q.answer}.`;
  describe=v=>same(v,used)?`This is the ${used} bytes used in the final page, not its unused capacity. Subtract it from ${f.pageSize} bytes.`:same(v,pages)?`This is the number of pages (${pages}), not the number of wasted bytes.`:same(v,f.pageSize)?`This is a whole page's capacity. The final page contains useful data, so not all ${f.pageSize} bytes are waste.`:'';
 }
 if(f.type==='bits'){
  const bits=Math.log2(f.pageSize);
  rule='An offset field with b bits represents 2^b byte positions. Solve b = log2(page size in bytes).';
  correct=`2^${bits} = ${f.pageSize}, so ${bits} bits encode offsets 0–${f.pageSize-1}.`;
  describe=v=>same(v,f.pageSize)?`This confuses ${f.pageSize} byte positions with the number of encoding bits. The required bit count is log2(${f.pageSize}) = ${bits}.`:`${n(v)} bits encode 2^${n(v)} = ${n(2**v)} positions. The page has exactly ${f.pageSize} byte positions, so use ${bits} bits.`;
 }
 if(f.type==='replacement'){
  const r=M.replacement(f.refs,f.frames,f.algorithm),count=f.refs.length;
  const policy={fifo:'FIFO retains load order on a hit.',lru:'LRU updates use recency on every reference, including hits.',opt:'Optimal replaces the page whose next future use is farthest away.'}[f.algorithm];
  rule=`${policy} Count every absent-page load as a fault, including loads into initially empty frames.`;
  correct=f.rate?`The trace has ${r.hits} hits and ${r.faults} faults in ${count} references. Hit percentage = ${r.hits} ÷ ${count} × 100 = ${q.answer}.`:`The trace has ${r.faults} faults and ${r.hits} hits. Check: ${r.faults} + ${r.hits} = ${count} references.`;
  steps=[q.steps[0],...r.steps.map((s,i)=>`Reference ${i+1}: page ${s.page}. ${s.hit?'Hit':'Fault'}. ${s.reason} Frames after access: [${s.frames.map(x=>x===null?'empty':x).join(', ')}]. Running totals: ${s.faults} faults, ${s.hits} hits.`),...q.steps.slice(-2)];
  describe=v=>{
   if(f.rate&&same(v,r.faults/count*100))return `This is the fault percentage (${r.faults} ÷ ${count} × 100), not the requested hit percentage (${r.hits} ÷ ${count} × 100).`;
   if(f.rate&&same(v,r.hits))return `This uses the hit count ${r.hits} as a percentage. Divide by ${count} references and multiply by 100.`;
   if(!f.rate&&same(v,r.hits))return `This is the hit count (${r.hits}), not the absent-page fault count (${r.faults}).`;
   if(!f.rate&&same(v,r.faults-f.frames))return `This excludes the first ${f.frames} loads into empty frames. Those absent-page loads also count as faults.`;
   if(!f.rate&&same(v,count))return `This treats every reference as a fault, but the trace has ${r.hits} resident-page hits.`;
   if(f.rate&&v===100)return `100% would require all ${count} references to hit. The initially empty frames cause faults, and this trace contains ${r.faults} faults.`;
   if(!f.rate&&v>count)return `This exceeds the ${count} references. Each reference contributes at most one page fault, and the trace gives ${r.faults}.`;
   return f.rate?`${n(v)}% of ${count} references would mean ${n(v*count/100)} hits. The trace has ${r.hits} hits, so its hit percentage is ${q.answer}.`:`The reference-by-reference trace contains ${r.faults} absent-page loads, not ${n(v)}. Include initial loads and apply ${f.algorithm.toUpperCase()}'s victim rule only when the frames are full.`;
  };
 }
 if(f.type==='disk'){
  const r=M.disk(f.refs,f.head,199,f.algorithm,f.direction,true);
  rule='Add the absolute distance of every traveled leg in the required service order. Include the stated endpoint and circular-return travel.';
  correct=`The route starts at track ${f.head}: ${[f.head,...r.steps.map(s=>s.to)].join(' → ')}. Total distance = ${r.steps.map(s=>s.distance).join(' + ')} = ${q.answer}.`;
  describe=v=>same(v,Math.abs(f.refs.at(-1)-f.head))?'This uses the direct displacement from the initial head to the final queued request. It omits the other traveled legs.':same(v,r.total/f.refs.length)?`This divides the total ${r.total} tracks by ${f.refs.length} requests. That is a mean per request, but the question asks for total movement.`:same(v,r.total-1)?`This is one track below the total. Movement uses |destination − origin| for each leg; do not subtract one for zero-based track labels.`:'';
 }
 if(f.type==='storage'){
  const payload=f.blockSize-f.pointerSize,entries=Math.floor(f.blockSize/f.pointerSize),contiguous=Math.ceil(f.fileSize/f.blockSize),bitmap=Math.ceil(f.blocks/8);
  const rules={linked:`Each linked block stores ${f.pointerSize} pointer bytes, leaving ${payload} data bytes. Round the file-size/payload quotient upward.`,contiguousWaste:'Contiguous blocks do not have embedded next pointers in this model. Round the required block count upward, then subtract the file bytes from that capacity.',indexCapacity:'First count the pointers that fit in one index block. Multiply that count by the number of data bytes in a data block.',bitmapBytes:'Use one bit per disk block. Divide the block count by 8 bits per byte and round upward.'};
  const equations={linked:`ceil(${f.fileSize} ÷ (${f.blockSize} − ${f.pointerSize})) = ${q.answer}`,contiguousWaste:`ceil(${f.fileSize} ÷ ${f.blockSize}) × ${f.blockSize} − ${f.fileSize} = ${q.answer}`,indexCapacity:`floor(${f.blockSize} ÷ ${f.pointerSize}) × ${f.blockSize} = ${q.answer}`,bitmapBytes:`ceil(${f.blocks} ÷ 8) = ${q.answer}`};
  rule=rules[f.field];correct=equations[f.field]+'.';
  describe=v=>{
   if(same(v,contiguous))return `This equals the contiguous data-block count (${contiguous}). The requested ${f.field==='linked'?'linked count must allow for the embedded pointer':f.field==='contiguousWaste'?'waste must be measured in bytes, not blocks':f.field==='indexCapacity'?'index capacity must be measured as entries × data-block bytes':'bitmap size depends on all disk blocks, not this file\'s block count'}.`;
   if(same(v,f.fileSize%f.blockSize))return `This is the file-size remainder (${f.fileSize%f.blockSize} bytes), which measures data in its partial final contiguous block. It is not the requested ${f.field==='contiguousWaste'?'unused final-block capacity':'storage quantity'}.`;
   if(same(v,bitmap)&&f.field!=='bitmapBytes')return `This is the disk free-space bitmap size (${bitmap} bytes). It is separate from this file's allocation calculation.`;
   if(same(v,entries))return `This equals the ${entries} pointer entries that fit in the index block. ${f.field==='indexCapacity'?'Multiply by the data-block size to get data bytes.':f.field==='linked'?`The linked file instead needs ceil(${f.fileSize} ÷ ${payload}) = ${q.answer}.`:'The question asks for a different storage quantity; do not substitute an index entry count.'}`;
   return '';
  };
 }
 if(f.type==='timing'){
  const revolution=60000/f.rpm,rotation=revolution/2,transfer=.04,access=4+rotation+transfer;
  rule=f.access?'Add the 4 ms seek, the mean half-revolution delay, and the 0.04 ms data transfer. Use one time unit throughout.':'Mean rotational latency is half a revolution for a uniformly random sector position. Do not include seek or transfer in that requested component.';
  correct=f.access?`Access = 4 + 30,000 ÷ ${f.rpm} + 0.04 = ${q.answer}.`:`Mean rotation = (60,000 ÷ ${f.rpm}) ÷ 2 = ${q.answer}.`;
  describe=v=>{
   if(same(v,revolution))return `This equals one full revolution (${n(revolution)} ms). A uniformly positioned sector has a half-revolution mean wait${f.access?', and total access also includes seek and transfer':''}.`;
   if(same(v,rotation)&&f.access)return `This is only the mean rotational delay (${n(rotation)} ms). Total access must also add 4 ms seek and 0.04 ms transfer.`;
   if(same(v,access)&&!f.access)return `This is the total modeled access time (${n(access)} ms). The question asks only for its rotational component.`;
   if(same(v,4+revolution))return 'This adds a full revolution to seek time and omits transfer. Use half a revolution for the mean rotational wait.';
   return '';
  };
 }
 assert(rule&&correct&&steps.length>=2,`Missing numerical teaching: ${q.id}`);
 for(const text of wrong){
  const detail=describe(parseFloat(text),text);
  assert(detail,`Add a specific reason for ${q.id}: ${text}`);
  reasons[text]=detail;
 }
 return {correctExplanation:`${rule} ${correct}`,feedbackSteps:steps,solutionRule:rule,wrong:reasons};
}
module.exports=function addFeedback(questions){
 const concepts=new Map();
 for(const line of fs.readFileSync(path.join(__dirname,'answer-reasons.txt'),'utf8').split(/\r?\n/)){
  if(!line.trim()||line.startsWith('#'))continue;
  const [id,...reasons]=line.split('|');assert.equal(reasons.length,3,id);assert(!concepts.has(id),id);concepts.set(id,reasons);
 }
 let used=0;
 for(const q of questions){
  const wrong=q.choices.filter(x=>x!==q.answer);let reasons;
  if(q.fixture){const computed=numerical(q);reasons=computed.wrong;delete computed.wrong;Object.assign(q,computed);}
  else{const rows=concepts.get(q.id);assert(rows,`Missing ${q.id}`);reasons=Object.fromEntries(wrong.map((x,i)=>[x,rows[i]]));used++;}
  q.choiceExplanations={[q.answer]:q.correctExplanation||q.explanation,...reasons};
  assert.deepEqual(Object.keys(q.choiceExplanations).sort(),[...q.choices].sort(),q.id);
  assert(Object.values(q.choiceExplanations).every(x=>x.length>=35),q.id);
 }
 assert.equal(used,concepts.size,'Remove unused concept explanations');
 return questions;
};
