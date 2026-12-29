/* Presentation-only: links, operational labels and native audio controls. Existing media are never replaced. */
(()=>{'use strict';
const installed=new WeakMap(),fallbacks=new WeakMap(),sourceLabels=new Map();
const esc=s=>String(s||'').normalize('NFC').trim().replace(/\s+/g,' ').replace(/\s*[↗→]\s*$/,'').toLocaleLowerCase('pt-BR');
const labels=id=>{if(sourceLabels.has(id))return sourceLabels.get(id);const post=window.DAD_POSTS?.find(p=>p.id===id);const t=document.createElement('template');t.innerHTML=post?.body||'';const set=new Set([...t.content.querySelectorAll('a')].map(x=>esc(x.textContent)));sourceLabels.set(id,set);return set};
const css=`
.dad-reader-player{display:grid;grid-template-columns:26px minmax(50px,1fr) auto;align-items:center;column-gap:9px;max-width:340px;width:100%;box-sizing:border-box;min-height:30px;margin:4px 0;color:inherit;background:transparent}
.dad-reader-player button{border:0;background:#f5f3ed;color:#292a30;min-width:26px;height:26px;display:grid;place-items:center;padding:0;font:20px/1 system-ui,sans-serif;cursor:pointer}
.dad-reader-player button:hover{text-decoration:none}
.dad-reader-player input[type=range]{margin:0;width:100%;height:18px;accent-color:#292a30;background:transparent;cursor:pointer;min-width:0}
.dad-reader-player input[type=range]::-webkit-slider-runnable-track{height:1px;background:currentColor}
.dad-reader-player input[type=range]::-webkit-slider-thumb{margin-top:-5px}
.dad-reader-player output{font:11px/1.2 system-ui,sans-serif;font-variant-numeric:tabular-nums;white-space:nowrap;color:inherit}
.dad-reader-player .dad-status{grid-column:1/-1;font:11px/1.3 system-ui,sans-serif;min-height:0}
.dad-reader-player .dad-status:empty{display:none}
.dad-reader-player.dad-player-reading{margin:0 0 16px;max-width:320px}
.dad-reader-player.dad-player-title{margin:8px 0 0;max-width:320px}
.dad-reader-player.dad-player-fixed{width:100%;max-width:340px;margin:12px 0 0;min-height:28px}
@media(max-width:700px){.dad-reader-player.dad-player-fixed{grid-template-columns:24px minmax(18px,1fr) auto;column-gap:4px;margin:8px 0 0;min-height:26px}.dad-reader-player.dad-player-fixed button{min-width:24px;height:24px}.dad-reader-player.dad-player-fixed output{font-size:10px}}
.dad-reading-toggle{display:inline-block!important;vertical-align:baseline;font:400 10px/1 system-ui,sans-serif!important;letter-spacing:0;color:inherit;background:transparent!important;border:0!important;padding:2px!important;margin:0 0 0 4px!important;min-width:16px;white-space:nowrap;cursor:pointer;opacity:.76;text-decoration:none}
.dad-reading-toggle:hover,.dad-reading-toggle[aria-pressed=true]{opacity:1;text-decoration:underline;text-underline-offset:2px}
.dad-aa-pair{display:inline-flex;align-items:baseline;white-space:nowrap;gap:4px}.dad-aa-pair .dad-reading-toggle{margin-left:0!important}
.dad-reading-toggle.dad-toggle-fallback{position:fixed;right:var(--gutter,4vw);top:calc(var(--head,64px) + 3px);z-index:19;background:#f5f3ed!important;color:#292a30!important}

body.focus[data-page="p-5837030586832222434"] #generic-audio,body.focus[data-page="p-6594238775137908467"] #generic-audio,body.focus[data-page="p-8374504579995487321"] #generic-audio{display:none!important}
@media(min-width:701px){body[data-page="p-6594238775137908467"]:not(.focus) #common-comments{margin-left:52vw;margin-right:5vw;max-width:36em;width:auto;position:relative;z-index:2}}
@media(min-width:701px){body[data-page="p-1798082612882213234"]:not(.focus) #common-comments{margin-left:62vw;margin-right:3vw;max-width:36em;width:auto;position:relative;z-index:2}body[data-page="p-1798082612882213234"]:has(#generic:not(.lote05-active)) #common-comments{margin-left:auto;margin-right:auto}}
a[data-dad-black],a[data-dad-black]:link,a[data-dad-black]:visited,a[data-dad-black]:hover,a[data-dad-black]:active{color:#111!important}
`;
function style(root){const target=root.nodeType===9?root.head:root.nodeType===11?root:document.head;if(!target||target.querySelector('style[data-dad-reader-ui]'))return;const s=(root.ownerDocument||root).createElement('style');s.setAttribute('data-dad-reader-ui','');s.textContent=css;target.append(s)}
function el(root,tag,cls){const e=(root.ownerDocument||root).createElement(tag);if(cls)e.className=cls;return e}
function clock(v){v=Number.isFinite(v)?Math.max(0,v):0;return Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0')}
function shown(x){return x.getClientRects().length&&x.ownerDocument.defaultView.getComputedStyle(x).visibility==='visible'}
function player(root,a,id){if(installed.has(a)){if(a.controls)a.controls=false;return}
 if(!a.hasAttribute('controls')||!shown(a)||a.closest('.ms-player,.dad-reader-player'))return;
 const p=el(root,'div','dad-reader-player'),b=el(root,'button'),range=el(root,'input'),time=el(root,'output'),status=el(root,'span','dad-status');
 p.setAttribute('role','group');p.setAttribute('aria-label',a.getAttribute('aria-label')||'Reprodução de áudio');b.type='button';b.textContent='▷';b.setAttribute('aria-label','Tocar');range.type='range';range.min='0';range.max='1';range.step='0.2';range.value='0';range.disabled=true;range.setAttribute('aria-label','Posição do áudio');status.setAttribute('role','status');p.append(b,range,time,status);
 const parent=a.parentElement;a.after(p);let target;
 if((id==='p-5837030586832222434'||id==='p-6594238775137908467'||id==='p-8374504579995487321')&&root.nodeType===11&&a.id==='player'){const field=root.querySelector('.field'),heading=field?.querySelector(':scope > div');if(heading){p.classList.add('dad-player-fixed');heading.append(p)}}
 else if(id==='p-3974530358063486058'&&a.id==='a'){const title=root.querySelector('.field h1'),meta=root.querySelector('.field .meta');if(meta||title){const br=p.nextElementSibling;p.classList.add('dad-player-title');(meta||title).after(p);if(br?.tagName==='BR')br.style.setProperty('display','none','important')}}
 else if(id==='p-6790962272696797424'&&a.closest('.field')){target=root.querySelector('.reading');if(target){p.classList.add('dad-player-reading');const article=target.querySelector('article');if(article)article.before(p);else target.prepend(p);if(parent.matches('.player'))parent.style.setProperty('display','none','important')}}
 else if(parent){for(const n of parent.querySelectorAll(':scope > label,:scope > span'))if(/^(ouvir!?|escutar|áudio|reproduzir|gravação original)$/i.test(n.textContent.trim())&&!n.querySelector('a,button,audio'))n.style.setProperty('display','none','important')}
 a.controls=false;a.style.setProperty('display','none','important');a.scrollIntoView=(...args)=>p.scrollIntoView(...args);
 function update(){const active=!a.paused&&!a.ended;b.textContent=active?'Ⅱ':'▷';b.setAttribute('aria-label',active?'Parar':'Tocar');b.setAttribute('aria-pressed',String(active));const d=a.duration;range.disabled=!Number.isFinite(d)||d<=0;if(!range.disabled){range.max=String(d);range.value=String(a.currentTime||0);time.textContent=clock(a.currentTime)+' / '+clock(d)}else time.textContent=clock(a.currentTime)}
 b.onclick=()=>{status.textContent='';if(!a.paused&&!a.ended)a.pause();else{if(a.ended)try{a.currentTime=0}catch{}Promise.resolve(a.play()).catch(()=>{status.textContent='Não foi possível iniciar. Toque novamente.';update()})}update()};
 range.oninput=()=>{if(Number.isFinite(a.duration))try{a.currentTime=Number(range.value)}catch{}update()};
 for(const n of ['play','pause','playing','ended','durationchange','loadedmetadata','timeupdate','seeked','error'])a.addEventListener(n,update);
 installed.set(a,p);update()
}
const technical=/^(?:(?:abrir|consultar|ver|ouvir|reproduzir) (?:o |a )?(?:link |arquivo )?(?:áudio|gravação|fonte|referência|publicação|blog|capa|imagem|fotografia)(?: (?:original|histórica|externa|sonora))?|(?:fonte(?: sonora)?|referência|publicação|blog|capa|áudio|gravação|imagem|fotografia) original|ver no blogger|abrir no blogger|blogger original)$/i;
function localPath(href,doc){if(!href)return null;try{const u=new URL(href,doc.baseURI),base=new URL('media/local/audio/',location.href);if(u.origin===base.origin&&u.pathname.startsWith(base.pathname))return 'media/local/audio/'+u.pathname.slice(base.pathname.length)}catch{}return window.DADPlayback?.local(href)||null}
function soundAvailable(root,a,path){const row=a.closest('.cue-status,.media-status,.status,.fstatus');if(row)return Boolean(row.parentElement?.querySelector('button,audio')||root.querySelector('audio,.sound-cue,.dad-reader-player'));
 for(const x of root.querySelectorAll('audio[src]')){const p=localPath(x.getAttribute('src'),x.ownerDocument);if(p===path||localPath(x.getAttribute('data-original'),x.ownerDocument)===path)return true}
 return false}
function technicalLink(root,a,id){
 if(a.hasAttribute('data-dad-image-control')||(a.hidden&&a.style.display==='none'))return;
 const label=esc(a.textContent);if(!technical.test(label)||labels(id).has(label)||a.querySelector('img,svg'))return;
 const href=a.getAttribute('href')||'',rawPath=localPath(href,a.ownerDocument),path=rawPath&&/\.(?:mp3|wma|wav|ogg|aac|m4a)(?:[?#]|$)/i.test(rawPath)?rawPath:null;
 if(path){
  if(soundAvailable(root,a,path)){a.style.setProperty('display','none','important');a.hidden=true;return}
  if(!fallbacks.has(a)){const b=el(root,'button'),status=el(root,'span','cue-status');b.type='button';b.textContent='▷';b.setAttribute('aria-label','Tocar gravação');status.hidden=true;b.onclick=()=>window.DADPlayback?.reference(path,b,status);new MutationObserver(()=>{const on=b.textContent==='Ⅱ';b.setAttribute('aria-label',on?'Parar gravação':'Tocar gravação');b.setAttribute('aria-pressed',String(on))}).observe(b,{childList:true,characterData:true,subtree:true});a.after(b,status);a.hidden=true;a.style.setProperty('display','none','important');fallbacks.set(a,b)}return
 }
 if(/(?:capa|imagem|fotografia)/.test(label)){
  let target=null;if(href.startsWith('#'))try{target=root.querySelector(href)}catch{}if(target?.querySelector('img')||target?.matches('img')){a.hidden=true;a.style.setProperty('display','none','important');return}
  let local=null;try{const u=new URL(href,a.ownerDocument.baseURI),base=new URL('media/local/images/',location.href);if(u.origin===base.origin&&u.pathname.startsWith(base.pathname))local=u.href;else{const m=window.DAD_LOCAL?.images?.[u.href]?.path;if(m)local=new URL(m,location.href).href}}catch{}
  if(local){const duplicate=[...root.querySelectorAll('a img')].some(img=>img.closest('a')!==a&&img.closest('a')?.href===local);if(!duplicate){a.setAttribute('data-dad-image-control','');a.href=local;a.textContent='Ver imagem';return}}
 }
 a.hidden=true;a.style.setProperty('display','none','important')
}
function black(a){if(a.closest('header .brand,.archive-home,.minimal-nav,.archive-top nav')||a.classList.contains('brand'))return;const w=a.ownerDocument.defaultView;let bg=null;for(let x=a;x;x=x.parentElement){const c=w.getComputedStyle(x).backgroundColor;const ns=c.match(/[\d.]+/g)?.map(Number);if(c&&w.getComputedStyle(x).backgroundImage!=='none'&&/rgb\(\s*(?:2[34]\d|25[0-5])\s*,\s*(?:2[34]\d|25[0-5])\s*,\s*(?:2[34]\d|25[0-5])/.test(w.getComputedStyle(a).color)){a.setAttribute('data-dad-link-retained','gradient');a.removeAttribute('data-dad-black');return}if(ns?.length>=3&&(ns.length===3||ns[3]>.85)){bg=ns.slice(0,3);break}}
 if(bg){const lum=(bg[0]*.2126+bg[1]*.7152+bg[2]*.0722)/255;if(lum<.36){a.setAttribute('data-dad-link-retained','dark');a.removeAttribute('data-dad-black');return}}
 a.removeAttribute('data-dad-link-retained');a.setAttribute('data-dad-black','')
}
function suppressLabels(root,id){
 if(id==='p-6064491475622953146')for(const n of root.querySelectorAll('header nav')){const text=[...n.querySelectorAll('a,button')].map(a=>esc(a.textContent));if(text.join('|')==='dias|dois|índice|deriva')n.style.setProperty('display','none','important')}
 if(id==='p-1991973810824756521'){const first=root.querySelector('.graph-title'),second=root.querySelector('.reading-title');if(first&&second&&first.textContent.trim()===second.textContent.trim()&&shown(first))second.style.setProperty('display','none','important')}
 if(id==='p-5404435154875788231'){for(const e of root.querySelectorAll('.art-label,.art-number'))if(/^dias a dois\s*\/\s*estudo 01$/i.test(e.textContent.trim())||e.classList.contains('art-number')&&e.textContent.trim()==='02')e.style.setProperty('display','none','important')}
 const post=window.DAD_POSTS?.find(x=>x.id===id);for(const box of root.querySelectorAll('.audio-live,.feedback,.lim-source-note,.cue-status,.media-status,.failure')){const doc=box.ownerDocument,walker=doc.createTreeWalker(box,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){let t=n.data;for(const phrase of ['Fonte original ao final da carta.','A fonte original está disponível após o texto.','Abra a referência original.'])if(t.includes(phrase)&&!post?.text?.includes(phrase))t=t.replace(phrase,'').trimEnd();if(t!==n.data)n.data=t}}
}
function apply(root,id){if(id==='p-1991973810824756521'&&root?.nodeType===9&&root.defaultView?.frameElement?.hasAttribute('data-dad-exact-camelo'))return;if(!root?.querySelector||document.body.dataset.page!==id)return;style(root);suppressLabels(root,id);for(const a of root.querySelectorAll('audio'))player(root,a,id);for(const a of root.querySelectorAll('a')){technicalLink(root,a,id);black(a)}
 for(const e of root.querySelectorAll('.source,.sources,.source-links,.intervalo-source,.lim-source-note,.nos-source-note'))if(e.querySelector('a')&&[...e.querySelectorAll('a')].every(a=>a.hidden||a.style.display==='none')&&!e.querySelector('button,input,audio,img')){const copy=e.cloneNode(true);copy.querySelectorAll('a').forEach(a=>a.remove());if(!esc(copy.textContent).replace(/[·|–—:;,.\s]/g,''))e.style.setProperty('display','none','important')}
 if(id==='p-8295708312011776020')for(const e of root.querySelectorAll('#lacuna'))if(/^Nota do acervo:/i.test(e.textContent.trim()))e.style.setProperty('display','none','important')
}
let mirror=null,host=null,pair=null,paired=null;
function removeToggle(){mirror?.remove();if(pair?.isConnected&&paired?.parentNode===pair){pair.before(paired);pair.remove()}mirror=null;host=null;pair=null;paired=null}
function toggle(roots,id){
 if(roots.some(r=>[...r.querySelectorAll('button#aa,button.aa,button#mode,button#only')].some(n=>n!==mirror&&shown(n)&&n.textContent.trim()==='Aa'))){removeToggle();return;}
 if(['p-7652482982894877925','p-3949423304395641811'].includes(id)&&roots.some(root=>root.nodeType===9&&root.querySelector('#mode,#aa'))){removeToggle();return;}

 if(['p-5253543606380180816','p-2946436963052576179'].includes(id)&&roots.some(root=>root.nodeType===9&&root.querySelector('.meta button.aa'))){removeToggle();return;}

 if(id==='p-5359564701190078618'&&roots.some(root=>root.nodeType===9&&root.querySelector('aside #aa'))){removeToggle();return;}

 if(id==='p-4920975394210964441'&&roots.some(root=>root.nodeType===9&&root.querySelector('.meta button.aa'))){removeToggle();return;}

 if(['p-4342982096839287995','p-8071292766523162767'].includes(id)&&roots.some(r=>r.nodeType===9&&r.querySelector('#aa.dad-reading-toggle,#mode.dad-reading-toggle,#back.dad-reading-toggle'))){removeToggle();return;}

 if(id==='p-6871936968174198358'&&roots.some(root=>root.nodeType===9&&root.querySelector('.dad-eassim06-aa'))){removeToggle();return;}
 if(id==='p-1026430077101873362'&&roots.some(root=>root.nodeType===9&&root.querySelector('#aa.dad-maria07-aa'))){removeToggle();return;}
 if((id==='p-5837030586832222434'||id==='p-3885308368987332380')&&roots.some(root=>root.nodeType===9&&root.querySelector(id==='p-5837030586832222434'?'#mode.dad-chourico-aa':'#aa.dad-anonas04-aa'))){removeToggle();return;}
 if(id==='p-1276500696245752926'&&roots.some(root=>root.nodeType===9&&root.querySelector('.meta #aa'))){removeToggle();return;}
 if((id==='p-6594238775137908467'||id==='p-7672555069053103527'||id==='p-2135954948135863952')&&roots.some(r=>r.nodeType===9&&r.querySelector(id==='p-2135954948135863952'?'#aa':'button.aa'))){removeToggle();return;}
 if(roots.some(r=>r.querySelector('.dad-fragment-native')||(id==='p-1991973810824756521'&&r.nodeType===9&&r.defaultView?.frameElement?.hasAttribute('data-dad-exact-camelo')&&r.querySelector('#aa')))){removeToggle();return}
 if(["p-6863151754659286559","p-2986062725978353162","p-5451953712680592700","p-9208986990248612184","p-2341817417597671878"].includes(id)&&roots.some(root=>root.nodeType===9&&root.defaultView?.frameElement?.hasAttribute('data-dad-evening-revision')&&root.querySelector('.meta button,.card button.aa'))){removeToggle();return;}
 if(id==='p-1591240737388023824'&&roots.some(root=>root.nodeType===9&&root.querySelector('.meta #aa'))){removeToggle();return;}
 if(id==='p-4048199546631747279'&&roots.some(root=>root.nodeType===9&&root.querySelector('.meta #aa'))){removeToggle();return;}
 if((id==='p-8515930727549371286'||id==='p-6378064402504987838')&&roots.some(root=>root.nodeType===9&&root.querySelector(id==='p-8515930727549371286'?'.meta button.aa':'.meta #mode'))){removeToggle();return;}
 if(id==='p-8374504579995487321'&&roots.some(root=>root.nodeType===9&&root.querySelector('header #mode'))){removeToggle();return;}
 if(['p-6731862729138381981','p-6375781908113509666'].includes(id)&&roots.some(root=>root.nodeType===9&&root.querySelector('.meta #aa'))){removeToggle();return;}
 if(id==='p-4500720981578299805'&&roots.some(root=>root.nodeType===9&&root.querySelector('.meta #mode'))){removeToggle();return;}
 if(id==='p-2863600659020216985'&&roots.some(root=>root.nodeType===9&&root.URL.includes('/assets/aprovados/p-2863600659020216985.html')&&root.querySelector('.meta #aa'))){removeToggle();return;}
 if(id==='p-6064491475622953146'&&roots.some(root=>root.nodeType===9&&root.URL.includes('/assets/lote-09/p-6064491475622953146.html')&&root.querySelector('.meta button.aa'))){removeToggle();return;}
 if(['p-7023450566639187425','p-2106451031212857194','p-6753443650622301942','p-8458747309726566818','p-491042961358359960','p-5713692733865415110','p-5515196175712266752'].includes(id)&&roots.some(root=>root.querySelector('.dad-revision-20261227-aa'))){removeToggle();return}
 if(['p-3248182212529454633','p-189159697157993321','p-1952829215101036996','p-6963563483176612340','p-8753943792164162085','p-1060635184429683028','p-2262134756778442412','p-3657037202863761900','p-5290679311490583841','p-2741275478963137599','p-8812773331083856423','p-8958872205963291533','p-8192549122197207186','p-8977468515106068579','p-4678198761672823710','p-8863332152657239514','p-3637295212473149874','p-786208632970583564','p-3311739619945567509','p-2402865880312139907','polidez','matins','p-8522849280570779717'].includes(id)&&roots.some(root=>root.querySelector('.dad-exact-nav-aa'))){removeToggle();return}
 if(id==='p-6005040321554632117'&&roots.some(root=>root.querySelector('#aa.dad-dois04-aa'))){removeToggle();return}
 if(id==='p-915344731115499141'&&roots.some(root=>root.querySelector('#aa.dad-many-pt3-aa'))){removeToggle();return}
 if(id==='p-7028942992145070642'&&roots.some(root=>root.querySelector('#aa.dad-kerouaquiano-aa'))){removeToggle();return}
 if(id==='p-8609850581484203634'&&roots.some(root=>root.querySelector('#aa.dad-fumo02-aa'))){removeToggle();return}
 if(id==='p-6819072598240742381'&&roots.some(root=>root.querySelector('#aa.dad-reis04-aa'))){removeToggle();return}
 if(id==='p-7383360374793046054'&&roots.some(root=>root.querySelector('.dad-luis-aa'))){removeToggle();return}
 if(id==='p-2763300035128404368'&&roots.some(root=>root.querySelector('#aa.dad-rutila-aa'))){removeToggle();return}
 if(id==='p-4784869097622189607'&&roots.some(root=>root.querySelector('#aa.dad-roupa-aa'))){removeToggle();return}
 if(id==='p-206374035799111734'&&roots.some(root=>root.querySelector('#aa.dad-room-aa'))){removeToggle();return}
 if(id==='p-4907349557938095065'&&roots.some(root=>root.querySelector('.dad-sebastiao-aa'))){removeToggle();return}
 if(id==='p-93384519950435280'&&roots.some(root=>root.querySelector('.dad-silo-aa'))){removeToggle();return}
 if(id==='p-3974530358063486058'&&roots.some(root=>root.querySelector('.dad-saturdays-aa'))){removeToggle();return}
 if(id==='p-8939976724289444201'&&roots.some(root=>root.querySelector('.dad-mataras-aa'))){removeToggle();return}
 if(id==='p-5176382227849641691'&&roots.some(root=>root.querySelector('#aa.dad-right-aa'))){removeToggle();return}
 if(id==='p-3437266012289396189'&&roots.some(root=>root.querySelector('#mode.dad-rosas-aa'))){removeToggle();return}
 if(['p-5165066304768561509','letter','p-4886652728371841982'].includes(id)&&roots.some(root=>root.querySelector('button.aa'))){removeToggle();return}
 if(['p-3433580782782963746','p-6123789445828786631','p-421265135769930307','p-156143166709419981','p-6251190246813657406','p-8954135389489649908','p-6796195907213985036','p-1631294835053839642','p-663983606375899593','p-1663457707945711118','p-4579250933649195539','p-839215230816808744','p-8829597443547141797','p-1798082612882213234','p-1631626455689249598','p-3790341417888999502','p-990727968734429900'].includes(id)&&roots.some(root=>root.querySelector('#aa'))){removeToggle();return}
 const focus=document.body.classList.contains('focus'),post=window.DAD_POSTS?.find(x=>x.id===id);const active=document.querySelector('main>.page:not([hidden])');if(!post||active?.hasAttribute('data-pending-composition')){removeToggle();return}
 let target=null,fallback=false;
 const ordered=[...roots].reverse();
 for(const root of ordered){
  const fields=[...root.querySelectorAll('[data-dad-meta],.meta,.metadata,.byline,.field-meta,.reading-meta,.mds-meta,.intervalo-meta,.larano-meta,.ah-meta,[class*="-meta"],.identity .author')].filter(e=>shown(e)&&!e.closest('#common-comments,.comments,.original-comments')&&esc(e.textContent).includes(esc(post.author)));
  if(fields.length){target=fields.find(e=>e.dataset.dadMeta===id)||fields[0];if(/grid|flex/.test(target.ownerDocument.defaultView.getComputedStyle(target).display)){const kids=[...target.children].filter(e=>e.matches('p,span,div')&&shown(e)&&!e.classList.contains('dad-aa-pair')&&!e.querySelector('button:not(.dad-reading-toggle),input')&&e.textContent.trim());if(kids.length)target=kids.at(-1)}break}
 }
 if(!target){target=document.querySelector('main>.page:not([hidden])');fallback=true}
 if(!target)return;
 if(!mirror||host!==target||!mirror.isConnected){removeToggle();host=target;const b=target.ownerDocument.createElement('button');b.type='button';b.className='dad-reading-toggle'+(fallback?' dad-toggle-fallback':'');b.textContent='Aa';b.onclick=()=>document.getElementById('focus')?.click();const last=target.lastElementChild;if(!fallback&&last?.matches('a,time')&&shown(last)){pair=target.ownerDocument.createElement('span');pair.className='dad-aa-pair';last.before(pair);pair.append(last,b);paired=last}else target.append(b);mirror=b}
 const label=focus?'Ver composição':'Só conteúdo';if(mirror.getAttribute('aria-label')!==label){mirror.setAttribute('aria-label',label);mirror.title=label;mirror.setAttribute('aria-pressed',String(focus))}
}
window.DADReaderUI={apply,toggle};
})();
