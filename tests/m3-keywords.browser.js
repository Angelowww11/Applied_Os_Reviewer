// Run in the notes page at desktop and mobile viewport widths.
(() => {
 const topics=[...document.querySelectorAll('#module-3 .cornell-topic')];
 if(topics.length!==8)throw Error('Expected all eight Module 3 topics');
 let rows=0;
 for(const topic of topics){
  if(topic.querySelector('.cornell-cues'))throw Error('Unpaired keyword column: '+topic.id);
  const pairs=[...topic.querySelectorAll('.aligned-definitions>div')];
  if(!pairs.length)throw Error('Missing definitions: '+topic.id);
  for(const pair of pairs){
   const term=pair.querySelector('dt'),meaning=pair.querySelector('dd');
   const a=term.getBoundingClientRect(),b=meaning.getBoundingClientRect();
   if(!term.textContent.trim()||!meaning.textContent.trim())throw Error('Empty definition');
   if(innerWidth<=640){if(b.top<a.bottom-1)throw Error('Mobile overlap: '+term.textContent);}
   else if(Math.abs(a.top-b.top)>1||b.left<a.right-1)throw Error('Desktop misalignment: '+term.textContent);
   if(pair.scrollWidth>pair.clientWidth+1)throw Error('Definition overflow: '+term.textContent);
   rows++;
  }
 }
 if(document.documentElement.scrollWidth>innerWidth)throw Error('Page overflow');
 return {width:innerWidth,topics:topics.length,alignedPairs:rows,result:'pass'};
})();
