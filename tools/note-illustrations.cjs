/* Accessible, static diagrams. Numerical plots use the same stated source cases. */
const M=require('../engine.js');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const refs=[7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1];
const anomalyRefs=[1,2,3,4,1,2,5,1,2,3,4,5];
const faultData=['fifo','opt','lru'].map(algorithm=>({algorithm,faults:M.replacement(refs,3,algorithm).faults}));
const anomalyData=Array.from({length:6},(_,i)=>({frames:i+1,faults:M.replacement(anomalyRefs,i+1,'fifo').faults}));
const palette=['var(--accent-soft)','var(--mint)','var(--peach)','var(--purple)'];
function figure(title,body,caption,id=''){
 return `<figure class="note-illustration"${id?` id="${esc(id)}"`:''}><p class="note-figure-title">${esc(title)}</p>${body}<figcaption>${esc(caption)}</figcaption></figure>`;
}
function flow(title,nodes,caption,id){
 return figure(title,`<ol class="note-flow">${nodes.map(([term,meaning])=>`<li><strong>${esc(term)}</strong><span>${esc(meaning)}</span></li>`).join('')}</ol>`,caption,id);
}
function svg(title,description,body,width=640,height=280){
 return `<div class="note-diagram-scroll" tabindex="0" role="region" aria-label="${esc(title)}"><svg class="note-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title><desc>${esc(description)}</desc>${body}</svg></div>`;
}
function text(x,y,value,cls='',anchor='start'){return `<text x="${x}" y="${y}" text-anchor="${anchor}"${cls?` class="${cls}"`:''}>${esc(value)}</text>`;}
function rect(x,y,width,height,fill='var(--surface-2)'){return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="5" fill="${fill}" stroke="var(--line)"/>`;}
function processStates(){
 const boxes=[['New',10,80],['Ready',210,80],['Running',440,80],['Terminated',650,80],['Waiting',330,250]];
 let body='<defs><marker id="state-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>';
 const path=(d,label,x,y)=>`<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#state-arrow)"/>`+text(x,y,label,'note-axis','middle');
 body+=path('M130 105H210','admit',170,94)+path('M330 105H440','dispatch',385,94)+path('M560 105H650','exit',605,94);
 body+=path('M465 80Q380 5 295 80','preempt',380,32);
 body+=path('M500 130V220H415V250','I/O wait',530,211);
 body+=path('M330 275H270V130','I/O complete',200,210);
 for(const [label,x,y]of boxes)body+=rect(x,y,120,50,label==='Running'?'var(--accent-soft)':'var(--surface-2)')+text(x+60,y+30,label,'note-bold','middle');
 return svg('Five process states','New becomes Ready on admission. Dispatch gives Ready the CPU. Preemption returns Running to Ready. I/O wait moves Running to Waiting. I/O completion returns Waiting to Ready. Exit moves Running to Terminated.',body,800,330);
}
function memoryBars(compact=false){
 const rows=compact?[
  ['Before compaction',[['OS',40,'os'],['J1',60],['J4',70],['Free',30,'free'],['J3',30],['Free',26,'free']]],
  ['After compaction',[['OS',40,'os'],['J1',60],['J4',70],['J3',30],['Free',56,'free']]],
  ['Admit the 50 K job',[['OS',40,'os'],['J1',60],['J4',70],['J3',30],['J5',50],['Free',6,'free']]]
 ]:[
  ['First fit',[['J1',4],['Waste',4,'waste'],['J2',6],['Free',4,'free'],['Free',4,'free']]],
  ['Best fit',[['J3',6],['Waste',2,'waste'],['J2',6],['J1',4],['J4',2],['Waste',2,'waste']]]
 ];
 const capacity=compact?256:22;let body='';
 for(const [i,[label,segments]]of rows.entries()){
  const y=38+i*100;body+=text(18,y,label,'note-bold');let x=18;
  for(const [name,size,kind]of segments){const width=size/capacity*604;
   body+=rect(x,y+15,width,45,kind==='free'?'var(--surface-2)':kind==='waste'?'var(--warning-bg)':kind==='os'?'var(--purple)':'var(--accent-soft)');
   if(width>=48)body+=text(x+width/2,y+35,name,'note-axis','middle')+text(x+width/2,y+52,size+' K','note-axis','middle');
   else body+=text(x+width/2,y+78,size+' K','note-axis','middle');
   x+=width;
  }
 }
 return svg(compact?'Compaction creates one large hole':'The source’s fixed-partition placement',compact?'At time 5 ms, separated holes of 30 K and 26 K become one 56 K hole after compaction. A 50 K job then fits.':'First fit holds J1 and J2 with 4 K internal waste and 8 K free capacity. Best fit holds all four jobs with 4 K internal waste.',body,640,compact?335:235);
}
function faults(){
 let body='';const x0=100,scale=29;
 for(let i=0;i<faultData.length;i++){
  const d=faultData[i],y=32+i*66;body+=text(18,y+26,{fifo:'FIFO',opt:'Optimal',lru:'LRU'}[d.algorithm],'note-bold');
  body+=rect(x0,y,d.faults*scale,37,palette[i])+text(x0+d.faults*scale+12,y+25,d.faults+' faults','note-bold');
 }
 body+=text(100,252,'0')+text(100+5*scale,252,'5')+text(100+10*scale,252,'10')+text(100+15*scale,252,'15');
 body+='<path d="M100 232H550" stroke="currentColor"/>'+text(322,274,'Page faults; lower is fewer loads','note-axis','middle');
 return svg('Page faults for the same 20 references and three frames','FIFO has 15 faults. Optimal has 9. LRU has 12. All algorithms start with three empty frames.',body,640,292);
}
function anomaly(){
 const x=n=>60+(n-1)*105,y=n=>240-n*15;let body='';
 for(const tick of [0,3,6,9,12])body+=`<path d="M60 ${y(tick)}H585" stroke="var(--line)"/>`+text(44,y(tick)+4,tick,'note-axis','end');
 body+=`<path d="M60 30V240H595" fill="none" stroke="currentColor"/>`;
 body+=`<polyline points="${anomalyData.map(d=>`${x(d.frames)},${y(d.faults)}`).join(' ')}" fill="none" stroke="var(--accent)" stroke-width="3"/>`;
 for(const d of anomalyData)body+=`<circle cx="${x(d.frames)}" cy="${y(d.faults)}" r="5" fill="var(--accent)"/>`+text(x(d.frames),y(d.faults)-12,d.faults,'note-bold','middle')+text(x(d.frames),262,d.frames,'note-axis','middle');
 body+=text(60,19,'Faults','note-axis')+text(320,287,'Available frames','note-axis','middle');
 return svg('FIFO: more frames can cause more faults','With the stated 12-reference string, frame counts 1, 2, 3, 4, 5, 6 give fault counts 12, 12, 9, 10, 5, 5. The increase from 9 to 10 is Belady’s anomaly.',body,640,305);
}
const renderers={
 'os-purpose':id=>flow('The computer’s service layers', [['Users','Give tasks'],['Applications','Request OS services'],['Operating system','Coordinates and protects resources'],['Hardware','CPU, memory, and I/O']], 'Read from the user’s task to the hardware work. The OS mediates access to shared resources.',id),
 'interrupts':id=>flow('An I/O completion interrupt',[['Request','A process requests I/O'],['Device','The controller performs it'],['Interrupt','Completion signals the CPU'],['Handler','The OS records completion'],['Ready','The waiting process can run again']], 'The process becomes ready after completion. It still needs CPU scheduling before it runs.',id),
 'process-memory':id=>flow('A process’s memory regions',[['Text','Executable instructions'],['Data','Global and static data'],['Heap','Dynamic allocations'],['Stack','Call-related temporary data']], 'This is a region list, not a universal address order or a drawing to scale. Registers and the program counter belong to execution context.',id),
 'process-states':id=>figure('A process changes state when an event occurs',processStates(),'Ready waits for the CPU. Waiting waits for an event. I/O completion does not jump straight to Running.',id),
 'fixed-fit':id=>figure('Useful data, interior waste, and free capacity',memoryBars(),'The bars use the source’s 22 K user region and partition boundaries of 8, 6, 4, and 4 K. Job order is 4, 6, 6, and 2 K. Bar widths represent capacity.',id),
 'dynamic-memory':id=>figure('Compaction at time 5 ms',memoryBars(true),'The 256 K memory includes a 40 K OS region. Job sizes and existing data do not change during compaction. The final free 6 K is labeled below its small segment.',id),
 'paging-address':id=>flow('Translate one paging address',[['Logical address','13 bytes'],['Divide by 4','Page 3; offset 1'],['Page-table lookup','Page 3 → frame 2'],['Physical address','2 × 4 + 1 = 9 bytes']], 'The frame comes from the supplied page table. The offset stays equal to 1.',id),
 'segmentation':id=>flow('Check the limit before adding the base',[['Select','Choose the segment entry'],['Validate','0 ≤ offset < length'],['If valid','Physical = base + offset'],['If invalid','Protection trap; no translation']], 'The two final boxes describe alternative outcomes. Offset equal to length fails the range check.',id),
 'virtual-locality':id=>flow('One logical space, partial physical residency',[['Logical pages','The process addresses all legal pages'],['Resident pages','Some pages occupy RAM frames'],['Nonresident pages','Legal pages can have backing copies'],['Demand','A reference can bring a missing page into RAM']], 'This diagram separates address validity from current residency. Not every nonresident address is illegal.',id),
 'page-fault-cost':id=>flow('The page-fault handling path',[['Validate','Check address and access rights'],['Locate','Find backing content'],['Choose frame','Free frame or eligible victim'],['Preserve','Write a dirty victim when needed'],['Load','Bring in the needed content'],['Restart','Update mapping; retry the instruction']], 'The path shows a legal fault. An illegal reference takes the protection-error path instead.',id),
 'fifo-pages':id=>figure('Compare replacement policies on one input',faults(),'Reference string: '+refs.join(', ')+'. Each bar counts all faults, including the initial loads. Full frame traces follow in the worked examples.',id),
 'belady':id=>figure('The FIFO anomaly is visible between 3 and 4 frames',anomaly(),'Reference string: '+anomalyRefs.join(', ')+'. With four frames, FIFO produces 10 faults instead of 9. Only the frame count changes.',id),
 'file-allocation':id=>flow('Three ways to locate file data',[['Contiguous','Start 19, length 6 → blocks 19–24'],['Linked','9 → 16 → 1 → 10 → 25'],['Indexed','Index entries → 9, 16, 1, 10, 25']], 'These are alternative file layouts. An index entry addresses its logical data block directly; a linked file follows earlier pointers.',id),
 'survivability':id=>flow('Four parts of survivability',[['Resist','Access controls and isolation'],['Recognize','Monitoring and integrity checks'],['Recover','Restore essential services'],['Adapt','Improve after the incident']], 'The activities support continued essential work. Recovery planning belongs before an incident, not only after it.',id),
 'defense-auth':id=>flow('Identity and permission are separate checks',[['Authentication','Verify the claimed identity'],['Authorization','Check the requested permission'],['Access control','Allow or reject that operation']], 'A successful identity check does not grant every permission.',id)
};
function render(lesson,prefix='notes'){
 return renderers[lesson]?renderers[lesson](`${prefix}-diagram-${lesson}`):'';
}
function workChart(w,prefix='notes'){
 const type=w.fixture.type,id=prefix+'-chart-'+w.id;
 if(type==='cpu'){
  const end=Math.max(...w.timeline.map(s=>s.end)),height=128;let body='';
  for(const [i,s]of w.timeline.entries()){
   const x=28+s.start/end*584,width=(s.end-s.start)/end*584;
   body+=rect(x,35,width,45,s.id==='Idle'?'var(--surface-2)':palette[Number(s.id.replace('P',''))%4]);
   if(width>=24)body+=text(x+width/2,63,s.id,'note-axis','middle');
   body+=text(x,i%2?111:98,s.start,'note-axis','middle');
  }
  body+=text(612,98,end,'note-axis','middle')+text(28,21,'CPU time (ms)','note-axis');
  return figure('CPU timeline: '+w.title,svg(w.title,'Intervals: '+w.timeline.map(s=>`${s.id} from ${s.start} to ${s.end} milliseconds`).join('; '),body,640,height),'Widths represent execution duration. Boundary labels show exact times in milliseconds. The table and decision steps give the complete calculation.',id);
 }
 if(type==='disk'){
  const route=[w.table.rows[0][0],...w.table.rows.map(row=>row[1])],x=i=>52+i/(route.length-1)*552,y=v=>238-v/199*196;let body='';
  for(const tick of [0,50,100,150,199])body+=`<path d="M52 ${y(tick)}H604" stroke="var(--line)"/>`+text(42,y(tick)+4,tick,'note-axis','end');
  body+='<path d="M52 30V238H610" stroke="currentColor" fill="none"/>';
  for(let i=1;i<route.length;i++){
   const wrap=(w.fixture.algorithm==='cscan'&&route[i-1]===199&&route[i]===0)||(w.fixture.algorithm==='clook'&&route[i-1]===183&&route[i]===14);
   body+=`<path d="M${x(i-1)} ${y(route[i-1])}L${x(i)} ${y(route[i])}" fill="none" stroke="var(--accent)" stroke-width="2.5"${wrap?' stroke-dasharray="7 4"':''}/>`;
  }
  route.forEach((v,i)=>{body+=`<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="var(--accent)"/>`+text(x(i),v<20?y(v)-12:v>180?y(v)+20:y(v)+(i%2?18:-10),v,'note-axis','middle')+text(x(i),259,i,'note-axis','middle');});
  body+=text(52,18,'Track position','note-axis')+text(330,283,'Move number; 0 is the starting position','note-axis','middle');
  return figure(w.title+' — '+w.fixture.total+' tracks',svg(w.title,'Head route: '+route.join(' → ')+'. Total head movement '+w.fixture.total+' tracks.',body,640,300),'The horizontal axis counts moves, not elapsed time. The vertical axis is the track position. A dashed leg is circular return travel and counts in the stated total.',id);
 }
 return '';
}
module.exports={render,workChart,faultData,anomalyData,refs,anomalyRefs};
