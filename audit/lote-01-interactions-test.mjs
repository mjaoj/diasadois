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

const report={focus:[],doentes:{},janela:{},silence:{},errors:[]};
let browser;try{
browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1440,height:900}});
const page=await context.newPage();page.on('pageerror',e=>report.errors.push(String(e)));
async function go(id,root){await page.goto(url+'#'+id,{waitUntil:'domcontentloaded'});const loc=page.locator('#'+root);await loc.waitFor({state:'visible',timeout:7000});return loc}
for(const [id,root] of entries){
 const result={id,root};try{
  const loc=await go(id,root);const focus=page.locator('#focus');await focus.focus();await page.keyboard.press('Enter');
  await page.waitForTimeout(120);result.focusMode=await page.evaluate(()=>document.body.classList.contains('focus'));result.bodyReadable=await page.locator('#generic').isVisible();
  result.presentation=await loc.isVisible()?'individual':'generic';await focus.focus();await page.keyboard.press('Enter');await loc.waitFor({state:'visible',timeout:7000});result.restored=true;
 }catch(e){result.error=String(e).slice(0,600)}
 report.focus.push(result);
}
try{
 const loc=await go('p-1276500696245752926','dad-doentes'),im=loc.locator('#dn-source');await im.evaluate(i=>i.decode());
 const src=await im.getAttribute('src');const sha=createHash('sha256').update(await readFile(src)).digest('hex');
 report.doentes={source:src,sha,match:sha==='88bc88243de4723e94f5bc42d1033bad54f0f9e8711de34ba0ba8668ff9e25fa',dimensions:await im.evaluate(i=>[i.naturalWidth,i.naturalHeight])};
 const b=loc.locator('#dn-enlarge');await b.focus();await page.keyboard.press('Enter');await loc.locator('dialog').waitFor({state:'visible'});await page.keyboard.press('Escape');report.doentes.modalClosed=!(await loc.locator('dialog').isVisible());report.doentes.focusReturned=await b.evaluate(x=>document.activeElement===x);
 await loc.locator('#dn-plain').click();report.doentes.plain=await loc.locator('#dn-plain').getAttribute('aria-pressed');await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));await page.waitForTimeout(250);report.doentes.plainBlackout=await loc.getAttribute('data-blackout');
 await loc.locator('#dn-plain').click();await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(200);report.doentes.reducedBlackout=await loc.getAttribute('data-blackout');await page.emulateMedia({reducedMotion:'no-preference'});
}catch(e){report.doentes.error=String(e).slice(0,700)}
try{
 const loc=await go('p-990727968734429900','dad-janela-port');const anchors=loc.locator('.prose a');report.janela.anchors=await anchors.count();report.janela.media=[];
 const cues=loc.locator('.cue[data-kind=image]');const seen=new Set();
 for(let i=0;i<await cues.count();i++){
  const a=cues.nth(i),href=await a.getAttribute('href');if(seen.has(href))continue;seen.add(href);let item={href,label:await a.innerText()};try{await a.focus();await page.keyboard.press('Enter');const d=loc.locator('dialog');await d.waitFor({state:'visible',timeout:4000});
  const im=loc.locator('#media-img');await im.evaluate(i=>Promise.race([i.decode().catch(()=>{}),new Promise(r=>setTimeout(r,3000))]));item.image=await im.evaluate(x=>({width:x.naturalWidth,height:x.naturalHeight,complete:x.complete}));item.status=await loc.locator('#media-status').innerText();await page.keyboard.press('Escape');item.closed=!(await d.isVisible());item.focus=await a.evaluate(x=>x.getRootNode().activeElement===x);
  }catch(e){item.error=String(e).slice(0,400);await page.keyboard.press('Escape')}report.janela.media.push(item)
 }
 const audioCue=loc.locator('.cue[data-kind=audio]').first();await audioCue.focus();await page.keyboard.press('Enter');await loc.locator('#audio-slot').waitFor({state:'visible',timeout:4000});await page.waitForTimeout(1500);
 report.janela.audio=await loc.locator('#audio').evaluate(a=>({source:a.getAttribute('src'),paused:a.paused,readyState:a.readyState,currentTime:a.currentTime,error:a.error?.code||null}));await loc.locator('#stop').click();report.janela.audioClosed=!(await loc.locator('#audio-slot').isVisible());report.janela.audioPaused=await loc.locator('#audio').evaluate(a=>a.paused);report.janela.audioFocus=await audioCue.evaluate(a=>a.getRootNode().activeElement===a);
}catch(e){report.janela.error=String(e).slice(0,700)}
try{
 const loc=await go('p-5928207239501075227','dad-silence-estudo03');const a=loc.locator('audio');await loc.locator('#silence').click();await page.waitForTimeout(250);const before=await a.evaluate(a=>a.currentTime);await page.evaluate(()=>scrollTo(0,document.body.scrollHeight));await page.waitForTimeout(300);report.silence.pausePersistent=await a.evaluate(a=>a.paused&&Number.isFinite(a.currentTime));report.silence.timeStable=await a.evaluate((a,b)=>Math.abs(a.currentTime-b)<.05,before);
 const sound=loc.locator('#sound');await sound.focus();await page.keyboard.press('Enter');await page.waitForTimeout(1500);report.silence.resumed=await a.evaluate(a=>!a.paused&&a.readyState>=2&&a.currentTime>0);await page.evaluate(()=>{window.__audio=document.querySelector('#dad-silence-estudo03').shadowRoot.querySelector('audio');location.hash='#p-5713692733865415110'});await loc.waitFor({state:'detached'});report.silence.unmounted=true;report.silence.stoppedOnExit=await page.evaluate(()=>window.__audio.paused&&!window.__audio.hasAttribute('src'));
}catch(e){report.silence.error=String(e).slice(0,700)}
await context.close();
}finally{await browser?.close();server.close()}
console.log('REPORT '+JSON.stringify(report));
const fail=report.errors.length||report.focus.some(x=>x.error||!x.focusMode||!x.bodyReadable||!x.restored)||!report.doentes.match||!report.doentes.modalClosed||!report.doentes.focusReturned||Number(report.doentes.plainBlackout)!==0||Number(report.doentes.reducedBlackout)!==0||report.janela.error||report.janela.media?.some(x=>x.error||!x.closed||!x.focus)||report.janela.anchors!==15||!report.janela.audioClosed||!report.janela.audioPaused||!report.janela.audioFocus||!report.silence.pausePersistent||!report.silence.timeStable||!report.silence.resumed||!report.silence.stoppedOnExit;
if(fail)process.exitCode=1;
