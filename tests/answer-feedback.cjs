const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const root=path.join(__dirname,'..');
const hash=value=>crypto.createHash('sha256').update(value).digest('hex');
global.window={};require('../questions.js');
const bank=window.OS_QUESTIONS,{render}=require('../answer-feedback.js');
const baseline=JSON.parse(fs.readFileSync(path.join(root,'tools/feedback-baseline.json'),'utf8'));
assert.equal(bank.length,360);
assert.equal(Object.keys(baseline.questions).length,bank.length);
const escaped=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let states=0,calculations=0;
for(const q of bank){
 const {choiceExplanations,correctExplanation,feedbackSteps,solutionRule,...original}=q;
 assert.equal(hash(JSON.stringify(original)),baseline.questions[q.id],`Original question changed: ${q.id}`);
 assert.deepEqual(Object.keys(choiceExplanations).sort(),[...q.choices].sort(),q.id);
 assert.equal(choiceExplanations[q.answer],correctExplanation||q.explanation);
 assert(Object.values(choiceExplanations).every(value=>typeof value==='string'&&value.length>=35));
 assert.equal(new Set(Object.values(choiceExplanations)).size,4,`Repeated reasoning: ${q.id}`);
 assert(!/undefined|NaN|\ufffd/.test(JSON.stringify(q)),q.id);
 if(q.fixture){
  calculations++;
  assert(feedbackSteps.length>=2&&solutionRule.length>=35&&correctExplanation.length>35,q.id);
  if(q.fixture.type==='replacement'){
   assert.equal(feedbackSteps.filter(s=>s.startsWith('Reference ')).length,q.fixture.refs.length);
   assert(feedbackSteps.filter(s=>s.startsWith('Reference ')).every(s=>s.includes('Frames after access:')&&s.includes('Running totals:')));
  }
  if(q.fixture.type==='fixed')assert(feedbackSteps.some(s=>s.startsWith('Job 1:')));
  if(q.fixture.type==='cpu')assert(feedbackSteps.at(-1).includes('Round only the final answer'));
 }
 for(const chosen of [...q.choices,undefined,'(unanswered)']){
  for(const choices of [q.choices,[...q.choices].reverse()]){
   const html=render({...q,choices},chosen),wrong=q.choices.includes(chosen)&&chosen!==q.answer;
   assert(html.includes(escaped(correctExplanation||q.explanation)),q.id);
   assert.equal(html.includes('Why your answer is wrong'),wrong,q.id);
   assert.equal(html.includes('You did not answer this question'),!q.choices.includes(chosen),q.id);
   for(const option of q.choices.filter(c=>c!==q.answer))assert(html.includes(escaped(choiceExplanations[option])),`${q.id}: ${option}`);
   assert.equal((html.match(/data-feedback-option=/g)||[]).length,3,q.id);
   if(wrong)assert(html.includes(`class="answer-mistake" data-feedback-option="${choices.indexOf(chosen)}"`),q.id);
   for(const step of feedbackSteps||q.steps||[])assert(html.includes(escaped(step)),q.id);
   states++;
  }
 }
}
assert.equal(calculations,144);
for(const [file,digest] of Object.entries(baseline.files)){
 if(file==='reviewer.html'){
  // The next authorized task expands the notes and removes their quiz prompts.
  const plain=fs.readFileSync(path.join(root,file),'utf8').replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
  for(const passage of JSON.parse(fs.readFileSync(path.join(root,'tools/notes-retained.json'),'utf8')))assert(plain.includes(passage),`Retained note passage missing: ${passage.slice(0,80)}`);
  continue;
 }
 const content=/\.(js|html)$/.test(file)?fs.readFileSync(path.join(root,file),'utf8').replace(/\r\n/g,'\n'):fs.readFileSync(path.join(root,file));
 assert.equal(hash(content),digest,`Preserved course file changed: ${file}`);
}
const hostile='<img src=x onerror=alert(1)>',mock={answer:hostile,choices:[hostile,'a','b','c'],explanation:hostile,steps:[hostile],choiceExplanations:{a:hostile,b:hostile,c:hostile,[hostile]:hostile}};
assert(!render(mock,'a').includes(hostile));
assert(render(mock,'a').includes('&lt;img'));
const find=id=>bank.find(q=>q.id===id);
assert.match(find('m2q55').choiceExplanations['6 ms'],/turnaround/);
assert.match(find('m3q37').choiceExplanations['340 bytes'],/strict upper-bound/);
assert.match(find('m3q45').choiceExplanations['18 KiB'],/useful resident/);
assert.match(find('m4q50').choiceExplanations['62.5 %'],/fault percentage/);
assert.match(find('m5q25').choiceExplanations['71.8 tracks'],/mean per request/);
assert.match(find('m6q8').choiceExplanations['100,000 seconds'],/multiplies/);
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert(html.indexOf('answer-feedback.js')<html.indexOf('quiz.js'));
assert(/answer-feedback\.js\?v=20261201-tables" defer/.test(html));
assert(/questions\.js\?v=3" defer/.test(html));
assert(/quiz\.css\?v=3/.test(html));
console.log(`Checked ${bank.length} complete choice explanations, ${states} shuffled feedback states, ${calculations} worked solutions, safe text, unchanged course assets, and retained note explanations.`);
