/* Technical integration only. Source bodies and approved standalone HTML remain unchanged. */
(()=>{
'use strict';
const historical=u=>/(^|\.)(blogspot\.[a-z.]+|blogger\.com|blogger\.googleusercontent\.com|ggpht\.com)$/i.test(u.hostname);
const observedFrames=new WeakSet(), cleanedDocs=new WeakSet(), observedShadows=new WeakSet();
const notes={
 'p-1663457707945711118':/^estudo individual · 02 \/ rev\. 5$/i,
 'p-5404435154875788231':/^(?:dias\s*a\s*dois\s*\/\s*)?Estudo\s*0?1\b|^ESTUDO GRÁFICO\b/i,
 'p-3703402877385437828':/^01\s*\/\s*ESTUDO GRÁFICO$/i,
 'p-3637295212473149874':/^Estudo 01 · A travessia$/i
};
const hiddenPresentation=/^(?:fim da publicação|fim da postagem|publicação anterior|próxima publicação|postagem anterior|próxima postagem|só texto|só conteúdo|somente texto|somente conteúdo|ver composição|mostrar composição|voltar ao estudo|voltar à composição|content only|text only|show composition|back to composition|view composition)$/i;
function hide(el){if(!el.hasAttribute('data-dad-hidden')){el.setAttribute('data-dad-hidden','');el.style.setProperty('display','none','important')}}
function makeLink(doc,kind,value){
 const a=doc.createElement('a');a.textContent=value;const q=new URLSearchParams({acervo:kind==='author'?'dois':'categoria',[kind==='author'?'autor':'categoria']:value});
 a.href=new URL('?'+q.toString()+'#'+document.body.dataset.page,location.href).href;
 a.addEventListener('click',e=>{e.preventDefault();window.DADNavigation?.[kind](value)});return a;
}
function normalize(root,id){
 window.DADSpacing?.apply(root,id);
 const p=window.DAD_POSTS?.find(x=>x.id===id);if(!p)return;
 for(const el of root.querySelectorAll('.meta,.metadata,.byline,.field-meta,.reading-meta')){
  if(el.closest('.comment,.original-comments,.dad-common-comments')||el.dataset.dadMeta===id)continue;
  const t=el.textContent.trim();if(!t.toLocaleLowerCase('pt-BR').includes(p.author.toLocaleLowerCase('pt-BR')))continue;
  const doc=el.ownerDocument;
  const author=doc.createElement('span');author.className='author';author.append(makeLink(doc,'author',p.author));
  const time=doc.createElement('time');time.dateTime=p.date;time.textContent=p.date.split('-').reverse().join('.');
  el.replaceChildren(author,doc.createTextNode(' · '),time);
  for(const c of p.cats||[])el.append(doc.createTextNode(' · '),makeLink(doc,'category',c));
  el.dataset.dadMeta=id;
 }
 for(const e of root.querySelectorAll('.original-comments,.comments,.comment-new,#comments,#generic-comments,.endnote,.end-note,.viewnav')){
  if(e.closest('#common-comments')||e.hasAttribute('data-dad-meta'))continue;
  if(e.matches('.comments,#comments')&&!/coment|comment/i.test(e.textContent)&&!e.querySelector('.comment'))continue;
  hide(e);
 }
 for(const e of root.querySelectorAll('button,a,footer span,footer small,footer p,aside small,header small')){
  if(e===document.getElementById('focus')||e.closest('#common-comments')||e.closest('article.prose,.original-prose'))continue;
  const t=e.textContent.trim().replace(/\s+/g,' '),label=e.getAttribute('aria-label')||'';
  if(hiddenPresentation.test(t)||/^(?:publicação|postagem) (?:anterior|próxima)$/i.test(label))hide(e);
 }
 if(id==='p-6863151754659286559')for(const e of root.querySelectorAll('.note'))if(/Conferência direta com o XML|Estudo gráfico independente/i.test(e.textContent))hide(e);
 window.DADReaderUI?.apply(root,id);
 const styleRoot=root.nodeType===9?root.head:root.nodeType===11?root:null;
 if(styleRoot&&!styleRoot.querySelector('style[data-dad-shared]')&&root!==document){
  const style=(root.ownerDocument||root).createElement('style');style.setAttribute('data-dad-shared','');style.textContent='[data-dad-meta] a{color:inherit;text-decoration:none}[data-dad-meta] a:hover,[data-dad-meta] a:focus-visible{text-decoration:underline;text-underline-offset:3px}[data-dad-hidden]{display:none!important}';styleRoot.append(style)
 }
}
let attempted=false,lastPage='',activeAudio=null;const hookedAudio=new WeakSet();
function localSource(a){
 const raw=a.getAttribute('src')||a.querySelector('source[src]')?.getAttribute('src')||a.currentSrc;if(!raw)return false;
 if(/^data:audio\//i.test(raw))return true;
 try{const u=new URL(raw,a.ownerDocument.baseURI);const base=new URL('media/local/audio/',location.href);return u.origin===base.origin&&u.pathname.startsWith(base.pathname)}catch{return false}
}
function activeRoots(){
 const page=[...document.querySelectorAll('main>.page')].find(e=>!e.hidden);if(!page)return [];
 const roots=[page];
 for(const e of page.querySelectorAll('*'))if(e.shadowRoot&&e.getClientRects().length)roots.push(e.shadowRoot);
 for(const f of page.querySelectorAll('iframe'))try{if(f.getClientRects().length&&f.contentDocument?.body&&f.contentDocument.URL!=='about:blank')roots.push(f.contentDocument)}catch{}
 return roots;
}
function stopAudio(){window.DADScrollAudio?.stop();for(const root of activeRoots())for(const a of root.querySelectorAll('audio'))a.pause();activeAudio=null;attempted=false;lastPage=''}
function audioCheck(){
 const id=document.body.dataset.page;if(id!==lastPage){lastPage=id;attempted=false;activeAudio=null}
 const page=document.querySelector('main>.page:not([hidden])');if(!page||page.hasAttribute('data-pending-composition'))return;
 window.DADScrollAudio?.scan();
 const roots=activeRoots(),composed=roots.length>1||[...page.classList].some(c=>c.endsWith('-active'));
 const media=roots.flatMap(r=>[...r.querySelectorAll('audio')]).filter(a=>localSource(a)&&(!composed||!a.closest('#generic > .reading,#generic > .field')));
 for(const a of media)if(!hookedAudio.has(a)){hookedAudio.add(a);a.addEventListener('play',()=>{if(activeAudio&&activeAudio!==a)activeAudio.pause();for(const other of media)if(other!==a)other.pause();window.DADPlayback?.stop();activeAudio=a})}
 if(attempted||window.DADScrollAudio?.isPure(id))return;
 const playing=media.find(a=>!a.paused);if(playing){attempted=true;activeAudio=playing;return}
 const a=media.find(a=>a.autoplay)||media[0];
 if(a){attempted=true;a.play().catch(()=>{if(!a.controls&&!a.ownerDocument.querySelector('button[aria-label*="udio"],button[aria-label*="som"]'))a.controls=true});return}
 if(!composed&&window.DADPlayback?.generic())attempted=true;
}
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
 normalize(doc,id);
 cleanLinks(doc);
 if(!cleanedDocs.has(doc)){cleanedDocs.add(doc);new MutationObserver(schedule).observe(doc.body,{subtree:true,attributes:true,attributeFilter:['src','controls','href','hidden'],childList:true});doc.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;try{if(historical(new URL(a.href)))e.preventDefault()}catch{}},true);}
}
function cleanPage(){
 cleanLinks(document);
 const id=document.body.dataset.page;const page=document.querySelector('main>.page:not([hidden])');if(page){normalize(page,id);for(const host of page.querySelectorAll('*'))if(host.shadowRoot){const shadow=host.shadowRoot;if(!observedShadows.has(shadow)){observedShadows.add(shadow);new MutationObserver(schedule).observe(shadow,{subtree:true,childList:true,attributes:true,attributeFilter:['src','controls','hidden']})}cleanLinks(shadow);normalize(shadow,id)}}
 for(const f of document.querySelectorAll('iframe')){try{if(!observedFrames.has(f)){observedFrames.add(f);f.addEventListener('load',()=>{cleanFrame(f,document.body.dataset.page);schedule()})}if(f.contentDocument?.body&&f.contentDocument.URL!=='about:blank'&&f.closest('main>.page:not([hidden])'))cleanFrame(f,document.body.dataset.page)}catch{}}
}
window.DADIntegration={cleanFrame,stopAudio,schedule};
const outerHeader=document.querySelector('body>header');
function updateHeader(){
 if(!outerHeader)return;
 const h=outerHeader.getBoundingClientRect().height+'px';
 document.documentElement.style.setProperty('--dad-integrated-header',h);
 for(const [selector,variable] of [['.aprovado-shell','--aprovado-head'],['.lote08-shell','--lote08-head'],['.lote09-shell','--lote09-head']])for(const root of document.querySelectorAll(selector))root.style.setProperty(variable,h);
}
if(outerHeader)new ResizeObserver(updateHeader).observe(outerHeader);
 window.addEventListener('resize',schedule,{passive:true});
let pending=false,lastRoute='',frameHandle=0,timerHandle=0;
function flush(){if(!pending)return;pending=false;cancelAnimationFrame(frameHandle);clearTimeout(timerHandle);updateHeader();const generic=document.getElementById('generic');if(generic?.hasAttribute('data-pending-composition')&&[...generic.classList].some(c=>c.endsWith('-active')))generic.removeAttribute('data-pending-composition');cleanPage();window.DADReaderUI?.toggle(activeRoots(),document.body.dataset.page);audioCheck()}
function schedule(){const route=document.body.dataset.page;if(route!==lastRoute){lastRoute=route;for(const delay of [180,600,1600,3500])setTimeout(()=>{if(document.body.dataset.page===route)schedule()},delay)}if(pending)return;pending=true;frameHandle=requestAnimationFrame(flush);timerHandle=setTimeout(flush,120)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&pending)flush();else schedule()});window.addEventListener('focus',()=>{if(pending)flush();else schedule()});
new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-page','src','href','class','hidden','controls','data-pending-composition']});
document.addEventListener('click',e=>{const a=e.composedPath().find(x=>x?.tagName==='A'&&x.href);if(a)try{if(historical(new URL(a.href)))e.preventDefault()}catch{}},true);
schedule();
})();
