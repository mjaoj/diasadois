import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {createHash} from 'node:crypto';
const base=resolve('.');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.gif':'image/gif','.mp3':'audio/mpeg','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{try{let p=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(p==='/')p='/index.html';const file=resolve(base,'.'+p);if(!file.startsWith(base+sep)){res.writeHead(403);res.end();return}const b=await readFile(file);res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream','Content-Length':b.length});res.end(b)}catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+'/';
const entries=[['p-5713692733865415110','dad-festa'],['p-8192549122197207186','dad-venha'],['p-3885308368987332380','dad-anonas'],['p-1952829215101036996','dad-nao-sou-eu'],['p-5928207239501075227','dad-silence-estudo03'],['p-2743500895237122204','dad-primeiras-impressoes-port'],['p-8329847561649905661','dad-ultimas-impressoes-port'],['p-990727968734429900','dad-janela-port'],['p-1276500696245752926','dad-doentes']];
const report={scope:'Exact candidate without script injection; 16 hashes, nine mounts, local image interactions, Deriva, contrast of navigation arrows',images:[],tests:[],issues:[],requests:[],errors:[]};
let browser;
try{
 const rows=JSON.parse(await readFile('audit/photography-import-exact.json','utf8'));
 for(const e of rows){const path='media/local/images/'+e.path,b=await readFile(path),hash=createHash('sha256').update(b).digest('hex');report.images.push({path,hash,match:hash===e.sha256&&b.length===e.bytes})}
 if(report.images.length!==16||report.images.some(x=>!x.match))report.issues.push('import-hash');
 browser=await chromium.launch({headless:true});
 const context=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
 await context.route(/https?:\/\/[^/]*(?:blogspot\.com|ggpht\.com|googleusercontent\.com)(?:\/|$)/i,r=>{report.requests.push(r.request().url());return r.abort()});
 const page=await context.newPage();page.on('pageerror',e=>report.errors.push(String(e)));
 for(const [id,root] of entries){const t={id,root};try{
 await page.goto(url+'#'+id,{waitUntil:'domcontentloaded'});const loc=page.locator('#'+root);await loc.waitFor({state:'visible',timeout:8000});t.mounted=true;t.title=await loc.locator('h1').first().textContent();t.overflow=await page.evaluate(()=>Math.max(0,document.documentElement.scrollWidth-innerWidth));
 t.arrows=await loc.locator('button[data-step]').evaluateAll(bs=>bs.map(b=>{let bg=null;for(let e=b;e;e=e.parentElement||e.getRootNode().host){const c=getComputedStyle(e).backgroundColor;if(c!=='rgba(0, 0, 0, 0)'){bg=c;break}}const fg=getComputedStyle(b).color;function l(s){const v=s.match(/[\d.]+/g)?.slice(0,3).map(Number);if(!v)return null;return v.map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((n,x,i)=>n+x*[.2126,.7152,.0722][i],0)}const a=l(fg),c=l(bg||'rgb(255,255,255)');return {name:b.getAttribute('aria-label'),fg,bg,ratio:(Math.max(a,c)+.05)/(Math.min(a,c)+.05)}}));
 if(root==='dad-janela-port'){t.popups=[];for(const a of await loc.locator('.cue[data-kind="image"]').all()){const original=await a.getAttribute('data-original-url');await a.click();const img=loc.locator('#media-img');await img.evaluate(x=>x.decode());t.popups.push({original,src:await img.getAttribute('src'),dimensions:await img.evaluate(x=>[x.naturalWidth,x.naturalHeight])});await page.keyboard.press('Escape');await loc.locator('dialog').waitFor({state:'hidden'});}if(t.popups.length!==9||t.popups.some(x=>!x.src?.startsWith('media/local/images/')||x.dimensions[0]===0))throw Error('Janela local popup');}
 if(t.overflow>1||t.arrows.length!==2||t.arrows.some(x=>!x.name||x.ratio<3))throw Error('reflow or arrow contrast');
 }catch(e){t.error=String(e).slice(0,900);report.issues.push(id)}report.tests.push(t)}
 await page.goto(url+'#p-8829597443547141797');const flower=page.locator('a[data-original-popup=true]').filter({hasText:'tão belo arranjo'});await flower.waitFor();report.flowersHref=await flower.getAttribute('href');await flower.click();const f=page.locator('dialog[open] img');await f.first().evaluate(x=>x.decode());report.flowersLocal=report.flowersHref.startsWith('media/local/images/')&&await f.first().evaluate(x=>x.naturalWidth>0);if(!report.flowersLocal)report.issues.push('Flowers generic photo');await page.keyboard.press('Escape');
 const rootDraws=[];for(const r of [.001,.5,.999]){const ctx=await browser.newContext();await ctx.addInitScript(v=>{Math.random=()=>v},r);const p=await ctx.newPage();await p.goto(url);rootDraws.push(await p.evaluate(()=>({id:document.body.dataset.page,hash:location.hash,brand:document.querySelector('#brand')?.getAttribute('href')})));await ctx.close()}report.deriva=rootDraws;if(new Set(rootDraws.map(x=>x.id)).size!==3||rootDraws.some(x=>x.hash||x.brand!=='home.html'))report.issues.push('Deriva');
 if(report.requests.length||report.errors.length)report.issues.push('external-image-requests-or-js-errors');
 await context.close();
}catch(e){report.issues.push(String(e).slice(0,1000))}
finally{await browser?.close();server.close()}
console.log('REPORT '+JSON.stringify(report));if(report.issues.length)process.exitCode=1;
