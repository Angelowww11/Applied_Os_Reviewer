/* Fully solved source examples, independent of the quiz question bank. */
const M=require('../engine.js');
const n=x=>Number(x.toFixed(4)).toString();
const groups={};
const add=(lesson,value)=>(groups[lesson]??=[]).push(value);
const data=(arrival,priority=false)=>[5,3,8,6].map((burst,i)=>({id:'P'+(i+1),burst,arrival:arrival?i:0,priority:[1,2,1,3][i]}));
for(const [lesson,algorithm,staggered,page,title] of [
 ['fcfs','fcfs',false,40,'FCFS with all four arrivals at zero'],['fcfs','fcfs',true,41,'FCFS with arrivals at 0, 1, 2, and 3 ms'],
 ['sjf','sjf',false,43,'SJF with all four arrivals at zero'],['sjf','sjf',true,44,'SJF with staggered arrivals'],
 ['priority-np','priority',false,46,'Nonpreemptive priority with equal-priority FCFS ties'],['srtf','srtf',true,49,'SRTF with a shorter arrival at 1 ms'],
 ['priority-p','pp',true,51,'Preemptive priority with no forced equal-rank switch'],['round-robin','rr',true,53,'Round Robin with the source’s 3 ms quantum']
]){
 const input=data(staggered),r=M.cpu(input,algorithm,3,'low');
 add(lesson,{id:'source-cpu-'+algorithm+(staggered?'-staggered':'-zero'),pages:[page],title,
  description:'One CPU burst per process, no I/O, zero switch cost. Lower priority numbers rank higher where relevant. RR admits boundary arrivals before requeueing unfinished work.',
  input:{headers:['Process','Arrival (ms)','Burst (ms)',...(['priority','pp'].includes(algorithm)?['Priority']:[])],rows:input.map(p=>[p.id,p.arrival,p.burst,...(['priority','pp'].includes(algorithm)?[p.priority]:[])])},timeline:r.segments,
  steps:r.steps.map(s=>`${s.start}–${s.end} ms: ${s.id}. ${s.reason}`),
  table:{headers:['Process','First start','Completion','TAT = CT − AT','WT = TAT − BT','RT = start − AT'],rows:r.rows.map(p=>[p.id,p.first,p.completion,p.turnaround,p.waiting,p.response])},
  result:`Mean waiting = (${r.rows.map(p=>p.waiting).join(' + ')}) / 4 = ${n(r.avgWaiting)} ms. Mean turnaround = (${r.rows.map(p=>p.turnaround).join(' + ')}) / 4 = ${n(r.avgTurnaround)} ms. Mean response = ${n(r.avgResponse)} ms.`,
  fixture:{type:'cpu',input,algorithm,quantum:3,waiting:r.avgWaiting,turnaround:r.avgTurnaround}});
}
for(const policy of ['first','best']){
 const partitions=[8,6,4,4],jobs=[4,6,6,2],r=M.fixed(partitions,jobs,policy,true);
 add('fixed-fit',{id:'source-fixed-'+policy,pages:policy==='first'?[21,24,31]:[21,26,32],title:(policy==='first'?'First':'Best')+' fit with the source’s four fixed partitions',description:'The source’s 32 K total includes a 10 K OS region. User capacity is 22 K. Admission obeys strict FCFS; each job occupies one whole partition.',
  input:{headers:['User partition','Capacity (K)'],rows:partitions.map((v,i)=>[i+1,v])},
  steps:r.steps.map(s=>`Job ${s.job}: ${s.size} K. ${s.reason.replaceAll('units','K')}`),
  result:`Useful resident data = ${r.resident} K. Internal waste = ${r.internal} K. Free partition capacity = ${r.free} K. User-memory utilization = ${r.resident}/22 × 100 = ${n(r.utilization)}%.`,
  fixture:{type:'fixed',policy,resident:r.resident,internal:r.internal,free:r.free}});
}
for(const compact of [false,true]){
 const jobs=[{id:'J1',size:60,duration:10,arrival:0},{id:'J2',size:100,duration:5,arrival:0},{id:'J3',size:30,duration:20,arrival:0},{id:'J4',size:70,duration:8,arrival:0},{id:'J5',size:50,duration:15,arrival:0}];
 const r=M.dynamic(jobs,256,40,'first',compact,true);
 add('dynamic-memory',{id:'source-dynamic-'+compact,pages:compact?[40,41,42]:[34,35,36,37,38,39],title:compact?'The same memory workload with compaction':'Variable allocation without compaction',description:'All jobs arrive at time 0. Total memory is 256 K; the OS occupies 40 K. Each job’s residence duration runs concurrently with other resident jobs. Compaction, when enabled, has zero modeled time cost.',
  input:{headers:['Job','Size (K)','Residence duration (ms)'],rows:jobs.map(j=>[j.id,j.size,j.duration])},
  steps:r.steps.map(s=>`${s.time} ms: ${s.message} Free holes: ${s.segments.filter(v=>v.id===null).map(v=>`${v.start}–${v.start+v.size} (${v.size} K)`).join('; ')||'none'}.`),
  table:{headers:['Job','Start (ms)','Finish (ms)','Admission wait (ms)'],rows:r.rows.map(j=>[j.id,j.start,j.finish,j.waiting])},
  result:compact?'At 5 ms, compaction combines 30 K and 26 K into one 56 K hole. J5 can start at 5 and finish at 20 ms. Compaction, rather than best fit alone, enables this earlier admission.':'At 5 ms, separated 30 K and 26 K holes cannot hold J5’s 50 K request. J1’s departure at 10 ms permits admission. J5 finishes at 25 ms.',
  fixture:{type:'dynamic',compact,starts:r.rows.map(j=>j.start),finishes:r.rows.map(j=>j.finish),last:r.last}});
}
const refs=[7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1];
for(const [algorithm,lesson,pages] of [['fifo','fifo-pages',[24,25,26,27]],['lru','lru-pages',[32,33]],['opt','optimal-pages',[30,31]]]){
 const r=M.replacement(refs,3,algorithm);
 add(lesson,{id:'source-pages-'+algorithm,pages,title:algorithm.toUpperCase()+' with the source’s complete 20-reference trace',description:'Three initially empty frames. References: '+refs.join(', ')+'. Every absent-page load counts as a fault, including the first loads.',
  table:{headers:['Reference','Page','Result','Frames after access','Reason','Fault total'],rows:r.steps.map(s=>[s.index+1,s.page,s.hit?'Hit':'Fault',s.frames.map(p=>p===null?'empty':p).join(' | '),s.reason,s.faults])},
  result:`${r.faults} faults + ${r.hits} hits = 20 references. Fault rate = ${r.faults}/20 × 100 = ${r.faultRate}%. Hit rate = ${r.hits}/20 × 100 = ${r.hitRate}%.`,
  fixture:{type:'replacement',algorithm,faults:r.faults,hits:r.hits}});
}
const queue=[98,183,37,122,14,124,65,67];
for(const algorithm of ['fcfs','sstf','scan','cscan','look','clook']){
 const direction=algorithm==='scan'?'down':'up',r=M.disk(queue,53,199,algorithm,direction,true),pages={fcfs:[35,36,37],sstf:[38,39,40,41],scan:[42,43,44,45],cscan:[46,47,48],look:[49,50,51],clook:[52,53,54]}[algorithm];
 add('disk-'+algorithm,{id:'source-disk-'+algorithm,pages,title:({cscan:'C-SCAN',clook:'C-LOOK'}[algorithm]||algorithm.toUpperCase())+' with the original eight requests',description:'Tracks 0–199; initial head 53. Queue: '+queue.join(', ')+'. '+(['fcfs','sstf'].includes(algorithm)?'Use the policy’s queue/distance selection.':`Initial direction: ${direction}.`)+ ' Count circular return travel and stop after all pending requests are served.',
  table:{headers:['From','To','Leg distance (tracks)','Movement type','Running total'],rows:r.steps.map(s=>[s.from,s.to,s.distance,s.type,s.total])},
  steps:r.steps.map(s=>`${s.from} → ${s.to}: |${s.to} − ${s.from}| = ${s.distance} tracks. ${s.reason}`),
  result:`Route: ${[53,...r.steps.map(s=>s.to)].join(' → ')}. Total movement = ${r.steps.map(s=>s.distance).join(' + ')} = ${r.total} tracks.`,fixture:{type:'disk',algorithm,direction,total:r.total}});
}
add('passwords',{id:'source-password-model',pages:[18],title:'The uppercase password-space model, with mean and full search separated',description:'Hypothetical independent uppercase A–Z positions, repetition allowed. The target is uniform over the allowed strings. Trials do not repeat. The stated constant rates are 1 guess/s and 1,000,000 guesses/s, not measured current attack rates.',
 table:{headers:['Length L','Strings N = 26ᴸ','Mean guesses (N + 1)/2','Mean seconds at 1,000,000 guesses/s','Full-search seconds at that rate'],rows:[1,2,3,8,10].map(length=>{const count=26**length;return [length,String(count),String((count+1)/2),String((count+1)/2/1e6),String(count/1e6)];})},
 steps:['Three positions give 26 × 26 × 26 = 17,576 strings.','The mean rank is (17,576 + 1)/2 = 8,788.5 guesses under the uniform-target model.','At 1 guess/s, the mean duration is 8,788.5 seconds, about 2.44125 hours. At 1,000,000 guesses/s, it is 0.0087885 seconds.','The full search takes 17,576 guesses, about twice the mean. Do not label that full-space duration as the uniform-target average.','The source’s larger eight- and ten-character time entries resemble the full-space calculation. Real user choices, online limits, and password-verifier costs change the practical problem.'],
 result:'A string count, a target-distribution assumption, and a stated checking rate are all needed before calculating a modeled duration.',fixture:{type:'password',counts:[1,2,3,8,10].map(length=>26**length)}});
module.exports={groups};
