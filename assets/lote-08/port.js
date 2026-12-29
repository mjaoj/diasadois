/* Lote 08: renderização isolada das composições autorizadas. */
(()=>{'use strict';
const records=[{"id":"p-786208632970583564","title":"Sou","render_path":"assets/lote-08/p-786208632970583564.html","approved_sha256":"b3931c5f3976f4c20c7af98e2b35f234e87cf3daa370b8fed54ca13b03acb1d8"},{"id":"p-3949423304395641811","title":"Last Romance","render_path":"assets/lote-08/p-3949423304395641811.html","approved_sha256":"b610d30e662a5538624398033fac1a9f4f3b1089d04a7f3441c87b0e21df1cd4"},{"id":"p-5404435154875788231","title":"Último Romance","render_path":"assets/lote-08/p-5404435154875788231.html","approved_sha256":"4208302a903b2c649de3bd84ef630d84253c620640d417e670ae8cf7eb57f5a3"},{"id":"p-1991973810824756521","title":"Camelo","render_path":"assets/lote-08/p-1991973810824756521.html","approved_sha256":"52c0d0152f00de403d47edce80e8a7ca4eadf39de4123091ac43f6b409e88011"},{"id":"p-3703402877385437828","title":"It Came So Slow","render_path":"assets/lote-08/p-3703402877385437828.html","approved_sha256":"0504fd23a8599a1efd7878e264d54fea569c575fe54a8633a8e467efd6a3f308"},{"id":"p-6928598899108947450","title":"Felippa","render_path":"assets/lote-08/p-6928598899108947450.html","approved_sha256":"c0ad56f98f478be94c48ad35ac3ed005d4e0f8f660cd24c9538bfb2a709ff3d4"},{"id":"p-2861741222008789281","title":"Descendo","render_path":"assets/lote-08/p-2861741222008789281.html","approved_sha256":"db940e9928a75a4ea7c65e13b291f142c15fd76869122d11afe3ad3f0593d3a9"},{"id":"p-4907349557938095065","title":"Sebastião","render_path":"assets/lote-08/p-4907349557938095065-estudo02-as-sombras-rev1-20261227.html","approved_sha256":"06bdc316bdb0f80b02f5f2adb103bf8a0b25c98b60bfe1523ab923beffbbc052"},{"id":"p-3637295212473149874","title":"A Lagoa do Cais","render_path":"assets/lote-08/p-3637295212473149874.html","approved_sha256":"baa84aca30ea0f46738373282af8c5cc9681252ea0e0fc6206698e77af782048"}];
const generic=document.getElementById('generic');if(!generic)return;
const byId=new Map(records.map(x=>[x.id,x]));
const header=document.querySelector('body>header');
let live=null;
function clear(){
 if(live){live.root.remove();live=null;}
 generic.classList.remove('lote08-active');
}
function resize(){if(!live)return;const head=header?.getBoundingClientRect().height||0;
 live.root.style.setProperty('--lote08-head',head+'px');
 if(live.root.hasAttribute('data-camelo-exact')&&head>0){const doc=live.root.querySelector('iframe')?.contentDocument; if(doc?.title.includes('Camelo'))doc.documentElement.style.setProperty('--head',head+'px');}
}
if(header)new ResizeObserver(resize).observe(header);
function mount(){
 const id=document.body.dataset.page;
 const item=(id!=='p-2861741222008789281'&&id!=='p-5404435154875788231'&&!generic.hidden&&!document.body.classList.contains('focus')&&!new URLSearchParams(location.search).has('estudo'))&&byId.get(id);
 if(!item){clear();return;}
 if(live?.id===id)return; clear();
 const oldFooter=generic.querySelector(':scope > .reading .endnote');if(!oldFooter)return;
 const root=document.createElement('section');root.className='lote08-shell';root.id='dad-lote08-'+id;root.hidden=true;
 const frame=document.createElement('iframe');frame.title=item.title;frame.setAttribute('allow','autoplay');if(id==='p-1991973810824756521')frame.setAttribute('data-dad-exact-camelo','');
 const footer=oldFooter.cloneNode(true);
 for(const b of footer.querySelectorAll('[data-step]'))b.addEventListener('click',()=>oldFooter.querySelector('[data-step="'+b.dataset.step+'"]')?.click());
 root.append(frame,footer);live={id,root};resize();
 frame.addEventListener('load',()=>{
  if(live?.root!==root)return;
  if(item.id==='p-3637295212473149874'){
   const u=new URL(item.render_path,location.href);u.searchParams.set('v','baa84aca');
   const doc=frame.contentDocument,aa=doc?.getElementById('aa');
   if(doc?.URL!==u.href||!aa||!doc?.getElementById('campo')){clear();return;}
   doc.querySelector('body>header')?.style.setProperty('display','none','important');
   doc.documentElement.style.setProperty('--head','0px','important');
   aa.classList.add('dad-reading-toggle','dad-exact-nav-aa');
   const sync=()=>{const only=doc.body.classList.contains('plain'),label=only?'Ver composição':'Só conteúdo';aa.setAttribute('aria-label',label);aa.setAttribute('aria-pressed',String(only));aa.title=label};
   aa.addEventListener('click',()=>queueMicrotask(sync));sync();
  }else if(item.id==='p-1991973810824756521'){
   const u=new URL(item.render_path,location.href);u.searchParams.set('v','52c0d015-native');
   const doc=frame.contentDocument,aa=doc?.getElementById('aa');
   if(doc?.URL!==u.href||!aa||!doc.getElementById('audio')){clear();return;}
   root.dataset.cameloExact='';
   doc.querySelector('body>header')?.style.setProperty('display','none','important');
   resize();
   scrollTo(0,0);requestAnimationFrame(()=>{if(live?.root===root&&window.scrollY!==0)scrollTo(0,0)});
  }else if(item.id==='p-3949423304395641811'){
   const u=new URL(item.render_path,location.href);u.searchParams.set('v','b610d30e-native');
   const doc=frame.contentDocument,aa=doc?.getElementById('aa');
   if(doc?.URL!==u.href||!aa||!doc.getElementById('tracks')){clear();return;}
   doc.querySelector('body>header')?.style.setProperty('display','none','important');
   aa.classList.add('dad-reading-toggle');
  }else if(item.id==='p-786208632970583564'){
   const u=new URL(item.render_path,location.href);u.searchParams.set('v','b3931c5f');
   const doc=frame.contentDocument,aa=doc?.querySelector('button.aa'),meta=aa?.parentElement;
   if(doc?.URL!==u.href||!aa||!doc?.querySelector('.stage audio, audio')){clear();return;}
   doc.querySelector('body>header')?.style.setProperty('display','none','important');
   doc.documentElement.style.setProperty('--head','0px','important');
   aa.classList.add('dad-reading-toggle','dad-exact-nav-aa');
   const sync=()=>{
    const only=doc.body.classList.contains('only'),label=only?'Ver composição':'Só conteúdo';
    const parent=only?(doc.querySelector('.plain .meta')||doc.querySelector('.plain h2')):meta;
    if(parent&&aa.parentElement!==parent)parent.append(aa);
    aa.setAttribute('aria-label',label);aa.setAttribute('aria-pressed',String(only));aa.title=label;
   };
   aa.addEventListener('click',()=>queueMicrotask(sync));sync();
   const audio=doc.querySelector('audio'),play=doc.querySelector('.play');
   const playerState=()=>{const label=audio.paused?'Tocar':'Parar';play?.setAttribute('aria-label',label);play?.setAttribute('title',label)};
   for(const name of ['play','pause','ended'])audio.addEventListener(name,playerState);
   playerState();
  }else if(item.id==='p-4907349557938095065'){
   if(frame.contentDocument?.URL!==new URL(item.render_path,location.href).href||!frame.contentDocument.getElementById('c')){clear();return;}
  }else if(frame.contentDocument?.body?.dataset.dadApprovedSource!==item.approved_sha256){clear();return;}
  if(item.id==='p-4907349557938095065'){
   const doc=frame.contentDocument, win=frame.contentWindow, b=doc.getElementById('aa');
   doc.querySelector('body > header')?.style.setProperty('display','none','important');
   doc.documentElement.style.setProperty('--head','0px','important');
   for(const box of doc.querySelectorAll('article details'))if(/^Comentários\s*\(0\)$/i.test(box.querySelector('summary')?.textContent.trim()||'')&&!box.querySelector('summary + *'))box.hidden=true;
   if(b)b.classList.add('dad-reading-toggle','dad-sebastiao-aa');
   let opened=false,popped=false;
   const sync=()=>{
    if(live?.root!==root)return;
    const plain=doc.body.classList.contains('plain'),show=!plain&&doc.body.classList.contains('fim');
    if(b){const label=plain?'Ver composição':'Só conteúdo';b.textContent='Aa';b.title=label;b.setAttribute('aria-label',label);b.setAttribute('aria-pressed',String(plain));}
    if(show===opened)return;opened=show;
    if(show){
     root.style.minHeight=frame.getBoundingClientRect().height+'px';
     root.dataset.sceneFullscreen='true';
     if(typeof frame.showPopover==='function')try{frame.setAttribute('popover','manual');frame.showPopover();popped=true;}catch{frame.removeAttribute('popover');}
    }else{
     if(popped)try{frame.hidePopover()}catch{}popped=false;frame.removeAttribute('popover');
     delete root.dataset.sceneFullscreen;root.style.removeProperty('min-height');
    }
    win.dispatchEvent(new win.Event('resize'));
   };
   const obs=new win.MutationObserver(sync);obs.observe(doc.body,{attributes:true,attributeFilter:['class']});sync();
  }
  window.DADIntegration?.cleanFrame(frame,item.id);
  root.dataset.sourceSha=item.approved_sha256;root.hidden=false;generic.classList.add('lote08-active');
 },{once:true});
 root.hidden=false;root.style.visibility='hidden';frame.addEventListener('load',()=>{if(live?.root===root){root.style.visibility='';frame.contentWindow.dispatchEvent(new frame.contentWindow.Event('resize'))}},{once:true});if(item.id==='p-3637295212473149874'){const u=new URL(item.render_path,location.href);u.searchParams.set('v','baa84aca');frame.src=u.href;generic.append(root);}else if(item.id==='p-786208632970583564'){frame.setAttribute('data-dad-owned-audio','');const u=new URL(item.render_path,location.href);u.searchParams.set('v','b3931c5f');frame.src=u.href;generic.append(root);}else if(item.id==='p-1991973810824756521'){frame.setAttribute('data-dad-owned-audio','');const u=new URL(item.render_path,location.href);u.searchParams.set('v','52c0d015-native');frame.src=u.href;generic.append(root);}else if(item.id==='p-3949423304395641811'){frame.setAttribute('data-dad-owned-audio','');const u=new URL(item.render_path,location.href);u.searchParams.set('v','b610d30e-native');frame.src=u.href;generic.append(root);}else if(item.id==='p-4907349557938095065'){frame.src=item.render_path;generic.append(root);}else window.DADScrollAudio.mountFrame(frame,item.render_path,item.id,()=>{if(live?.root===root)generic.append(root)});
}
const o=new MutationObserver(mount);o.observe(document.body,{attributes:true,attributeFilter:['data-page','class']});o.observe(generic,{attributes:true,attributeFilter:['hidden']});
addEventListener('hashchange',mount);addEventListener('resize',resize);mount();
})();
