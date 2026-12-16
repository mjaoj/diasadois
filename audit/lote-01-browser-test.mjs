// Lote 01: ensaio integrado sem ativação/publicação. Mídia autêntica, sem substitutos.
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {createHash} from 'node:crypto';
const base=resolve('.');
const entries=[
['p-5713692733865415110','dad-festa'],
['p-8192549122197207186','dad-venha'],
['p-3885308368987332380','dad-anonas'],
['p-1952829215101036996','dad-nao-sou-eu'],
['p-5928207239501075227','dad-silence-estudo03'],
['p-2743500895237122204','dad-primeiras-impressoes-port'],
['p-8329847561649905661','dad-ultimas-impressoes-port'],
['p-990727968734429900','dad-janela-port'],
['p-1276500696245752926','dad-doentes']
];
const staged=['silence-estudo03','primeiras-impressoes-port','ultimas-impressoes-port','janela-port'];
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.mp3':'audio/mpeg','.svg':'image/svg+xml','.json':'application/json'};
const server=createServer(async(req,res)=>{try{
 let p=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(p==='/')p='/index.html';
 const file=resolve(base,'.'+p);if(!file.startsWith(base+sep)){res.writeHead(403);res.end();return}
 let b=await readFile(file);
 if(p==='/index.html'){let html=b.toString().replace('</head>','<link rel="stylesheet" href="assets/silence-estudo03.css"><link rel="stylesheet" href="assets/lote-01-ports.css"></head>').replace('</body>',staged.map(n=>'<script src="assets/'+n+'.js"></script>').join('')+'</body>');b=Buffer.from(html)}
 res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream','Content-Length':b.length});res.end(b)
 }catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+'/';
let browser;const report={tests:[],galleryHashes:[],audio:[],issues:[]};
try{
 browser=await chromium.launch({headless:true});
 const media=JSON.parse(await readFile('audit/media-local-archive.json','utf8'));
 for(const [id,root] of entries){
  for(const [width,height] of [[320,568],[390,844],[844,390],[1024,768],[1440,900]]){
   const context=await browser.newContext({viewport:{width,height},reducedMotion:width===320?'reduce':'no-preference'});
   const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));
   const t={id,root,width,height,errors};try{
    await page.goto(url+'#'+id,{waitUntil:'domcontentloaded',timeout:20000});
    const loc=page.locator('#'+root);await loc.waitFor({state:'visible',timeout:7000});
    t.mounted=true;
    t.overflow=await page.evaluate(()=>Math.max(0,document.documentElement.scrollWidth-innerWidth));
    t.rootOverflow=await loc.evaluate(el=>Math.max(0,el.scrollWidth-el.clientWidth));
    t.genericHidden=await page.locator('#generic > .reading').evaluate(el=>getComputedStyle(el).display==='none');
    if(root.includes('impressoes')){
      const imgs=loc.locator('img').filter({hasNot:page.locator('dialog img')});
      await loc.locator('.photo img').evaluateAll(async imgs=>{await Promise.all(imgs.map(i=>i.decode()))});
      t.gallery=await loc.locator('.photo img').evaluateAll(imgs=>imgs.map(i=>({src:i.getAttribute('src'),w:i.naturalWidth,h:i.naturalHeight})));
      if(width===1440){for(const x of t.gallery){const path=x.src.replace(/^https?:\/\/[^/]+\/diasadois\//,'');const hash=createHash('sha256').update(await readFile(path)).digest('hex');const expected=Object.values(media.images).find(v=>v.path===path)?.sha256;report.galleryHashes.push({path,hash,expected,match:hash===expected})}
        const first=loc.locator('.photo').first();await first.focus();await page.keyboard.press('Enter');await loc.locator('dialog').waitFor({state:'visible'});await page.keyboard.press('Escape');t.modalClosed=!(await loc.locator('dialog').isVisible());t.focusReturned=await first.evaluate(el=>el.getRootNode().activeElement===el);
      }
    }
    if(root==='dad-silence-estudo03'&&width===1440){const audio=loc.locator('audio');const record={source:await audio.getAttribute('src'),autoplay:await audio.getAttribute('autoplay')!==null};await page.waitForTimeout(1800);record.initial=await audio.evaluate(a=>({paused:a.paused,readyState:a.readyState,error:a.error?.code||null,currentTime:a.currentTime}));await loc.locator('#sound').click();await page.waitForTimeout(1000);record.afterClick=await audio.evaluate(a=>({paused:a.paused,readyState:a.readyState,error:a.error?.code||null,currentTime:a.currentTime}));await loc.locator('#silence').click();record.paused=await audio.evaluate(a=>a.paused);record.status=await loc.locator('#status').innerText();report.audio.push(record)}
    if(width===1440&&root.includes('impressoes')){const link=loc.locator('.related-work a');const href=await link.getAttribute('href');await link.click();await page.waitForFunction(h=>document.body.dataset.page===h.slice(1),href);t.reciprocal=true;t.unmounted=await loc.count()===0;}
    else{await page.evaluate(()=>{location.hash='#p-5713692733865415110'});if(root!=='dad-festa'){await loc.waitFor({state:'detached',timeout:5000});t.unmounted=true}}
   }catch(e){t.error=String(e).slice(0,1000)}
   report.tests.push(t);if(t.error||t.errors.length||t.overflow>1||t.rootOverflow>1||t.genericHidden===false||t.modalClosed===false||t.focusReturned===false||t.unmounted===false)report.issues.push(t);
   console.log(JSON.stringify(t));await context.close();
  }
 }
}finally{await browser?.close();server.close()}
console.log('REPORT '+JSON.stringify(report));
if(report.issues.length||report.galleryHashes.length!==10||report.galleryHashes.some(x=>!x.match)||report.audio.some(a=>!a.paused))process.exitCode=1;
