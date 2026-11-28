const assert=require('node:assert/strict'),fs=require('node:fs');
global.window={};require('../course');require('../sources');
const {topics,modules}=require('../tools/simple-notes.cjs'),art=require('../tools/note-illustrations.cjs');
const work=require('../tools/source-walkthroughs.cjs').groups;
const html=fs.readFileSync('simple-notes.html','utf8'),full=fs.readFileSync('reviewer.html','utf8');
const plain=html.replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&').replace(/\s+/g,' ');
assert.equal(topics.length,42);assert.deepEqual(modules.map(m=>topics.filter(t=>t.module===m.id).length),[7,9,8,4,8,6]);
assert.equal(new Set(topics.map(t=>t.id)).size,42);
const covered=new Set(topics.flatMap(t=>t.lessons));
for(const l of window.OS_COURSE)assert(covered.has(l.id),'Missing detailed topic: '+l.id);
for(const t of topics){
 assert(html.includes(`id="${t.id}"`));assert(html.includes(`href="reviewer.html#${t.lessons[0]}"`));
 assert(t.cues.length>=4&&t.facts.length+(t.table?.rows.length||0)>=4&&t.summary.length>40,t.id);
 for(const pair of t.facts){assert.equal(pair.length,2);for(const value of pair)assert(plain.includes(value),t.id+': '+value);}
 assert(plain.includes(t.summary),t.id);
}
assert.equal((html.match(/class="cornell-summary"/g)||[]).length,42);
assert.equal((html.match(/class="review-original simple-original"/g)||[]).length,6);
assert.equal((html.match(/class="review-source-worked simple-worked"/g)||[]).length,22);
assert(!plain.includes('?'),'Keep question prompts outside the notes');
assert(!/<button\b|<input\b|data-oq-choice|Self-Test|katex-error/.test(html));
assert(!fs.readFileSync('tools/build_simple_notes.cjs','utf8').includes('questions.js'),'Do not build notes from quiz prompts');
const cases=Object.values(work).flat();
for(const w of cases){
 assert(html.includes(`id="simple-${w.id}"`));assert(plain.includes(w.result),w.id);
 for(const step of w.steps||[])assert(plain.includes(step),w.id+': missing worked step');
 if(['cpu','disk'].includes(w.fixture.type)){
  const chart=art.workChart(w,'test');assert(chart.includes('<svg'));assert(chart.includes('<desc>'));
  assert(html.includes(`id="simple-chart-${w.id}"`));assert(full.includes(`id="detailed-chart-${w.id}"`));
  if(w.fixture.type==='cpu'){
   const width=584,end=Math.max(...w.timeline.map(s=>s.end));
   for(const s of w.timeline){assert(s.end>s.start);assert(chart.includes(`width="${(s.end-s.start)/end*width}"`));}
  }else{
   assert.equal(w.table.rows.reduce((sum,row)=>sum+Math.abs(row[1]-row[0]),0),w.fixture.total);
   for(const row of w.table.rows)assert(chart.includes(String(row[1])));
   if(['cscan','clook'].includes(w.fixture.algorithm))assert(chart.includes('stroke-dasharray'));
  }
 }
}
assert.deepEqual(art.faultData.map(d=>d.faults),[15,9,12]);
assert.deepEqual(art.anomalyData.map(d=>d.faults),[12,12,9,10,5,5]);
for(const content of [html,full]){
 const ids=[...content.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length,'Duplicate page IDs');
 assert.equal((content.match(/class="note-illustration"/g)||[]).length,29);
 assert.equal((content.match(/class="note-svg"/g)||[]).length,19);
 assert(content.includes('note-illustrations.css?v=20261129'));
}
const sourceMap=JSON.parse(fs.readFileSync('tools/simple-notes-map.json','utf8'));
assert.equal(sourceMap.reference.pages,59);assert.equal(sourceMap.topics.length,42);
assert.equal(new Set(sourceMap.workedCases).size,22);
assert(fs.readFileSync('index.html','utf8').includes('class="reviewer-tab" href="simple-notes.html"'));
console.log('PASS: 42 simplified topics, all 47 detailed lesson links, 22 complete worked cases, 29 illustrations per reading view, scaled CPU plots, six disk routes, replacement counts, six original figures, and separate practice.');
