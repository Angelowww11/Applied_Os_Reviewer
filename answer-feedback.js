/* One explanation view for immediate feedback and the complete session review. */
((root,factory)=>{const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.OSAnswerFeedback=api;})(typeof window!=='undefined'?window:globalThis,()=>{
 'use strict';
 const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function render(q,chosen){
  const wrong=q.choices.includes(chosen)&&chosen!==q.answer;
  const others=q.choices.filter(option=>option!==q.answer&&(!wrong||option!==chosen));
  const steps=q.feedbackSteps||q.steps||[];
  return `<section class="answer-explanation" aria-label="Answer explanation"><p class="answer-correct"><strong>Correct answer:</strong> ${escape(q.answer)}</p><h4>Why this is correct</h4><p data-correct-explanation>${escape(q.correctExplanation||q.explanation)}</p>${steps.length?`<h4>Work through each step</h4><div class="answer-steps">${(typeof window!=='undefined'&&window.OSExamTables?window.OSExamTables:typeof require==='function'?require('./exam-tables.js'):null)?.steps(steps)||'<ol>'+steps.map(step=>'<li>'+escape(step)+'</li>').join('')+'</ol>'}</div>`:''}${wrong?`<div class="answer-mistake" data-feedback-option="${q.choices.indexOf(chosen)}"><h4>Why your answer is wrong</h4><p><strong>${escape(chosen)}</strong></p><p>${escape(q.choiceExplanations[chosen])}</p></div>`:!q.choices.includes(chosen)?'<p class="answer-unanswered">You did not answer this question. Compare the choices with the explanation below.</p>':''}<h4>${wrong?'Why the remaining choices are wrong':'Why the other choices are wrong'}</h4><ul class="answer-alternatives">${others.map(option=>`<li data-feedback-option="${q.choices.indexOf(option)}"><p><strong>${escape(option)}</strong></p><p>${escape(q.choiceExplanations[option])}</p></li>`).join('')}</ul></section>`;
 }
 return {render};
});
