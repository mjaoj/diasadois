// Lote 01: ensaio integrado sem ativação/publicação. Mídia autêntica, sem substitutos.
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdtemp,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {resolve,extname,sep} from 'node:path';
import {createHash} from 'node:crypto';
const base=resolve('.');
const entries=[{"id":"p-8829597443547141797","root":"dad-flowers-for-me-port","title":"Flowers For Me","path":"assets/flowers-for-me-port.js"}];
const staged=entries.map(e=>e.path.replace(/^assets\//,'').replace(/\.js$/,''));
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.mp3':'audio/mpeg','.svg':'image/svg+xml','.json':'application/json'};
const server=createServer(async(req,res)=>{try{
 let p=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(p==='/')p='/index.html';
 const file=resolve(base,'.'+p);if(!file.startsWith(base+sep)){res.writeHead(403);res.end();return}
 let b=await readFile(file);
 res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream','Content-Length':b.length});res.end(b)
 }catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+'/';






const report={scope:'Seven isolated L02 works; Blogger image hosts blocked; local image decode, asset equality, modal, focus, reflow and reduced motion',tests:[],issues:[]};
let browser;
try{
browser=await chromium.launch({headless:true});
for(const e of entries){
 const ctx=await browser.newContext({viewport:{width:1440,height:900}});
 const page=await ctx.newPage(),requests=[],errors=[];
 page.on('pageerror',x=>errors.push(String(x)));page.on('console',x=>{if(x.type()==='error'&&x.text().includes(' fallback'))errors.push(x.text())});
 await page.route(/https?:\/\/[^/]*(?:blogspot\.com|ggpht\.com|googleusercontent\.com)(?:\/|$)/i,r=>{requests.push(r.request().url());return r.abort()});
 const t={id:e.id,title:e.title,viewports:[],errors,requests};
 try{
 await page.goto(url+'#'+e.id,{waitUntil:'domcontentloaded',timeout:30000});
 const root=page.locator('#'+e.root);await root.waitFor({state:'visible',timeout:10000});
 const link=root.locator('#arranjo');const href=await link.getAttribute('href');const original=await link.getAttribute('data-original-url');t.titleExact=await root.locator('h1').getAttribute('aria-label')===e.title;t.genericHidden=await page.locator('#generic > .reading').isHidden();await link.press('Enter');const d=root.locator('dialog');await d.waitFor({state:'visible'});const img=d.locator('img');await img.evaluate(im=>im.decode());t.asset=await img.evaluate((im,{href,original})=>({same:im.getAttribute('src')===window.DAD_LOCAL.images[original].path,local:href.startsWith('media/local/images/'),dimensions:[im.naturalWidth,im.naturalHeight]}),{href,original});t.modalDecoded=await img.evaluate(im=>im.naturalWidth>0);await page.keyboard.press('Escape');await d.waitFor({state:'hidden'});t.focusReturned=await link.evaluate(el=>el.getRootNode().activeElement===el);
 for(const [width,height] of [[1440,900],[1024,768],[390,844],[320,568],[844,390]]){
 await page.setViewportSize({width,height});await page.waitForTimeout(160);t.viewports.push(await page.evaluate(({width,height})=>({width,height,overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth)}),{width,height}));
 }
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(160);
 t.reduced=await page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
 await page.locator('a.skip').press('Enter');t.skip=await root.evaluate(el=>el.shadowRoot.activeElement?.classList.contains('reading')===true);
 t.noExternalImageRequests=requests.length===0;
 }catch(err){t.error=String(err).slice(0,1200)}
 report.tests.push(t);if(t.error||errors.length||!t.titleExact||!t.asset?.same||!t.asset?.local||!t.modalDecoded||!t.focusReturned||!t.skip||!t.genericHidden||t.viewports.length!==5||t.viewports.some(v=>v.overflow>1)||!t.noExternalImageRequests)report.issues.push(e.id);
 console.log(JSON.stringify(t));await ctx.close();
}
}finally{await browser?.close();server.close()}
console.log('REPORT '+JSON.stringify(report));if(report.issues.length||report.tests.length!==entries.length)process.exitCode=1;
