/* Question order changes never change the canonical answers or completed attempts. */
((root)=>{
 'use strict';
 function shuffle(list,rng=Math.random,ensureDifferent=false){
  const result=[...list];
  for(let i=result.length-1;i>0;i--){const j=Math.min(i,Math.max(0,Math.floor(rng()*(i+1))));[result[i],result[j]]=[result[j],result[i]];}
  if(ensureDifferent&&result.length>1&&result.every((value,i)=>value===list[i]))result.push(result.shift());
  return result;
 }
 function available(input){
  const locked=new Set(input.lockedIndices||[]),cursor=Number.isInteger(input.cursor)?Math.max(0,input.cursor):0;
  return input.ids.map((_,i)=>i).filter(i=>i>=cursor&&!locked.has(i));
 }
 function shuffleRemaining(input,lookup,rng=Math.random){
  const ids=[...input.ids],options=Object.fromEntries(Object.entries(input.options||{}).map(([id,values])=>[id,[...values]]));
  const indices=available(input),locked=new Set(input.lockedIndices||[]);
  const protectedIds=new Set(input.lockedIds||[]);
  ids.forEach((id,i)=>{if(i<input.cursor||locked.has(i))protectedIds.add(id);});
  const pending=shuffle(indices.map(i=>ids[i]),rng,true);
  indices.forEach((at,i)=>{ids[at]=pending[i];});
  for(const id of new Set(pending)){
   if(protectedIds.has(id)||!Object.hasOwn(lookup,id))continue;
   const original=options[id]||lookup[id].choices;
   options[id]=shuffle(original,rng,true);
  }
  const changed=ids.some((id,i)=>id!==input.ids[i])||Object.keys(options).some(id=>options[id].some((value,i)=>value!==input.options?.[id]?.[i]));
  return {ids,options,changed};
 }
 const api={shuffle,shuffleRemaining,remainingCount:input=>available(input).length};
 if(root)root.QuestionTools=api;
 if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof window==='object'?window:null);
