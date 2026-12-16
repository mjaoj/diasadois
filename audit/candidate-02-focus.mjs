// Lote 01: ensaio integrado sem ativação/publicação. Mídia autêntica, sem substitutos.
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {createHash} from 'node:crypto';
const base=resolve('.');
const entries=[["p-8829597443547141797","dad-flowers-for-me-port"],["p-6670903597393221003","dad-lugar-como-imaginado-port"],["p-8493380267995414069","dad-os-bongos-port"],["p-723692448273492729","dad-luminosidade-port"],["p-4380000098845683355","dad-os-bonequinhos-port"],["p-4679678341478645279","dad-sera-tres-horas-port"],["p-6957404488293942450","dad-cor-de-rosa-port"],["p-2676870487441968633","dad-um-azul-port"]];
const staged=['silence-estudo03','primeiras-impressoes-port','ultimas-impressoes-port','janela-port'];
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.mp3':'audio/mpeg','.svg':'image/svg+xml','.json':'application/json'};
const server=createServer(async(req,res)=>{try{
 let p=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(p==='/')p='/index.html';
 const file=resolve(base,'.'+p);if(!file.startsWith(base+sep)){res.writeHead(403);res.end();return}
 let b=await readFile(file);
 res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream','Content-Length':b.length});res.end(b)
 }catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+'/';


const report={focus:[],errors:[]};let browser;
try{
 browser=await chromium.launch({headless:true});
 const context=await browser.newContext({viewport:{width:1440,height:900}});
 const page=await context.newPage();page.on('pageerror',e=>report.errors.push(String(e)));
 for(const [id,root] of entries){
  const result={id,root};try{
   await page.goto(url+'#'+id,{waitUntil:'domcontentloaded'});
   const loc=page.locator('#'+root);await loc.waitFor({state:'visible',timeout:7000});
   const settings=page.locator('#settings'),prefs=page.locator('#prefs'),focus=page.locator('#focus');
   async function toggle(){const archive=page.locator('#archive');const opener=page.locator('header button[data-panel="índice"]');await opener.press('Enter');await archive.waitFor({state:'visible',timeout:4000});await settings.press('Enter');await prefs.waitFor({state:'visible',timeout:4000});await focus.press('Enter');await prefs.waitFor({state:'hidden',timeout:4000});if(await archive.isVisible()){await page.locator('#archive button[data-close="archive"]').press('Enter');await archive.waitFor({state:'hidden',timeout:4000});}}
   await toggle();result.focusMode=await page.evaluate(()=>document.body.classList.contains('focus'));
   result.presentation=await loc.isVisible()?'individual':'generic';
   result.reading=await page.locator('#generic').evaluate(el=>{const r=el.querySelector(':scope > .reading');return !!r&&getComputedStyle(r).display!=='none'&&r.getBoundingClientRect().height>0});
   result.individualVisible=await loc.isVisible();
   result.bodyReadable=result.reading||result.individualVisible;
   await toggle();result.focusOff=await page.evaluate(()=>!document.body.classList.contains('focus'));await loc.waitFor({state:'visible',timeout:7000});result.restored=true;
  }catch(e){result.error=String(e).slice(0,1000)}
  report.focus.push(result);
 }
 await context.close();
}finally{await browser?.close();server.close()}
console.log('REPORT '+JSON.stringify(report));
if(report.errors.length||report.focus.length!==entries.length||report.focus.some(x=>x.error||!x.focusMode||!x.bodyReadable||!x.focusOff||!x.restored))process.exitCode=1;
