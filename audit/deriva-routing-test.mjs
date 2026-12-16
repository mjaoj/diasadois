// Regressão da Deriva: teste unitário do roteador real e catálogo completo, sem navegador.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const code=readFileSync('assets/site.js','utf8');
const catalogue=readFileSync('data/catalogue.js','utf8');
const index=readFileSync('index.html','utf8');
const start=code.split('\n').find(l=>l.startsWith('function start()'));
assert.ok(start,'roteador start localizado');
const window={};new Function('window',catalogue)(window);
const data=window.DAD_INDEX;
assert.equal(data.length,170);assert.equal(new Set(data.map(x=>x.id)).size,170);
function route(hash,r){let selection=null;new Function('data','location','Math','renderPage','panel','updateScope','URLSearchParams',start+'\nstart();')(data,{hash,search:''},{floor:Math.floor,random:()=>r},(i,changeHash)=>selection={i,changeHash},()=>{},()=>{},URLSearchParams);return selection}
for(let i=0;i<data.length;i++){assert.deepEqual(route('',(i+.5)/data.length),{i,changeHash:false});assert.deepEqual(route('#'+data[i].id,.9),{i,changeHash:false})}
assert.notEqual(route('',.001).i,route('',.999).i);
assert.match(index,/id="brand" href="home\.html"/);
console.log('Deriva: 170/170 possibilidades de sorteio, 170/170 links diretos, raiz sem hash, marca Home.');
