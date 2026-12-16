// Lote 01: ensaio integrado sem ativação/publicação. Mídia autêntica, sem substitutos.
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdtemp,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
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




const temp=await mkdtemp(resolve(tmpdir(),'dad-zoom-'));
const ext=resolve(temp,'extension');await (await import('node:fs/promises')).mkdir(ext);
await writeFile(resolve(ext,'manifest.json'),JSON.stringify({manifest_version:3,name:'Local audit zoom',version:'1.0',permissions:['tabs'],background:{service_worker:'worker.js'}}));
await writeFile(resolve(ext,'worker.js'),'chrome.runtime.onInstalled.addListener(()=>{});');
const report={tests:[],issues:[],scope:'Chrome native tab zoom via chrome.tabs.setZoom; Chromium accessibility tree, not actual screen reader'};
let context;
try{
 context=await chromium.launchPersistentContext(resolve(temp,'profile'),{channel:'chromium',headless:false,viewport:null,args:['--disable-extensions-except='+ext,'--load-extension='+ext,'--window-size=1440,900','--autoplay-policy=user-gesture-required']});
 const worker=context.serviceWorkers()[0]||await context.waitForEvent('serviceworker',{timeout:15000});
 const page=context.pages()[0]||await context.newPage();
 const cdp=await context.newCDPSession(page);
 await cdp.send('Accessibility.enable');
 async function zoom(factor){const actual=await worker.evaluate(async({url,factor})=>{const tabs=await chrome.tabs.query({});const tab=tabs.find(t=>t.url?.startsWith(url));if(!tab)throw Error('Audit tab not found');await chrome.tabs.setZoom(tab.id,factor);return chrome.tabs.getZoom(tab.id)},{url,factor});await page.waitForTimeout(300);return actual}
 const names=['A Alegria de Poder Aproveitar Uma Festa','Venha Me Buscar','Um Forte Sabor de Anonas Frescas','Não Sou Eu','Silence','Primeiras Impressões','Últimas Impressões','Janela','Doentes'];
 for(let i=0;i<entries.length;i++){
  const [id,root]=entries[i];const t={id,root,zoom:[],errors:[]};const errors=e=>t.errors.push(String(e));page.on('pageerror',errors);
  try{
   await page.goto(url+'#'+id,{waitUntil:'domcontentloaded',timeout:30000});const loc=page.locator('#'+root);await loc.waitFor({state:'visible',timeout:7000});await zoom(1);
   const tree=await cdp.send('Accessibility.getFullAXTree');const visible=tree.nodes.filter(n=>!n.ignored);const norm=s=>String(s??'').replace(/\s+/g,' ').trim();
   t.accessibility={heading:visible.filter(n=>n.role?.value==='heading').map(n=>n.name?.value),title:visible.some(n=>n.role?.value==='heading'&&norm(n.name?.value)===names[i]),previous:visible.some(n=>n.role?.value==='button'&&n.name?.value==='Publicação anterior'),next:visible.some(n=>n.role?.value==='button'&&n.name?.value==='Próxima publicação'),images:visible.filter(n=>n.role?.value==='image').map(n=>n.name?.value),buttonNames:visible.filter(n=>n.role?.value==='button').map(n=>n.name?.value)};
   for(const factor of [1,2,4]){
    const actual=await zoom(factor);const metrics=await page.evaluate(root=>{const el=document.getElementById(root),r=el.shadowRoot||el;const heading=r.querySelector('h1');return {viewport:innerWidth,height:innerHeight,dpr:devicePixelRatio,overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth),rootOverflow:Math.max(0,el.scrollWidth-el.clientWidth),titleVisible:!!heading&&heading.getBoundingClientRect().width>0&&heading.getBoundingClientRect().height>0,scrollHeight:document.documentElement.scrollHeight}},root);
    const skip=page.locator('a.skip');await skip.focus();await page.keyboard.press('Enter');await page.waitForTimeout(100);
    const within=await loc.evaluate(el=>{let active=document.activeElement;while(active?.shadowRoot?.activeElement)active=active.shadowRoot.activeElement;return el===active||el.contains(active)||!!el.shadowRoot?.contains(active)});
    const footer=loc.locator('button[data-step="1"]');await footer.scrollIntoViewIfNeeded();const control=await footer.isVisible();t.zoom.push({factor,actual,...metrics,skip:within,nextVisible:control});
   }
   if(root==='dad-silence-estudo03'){
    await zoom(1);await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(300);
    t.silenceTitle=await loc.evaluate(el=>{const r=el.shadowRoot,h=r.querySelector('h1'),b=h.getBoundingClientRect(),s=getComputedStyle(h);let hits=[];for(const x of [.15,.5,.85])for(const y of [.25,.5,.75]){const n=r.elementFromPoint(b.x+b.width*x,b.y+b.height*y);hits.push({tag:n?.tagName,own:!!n&&(n===h||h.contains(n))})}return{bounds:{x:b.x,y:b.y,width:b.width,height:b.height},color:s.color,hits}});
    const sound=loc.locator('#sound'),pause=loc.locator('#silence'),audio=loc.locator('audio');t.audioInitial=await audio.evaluate(a=>({paused:a.paused,readyState:a.readyState,error:a.error?.code||null}));await sound.press('Enter');await page.waitForTimeout(1200);t.audioAfterUser=await audio.evaluate(a=>({paused:a.paused,readyState:a.readyState,currentTime:a.currentTime}));await pause.press('Enter');t.pauseAfterKeyboard=await audio.evaluate(a=>a.paused);
   }
  }catch(e){t.error=String(e).slice(0,1200)}
  page.off('pageerror',errors);report.tests.push(t);if(t.error||t.errors.length||!t.accessibility?.title||!t.accessibility?.previous||!t.accessibility?.next||t.zoom.length!==3||t.zoom.some(z=>Math.abs(z.actual-z.factor)>1e-9||z.overflow>1||z.rootOverflow>1||!z.skip||!z.titleVisible||!z.nextVisible)||t.pauseAfterKeyboard===false)report.issues.push({id,error:t.error,zoom:t.zoom,accessibility:t.accessibility,errors:t.errors});console.log(JSON.stringify(t));await zoom(1).catch(()=>{});
 }
}finally{await context?.close();server.close();await rm(temp,{recursive:true,force:true});}
console.log('REPORT '+JSON.stringify(report));if(report.issues.length||report.tests.length!==9)process.exitCode=1;
