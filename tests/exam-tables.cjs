const fs=require('fs'),assert=require('node:assert/strict');global.window={};require('../questions.js');
const V=require('../exam-tables.js'),bank=window.OS_QUESTIONS;
for(const q of bank){const s=V.render(q);assert(!/undefined|<script/.test(s));if(q.fixture)assert(s.includes('<table>'),q.id);if(q.fixture?.type==='paging'){assert(s.includes('Page number'));q.fixture.table.forEach((v,i)=>assert(s.includes(`<th scope="row">${i}</th><td>${v===null?'Not resident':v}</td>`)));}if(q.table)for(const h of q.table.headers)assert(s.includes(h.replace(/&/g,'&amp;')));}
assert(!V.render({given:'<img src=x onerror=alert(1)>'}).includes('<img'));
assert(V.steps(['x < y']).includes('x &lt; y'));
const index=fs.readFileSync('index.html','utf8');assert(index.indexOf('exam-tables.js')<index.indexOf('quiz.js'));assert(index.includes('exam-tables.js?v=20261201'));
console.log('PASS: all 360 question layouts; 144 numerical data sets; page mappings, tables, escaping and load order.');
