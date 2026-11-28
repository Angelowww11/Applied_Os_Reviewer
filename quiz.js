/* Concept and situation practice; saved through the existing progress export. */
window.OSQuiz=(()=>{
 'use strict';
 const bank=window.OS_QUESTIONS,lookup=Object.fromEntries(bank.map(q=>[q.id,q]));
 const given=value=>'<div class="quiz-given">'+(value.includes('\n')?'<ul>'+value.split('\n').map(x=>'<li>'+e(x)+'</li>').join('')+'</ul>':'<p>'+e(value)+'</p>')+'</div>';
 const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let root,api,active=false,shuffleNotice='';
 function clean(raw){
  const r=raw&&typeof raw==='object'?raw:{};
  const moduleValue=['string','number'].includes(typeof r.module)?String(r.module):'all';
  const countValue=['string','number'].includes(typeof r.count)?Number(r.count):10;
  const out={module:/^[1-6]$/.test(moduleValue)?moduleValue:'all',count:Math.max(1,Math.min(60,Math.floor(countValue)||10)),shuffle:r.shuffle!==false,records:{},history:[],session:null};
  if(r.records&&typeof r.records==='object')for(const [id,value] of Object.entries(r.records))if(Object.hasOwn(lookup,id)&&typeof value?.correct==='boolean'&&Number.isFinite(value.time))out.records[id]={correct:value.correct,time:value.time};
  if(Array.isArray(r.history))out.history=r.history.filter(h=>h&&Number.isFinite(h.time)&&Number.isInteger(h.total)&&h.total>0&&h.total<=60&&Number.isInteger(h.correct)&&h.correct>=0&&h.correct<=h.total).slice(0,50);
  const s=r.session;
  if(s&&Array.isArray(s.ids)&&s.ids.length>0&&s.ids.length<=60&&new Set(s.ids).size===s.ids.length&&s.ids.every(id=>typeof id==='string'&&Object.hasOwn(lookup,id))&&Number.isInteger(s.cursor)&&s.cursor>=0&&s.cursor<s.ids.length&&s.options&&s.answers&&typeof s.answers==='object'){
   if(s.ids.every(id=>Array.isArray(s.options[id])&&s.options[id].length===4&&new Set(s.options[id]).size===4&&s.options[id].every(x=>lookup[id].choices.includes(x)))){
    out.session={ids:s.ids,cursor:s.cursor,options:Object.fromEntries(s.ids.map(id=>[id,s.options[id]])),answers:{}};
    for(const id of s.ids)if(lookup[id].choices.includes(s.answers[id]))out.session.answers[id]=s.answers[id];
    const missing=s.ids.slice(0,s.cursor).findIndex(id=>!Object.hasOwn(out.session.answers,id));
    if(missing>=0)out.session.cursor=missing;
   }
  }
  return out;
 }
 function get(){return api.get();}
 function save(value){api.set(value);}
 function shuffle(list){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
 function shuffleInput(s){return {ids:s.ids,cursor:s.cursor,options:s.options,lockedIndices:s.ids.flatMap((id,i)=>Object.hasOwn(s.answers,id)?[i]:[])};}
 function questionTools(s){return `<div class="question-tools" aria-label="Question controls"><button class="secondary" data-oq-prev ${s.cursor===0?'disabled':''}>Previous question</button><button class="secondary" data-oq-shuffle ${QuestionTools.remainingCount(shuffleInput(s))?'':'disabled'} aria-describedby="oq-shuffle-status">Shuffle remaining</button></div><p id="oq-shuffle-status" class="question-tools-note" role="status">${e(shuffleNotice||'Shuffle changes unanswered questions and choices. Saved answers stay in place.')}</p>`;}
 function link(q){return `<div class="quiz-sources"><a href="reviewer.html#${q.lesson}">Review this topic</a>${api.source(q.module,q.pages[0],`M${q.module} · PDF pp. ${q.pages.join('–')}`)}</div>`;}
 function table(data){return `<div class="quiz-table" tabindex="0" role="region" aria-label="Problem data"><table><thead><tr>${data.headers.map(x=>`<th scope="col">${e(x)}</th>`).join('')}</tr></thead><tbody>${data.rows.map(row=>'<tr>'+row.map(x=>`<td>${e(x)}</td>`).join('')+'</tr>').join('')}</tbody></table></div>`;}
 function setup(){
  shuffleNotice='';
  const data=get(),done=Object.keys(data.records).length;
  root.innerHTML=`<section class="os-quiz quiz-setup"><h1 class="page-title">Explain the decision.<br>Then check the answer.</h1><p class="page-intro">Practice concepts, situations, and calculations from all six modules. Each module has 60 questions. Choose 1–60 for this session.</p><div class="quiz-switch"><span aria-current="page">Concept & situation quiz</span><a href="#practice">Fresh numerical practice</a></div>${data.session?`<div class="quiz-resume"><p>Your saved session is at question ${data.session.cursor+1} of ${data.session.ids.length}.</p><button class="primary blue" data-oq-resume>Resume session</button></div>`:''}<form id="os-quiz-setup"><div class="quiz-settings"><label for="oq-module">Module<select id="oq-module" name="module"><option value="all">All six modules</option>${window.OS_SOURCES.map(m=>`<option value="${m.id}" ${data.module===String(m.id)?'selected':''}>M${m.id} · ${e(m.title)}</option>`).join('')}</select></label><label for="oq-count">Questions (1–60)<input id="oq-count" name="count" type="number" min="1" max="60" step="1" inputmode="numeric" value="${data.count}" required></label></div><label class="shuffle-setting"><input id="oq-shuffle" name="shuffle" type="checkbox" ${data.shuffle?'checked':''}><span>Shuffle questions and choices</span></label><p class="subtle">${done} distinct questions attempted. Answers explain the correct choice and each incorrect choice. Calculation questions include the full worked steps.</p>${data.session?'<p class="subtle">Starting a new session replaces the unfinished session. Your previous attempts remain saved.</p>':''}<button class="primary blue" type="submit">Start practice quiz</button></form><p class="quiz-notes-link">Study first: <a href="reviewer.html">Open the full Reviewer Notes</a>.</p></section>`+api.footer();
 }
 function question(){
  const data=get(),s=data.session;if(!s){active=false;setup();return;}
  const q=lookup[s.ids[s.cursor]],choice=s.answers[q.id],answered=choice!==undefined,correct=choice===q.answer;
  root.innerHTML=`<section class="os-quiz"><div class="quiz-session-head"><div><h1>Practice quiz</h1><p>Question ${s.cursor+1} of ${s.ids.length} · ${Object.keys(s.answers).length} answered · Module ${q.module}</p></div><button class="secondary" data-oq-exit>Save & exit</button></div>${questionTools(s)}<article class="quiz-paper"><h2 id="oq-question">${e(q.prompt)}</h2><p class="quiz-topic">Topic: ${e(q.topic)}</p>${q.given?given(q.given):''}${q.table?table(q.table):''}<div class="quiz-choices" role="group" aria-labelledby="oq-question">${s.options[q.id].map((answer,i)=>`<button class="quiz-choice ${answered&&answer===q.answer?'is-correct':''} ${answered&&answer===choice&&!correct?'is-incorrect':''}" data-oq-choice="${i}" ${answered?'disabled':''}><span class="quiz-letter" aria-hidden="true">${answered&&answer===q.answer?'✓':answered&&answer===choice?'×':String.fromCharCode(65+i)}</span><span>${e(answer)}</span></button>`).join('')}</div>${answered?`<section class="quiz-feedback"><h3 id="oq-feedback" tabindex="-1">${correct?'Correct.':'Compare the reasoning.'}</h3>${window.OSAnswerFeedback.render(q,choice)}${link(q)}<button class="primary blue" data-oq-next>${s.cursor===s.ids.length-1?'Finish session':'Next question'}</button></section>`:''}</article></section>`+api.footer();
 }
 function finish(){
  const data=get(),s=data.session,items=s.ids.map(id=>({q:lookup[id],chosen:s.answers[id]})),right=items.filter(x=>x.chosen===x.q.answer).length;
  data.history.unshift({correct:right,total:items.length,time:Date.now()});data.history=data.history.slice(0,50);data.session=null;save(data);active=false;
  root.innerHTML=`<section class="os-quiz"><h1 class="page-title">${right} of ${items.length} correct.</h1><p class="page-intro">Use the missed decisions to choose what to review next. Your attempts also appear in Progress.</p><div class="button-row"><button class="primary blue" data-oq-setup>Set up another session</button><a class="secondary" href="reviewer.html">Read the notes</a></div><h2>Your session review</h2><ol class="quiz-result-list">${items.map(({q,chosen})=>`<li><h3>${e(q.prompt)}</h3><p><strong>${chosen===q.answer?'Correct':'Review again'}</strong> · Your answer: ${e(chosen)}</p>${q.given?given(q.given):''}${q.table?table(q.table):''}${window.OSAnswerFeedback.render(q,chosen)}${link(q)}</li>`).join('')}</ol></section>`+api.footer();root.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});
 }
 function render(target,callbacks){root=target;api=callbacks;const data=clean(api.get());save(data);active&&data.session?question():setup();}
 document.addEventListener('submit',event=>{
  if(event.target.id!=='os-quiz-setup')return;event.preventDefault();const fd=new FormData(event.target),data=get();
  data.module=/^[1-6]$/.test(String(fd.get('module')))?String(fd.get('module')):'all';data.count=Math.max(1,Math.min(60,Math.floor(Number(fd.get('count')))||10));
  data.shuffle=fd.get('shuffle')==='on';
  const available=bank.filter(q=>data.module==='all'||q.module===Number(data.module));
  const pool=(data.shuffle?shuffle(available):available).slice(0,data.count);
  data.session={ids:pool.map(q=>q.id),cursor:0,answers:{},options:Object.fromEntries(pool.map(q=>[q.id,data.shuffle?shuffle(q.choices):[...q.choices]]))};save(data);active=true;question();root.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});
 });
 document.addEventListener('click',event=>{
  const button=event.target.closest('button');if(!button||button.disabled||!root?.contains(button))return;const d=button.dataset;
  if('oqPrev'in d){const data=get(),s=data.session;if(!s||s.cursor===0)return;s.cursor--;shuffleNotice='';save(data);question();root.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}
  if('oqShuffle'in d){const data=get(),s=data.session;if(!s)return;const result=QuestionTools.shuffleRemaining(shuffleInput(s),lookup);s.ids=result.ids;s.options=result.options;shuffleNotice=result.changed?'Unanswered questions and choices shuffled. Your saved answers stay in place.':'The remaining questions already use this order.';save(data);question();root.querySelector('[data-oq-shuffle]')?.focus({preventScroll:true});}
  if('oqResume'in d){active=true;question();root.focus({preventScroll:true});}
  if('oqExit'in d||'oqSetup'in d){active=false;setup();root.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}
  if('oqChoice'in d){const data=get(),s=data.session;if(!s)return;const q=lookup[s.ids[s.cursor]];if(s.answers[q.id]!==undefined)return;const selected=s.options[q.id][Number(d.oqChoice)];if(!q.choices.includes(selected))return;s.answers[q.id]=selected;data.records[q.id]={correct:selected===q.answer,time:Date.now()};save(data);api.attempt(q.module,selected===q.answer);question();document.querySelector('#oq-feedback').focus();}
  if('oqNext'in d){shuffleNotice='';const data=get(),s=data.session;if(!s||s.answers[s.ids[s.cursor]]===undefined)return;if(s.cursor===s.ids.length-1){finish();return;}s.cursor++;save(data);question();root.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}
 });
 document.addEventListener('change',event=>{if(event.target.id==='oq-shuffle'){const data=get();data.shuffle=event.target.checked;save(data);}});
 return {render,clean};
})();
