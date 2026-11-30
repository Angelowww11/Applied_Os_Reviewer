const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {cases}=require('../tools/calculation-lessons.cjs'),M=require('../engine.js');
const html=fs.readFileSync('calculations.html','utf8');
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
assert.deepEqual([...new Set(cases.map(c=>c.module))].sort(),[2,3,4,5,6]);
assert(cases.length>=30);
for(const c of cases){
 assert(html.includes(`id="${c.id}"`),c.id);
 assert(c.given.length&&c.steps.length&&c.result);
 for(const [,meaning]of c.given)assert(html.includes(escape(meaning)),c.id+': missing input');
 for(const [title,,why]of c.steps){assert(html.includes(escape(title)));assert(html.includes(escape(why)));}
 assert(html.includes(escape(c.result)),c.id+': missing result');
}
for(const page of ['simple-notes.html','reviewer.html']){
 const content=fs.readFileSync(page,'utf8');
 const embedded=[...content.matchAll(/class="source-plate" data-source-module="(\d+)" data-source-page="(\d+)"/g)].map(m=>`${m[1]}/${m[2]}`);
 const expected=require('../tools/source-notes-map.json').filter(p=>p.role==='teaching').map(p=>`${p.module}/${p.page}`);
 assert.deepEqual(embedded.slice().sort(),expected.slice().sort(),page+': incomplete inline teaching slides');
 assert.equal(new Set(embedded).size,261);
 for(const m of content.matchAll(/<img[^>]+src="([^"]+)"/g))assert(fs.existsSync(path.resolve(m[1])),page+': missing image '+m[1]);
}
// Independent expected routes check directional endpoints and circular return counting.
const routes={fcfs:[50,20,60,80],sstf:[50,60,80,20],scan:[50,60,80,99,20],cscan:[50,60,80,99,0,20],look:[50,60,80,20],clook:[50,60,80,10,30]};
for(const [algorithm,route]of Object.entries(routes)){
 const r=M.disk(algorithm==='clook'?[10,30,60,80]:[20,60,80],50,99,algorithm,'up',true);
 assert.deepEqual(r.path,route);
 assert.equal(r.total,route.slice(1).reduce((n,to,i)=>n+Math.abs(to-route[i]),0));
}
assert.equal(Math.ceil(210/64)*64-210,46);
assert.equal(118%16,6);assert.equal(Math.floor(118/16),7);assert.equal(10*16+6,166);
assert.equal(6500+1350,7850);assert(1350<2000&&2100>=2000);
assert.equal(Math.ceil(5000/2048)*2048-5000,1144);
assert.equal(Math.floor((2048-512)/256),6);
assert.equal(Math.ceil(163/8),21);
assert.equal(Math.ceil(3000/(1024-4)),3);
assert.equal(4/1024*100,.390625);
assert.equal(Math.floor(2048/8)*2048,524288);
assert.equal((1-.0002)*150+.0002*2*1000000,549.97);
assert.equal(60000/7500/2,4);assert.equal(2*100*10*512,1024000);
assert.equal(10**5/2000,50);assert.equal((10**5+1)/(2*2000),25.00025);
const fifo=M.replacement('1 2 3 4 1 2 5 1 2 3 4 5',3,'fifo');
const fifo4=M.replacement('1 2 3 4 1 2 5 1 2 3 4 5',4,'fifo');assert.equal(fifo.faults,9);assert.equal(fifo4.faults,10);
assert(!/katex-error|[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(html));
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);
for(const m of html.matchAll(/href="#([^"]+)"/g))assert(ids.includes(m[1]),'Missing anchor '+m[1]);
assert(!/<(?:button|input)\b/.test(html),'Keep practice separate');
console.log(`PASS: ${cases.length} added worked examples; all 261 original teaching slides in both reading views; numeric cases, routes, units, equations and links.`);
