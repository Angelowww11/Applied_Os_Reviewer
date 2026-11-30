/* Presentation only. Never change a question, choice, answer, or saved session. */
((root,factory)=>{const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.OSExamTables=api;})(typeof window!=='undefined'?window:globalThis,()=>{
 const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function table(title,headers,rows){return `<section class="exam-data-section"><h4>${e(title)}</h4><div class="quiz-table" role="region" tabindex="0" aria-label="${e(title)}"><table><thead><tr>${headers.map(h=>`<th scope="col">${e(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map((v,i)=>`<${i?'td':'th scope="row"'}>${e(v)}</${i?'td':'th'}>`).join('')+'</tr>').join('')}</tbody></table></div></section>`;}
 const values=(title,rows)=>table(title,['Given','Value'],rows);
 const sequence=(title,refs)=>table(title,['Position','Requested page or track'],refs.map((v,i)=>[i+1,v]));
 function render(q){
  const f=q.fixture||{};let out='';
  if(q.table)out+=table('Problem data',q.table.headers,q.table.rows);
  if(f.type==='paging'){
   const rows=[['Logical address',f.address+' bytes'],['Page / frame size',f.pageSize+' bytes']];
   for(const [label,re]of [['Process size',/process size ([\d,]+) bytes/i],['Memory size',/memory size ([\d,]+) bytes/i]]){const m=(q.given||'').match(re);if(m)rows.push([label,m[1]+' bytes']);}
   out+=values('Address values',rows)+table('Given page table — read across the matching row',['Page number','Frame number'],f.table.map((frame,page)=>[page,frame===null?'Not resident':frame]));
  }
  if(f.type==='segment')out+=values('Segment values',[['Base',f.base],['Limit / length',f.limit],['Offset',f.offset]]);
  if(f.type==='waste')out+=values('Allocation values',[['Process size',f.size+' bytes'],['Page / frame size',f.pageSize+' bytes']]);
  if(f.type==='bits')out+=values('Address-field values',[['Page size',f.pageSize+' bytes']]);
  if(f.type==='fixed')out+=table('Fixed partitions — address order',['Partition','Capacity (KiB)'],f.partitions.map((v,i)=>['Partition '+(i+1),v]))+table('Jobs — queue order',['Job','Size (KiB)'],f.jobs.map((v,i)=>['J'+(i+1),v]));
  if(f.type==='replacement')out+=values('Replacement settings',[['Algorithm',f.algorithm.toUpperCase()],['Initially empty frames',f.frames]])+sequence('Page references — serve from position 1 onward',f.refs);
  if(f.type==='disk')out+=values('Disk settings',[['Starting head',f.head],['Algorithm',f.algorithm.toUpperCase()],['Initial direction',f.direction==='up'?'Toward higher tracks':'Toward lower tracks']])+sequence('Pending disk requests — listed input order',f.refs);
  if(f.type==='storage')out+=values('Storage values',[['File size',f.fileSize+' bytes'],['Block size',f.blockSize+' bytes'],['Pointer size',f.pointerSize+' bytes'],['Disk block count',f.blocks]]);
  if(f.type==='timing')out+=values('Rotation values',[['Disk speed',f.rpm+' RPM']]);
  let conditions=(q.given||'').split(/\n|;\s*|\.(?=\s|$)/).map(s=>s.trim()).filter(Boolean);
  if(f.type==='paging')conditions=conditions.filter(s=>!/^Pages? [\d, ]+ map to frames/i.test(s));
  if(f.type==='replacement')conditions=conditions.filter(s=>!/^References:/i.test(s));
  if(conditions.length)out+=table('Given conditions and conventions',['Item','Condition'],conditions.map((s,i)=>[i+1,s]));
  return out;
 }
 function steps(items){return table('Worked solution — read one row at a time',['Step','Calculation and explanation'],items.map((s,i)=>[i+1,s]));}
 return {render,steps,table};
});
