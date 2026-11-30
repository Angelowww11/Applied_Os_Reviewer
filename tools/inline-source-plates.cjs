/* Original teaching pages, embedded beside the lesson that explains them. */
const details=require('./source-details.cjs').sections;
const pageMap=require('./source-notes-map.json');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function create(sources){
 const shown=new Set();
 return function plates(lessonIds,module){
  const sectionIds=new Set(details.filter(d=>lessonIds.includes(d.lesson)).map(d=>'detail-'+d.id));
  const pages=pageMap.filter(p=>p.module===module&&p.role==='teaching'&&p.sections.some(id=>sectionIds.has(id))&&!shown.has(`${module}/${p.page}`));
  if(!pages.length)return '';
  return `<section class="source-plates" aria-label="Original teaching slides for this topic"><h4>Original slides, shown here</h4><p>These are the original module pages for the explanation above. Select an image to view its full size.</p>${pages.map(({page})=>{
   shown.add(`${module}/${page}`);const data=sources[module-1].pages[page-1];
   const title=data.title&&data.title.replace(/[^a-zA-Z0-9]/g,'').length>3?data.title:'Original teaching slide';
   return `<figure class="source-plate" data-source-module="${module}" data-source-page="${page}"><a href="${esc(data.image)}" target="_blank" rel="noopener" aria-label="Open Module ${module} page ${page} image at full size"><img src="${esc(data.image)}" width="1600" height="900" loading="lazy" decoding="async" alt="${esc(`Module ${module}, page ${page}: ${title}`)}"></a><figcaption>Module ${module} · PDF page ${page} · ${esc(title)}</figcaption></figure>`;
  }).join('')}</section>`;
 };
}
module.exports={create};
