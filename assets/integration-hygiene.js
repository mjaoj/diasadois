/* Technical integration only. Source bodies and approved standalone HTML remain unchanged. */
(()=>{
'use strict';
const historical=u=>/(^|\.)(blogspot\.[a-z.]+|blogger\.com|blogger\.googleusercontent\.com|ggpht\.com)$/i.test(u.hostname);
const mediaLegacy=u=>historical(u)||(/(^|\.)archive\.org$/i.test(u.hostname)&&/^\/download\//.test(u.pathname))||(/(^|\.)rapidshare\.com$/i.test(u.hostname)&&/WWW\.MILSIC\.BLOGSPOT\.COM\.rar\.html$/i.test(u.pathname));
const localImage=u=>window.DAD_LOCAL?.images?.[u.href]?.path||window.DAD_LOCAL?.images?.[u.href.replace(/^http:/,'https:')]?.path;
const localAudio=u=>window.DAD_LOCAL?.audio?.[u.href]?.path||window.DAD_LOCAL?.audio?.[u.href.replace(/^http:/,'https:')]?.path;
const ownRoutes={'/2007_12_05_archive.html':'p-3311739619945567509','/2008_10_27_archive.html':'p-786208632970583564','/2008/04/in-memoriam-victor-hugo-pt1-brief.html':'p-2741275478963137599','/2008/04/ipod.html':'p-3790341417888999502','/2008/10/o-medo.html':'p-6790962272696797424'};
function ownRoute(u){if(!/^diasadois\.blogspot\./i.test(u.hostname))return null;return ownRoutes[u.pathname]||window.DAD_ROUTES?.[u.pathname.replace(/\/$/,'')]||window.DAD_POSTS?.find(p=>{try{return new URL(p.sourceUrl||'').pathname===u.pathname}catch{return false}})?.id||null}
function cleanMedia(root){for(const el of root.querySelectorAll('img[src],source[src],audio[src],video[src],video[poster]'))for(const attr of ['src','poster']){let raw=el.getAttribute(attr);if(!raw)continue;let u;try{u=new URL(raw,el.ownerDocument.baseURI)}catch{continue}if(!mediaLegacy(u))continue;const local=(el.matches('img')||attr==='poster')?localImage(u):localAudio(u);if(local)el.setAttribute(attr,new URL(local,new URL('./',location.href)).href);else el.removeAttribute(attr)}for(const el of root.querySelectorAll('[srcset]'))if(/blogspot|blogger\.googleusercontent|ggpht\.com/i.test(el.getAttribute('srcset')))el.removeAttribute('srcset');}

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
 window.DADPlayerIcons?.apply(root,id);
 window.DADSpacing?.apply(root,id);
 const p=window.DAD_POSTS?.find(x=>x.id===id);if(!p)return;
 if(id==='p-990727968734429900'&&root.nodeType===9){const meta=root.querySelector('#field .head>p');if(meta&&!meta.classList.contains('meta'))meta.classList.add('meta')}
 for(const el of root.querySelectorAll('.meta,.metadata,.byline,.field-meta,.reading-meta')){
  if(el.closest('.comment,.original-comments,.dad-common-comments')||el.dataset.dadMeta===id)continue;
  if(["p-6863151754659286559","p-2986062725978353162","p-5451953712680592700","p-9208986990248612184","p-2341817417597671878"].includes(id)&&root.nodeType===9&&root.defaultView?.frameElement?.hasAttribute('data-dad-evening-revision'))continue;
  const t=el.textContent.trim();if(!t.toLocaleLowerCase('pt-BR').includes(p.author.toLocaleLowerCase('pt-BR')))continue;
  const doc=el.ownerDocument;
  const author=doc.createElement('span');author.className='author';author.append(makeLink(doc,'author',p.author));
  const time=doc.createElement('time');time.dateTime=p.date;time.textContent=p.date.split('-').reverse().join('.');
  const revisionAa=root.nodeType===9&&({'p-7023450566639187425':'estudo02-adeus','p-2106451031212857194':'estudo04-coluna-social','p-6753443650622301942':'estudo02-sete-barras','p-8458747309726566818':'estudo04-raiva','p-491042961358359960':'estudo02-os-nomes','p-5713692733865415110':'estudo06-rev2-'}[id])&&root.URL.includes({'p-7023450566639187425':'estudo02-adeus','p-2106451031212857194':'estudo04-coluna-social','p-6753443650622301942':'estudo02-sete-barras','p-8458747309726566818':'estudo04-raiva','p-491042961358359960':'estudo02-os-nomes','p-5713692733865415110':'estudo06-rev2-'}[id])?el.querySelector('button.mode,button.aa,#aa,#only'):null;
  const ownAa=(['p-7652482982894877925','p-3949423304395641811'].includes(id)&&root.nodeType===9?el.querySelector('#mode,#aa'):null)||(['p-5253543606380180816','p-2946436963052576179'].includes(id)&&root.nodeType===9?el.querySelector('button.aa'):null)||(id==='p-4920975394210964441'&&root.nodeType===9?el.querySelector('button.aa'):null)||(id==='p-4342982096839287995'&&root.nodeType===9?el.querySelector('#aa'):null)||(id==='p-1798082612882213234'&&root.nodeType===9?el.querySelector('button.aa'):null)||(id==='p-6871936968174198358'&&root.nodeType===9?el.querySelector('button.aa'):null)||((id==='p-3885308368987332380'||id==='p-1026430077101873362')&&root.nodeType===9?el.querySelector('#aa'):null)||(['p-1276500696245752926','p-6928598899108947450'].includes(id)&&root.nodeType===9?el.querySelector('#aa'):null)||revisionAa||(['p-8515930727549371286','p-264841064782355187','p-5165066304768561509','letter','p-4886652728371841982'].includes(id)?el.querySelector('button.aa'):null)||(['p-1591240737388023824','p-4048199546631747279','p-6378064402504987838','p-6375781908113509666','p-6731862729138381981','p-4500720981578299805','p-3433580782782963746','p-6123789445828786631','p-2863600659020216985','p-3248182212529454633','p-189159697157993321','p-1952829215101036996','p-6963563483176612340','p-8753943792164162085','p-1060635184429683028','p-2262134756778442412','p-3657037202863761900','p-5290679311490583841','p-2741275478963137599','p-8812773331083856423','p-8958872205963291533','p-8192549122197207186','p-8977468515106068579','p-4678198761672823710','p-8863332152657239514','p-3637295212473149874','p-786208632970583564','p-3311739619945567509','p-2402865880312139907','polidez','matins','p-8522849280570779717','p-6005040321554632117','p-915344731115499141','p-7028942992145070642','p-8609850581484203634','p-6819072598240742381','p-4907349557938095065','p-3974530358063486058','p-8939976724289444201','p-7383360374793046054','p-2763300035128404368','p-4784869097622189607','p-206374035799111734','p-5176382227849641691','p-156143166709419981','p-663983606375899593','p-1663457707945711118','p-4579250933649195539','p-839215230816808744','p-8829597443547141797','p-1798082612882213234','p-1631626455689249598','p-3790341417888999502','p-990727968734429900','p-5515196175712266752'].includes(id)?el.querySelector((id==='p-5515196175712266752'||id==='polidez'||id==='p-4678198761672823710'||id==='p-786208632970583564'||id==='p-3311739619945567509'||id==='p-8939976724289444201')?'button.aa':(id==='p-8812773331083856423'||id==='p-8753943792164162085')?'button':id==='p-8863332152657239514'?'#only':id==='p-7383360374793046054'?'#aa,#aa2':'#aa,#mode'):null);
  const ownFs=id==='p-6005040321554632117'?el.querySelector('#fs'):null;
  const retreteControls=id==='p-4500720981578299805'&&root.nodeType===9?[...el.querySelectorAll('.player,button.mode2')]:[];
  const machicoSound=id==='p-7344521993868236727'&&root.nodeType===9&&el.matches('#field .meta')?el.querySelector(':scope > button'):null;
  const morangueiroControls=(id==='p-7672555069053103527'||id==='p-6594238775137908467')&&root.nodeType===9?[...el.querySelectorAll('button.aa')]:[];
  const retainedControls=[...el.querySelectorAll('button,input,select,textarea,[role="button"]')].filter(n=>!n.parentElement?.closest('button,[role="button"]'));
  el.replaceChildren(author,doc.createTextNode(' · '),time);
  for(const c of p.cats||[])el.append(doc.createTextNode(' · '),makeLink(doc,'category',c));
  if(ownAa)el.append(ownAa);
  if(ownFs)el.append(ownFs);
  el.append(...retreteControls,...morangueiroControls);
  if(machicoSound)el.append(machicoSound);
  for(const n of retainedControls)if(!el.contains(n))el.append(n);
  el.dataset.dadMeta=id;
 }
 for(const e of root.querySelectorAll('.original-comments,.comments,.comment-new,#comments,#generic-comments,.endnote,.end-note,.viewnav')){
  if(e.closest('#common-comments')||e.hasAttribute('data-dad-meta'))continue;
  if(e.matches('.comments,#comments')&&!/coment|comment/i.test(e.textContent)&&!e.querySelector('.comment'))continue;
  hide(e);
 }
 for(const e of root.querySelectorAll('button,a,footer span,footer small,footer p,aside small,header small')){
  if(e===document.getElementById('focus')||e.closest('#common-comments')||e.closest('article.prose,.original-prose'))continue;
  if(root.nodeType===9&&id==='p-5837030586832222434'&&e.matches('#mode,#fs'))continue;
  if(root.nodeType===9&&((id==='p-4342982096839287995'&&e.matches('#aa,#back'))||(id==='p-8071292766523162767'&&e.matches('#mode'))))continue;
  if(root.nodeType===9&&((id==='p-4500720981578299805'&&e.matches('button.mode2'))||(id==='p-8374504579995487321'&&e.matches('button#mode'))))continue;
  const t=e.textContent.trim().replace(/\s+/g,' '),label=e.getAttribute('aria-label')||'';
  if(hiddenPresentation.test(t)||/^(?:publicação|postagem) (?:anterior|próxima)$/i.test(label))hide(e);
 }
 if(id==='p-5253543606380180816'&&root.nodeType===9)for(const e of root.querySelectorAll('details'))if(e.querySelector('summary')?.textContent.trim()==='1 comentário'&&window.DAD_POSTS?.find(p=>p.id===id)?.comments?.length)hide(e);
 if(id==='p-2946436963052576179'&&root.nodeType===9)for(const e of root.querySelectorAll('details'))if(e.querySelector('summary')?.textContent.trim()==='Comentários (0)')hide(e);
 if(id==='p-7652482982894877925'&&root.nodeType===9)for(const e of root.querySelectorAll('details'))if(e.querySelector('summary')?.textContent.trim()==='Comentários')hide(e);
 if(id==='p-4920975394210964441'&&root.nodeType===9)for(const e of root.querySelectorAll('details'))if(e.querySelector('summary')?.textContent.trim()==='Comentários 00')hide(e);
 if(id==='p-5359564701190078618'&&root.nodeType===9)for(const e of root.querySelectorAll('details'))if(e.querySelector('summary')?.textContent.trim()==='Comentários (1)'&&window.DAD_POSTS?.find(p=>p.id===id)?.comments?.length)hide(e);
 if(id==='p-6871936968174198358'&&root.nodeType===9)for(const e of root.querySelectorAll('details'))if(e.querySelector('summary')?.textContent.trim()==='Comentários (0)')hide(e);
 if(id==='p-1026430077101873362'&&root.nodeType===9)for(const e of root.querySelectorAll('details'))if(/^Comentários\s*(?:\(\d+\)|\d+)?$/i.test(e.querySelector('summary')?.textContent.trim()||''))hide(e);
 if(id==='p-5837030586832222434'&&root.nodeType===9)for(const e of root.querySelectorAll('details'))if(e.querySelector('summary')?.textContent.trim()==='Comentários (0)')hide(e);
 if(id==='p-1276500696245752926'&&root.nodeType===9)for(const e of root.querySelectorAll('details'))if(/^Comentários\s+01$/.test(e.querySelector('summary')?.textContent.trim()||''))hide(e);
 if(id==='p-3790341417888999502')for(const e of root.querySelectorAll('details'))if(e.querySelector('summary')?.textContent.trim()==='Comentários (0)')hide(e);
 if(id==='p-1631626455689249598')for(const e of root.querySelectorAll('details'))if(e.querySelector('summary')?.textContent.trim()==='Comentários (1)')hide(e);
 if(id==='p-990727968734429900')for(const e of root.querySelectorAll('details'))if(e.querySelector('summary')?.textContent.trim()==='Comentários (0)')hide(e);
 if(id==='p-8829597443547141797')for(const e of root.querySelectorAll('details'))if(e.querySelector('summary')?.textContent.trim()==='Comentários (0)'){e.style.setProperty('visibility','hidden','important');e.style.setProperty('border','0','important')}
 if(id==='p-839215230816808744')for(const e of root.querySelectorAll('details#end'))if(e.querySelector('summary')?.textContent.trim()==='Comentários (0)'){e.style.setProperty('visibility','hidden','important');e.style.setProperty('border','0','important')}
 if(id==='p-4579250933649195539')for(const e of root.querySelectorAll('details'))if(e.querySelector('summary')?.textContent.trim()==='Comentários (0)')hide(e);
 if(id==='p-6863151754659286559')for(const e of root.querySelectorAll('.note'))if(/Conferência direta com o XML|Estudo gráfico independente/i.test(e.textContent))hide(e);
 if(id==='p-1991973810824756521')for(const e of root.querySelectorAll('.audio-bar > .a-label'))if(e.textContent.trim()==='Gravação original')e.remove();
 if(id==='p-3790341417888999502'&&root.nodeType===9&&!root.URL.includes('estudo04-20261229')&&!root.head.querySelector('style[data-ipod-compact]')){const style=root.createElement('style');style.setAttribute('data-ipod-compact','');style.textContent='body:not(.only) main{padding-top:64px;padding-bottom:64px}body:not(.only) #text p{margin-bottom:32px}body:not(.only) #text p:last-child{margin-bottom:0}@media(max-width:700px){body:not(.only) main{padding-top:calc(max(300px,44svh) + 24px)}body:not(.only) #text p{margin-bottom:24px}body:not(.only) #text p:last-child{margin-bottom:0}}';root.head.append(style)}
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
function stopAudio(nextId){const same=Boolean(nextId&&nextId===document.body.dataset.page);window.DADScrollAudio?.stop(same);for(const root of activeRoots())for(const a of root.querySelectorAll('audio'))a.pause();activeAudio=null;if(same){attempted=true;lastPage=nextId}else{attempted=false;lastPage=''}}
function audioCheck(){
 const id=document.body.dataset.page;if(id!==lastPage){lastPage=id;attempted=false;activeAudio=null}
 if(["p-6863151754659286559","p-2986062725978353162","p-9208986990248612184","p-2341817417597671878"].includes(id)&&!document.body.classList.contains('focus'))return; // the exact supplied studies own their audio or silence
 if(['p-4500720981578299805','p-6375781908113509666','p-8374504579995487321','p-4048199546631747279'].includes(id))return; // These compositions own their sound cues.
 const page=document.querySelector('main>.page:not([hidden])');if(!page||page.hasAttribute('data-pending-composition'))return;
 if((id==='p-5837030586832222434'||id==='p-1026430077101873362')&&!document.body.classList.contains('focus'))return; // the exact study owns its narration and music
 if(id==='p-6594238775137908467'&&!document.body.classList.contains('focus'))return; // The approved composition owns sound; don't start the generic track.
 if(id==='p-1798082612882213234'&&!document.body.classList.contains('focus'))return;
 if(id==='p-1631626455689249598'&&!document.body.classList.contains('focus')&&!page.classList.contains('aprovado-active'))return;
 if(['p-6251190246813657406','p-8954135389489649908','p-990727968734429900','p-921942397207799434','p-7652482982894877925','p-5537424894513188976'].includes(id)&&!document.body.classList.contains('focus')&&!new URLSearchParams(location.search).has('estudo')&&!page.classList.contains('aprovado-active'))return;
 if(['p-3949423304395641811','p-1991973810824756521','p-4886652728371841982'].includes(id)&&!document.body.classList.contains('focus')&&!new URLSearchParams(location.search).has('estudo'))return; // A transcrição owns its ambient and scroll-linked audio.
 window.DADScrollAudio?.scan();
 const roots=activeRoots(),composed=roots.length>1||[...page.classList].some(c=>c.endsWith('-active'));const editorialReady=composed||[...page.classList].some(c=>c.endsWith('-composition')||c==='nos-study');
 if(['p-206374035799111734','p-5176382227849641691'].includes(id)&&!document.body.classList.contains('focus')&&!new URLSearchParams(location.search).has('estudo'))return; // Right in Two owns its single narration, including initial mount
 if(['p-6417309694499277632','p-5404435154875788231','p-6482840177698718276'].includes(id)&&!document.body.classList.contains('focus')&&!new URLSearchParams(location.search).has('estudo'))return; // verified composition owns playback
 if(id==='p-3974530358063486058'&&!document.body.classList.contains('focus'))return; // the composition owns narration
 if(id==='p-5928207239501075227'&&!document.body.classList.contains('focus'))return; // Silence, Estudo 05: a composição tem o próprio áudio
 if(id==='p-7383360374793046054'&&!document.body.classList.contains('focus')&&!new URLSearchParams(location.search).has('estudo'))return; // a própria composição inicia sua narração
 if(id==='p-6790962272696797424'&&!document.body.classList.contains('focus')&&!new URLSearchParams(location.search).has('estudo'))return; // O Medo owns its two-media sequence
 if(['p-915344731115499141','p-156143166709419981','p-8493091643744715237','p-663983606375899593','p-3437266012289396189','p-5515196175712266752'].includes(id)&&page.querySelector('iframe[data-dad-owned-audio]'))return; // a sequência do estudo não concorre com o autoplay global
 if(!document.body.classList.contains('focus')&&!new URLSearchParams(location.search).has('estudo')&&typeof asyncCompositions!=='undefined'&&asyncCompositions.has(id)&&!editorialReady)return; // fallbacks remain manually usable; await intended composition
 const media=roots.flatMap(r=>[...r.querySelectorAll('audio')]).filter(a=>localSource(a)&&(!composed||!a.closest('#generic > .reading,#generic > .field')));
 for(const a of media)if(!hookedAudio.has(a)){hookedAudio.add(a);a.addEventListener('play',()=>{if(activeAudio&&activeAudio!==a)activeAudio.pause();for(const other of media)if(other!==a)other.pause();window.DADPlayback?.stop();activeAudio=a})}
 if(composed&&['p-445830969091130784','p-2502563284993760051','p-3974530358063486058','p-189159697157993321','p-7383360374793046054','p-1631626455689249598','p-921942397207799434','p-7652482982894877925','p-5537424894513188976','p-8812773331083856423','p-2741275478963137599','p-3657037202863761900','p-1060635184429683028','p-5404435154875788231'].includes(id)&&media.some(a=>a.ownerDocument!==document)){attempted=true;return} // approved frame owns its explicit initial attempt
 if(attempted||window.DADScrollAudio?.isPure(id))return;
 const playing=media.find(a=>!a.paused);if(playing){attempted=true;activeAudio=playing;return}
 const ambient=media.filter(a=>!window.DADScrollAudio?.isReferenced(a,id));const a=ambient.find(a=>a.autoplay)||ambient[0];
 if(a){attempted=true;if(window.DADScrollAudio?.attempted(a))return;a.play().catch(()=>{if(id==='p-1798082612882213234'){const big=a.getRootNode().querySelector('#big');if(big)big.hidden=false;return}const own=a.getRootNode();const controls=[...own.querySelectorAll('button')].some(b=>b.getClientRects().length&&/ouvir|escutar|tocar|pausar|parar|áudio|reproduzir/i.test(b.getAttribute('aria-label')||b.title||b.textContent));if(!a.controls&&!controls)a.controls=true});return}
 if((!composed||id==='p-4886652728371841982')&&window.DADPlayback?.generic())attempted=true;
}
const normalizedLabel=t=>String(t||'').normalize('NFC').trim().replace(/\s+/g,' ').replace(/\s*[↗→]\s*$/,'').toLocaleLowerCase('pt-BR');
const sourceLinkLabels=new Map();
function isAuthorLink(a,id){let labels=sourceLinkLabels.get(id);if(!labels){const post=window.DAD_POSTS?.find(p=>p.id===id);const template=document.createElement('template');template.innerHTML=post?.body||'';labels=new Set([...template.content.querySelectorAll('a')].map(x=>normalizedLabel(x.textContent)));sourceLinkLabels.set(id,labels)}return labels.has(normalizedLabel(a.textContent))}
const legacyMeta=/^(?:publicação original|blog original|blogger original|ver no blogger|abrir no blogger|blogger|fonte original|consultar referência)$/i;
function removeLegacyTarget(a){a.removeAttribute('href');a.removeAttribute('target');a.removeAttribute('ping');if(a.hasAttribute('onclick'))a.removeAttribute('onclick')}
function cleanLinks(root,id=document.body.dataset.page){
 cleanMedia(root);
 for(const a of root.querySelectorAll('a')){
  if(!a.closest('main>.page[hidden]')&&!root.host?.closest('main>.page[hidden]')&&legacyMeta.test(normalizedLabel(a.textContent))&&!isAuthorLink(a,id)){hide(a);removeLegacyTarget(a);continue}
  if(/^fotografia indisponível\. abrir publicação original\.$/i.test(normalizedLabel(a.textContent))&&!isAuthorLink(a,id)){a.textContent='Fotografia indisponível.';removeLegacyTarget(a);continue}
  if(/^abrir imagem na fonte original$/i.test(normalizedLabel(a.textContent))&&!isAuthorLink(a,id)){let url;try{url=new URL(a.getAttribute('href'),a.ownerDocument.baseURI)}catch{}const p=url&&(localImage(url)||(url.origin===location.origin&&url.pathname.includes('/media/local/')?url.href:null));if(p){a.href=new URL(p,location.href).href;a.setAttribute('data-dad-image-control','');a.textContent='Abrir imagem';a.target='_top'}else{a.textContent='Imagem indisponível.';removeLegacyTarget(a)}continue}
  if(!a.hasAttribute('href'))continue;
  let u;try{u=new URL(a.getAttribute('href'),a.ownerDocument.baseURI)}catch{continue}
  if(id==='p-333292607390581403'&&u.hostname==='pic.photobucket.com'&&/^\/slideshows\/btn(?:_viewallimages)?\.gif$/i.test(u.pathname)&&normalizedLabel(a.textContent)==='[imagem original — referência externa]'){a.remove();continue}
  if(!mediaLegacy(u))continue;
  const route=ownRoute(u);if(route){a.href=new URL('./#'+route,location.href).href;a.target='_top';continue}
  const image=localImage(u)||localAudio(u);
  if(image){a.href=new URL(image,location.href).href;a.target='_top';continue}
  removeLegacyTarget(a);
 }
}
function removeStandaloneMenu(doc){
 // Embedded studies use the site's outer navigation; standalone originals stay intact.
 const controls=new Set(['dias','dois','índice','deriva']);
 const label=e=>e.textContent.trim().replace(/\s+/g,' ').toLowerCase();
 for(const nav of doc.querySelectorAll('header nav')){
  if(nav.hasAttribute('data-dad-standalone-nav'))continue;
  const links=[...nav.querySelectorAll('a[href]')];
  const sameSite=a=>{const u=new URL(a.href,doc.baseURI);return u.origin===location.origin&&u.pathname.startsWith('/diasadois/')};
  if(links.length!==4||new Set(links.map(label)).size!==4||!links.every(a=>controls.has(label(a))&&sameSite(a)))continue;
  const header=nav.parentElement;
  nav.setAttribute('data-dad-standalone-nav','');
  nav.style.setProperty('display','none','important');
  // Collapse the strip only when it contains no study-specific controls or content.
  if(header.matches('body > header')&&[...header.children].every(e=>e===nav||(/^dias\s*a\s*dois$/.test(label(e))&&!e.querySelector('button,input,nav,h1,h2')))&&[...header.childNodes].every(n=>n.nodeType!==3||!n.textContent.trim())){
   header.style.setProperty('display','none','important');
   const root=doc.documentElement;
   if(doc.defaultView.getComputedStyle(root).getPropertyValue('--head').trim())root.style.setProperty('--head','0px','important');
  }
 }
}
function cleanFrame(frame,id){
 if(id==='p-1991973810824756521'&&frame.hasAttribute('data-dad-exact-camelo'))return;
 const doc=frame.contentDocument;if(!doc?.body)return;
 removeStandaloneMenu(doc);
 if(id==='p-663983606375899593'){const after=doc.querySelector('.after');if(after)hide(after);}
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
 if(!cleanedDocs.has(doc)){cleanedDocs.add(doc);new MutationObserver(()=>{sanitizeTree(doc,document.body.dataset.page);schedule()}).observe(doc.body,{subtree:true,attributes:true,attributeFilter:['src','srcset','poster','controls','href','hidden'],childList:true,characterData:true});doc.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;try{if(mediaLegacy(new URL(a.href)))e.preventDefault()}catch{}},true);}
}
function watchShadow(shadow){if(observedShadows.has(shadow))return;observedShadows.add(shadow);new MutationObserver(()=>{sanitizeTree(shadow);schedule()}).observe(shadow,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['href','src','srcset','poster','controls','hidden']})}
function sanitizeTree(root,id=document.body.dataset.page){if(window.DADScrollAudio?.suppressed())for(const a of root.querySelectorAll('audio[autoplay]'))a.removeAttribute('autoplay');cleanLinks(root,id);for(const host of root.querySelectorAll('*'))if(host.shadowRoot){watchShadow(host.shadowRoot);sanitizeTree(host.shadowRoot,id)}}
function cleanPage(){
 sanitizeTree(document);
 const id=document.body.dataset.page;const page=document.querySelector('main>.page:not([hidden])');if(page){normalize(page,id);for(const host of page.querySelectorAll('*'))if(host.shadowRoot){const shadow=host.shadowRoot;watchShadow(shadow);sanitizeTree(shadow,id);normalize(shadow,id)}}
 for(const f of document.querySelectorAll('iframe')){try{if(!observedFrames.has(f)){observedFrames.add(f);f.addEventListener('load',()=>{cleanFrame(f,document.body.dataset.page);schedule()})}if(f.contentDocument?.body&&f.contentDocument.URL!=='about:blank'&&f.closest('main>.page:not([hidden])'))cleanFrame(f,document.body.dataset.page)}catch{}}
}
window.DADIntegration={cleanFrame,stopAudio,schedule,prepare: sanitizeTree};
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
function flush(){if(!pending)return;pending=false;cancelAnimationFrame(frameHandle);clearTimeout(timerHandle);updateHeader();const generic=document.getElementById('generic');if(window.DADCurrentEdition?.isGuarded())window.DADCurrentEdition.refresh();else if(generic?.hasAttribute('data-pending-composition')&&[...generic.classList].some(c=>c.endsWith('-active')))generic.removeAttribute('data-pending-composition');cleanPage();window.DADReaderUI?.toggle(activeRoots(),document.body.dataset.page);audioCheck()}
function schedule(){const route=document.body.dataset.page;if(route!==lastRoute){lastRoute=route;for(const delay of [180,600,1600,3500])setTimeout(()=>{if(document.body.dataset.page===route)schedule()},delay)}if(pending)return;pending=true;frameHandle=requestAnimationFrame(flush);timerHandle=setTimeout(flush,120)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&pending)flush();else schedule()});window.addEventListener('focus',()=>{if(pending)flush();else schedule()});
new MutationObserver(records=>{if(records.some(r=>r.type==='childList'||r.attributeName==='href'||r.attributeName==='src'||r.attributeName==='srcset'||r.attributeName==='poster'))sanitizeTree(document);schedule()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-page','src','srcset','poster','href','class','hidden','controls','data-pending-composition']});
document.addEventListener('click',e=>{const a=e.composedPath().find(x=>x?.tagName==='A'&&x.href);if(a)try{if(mediaLegacy(new URL(a.href)))e.preventDefault()}catch{}},true);
schedule();
})();
