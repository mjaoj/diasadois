/* Technical integration only. Source bodies and approved standalone HTML remain unchanged. */
(()=>{
'use strict';
const historical=u=>/(^|\.)(blogspot\.[a-z.]+|blogger\.com|blogger\.googleusercontent\.com|ggpht\.com)$/i.test(u.hostname);
const observedFrames=new WeakSet(), cleanedDocs=new WeakSet();
const notes={
 'p-5404435154875788231':/^(?:dias\s*a\s*dois\s*\/\s*)?Estudo\s*0?1\b|^ESTUDO GRÁFICO\b/i,
 'p-3703402877385437828':/^01\s*\/\s*ESTUDO GRÁFICO$/i,
 'p-3637295212473149874':/^Estudo 01 · A travessia$/i
};
function cleanLinks(root){
 for(const a of root.querySelectorAll('a[href]')){
  let u;try{u=new URL(a.getAttribute('href'),a.ownerDocument.baseURI)}catch{continue}
  if(!historical(u))continue;
  const image=window.DAD_LOCAL?.images?.[u.href]?.path;
  if(image){a.href=new URL(image,location.href).href;continue}
  if(/^(?:publicação original|blog original|ver no blogger|abrir no blogger|blogger|fonte original|consultar referência)(?:\s*[↗→])?$/i.test(a.textContent.trim())){a.hidden=true;a.style.setProperty('display','none','important')}
  a.removeAttribute('href');a.removeAttribute('target');
  // Prevent legacy onclick navigation while keeping words and inline formatting.
  if(a.hasAttribute('onclick'))a.removeAttribute('onclick');
 }
}
function cleanFrame(frame,id){
 const doc=frame.contentDocument;if(!doc?.body)return;
 for(const h of doc.querySelectorAll('header')){
  for(const el of h.querySelectorAll('a,span,b,strong,div,small')){
   if(!el.querySelector('button,input,nav,h1,h2')&&/^dias\s*a\s*dois$/i.test(el.textContent.trim().replace(/\s+/g,' '))){
    el.style.setProperty('visibility','hidden','important');el.style.setProperty('pointer-events','none','important');
   }
  }
 }
 const rule=notes[id];
 if(rule)for(const el of doc.querySelectorAll('header *,aside *,main *,footer *')){
  if(!el.children.length&&rule.test(el.textContent.trim()))el.style.setProperty('display','none','important');
 }
 cleanLinks(doc);
 if(!cleanedDocs.has(doc)){cleanedDocs.add(doc);doc.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;try{if(historical(new URL(a.href)))e.preventDefault()}catch{}},true);}
}
function cleanPage(){
 cleanLinks(document);
 for(const host of document.querySelectorAll('*'))if(host.shadowRoot)cleanLinks(host.shadowRoot);
 for(const f of document.querySelectorAll('iframe')){try{if(!observedFrames.has(f)){observedFrames.add(f);f.addEventListener('load',()=>cleanFrame(f,document.body.dataset.page))}if(f.contentDocument?.body)cleanFrame(f,document.body.dataset.page)}catch{}}
}
window.DADIntegration={cleanFrame};
const outerHeader=document.querySelector('body>header');
function updateHeader(){
 if(!outerHeader)return;
 const h=outerHeader.getBoundingClientRect().height+'px';
 document.documentElement.style.setProperty('--dad-integrated-header',h);
 for(const [selector,variable] of [['.aprovado-shell','--aprovado-head'],['.lote08-shell','--lote08-head'],['.lote09-shell','--lote09-head']])for(const root of document.querySelectorAll(selector))root.style.setProperty(variable,h);
}
if(outerHeader)new ResizeObserver(updateHeader).observe(outerHeader);
let pending=false;
function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;updateHeader();cleanPage()})}
new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-page','href']});
document.addEventListener('click',e=>{const a=e.composedPath().find(x=>x?.tagName==='A'&&x.href);if(a)try{if(historical(new URL(a.href)))e.preventDefault()}catch{}},true);
schedule();
})();
