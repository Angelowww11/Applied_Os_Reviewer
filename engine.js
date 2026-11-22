/* Deterministic classroom algorithms. No network or application state. */
((root,factory)=>{const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.OSMath=api;})(typeof globalThis!=='undefined'?globalThis:this,()=>{
  'use strict';
  const sum=a=>a.reduce((s,v)=>s+v,0);
  function integer(v,name,min=0,max=1000000000){const n=Number(v);if(!Number.isSafeInteger(n)||n<min||n>max)throw Error(`${name} must be a whole number from ${min} to ${max}.`);return n;}
  function numbers(text,name,maxCount=100){const a=String(text).trim().split(/[\s,;]+/).filter(Boolean).map((v,i)=>integer(v,`${name} item ${i+1}`,0));if(!a.length||a.length>maxCount)throw Error(`Enter 1–${maxCount} values for ${name}.`);return a;}
  function processes(text){const rows=String(text).trim().split(/\n/).filter(x=>x.trim());if(!rows.length||rows.length>20)throw Error('Enter 1–20 process rows.');const seen=new Set();return rows.map((line,i)=>{const a=line.trim().split(/\s*,\s*|\s+/);if(a.length<3||a.length>4)throw Error(`Row ${i+1}: use name, arrival, burst, priority.`);const id=a[0];if(!/^[a-zA-Z][a-zA-Z0-9_-]{0,11}$/.test(id)||seen.has(id))throw Error('Process names must be unique, start with a letter, and contain at most 12 letters, digits, _ or -.');seen.add(id);return {id,arrival:integer(a[1],'Arrival',0,10000),burst:integer(a[2],'Burst',1,10000),priority:integer(a[3]??1,'Priority',0,10000),index:i};});}
  function cpu(input,algorithm='fcfs',quantum=3,priorityOrder='low'){
    if(!['fcfs','sjf','srtf','priority','pp','rr'].includes(algorithm))throw Error('Choose a supported CPU scheduling algorithm.');
    if(!['low','high'].includes(priorityOrder))throw Error('Choose the priority-number convention.');
    const list=(typeof input==='string'?processes(input):input.map((p,i)=>({...p,index:i}))).map(p=>({...p,remaining:p.burst,first:null,completion:null}));
    if(!list.length)throw Error('At least one process is required.');
    list.forEach(p=>{integer(p.arrival,'Arrival',0,10000);integer(p.burst,'Burst',1,10000);integer(p.priority,'Priority',0,10000);});
    quantum=integer(quantum,'Quantum',1,10000);
    const sorted=[...list].sort((a,b)=>a.arrival-b.arrival||a.index-b.index),segments=[],steps=[];let t=0,complete=0,pos=0,current=null,roundQueue=[];
    const enqueue=()=>{while(pos<sorted.length&&sorted[pos].arrival<=t){roundQueue.push(sorted[pos++]);}};
    function segment(p,duration,ready,reason){const start=t;if(p.first===null)p.first=t;p.remaining-=duration;t+=duration;segments.push({id:p.id,start,end:t});steps.push({start,end:t,id:p.id,ready:ready.map(x=>({id:x.id,remaining:x.remaining+(x===p?duration:0),priority:x.priority,arrival:x.arrival})),remaining:p.remaining,reason});if(p.remaining===0){p.completion=t;complete++;}}
    while(complete<list.length){
      if(steps.length>10000)throw Error('This input creates too many steps. Increase the quantum or use smaller bursts.');
      if(algorithm==='rr'){
        enqueue();
        if(!roundQueue.length){const next=sorted[pos].arrival;segments.push({id:'Idle',start:t,end:next});steps.push({start:t,end:next,id:'Idle',ready:[],reason:'No process has arrived and remained ready. Advance to the next arrival.'});t=next;enqueue();}
        const p=roundQueue.shift(),ready=[p,...roundQueue],duration=Math.min(quantum,p.remaining);
        segment(p,duration,ready,`Use the queue front ${p.id} for min(quantum ${quantum}, remaining ${p.remaining}) = ${duration}. Arrivals at this slice boundary join before an unfinished process is requeued.`);
        enqueue();if(p.remaining>0)roundQueue.push(p);continue;
      }
      let ready=list.filter(p=>p.arrival<=t&&p.remaining>0);
      if(!ready.length){const next=Math.min(...list.filter(p=>p.remaining>0).map(p=>p.arrival));segments.push({id:'Idle',start:t,end:next});steps.push({start:t,end:next,id:'Idle',ready:[],reason:'The CPU waits because no process is ready. Do not run a future arrival early.'});t=next;current=null;continue;}
      const preempt=algorithm==='srtf'||algorithm==='pp';
      const key=p=>algorithm==='sjf'||algorithm==='srtf'?p.remaining:algorithm==='priority'||algorithm==='pp'?(priorityOrder==='low'?p.priority:-p.priority):p.arrival;
      ready.sort((a,b)=>key(a)-key(b)||(preempt&&a===current?-1:preempt&&b===current?1:0)||a.arrival-b.arrival||a.index-b.index);
      const p=ready[0],nextArrival=Math.min(Infinity,...list.filter(x=>x.remaining>0&&x.arrival>t).map(x=>x.arrival));
      const duration=preempt?Math.min(p.remaining,nextArrival-t):p.remaining;
      const rule=algorithm==='fcfs'?'earliest arrival among ready processes':algorithm==='sjf'?'shortest burst among processes already ready':algorithm==='srtf'?'shortest remaining time; reassess at each arrival':`${priorityOrder==='low'?'smallest':'largest'} priority number among ready processes${preempt?'; reassess at each arrival':''}`;
      segment(p,duration,ready,`Choose ${p.id}: ${rule}. ${preempt?'Equal ranking keeps the current process; otherwise ties use arrival then input order.':'Ties use arrival then input order. This run is not interrupted by a later arrival.'}`);current=p.remaining>0?p:null;
    }
    const rows=list.map(p=>({...p,turnaround:p.completion-p.arrival,waiting:p.completion-p.arrival-p.burst,response:p.first-p.arrival}));
    const busy=sum(list.map(p=>p.burst));
    return {algorithm,segments,steps,rows,finish:t,busy,utilization:busy/t*100,throughput:list.length/t,avgWaiting:sum(rows.map(p=>p.waiting))/rows.length,avgTurnaround:sum(rows.map(p=>p.turnaround))/rows.length,avgResponse:sum(rows.map(p=>p.response))/rows.length};
  }
  function replacement(refs,frameCount=3,algorithm='fifo'){
    refs=typeof refs==='string'?numbers(refs,'Reference string',60):[...refs];frameCount=integer(frameCount,'Frames',1,8);
    if(!['fifo','lru','opt'].includes(algorithm))throw Error('Choose FIFO, LRU, or Optimal.');
    refs.forEach(v=>integer(v,'Page number',0,999));if(!refs.length||refs.length>60)throw Error('Use 1–60 references.');
    const frames=Array(frameCount).fill(null),loaded=Array(frameCount).fill(-1),last=Array(frameCount).fill(-1),steps=[];let faults=0,hits=0;
    refs.forEach((page,index)=>{
      const before=[...frames];let slot=frames.indexOf(page),victim=null,reason;
      if(slot>=0){hits++;reason=`Page ${page} is already in frame slot ${slot+1}: a hit. ${algorithm==='fifo'?'FIFO load order does not change on a hit.':'Update its most recent use.'}`;}
      else{
        faults++;slot=frames.indexOf(null);
        if(slot>=0)reason=`Page ${page} is absent, so count a fault even though an empty frame is available. Fill slot ${slot+1}.`;
        else{
          const ranks=frames.map((p,i)=>algorithm==='fifo'?loaded[i]:algorithm==='lru'?last[i]:(()=>{const next=refs.indexOf(p,index+1);return next<0?Infinity:next;})());
          const wanted=algorithm==='opt'?Math.max(...ranks):Math.min(...ranks);slot=ranks.indexOf(wanted);victim=frames[slot];
          reason=algorithm==='fifo'?`Fault: evict ${victim}, loaded earliest at reference ${loaded[slot]+1}. A recent hit does not save it under FIFO.`:algorithm==='lru'?`Fault: evict ${victim}, whose last use was reference ${last[slot]+1}, the oldest recent-use time.`:`Fault: evict ${victim}; ${wanted===Infinity?'it is not used again':'its next use is reference '+(wanted+1)+', farthest into the future'}. Future-use ties choose the first frame slot.`;
        }
        frames[slot]=page;loaded[slot]=index;
      }
      last[slot]=index;steps.push({index,page,before,frames:[...frames],slot,victim,hit:before.includes(page),faults,hits,reason});
    });
    return {refs,frameCount,algorithm,steps,faults,hits,faultRate:faults/refs.length*100,hitRate:hits/refs.length*100};
  }
  function disk(refs,head=53,maxTrack=199,algorithm='fcfs',direction='up',countWrap=true){
    refs=typeof refs==='string'?numbers(refs,'Disk requests',50):[...refs];maxTrack=integer(maxTrack,'Maximum track',1,100000);head=integer(head,'Initial head',0,maxTrack);refs.forEach(v=>integer(v,'Request track',0,maxTrack));
    if(!refs.length||refs.length>50)throw Error('Use 1–50 disk requests.');if(!['fcfs','sstf','scan','cscan','look','clook'].includes(algorithm))throw Error('Choose a supported disk algorithm.');if(!['up','down'].includes(direction))throw Error('Choose up or down.');
    let position=head,total=0;const steps=[],path=[head];
    function move(to,type='service',reason=''){
      const distance=Math.abs(to-position),counted=type==='wrap'&&!countWrap?0:distance;total+=counted;steps.push({from:position,to,distance,counted,total,type,reason});path.push(to);position=to;
    }
    if(algorithm==='fcfs')refs.forEach(to=>move(to,'service','Serve the next request in its original queue order.'));
    else if(algorithm==='sstf'){
      const remaining=refs.map((v,i)=>({v,i}));while(remaining.length){remaining.sort((a,b)=>Math.abs(a.v-position)-Math.abs(b.v-position)||a.i-b.i);move(remaining.shift().v,'service','Choose the nearest outstanding request. Equal distances use the original queue order.');}
    }else{
      refs.filter(v=>v===head).forEach(v=>move(v,'service','This request is already under the head: zero movement.'));
      const low=refs.filter(v=>v<head).sort((a,b)=>a-b),high=refs.filter(v=>v>head).sort((a,b)=>a-b);
      const forward=direction==='up'?high:[...low].reverse();let backward=direction==='up'?[...low].reverse():high;
      forward.forEach(v=>move(v,'service',`Serve a request while moving ${direction}.`));
      if(backward.length){
        if(algorithm==='scan'||algorithm==='cscan'){
          const end=direction==='up'?maxTrack:0;if(position!==end)move(end,'endpoint','SCAN-family sweep reaches the physical end before changing sweep direction.');
        }
        if(algorithm==='cscan'){
          move(direction==='up'?0:maxTrack,'wrap',`Circular repositioning: do not service requests during the return jump. Its movement is ${countWrap?'included':'excluded'} by the selected convention.`);
          backward=direction==='up'?low:[...high].reverse();
        }else if(algorithm==='clook'){
          backward=direction==='up'?low:[...high].reverse();const to=backward.shift();move(to,'wrap',`Jump to the farthest pending request on the other side. This target is serviced; intervening requests are not. The jump is ${countWrap?'included':'excluded'} in the movement total.`);
        }
        backward.forEach(v=>move(v,'service',algorithm==='look'||algorithm==='scan'?'Reverse and serve requests on the way back.':'Continue in the original sweep direction after the circular jump.'));
      }
    }
    return {refs,head,maxTrack,algorithm,direction,countWrap,steps,path,total,average:total/refs.length};
  }
  function paging({address=13,pageSize=4,processSize=16,memorySize=32,table=[5,6,1,2]}){
    address=integer(address,'Logical address');pageSize=integer(pageSize,'Page size',1,2**24);processSize=integer(processSize,'Process size',1,2**30);memorySize=integer(memorySize,'Physical memory',1,2**30);
    if(!Number.isInteger(Math.log2(pageSize)))throw Error('Use a power-of-two page size for this binary address model.');
    if(memorySize%pageSize!==0)throw Error('Physical memory must contain an exact number of frames in this model.');
    if(address>=processSize)throw Error(`Logical address must be below process size ${processSize}; addresses start at 0.`);
    const pages=Math.ceil(processSize/pageSize),frames=memorySize/pageSize,page=Math.floor(address/pageSize),offset=address%pageSize;
    if(frames<1)throw Error('Physical memory must hold at least one frame.');
    table=typeof table==='string'?table.trim().split(/[\s,;]+/).filter(Boolean).map(v=>/^[-ix]$/i.test(v)?null:integer(v,'Frame entry',0,frames-1)):table;
    table.forEach(v=>{if(v!==null)integer(v,'Frame entry',0,frames-1);});
    if(page>=table.length)throw Error(`The page table needs an entry for page ${page}. Supply at least ${page+1} entries.`);
    const frame=table[page],physical=frame===null?null:frame*pageSize+offset;
    return {address,pageSize,processSize,memorySize,pages,frames,page,offset,frame,physical,table,fault:frame===null,allocated:pages*pageSize,waste:pages*pageSize-processSize,offsetBits:Math.log2(pageSize),pageBits:Math.ceil(Math.log2(pages)),frameBits:Math.ceil(Math.log2(frames))};
  }
  function segment(base,limit,offset){base=integer(base,'Base');limit=integer(limit,'Limit',1);offset=integer(offset,'Offset');return {base,limit,offset,valid:offset<limit,physical:offset<limit?base+offset:null,last:base+limit-1};}
  function fixed(partitions,jobs,policy='first',strict=true){
    partitions=typeof partitions==='string'?numbers(partitions,'Partitions',20):[...partitions];jobs=typeof jobs==='string'?numbers(jobs,'Jobs',20):[...jobs];
    if(!['first','best','worst'].includes(policy))throw Error('Choose first, best, or worst fit.');
    [...partitions,...jobs].forEach(v=>integer(v,'Size',1,100000));const used=Array(partitions.length).fill(null),steps=[];let blocked=false;
    jobs.forEach((size,index)=>{
      let options=partitions.map((capacity,i)=>({capacity,i})).filter(p=>used[p.i]===null&&p.capacity>=size);
      if(strict&&blocked)options=[];
      if(policy==='best')options.sort((a,b)=>a.capacity-b.capacity||a.i-b.i);if(policy==='worst')options.sort((a,b)=>b.capacity-a.capacity||a.i-b.i);
      const chosen=options[0];if(chosen)used[chosen.i]={job:index+1,size,waste:chosen.capacity-size};else if(strict)blocked=true;
      steps.push({job:index+1,size,partition:chosen?chosen.i+1:null,internal:chosen?chosen.capacity-size:0,used:used.map(x=>x?{...x}:null),reason:chosen?`Job ${index+1} fits partition ${chosen.i+1} (${chosen.capacity}). ${chosen.capacity} − ${size} = ${chosen.capacity-size} units remain inside the occupied partition.`:strict&&jobs.slice(0,index).some((_,j)=>steps[j]?.partition===null)?'Strict queue order: an earlier waiting job blocks this job, even if it could fit.':'No currently free partition is large enough. This job waits.'});
    });
    const resident=sum(used.filter(Boolean).map(p=>p.size)),internal=sum(used.filter(Boolean).map(p=>p.waste)),free=sum(partitions.filter((_,i)=>used[i]===null)),capacity=sum(partitions);
    return {partitions,jobs,policy,strict,used,steps,resident,internal,free,capacity,utilization:resident/capacity*100,admitted:used.filter(Boolean).length};
  }
  function dynamic(jobs,total=256,os=40,policy='first',compact=false,strict=true){
    total=integer(total,'Total memory',1,100000);os=integer(os,'OS memory',0,total-1);if(!['first','best','worst'].includes(policy))throw Error('Choose a fit policy.');
    if(typeof jobs==='string')jobs=jobs.trim().split(/\n/).filter(x=>x.trim()).map((line,i)=>{const a=line.trim().split(/[\s,]+/);if(a.length<2||a.length>3)throw Error(`Job ${i+1}: use size, duration, arrival (arrival may be omitted).`);return {id:'J'+(i+1),size:integer(a[0],'Job size',1,total),duration:integer(a[1],'Job duration',1,10000),arrival:integer(a[2]??0,'Job arrival',0,10000)};});
    if(!jobs.length||jobs.length>15)throw Error('Use 1–15 memory jobs.');
    const rows=jobs.map((j,index)=>({...j,index,start:null,finish:null})),steps=[];let segments=[{start:0,size:os,id:'OS'},{start:os,size:total-os,id:null}].filter(s=>s.size),t=0;
    function merge(){for(let i=0;i<segments.length-1;i++)if(segments[i].id===null&&segments[i+1].id===null){segments[i].size+=segments[i+1].size;segments.splice(i+1,1);i--;}}
    function snapshot(message){steps.push({time:t,message,segments:segments.map(s=>({...s})),waiting:rows.filter(j=>j.arrival<=t&&j.start===null).map(j=>j.id),free:sum(segments.filter(s=>s.id===null).map(s=>s.size))});}
    snapshot('Initial map: reserve OS memory; the rest is one free hole.');
    for(let guard=0;guard<200&&rows.some(j=>j.finish===null||j.finish>t);guard++){
      const completed=rows.filter(j=>j.finish===t&&segments.some(s=>s.id===j.id));
      completed.forEach(j=>{segments.forEach(s=>{if(s.id===j.id)s.id=null;});});if(completed.length){merge();snapshot(`${completed.map(j=>j.id).join(', ')} finish; release their blocks and merge adjacent holes.`);}
      const waiting=rows.filter(j=>j.arrival<=t&&j.start===null).sort((a,b)=>a.arrival-b.arrival||a.index-b.index);
      for(const j of waiting){
        let holes=segments.map((s,i)=>({...s,i})).filter(s=>s.id===null&&s.size>=j.size);
        if(!holes.length&&compact&&sum(segments.filter(s=>s.id===null).map(s=>s.size))>=j.size){
          let cursor=0;segments=segments.filter(s=>s.id!==null).map(s=>{const next={...s,start:cursor};cursor+=s.size;return next;});if(cursor<total)segments.push({start:cursor,size:total-cursor,id:null});snapshot(`Compact movable allocated blocks: combine scattered free space before admitting ${j.id}. No bytes are created.`);holes=segments.map((s,i)=>({...s,i})).filter(s=>s.id===null&&s.size>=j.size);
        }
        if(policy==='best')holes.sort((a,b)=>a.size-b.size||a.start-b.start);if(policy==='worst')holes.sort((a,b)=>b.size-a.size||a.start-b.start);
        const hole=holes[0];if(!hole){snapshot(`${j.id} needs ${j.size}, but no single hole fits.${strict?' Later jobs remain behind it.':''}`);if(strict)break;continue;}
        j.start=t;j.finish=t+j.duration;const pieces=[{start:hole.start,size:j.size,id:j.id}];if(hole.size>j.size)pieces.push({start:hole.start+j.size,size:hole.size-j.size,id:null});segments.splice(hole.i,1,...pieces);snapshot(`Admit ${j.id} at address ${hole.start}; ${j.size} units allocated exactly. Finish = ${t} + ${j.duration} = ${j.finish}.`);
      }
      const events=[...rows.filter(j=>j.start!==null&&j.finish>t).map(j=>j.finish),...rows.filter(j=>j.start===null&&j.arrival>t).map(j=>j.arrival)];
      if(!events.length)break;t=Math.min(...events);
    }
    const finalReleases=segments.filter(s=>s.id!==null&&s.id!=='OS'&&rows.some(j=>j.id===s.id&&j.finish<=t));
    if(finalReleases.length){finalReleases.forEach(s=>s.id=null);merge();snapshot('Final running jobs finish; release their blocks and merge adjacent holes.');}
    const complete=rows.filter(j=>j.start!==null),last=Math.max(0,...complete.map(j=>j.finish));
    return {rows:rows.map(j=>({...j,waiting:j.start===null?null:j.start-j.arrival})),steps,total,os,policy,compact,strict,last,unallocated:rows.filter(j=>j.start===null).map(j=>j.id)};
  }
  function storage({fileSize=10240,blockSize=512,pointerSize=4,blocks=1024,rpm=7200,seek=5,transferBytes=4096,rateMB=100}){
    fileSize=integer(fileSize,'File size',1,2**40);blockSize=integer(blockSize,'Block size',2,2**24);pointerSize=integer(pointerSize,'Pointer bytes',1,blockSize-1);blocks=integer(blocks,'Disk blocks',1,2**40);rpm=integer(rpm,'RPM',1,100000);
    seek=Number(seek);rateMB=Number(rateMB);transferBytes=integer(transferBytes,'Transfer bytes',1,2**30);if(!Number.isFinite(seek)||seek<0||!Number.isFinite(rateMB)||rateMB<=0)throw Error('Seek must be nonnegative and transfer rate must be positive.');
    const contiguous=Math.ceil(fileSize/blockSize),payload=blockSize-pointerSize,linked=Math.ceil(fileSize/payload),entries=Math.floor(blockSize/pointerSize),revolution=60000/rpm,rotation=revolution/2,transfer=transferBytes/(rateMB*1000000)*1000;
    return {fileSize,blockSize,pointerSize,blocks,payload,contiguous,contiguousWaste:contiguous*blockSize-fileSize,linked,linkedPointers:linked*pointerSize,linkedUnused:linked*payload-fileSize,linkedAllocated:linked*blockSize,pointerPercent:pointerSize/blockSize*100,indexEntries:entries,indexCapacity:entries*blockSize,indexFits:contiguous<=entries,indexTotal:contiguous+1,bitmapBytes:Math.ceil(blocks/8),revolution,rotation,transfer,access:seek+rotation+transfer,rpm,seek,transferBytes,rateMB};
  }
  return {integer,numbers,processes,cpu,replacement,disk,paging,segment,fixed,dynamic,storage};
});
