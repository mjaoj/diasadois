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
assert.ok(data.length>0,'catálogo não vazio');assert.equal(new Set(data.map(x=>x.id)).size,data.length);
function route(hash,r){let selection=null;new Function('data','location','Math','renderPage','panel','updateScope','URLSearchParams',start+'\nstart();')(data,{hash,search:''},{floor:Math.floor,random:()=>r},(i,changeHash)=>selection={i,changeHash},()=>{},()=>{},URLSearchParams);return selection}
for(let i=0;i<data.length;i++){assert.deepEqual(route('',(i+.5)/data.length),{i,changeHash:false});assert.deepEqual(route('#'+data[i].id,.9),{i,changeHash:false})}
if(data.length>1)assert.notEqual(route('',0).i,route('',1-Number.EPSILON).i);
assert.match(index,/id="brand" href="home\.html"/);
console.log(`Deriva: ${data.length}/${data.length} possibilidades de sorteio, ${data.length}/${data.length} links diretos, raiz sem hash, marca Home.`);
