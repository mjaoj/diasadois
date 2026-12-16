// Lote 01: ensaio integrado sem ativação/publicação. Mídia autêntica, sem substitutos.
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdtemp,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {resolve,extname,sep} from 'node:path';
import {createHash} from 'node:crypto';
const base=resolve('.');
const entries=[{"id":"p-6670903597393221003","title":"Lugar Como Imaginado (Tripe i-ii)","asset":"photo-065","path":"assets/lugar-como-imaginado-port.js","root":"dad-lugar-como-imaginado-port"},{"id":"p-8493380267995414069","title":"Os Bongós (Tripe i-iii)","asset":"photo-066","path":"assets/os-bongos-port.js","root":"dad-os-bongos-port"},{"id":"p-723692448273492729","title":"Luminosidade (Tripe i-iv)","asset":"photo-065","path":"assets/luminosidade-port.js","root":"dad-luminosidade-port"},{"id":"p-4380000098845683355","title":"Os Bonequinhos (Tripe i-v)","asset":"photo-067","path":"assets/os-bonequinhos-port.js","root":"dad-os-bonequinhos-port"},{"id":"p-4679678341478645279","title":"Será Que Já São Três Horas? (Tripe i-vi)","asset":"photo-068","path":"assets/sera-tres-horas-port.js","root":"dad-sera-tres-horas-port"},{"id":"p-6957404488293942450","title":"Cor-de-Rosa (Tripe i-vii)","asset":"photo-069","path":"assets/cor-de-rosa-port.js","root":"dad-cor-de-rosa-port"},{"id":"p-2676870487441968633","title":"Um Azul (Tripe i-ix)","asset":"photo-070","path":"assets/um-azul-port.js","root":"dad-um-azul-port"}];
const staged=entries.map(e=>e.path.replace(/^assets\//,'').replace(/\.js$/,''));
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.mp3':'audio/mpeg','.svg':'image/svg+xml','.json':'application/json'};
const server=createServer(async(req,res)=>{try{
 let p=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(p==='/')p='/index.html';
 const file=resolve(base,'.'+p);if(!file.startsWith(base+sep)){res.writeHead(403);res.end();return}
 let b=await readFile(file);
 if(p==='/index.html'){let html=b.toString().replace('</head>','<link rel="stylesheet" href="assets/lote-02-ports.css"></head>').replace('</body>',staged.map(n=>'<script src="assets/'+n+'.js"></script>').join('')+'</body>');b=Buffer.from(html)}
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
 const img=root.locator('#image');await img.evaluate(im=>im.decode());
 t.asset=await img.evaluate((im,asset)=>({same:im.src===window.DAD_ASSETS[asset].data,local:im.src.startsWith('data:image/'),dimensions:[im.naturalWidth,im.naturalHeight]}),e.asset);
 t.titleExact=await root.locator('h1').getAttribute('aria-label')===e.title;
 t.genericHidden=await page.locator('#generic > .reading').isHidden();
 const photo=root.locator('#photo');await photo.press('Enter');const d=root.locator('dialog');await d.waitFor({state:'visible'});t.modalDecoded=await d.locator('img').evaluate(async im=>{await im.decode();return im.naturalWidth>0});
 await page.keyboard.press('Escape');await d.waitFor({state:'hidden'});t.focusReturned=await photo.evaluate(el=>el.getRootNode().activeElement===el);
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
