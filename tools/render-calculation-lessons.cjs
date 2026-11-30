const M=require('../engine.js'),{cases}=require('./calculation-lessons.cjs');
const names={2:'More CPU timing examples',3:'Memory management',4:'Virtual memory and replacement',5:'Disks and file storage',6:'Password calculations'};
function render({e,table,math,sources,course,art}){
 const givens=c=>`<aside class="calc-given"><strong>Given values — repeated for this step</strong>${table(['Given','Value and source'],c.given,c.title+' given values')}</aside>`;
 function trace(refs,algorithm,frames=3){
  const r=M.replacement(refs,frames,algorithm);
  const rows=r.steps.map(s=>{
   let choice=s.hit?'Hit: keep all frame positions.':s.victim===null?'Use an empty frame.':`Replace page ${s.victim} in Frame ${s.slot+1}.`;
   if(!s.hit&&s.victim!==null&&algorithm==='opt'){
    choice+=' Future after this request: '+(r.refs.slice(s.index+1).join(' → ')||'none')+'. ';
    choice+='Next use: '+s.before.map(p=>{let next=r.refs.slice(s.index+1).indexOf(p);return `${p}: ${next<0?'never':next+1+' request(s) ahead'}`;}).join('; ')+'.';
   }
   if(!s.hit&&s.victim!==null&&algorithm==='lru')choice+=' Last uses before this request: '+s.before.map(p=>`${p}: step ${r.refs.slice(0,s.index).lastIndexOf(p)+1}`).join('; ')+'.';
   if(!s.hit&&s.victim!==null&&algorithm==='fifo')choice+=' Choose by load order; a hit does not refresh that order.';
   return [s.index+1,s.page,...s.frames.map(p=>p===null?'Empty':p),s.hit?'Hit':'Fault',s.faults,choice];
  });
  return `<section class="calc-trace"><h4>${algorithm.toUpperCase()} · ${frames} frames</h4><p>References: ${r.refs.join(' → ')}. All frames start empty. Read frame columns as fixed locations.</p>${table(['Step','Request',...Array.from({length:frames},(_,i)=>'Frame '+(i+1)),'Result','Total faults','Reason and number sources'],rows,`${algorithm} ${frames}-frame complete trace`)}<p class="calc-result">${r.faults} faults + ${r.hits} hits = ${r.refs.length} requests.</p></section>`;
 }
 function diskPlot(c){
  const algorithm=c.id.replace('disk-','').replace('-worked','');
  const refs=algorithm==='clook'?[10,30,60,80]:[20,60,80],r=M.disk(refs,50,99,algorithm,'up',true);
  const x=i=>52+i*536/(r.path.length-1),y=n=>210-n*1.7;
  const grid=[0,20,40,60,80,99].map(n=>`<path d="M52 ${y(n)}H604" stroke="var(--line)"/><text x="38" y="${y(n)+4}" fill="currentColor" font-size="12" text-anchor="end">${n}</text>`).join('');
  const legs=r.steps.map((s,i)=>`<path d="M${x(i)} ${y(s.from)}L${x(i+1)} ${y(s.to)}" stroke="var(--accent)" stroke-width="3" fill="none"${s.type==='wrap'?' stroke-dasharray="7 4"':''}/>`).join('');
  const points=r.path.map((n,i)=>`<circle cx="${x(i)}" cy="${y(n)}" r="4" fill="var(--accent)"/><text x="${x(i)}" y="${y(n)+(i%2?18:-10)}" text-anchor="middle" fill="currentColor" font-size="12">${n}</text><text x="${x(i)}" y="240" text-anchor="middle" fill="currentColor" font-size="12">${i}</text>`).join('');
  return `<figure class="note-illustration"><p class="note-figure-title">${e(c.title)} — head movement</p><div class="note-svg-scroll"><svg viewBox="0 0 640 275" role="img" aria-label="${e('Head route '+r.path.join(' to ')+', total '+r.total+' tracks')}"><title>${e(c.title)}</title><desc>${e(r.path.join(' → '))}. Vertical position is track number. Horizontal position is move order, not time.</desc>${grid}${legs}${points}<text x="52" y="20" fill="currentColor" font-size="12">Track</text><text x="320" y="267" text-anchor="middle" fill="currentColor" font-size="12">Move number; 0 is the initial head</text></svg></div><figcaption>Dashed travel is circular return movement. It counts in this example but serves no requests.</figcaption></figure>`;
 }
 function source(c){
  const lesson=course.find(l=>l.id===c.lesson);if(!lesson)throw Error('Unknown lesson '+c.lesson);
  const page=lesson.pages[0],data=sources[c.module-1].pages[page-1];
  return `<figure class="source-plate"><a href="${e(data.image)}" target="_blank" rel="noopener"><img src="${e(data.image)}" width="1600" height="900" loading="lazy" decoding="async" alt="Original Module ${c.module}, page ${page}, supporting ${e(lesson.title)}"></a><figcaption>Original Module ${c.module}, PDF page ${page}. This source page supplies the topic context. The labeled teaching example above supplies its own numbers.</figcaption></figure>`;
 }
 function special(c){
  if(c.id==='replacement-rules')return ['fifo','lru','opt'].map(a=>trace('2 1 3 2 4 1 5',a)).join('');
  if(c.id==='belady-worked')return trace('1 2 3 4 1 2 5 1 2 3 4 5','fifo',3)+trace('1 2 3 4 1 2 5 1 2 3 4 5','fifo',4);
  if(c.id.startsWith('disk-'))return diskPlot(c);
  if(c.id==='paging-worked')return '<figure class="calc-inline-diagram"><span>Logical address 118</span> → <span>Page 7 · offset 6</span> → <span>Given table: page 7 → frame 10</span> → <span>10 × 16 + 6 = 166</span><figcaption>Keep offset 6 unchanged. The page table supplies frame 10.</figcaption></figure>';
  if(c.id==='segment-worked')return '<figure class="calc-inline-diagram"><span>Offset 1,350 &lt; limit 2,000</span> → <span>Base 6,500 + offset 1,350</span> → <span>Physical address 7,850</span><figcaption>Validate first. Translate only the valid access.</figcaption></figure>';
  return '';
 }
 const group=module=>`<header class="calc-module-title" id="math-module-${module}"><p class="calc-label">Module ${module} · Solved calculations</p><h2>${names[module]}</h2><p>Read one worked example at a time. The input table repeats beside each calculation. These are solved notes, not quiz questions.</p><nav class="calc-module-links" aria-label="Module ${module} calculations">${cases.filter(c=>c.module===module).map(c=>`<a href="#${c.id}">${e(c.title)}</a>`).join('')}</nav></header>`;
 return [2,3,4,5,6].filter(m=>cases.some(c=>c.module===m)).map(module=>group(module)+cases.filter(c=>c.module===module).map(c=>`<section class="calc-method calc-extra" id="${c.id}"><p class="calc-label">Module ${module}</p><h3>${e(c.title)}</h3>${c.note?`<aside class="calc-result">${e(c.note)}</aside>`:''}${c.steps.map(([title,tex,why],i)=>`<article class="calc-step"><p class="calc-label">Step ${i+1}</p><h4>${e(title)}</h4>${givens(c)}${tex?math(tex):''}<p class="calc-number-source">${e(why)}</p></article>`).join('')}${special(c)}<p class="calc-result">${e(c.result)}</p>${source(c)}<p><a href="simple-notes.html#module-${module}">Read the Module ${module} notes</a> · <a href="#math-module-${module}">Module ${module} calculation contents</a></p></section>`).join('')).join('');
}
function toc(){return [2,3,4,5,6].filter(m=>cases.some(c=>c.module===m)).map(m=>`<a href="#math-module-${m}">Module ${m}: ${names[m]}</a>`).join('');}
module.exports={render,toc};
