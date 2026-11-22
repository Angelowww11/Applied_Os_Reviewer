const assert=require('node:assert/strict');
const M=require('../engine.js');
let count=0;function near(a,b,label){assert.ok(Math.abs(a-b)<1e-8,label+`: ${a} != ${b}`);count++;}
const p='P1,0,5,1\nP2,1,3,2\nP3,2,8,1\nP4,3,6,3';
near(M.cpu(p,'fcfs').avgWaiting,5.75,'Module 2 FCFS');near(M.cpu(p,'fcfs').avgTurnaround,11.25,'FCFS turnaround');
near(M.cpu(p,'sjf').avgWaiting,5.25,'Module 2 SJF');near(M.cpu(p,'srtf').avgWaiting,5,'Module 2 SRTF');
near(M.cpu(p,'rr',3).avgWaiting,8.5,'Module 2 RR boundary convention');near(M.cpu(p,'rr',3).avgTurnaround,14,'RR turnaround');
near(M.cpu(p,'pp').avgWaiting,7,'Module 2 preemptive priority');
const all='P1,0,5,1\nP2,0,3,2\nP3,0,8,1\nP4,0,6,3';
near(M.cpu(all,'fcfs').avgWaiting,7.25,'Simultaneous FCFS');near(M.cpu(all,'sjf').avgWaiting,6.25,'Simultaneous SJF');near(M.cpu(all,'priority').avgWaiting,8.5,'Nonpreemptive priority');
const idle=M.cpu('A,3,2,1\nB,8,1,1','srtf');near(idle.rows[1].completion,9,'Idle intervals');near(idle.utilization,100/3,'Idle utilization');
for(const alg of ['fcfs','sjf','srtf','priority','pp','rr']){
 const r=M.cpu(p,alg);near(r.segments.filter(s=>s.id!=='Idle').reduce((s,x)=>s+x.end-x.start,0),22,alg+' CPU burst conservation');
 r.rows.forEach(row=>{assert.ok(row.waiting>=0&&row.response>=0);near(row.turnaround,row.waiting+row.burst,alg+' TAT identity');});
}
const refs='7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1';
near(M.replacement(refs,3,'fifo').faults,15,'Module 4 FIFO');near(M.replacement(refs,3,'opt').faults,9,'Module 4 OPT');near(M.replacement(refs,3,'lru').faults,12,'Module 4 LRU');
const anomaly='1 2 3 4 1 2 5 1 2 3 4 5';near(M.replacement(anomaly,3).faults,9,'Belady 3 frames');near(M.replacement(anomaly,4).faults,10,'Belady 4 frames');
near(M.replacement('0 0 0',1,'fifo').faults,1,'Page 0 is a valid page; hits remain hits');
const d='98 183 37 122 14 124 65 67';
for(const [alg,dir,total] of [['fcfs','up',640],['sstf','up',236],['scan','down',236],['look','up',299],['cscan','up',382],['clook','up',322]])near(M.disk(d,53,199,alg,dir).total,total,'Module 5 '+alg);
near(M.disk('53 53',53,199,'look').total,0,'Duplicate requests at head');near(M.disk('10',50,199,'cscan','up',false).total,159,'Circular wrap excluded but endpoint reached');
const pg=M.paging({address:13,pageSize:4,processSize:16,memorySize:32,table:[5,6,1,2]});near(pg.physical,9,'Module 3 paging address');near(pg.offset,1,'Page remainder');near(pg.page,3,'Page quotient');
near(M.paging({address:0,pageSize:2048,processSize:72766,memorySize:131072,table:[0]}).waste,962,'Module 3 final-page waste');
near(M.segment(3200,1100,852).physical,4052,'Module 3 segment');assert.equal(M.segment(1400,1000,1000).valid,false);
const f=M.fixed('8 6 4 4','4 6 6 2','first',true),b=M.fixed('8 6 4 4','4 6 6 2','best',true);
near(f.resident,10,'Fixed first-fit resident');near(f.internal,4,'Fixed first-fit internal');near(f.free,8,'Fixed first-fit free');near(b.resident,18,'Fixed best-fit resident');near(b.internal,4,'Fixed best-fit internal');
const jobs='60 10\n100 5\n30 20\n70 8\n50 15';
const dyn=M.dynamic(jobs),comp=M.dynamic(jobs,256,40,'first',true);
near(dyn.last,25,'MVT no compaction finish');near(comp.last,20,'MRVT with compaction finish');near(dyn.rows[4].start,10,'MVT last job start');near(comp.rows[4].start,5,'MRVT last job start');
for(const snap of [...dyn.steps,...comp.steps])near(snap.segments.reduce((s,x)=>s+x.size,0),256,'Memory conservation');
const st=M.storage({});near(st.linked,21,'Linked usable payload');near(st.indexEntries,128,'Single-level index capacity');near(st.pointerPercent,.78125,'Pointer overhead');near(st.bitmapBytes,128,'Bitmap size');
assert.throws(()=>M.cpu('A,0,2,1','rr',0));assert.throws(()=>M.paging({address:16}));assert.throws(()=>M.disk('200',53,199));
console.log(`${count} numerical checks plus invalid-input checks passed.`);
