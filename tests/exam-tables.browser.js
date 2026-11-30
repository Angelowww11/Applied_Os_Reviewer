(() => {
 const q=OS_QUESTIONS.find(q=>q.fixture?.type==='paging');
 window.examLayoutState=OSQuiz.clean({module:'3',count:1,session:{ids:[q.id],cursor:0,options:{[q.id]:q.choices},answers:{}}});
 OSQuiz.render(document.getElementById('main'),{get:()=>window.examLayoutState,set:s=>window.examLayoutState=s,footer:()=>'',source:()=>'',attempt:()=>{}});
 document.querySelector('[data-oq-resume]').click();
 const text=document.getElementById('main').textContent;
 if(!text.includes('Page number')||!text.includes('Frame number'))throw Error('Missing page table');
 if(document.querySelectorAll('.quiz-paper table').length<3)throw Error('Missing data tables');
 return {question:q.id,tables:document.querySelectorAll('.quiz-paper table').length,width:innerWidth,pageWidth:document.documentElement.scrollWidth};
})();
