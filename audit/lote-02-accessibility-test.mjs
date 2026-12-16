// Lote 01: ensaio integrado sem ativação/publicação. Mídia autêntica, sem substitutos.
import {chromium,webkit} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {createHash} from 'node:crypto';
const base=resolve('.');
const entries=[["p-6670903597393221003","dad-lugar-como-imaginado-port"],["p-8493380267995414069","dad-os-bongos-port"],["p-723692448273492729","dad-luminosidade-port"],["p-4380000098845683355","dad-os-bonequinhos-port"],["p-4679678341478645279","dad-sera-tres-horas-port"],["p-6957404488293942450","dad-cor-de-rosa-port"],["p-2676870487441968633","dad-um-azul-port"]];
const staged=["lugar-como-imaginado-port","os-bongos-port","luminosidade-port","os-bonequinhos-port","sera-tres-horas-port","cor-de-rosa-port","um-azul-port"];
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



const report={tests:[],issues:[]};
try{
for(const [engine,type] of [['chromium',chromium],['webkit',webkit]]){
 const browser=await type.launch({headless:true});
 try{
 for(const [id,root] of entries){
  const context=await browser.newContext({viewport:{width:1440,height:900}});
  const page=await context.newPage();const errors=[];await page.route(/https?:\/\/[^/]*(?:blogspot\.com|ggpht\.com|googleusercontent\.com)(?:\/|$)/i,r=>r.abort());page.on('pageerror',e=>errors.push(String(e)));
  const t={engine,id,root,errors};try{
   const navigationStart=Date.now();
   await page.goto(url+'#'+id,{waitUntil:'domcontentloaded',timeout:30000});
   const loc=page.locator('#'+root);await loc.waitFor({state:'visible',timeout:7000});
   t.mountMs=Date.now()-navigationStart;
   const audit=await new AxeBuilder({page}).include('#'+root).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
   t.violations=audit.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}));
   t.incomplete=audit.incomplete.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,html:n.html,summary:n.failureSummary,checks:n.any.map(c=>({id:c.id,data:c.data,message:c.message}))}))}));
   const skip=page.locator('a.skip');await skip.focus();await page.keyboard.press('Enter');await page.waitForTimeout(100);
   t.skip=await page.evaluate(root=>{let el=document.activeElement;while(el?.shadowRoot?.activeElement)el=el.shadowRoot.activeElement;const r=document.getElementById(root);return {active:el?.id||el?.className||el?.tagName,within:!!el&&(r===el||r?.contains(el)||r?.shadowRoot?.contains(el)||el===document.getElementById('main'))}},root);
   t.computed=await loc.evaluate(el=>{const r=el.shadowRoot||el;return Array.from(r.querySelectorAll('h1,h2,.meta,.comment-count,.track,.status,.ft-meta,.vb-meta,.an-meta,.dn-meta,.endnote,.position,button:not([disabled])')).filter(x=>x.getBoundingClientRect().width>0&&x.getBoundingClientRect().height>0).slice(0,30).map(x=>{let s=getComputedStyle(x);let backgrounds=[];for(let p=x;p&&backgrounds.length<12;p=p.parentElement||p.getRootNode().host){let z=getComputedStyle(p);if(z.backgroundColor!=='rgba(0, 0, 0, 0)'||z.backgroundImage!=='none')backgrounds.push({color:z.backgroundColor,image:z.backgroundImage});}return {tag:x.tagName,cls:x.className?.baseVal||x.className,label:(x.innerText||x.getAttribute('aria-label')||'').slice(0,100),color:s.color,fontSize:s.fontSize,fontWeight:s.fontWeight,backgrounds};});});
   await page.setViewportSize({width:720,height:900});await page.waitForTimeout(120);
   t.reflow720=await page.evaluate(()=>Math.max(0,document.documentElement.scrollWidth-innerWidth));
   await page.setViewportSize({width:320,height:568});await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(150);
   t.reflow320=await page.evaluate(()=>Math.max(0,document.documentElement.scrollWidth-innerWidth));
   t.rootOverflow=await loc.evaluate(el=>Math.max(0,el.scrollWidth-el.clientWidth));
   t.headings=await loc.evaluate(el=>{const r=el.shadowRoot||el;return Array.from(r.querySelectorAll('h1')).map(h=>h.textContent)});
   t.mediaReduced=await page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
  }catch(e){t.error=String(e).slice(0,1000)}
  report.tests.push(t);
  if(t.error||errors.length||t.violations?.length||!t.skip?.within||t.reflow720>1||t.reflow320>1||t.rootOverflow>1)report.issues.push({engine,id,error:t.error,violations:t.violations?.map(v=>v.id),skip:t.skip,reflow:[t.reflow720,t.reflow320,t.rootOverflow],errors});
  console.log(JSON.stringify(t));await context.close();
 }
 }finally{await browser.close()}
}
}finally{server.close()}
console.log('REPORT '+JSON.stringify(report));
if(report.issues.length||report.tests.length!==14)process.exitCode=1;
