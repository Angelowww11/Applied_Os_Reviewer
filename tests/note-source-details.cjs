const fs=require('node:fs'),assert=require('node:assert/strict');
global.window={};require('../course.js');require('../sources.js');
const details=require('../tools/source-details.cjs').sections,work=require('../tools/source-walkthroughs.cjs').groups;
const html=fs.readFileSync('reviewer.html','utf8'),decode=value=>value.replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
const plain=decode(html),map=JSON.parse(fs.readFileSync('tools/source-notes-map.json','utf8'));
assert.equal(map.length,292);assert.equal(new Set(map.map(p=>`${p.module}/${p.page}`)).size,292);
const lessons=new Map(window.OS_COURSE.map(l=>[l.id,l]));
assert.equal(details.length,69);assert.equal(new Set(details.map(d=>d.id)).size,69);
for(const d of details){
 const l=lessons.get(d.lesson);assert(l,d.lesson);
 assert(d.pages.length&&d.pages.every(p=>p>0&&p<=window.OS_SOURCES[l.module-1].pages.length),d.id);
 assert(html.includes(`id="detail-${d.id}"`),d.id);
 for(const text of [d.title,...(d.items||[]).flat(),...(d.ordered||[]),...(d.table?[...d.table.headers,...d.table.rows.flat()]:[]),...(d.example?[d.example.title,...d.example.steps]:[]),...(d.note?[d.note]:[])])assert(plain.includes(String(text).replace(/\s+/g,' ').trim()),d.id+': '+String(text).slice(0,50));
 if(d.figure)assert(html.includes(`src="${window.OS_SOURCES[l.module-1].pages[d.figure.page-1].image}"`));
}
for(const page of map)if(page.role==='teaching'){assert(page.sections.length,`Missing source page ${page.module}/${page.page}`);for(const anchor of page.sections)assert(html.includes(`id="${anchor}"`));}
for(const text of ['Program — passive entity','Process — active entity','Operating system processes','User processes','CPU burst','I/O burst','Parent process','Cascading termination','Accounting information','Grouping','Physical / low-level formatting','Multipartite virus','Macro virus'])assert(plain.includes(text),'Missing detail: '+text);
assert(!plain.includes('?'),'No question prompts in the reading notes');
assert(!/review-identify|review-apply|review-situation|data-oq-choice|<button\b|<input\b/.test(html),'Keep questions and quiz controls outside the notes');
assert(!fs.readFileSync('tools/build_reviewer.cjs','utf8').includes('questions.js'),'Do not generate reading notes from quiz questions');
for(const passage of JSON.parse(fs.readFileSync('tools/notes-retained.json','utf8')))assert(plain.includes(passage),'Retained prose: '+passage.slice(0,80));
const cases=Object.values(work).flat();assert.equal(cases.length,22);
const means={'source-cpu-fcfs-zero':[7.25,12.75],'source-cpu-fcfs-staggered':[5.75,11.25],'source-cpu-sjf-zero':[6.25,11.75],'source-cpu-sjf-staggered':[5.25,10.75],'source-cpu-priority-zero':[8.5,14],'source-cpu-srtf-staggered':[5,10.5],'source-cpu-pp-staggered':[7,12.5],'source-cpu-rr-staggered':[8.5,14]};
for(const w of cases){
 assert(html.includes(`id="${w.id}"`),w.id);assert(plain.includes(w.result),w.id);
 const f=w.fixture;
 if(f.type==='cpu'){
  assert.deepEqual([f.waiting,f.turnaround],means[w.id]);
  // Independently reconstruct completion, first start, and total CPU work from the shown timeline.
  const finish={},first={},used={};for(const s of w.timeline){if(s.id==='Idle')continue;first[s.id]??=s.start;finish[s.id]=s.end;used[s.id]=(used[s.id]||0)+s.end-s.start;}
  for(const p of f.input)assert.equal(used[p.id],p.burst);
  assert.equal(f.input.reduce((sum,p)=>sum+finish[p.id]-p.arrival-p.burst,0)/4,f.waiting);
  assert.equal(f.input.reduce((sum,p)=>sum+finish[p.id]-p.arrival,0)/4,f.turnaround);
 }
 if(f.type==='fixed')assert.deepEqual([f.resident,f.internal,f.free],f.policy==='first'?[10,4,8]:[18,4,0]);
 if(f.type==='dynamic'){assert.deepEqual(f.starts,f.compact?[0,0,0,5,5]:[0,0,0,5,10]);assert.deepEqual(f.finishes,f.compact?[10,5,20,13,20]:[10,5,20,13,25]);}
 if(f.type==='replacement')assert.deepEqual([f.faults,f.hits],{fifo:[15,5],lru:[12,8],opt:[9,11]}[f.algorithm]);
 if(f.type==='disk'){assert.equal(f.total,{fcfs:640,sstf:236,scan:236,cscan:382,look:299,clook:322}[f.algorithm]);assert.equal(w.table.rows.reduce((sum,row)=>sum+Math.abs(row[1]-row[0]),0),f.total);}
 if(f.type==='password'){assert.deepEqual(f.counts,[26,676,17576,208827064576,141167095653376]);assert.equal(w.table.rows[2][3],'0.0087885');}
}
console.log(`Checked all 292 source pages, 69 detailed sections, 22 solved source examples, retained lesson prose, and a question-free notes page.`);
