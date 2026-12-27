/* Lote 08: renderização isolada das composições autorizadas. */
(()=>{'use strict';
const records=[{"id":"p-786208632970583564","title":"Sou","render_path":"assets/lote-08/p-786208632970583564.html","approved_sha256":"3206c9758c69860283a90fd3099eab75133cfccb2176edaf003c5a8dee7bb47c"},{"id":"p-3949423304395641811","title":"Last Romance","render_path":"assets/lote-08/p-3949423304395641811.html","approved_sha256":"625c42db63f5bb1b9c97c488a94cc25fe5c642e86aeef60189ac609a6ef8439d"},{"id":"p-5404435154875788231","title":"Último Romance","render_path":"assets/lote-08/p-5404435154875788231.html","approved_sha256":"4208302a903b2c649de3bd84ef630d84253c620640d417e670ae8cf7eb57f5a3"},{"id":"p-1991973810824756521","title":"Camelo","render_path":"assets/lote-08/p-1991973810824756521.html","approved_sha256":"4d1509c2eb3ad862f90c6fa6d2be02cfc9c751e180cba21e7730399c52a49ab5"},{"id":"p-3703402877385437828","title":"It Came So Slow","render_path":"assets/lote-08/p-3703402877385437828.html","approved_sha256":"0504fd23a8599a1efd7878e264d54fea569c575fe54a8633a8e467efd6a3f308"},{"id":"p-6928598899108947450","title":"Felippa","render_path":"assets/lote-08/p-6928598899108947450.html","approved_sha256":"c0ad56f98f478be94c48ad35ac3ed005d4e0f8f660cd24c9538bfb2a709ff3d4"},{"id":"p-2861741222008789281","title":"Descendo","render_path":"assets/lote-08/p-2861741222008789281.html","approved_sha256":"db940e9928a75a4ea7c65e13b291f142c15fd76869122d11afe3ad3f0593d3a9"},{"id":"p-4907349557938095065","title":"Sebastião","render_path":"assets/lote-08/p-4907349557938095065-estudo02-as-sombras-rev1-20261227.html","approved_sha256":"06bdc316bdb0f80b02f5f2adb103bf8a0b25c98b60bfe1523ab923beffbbc052"},{"id":"p-3637295212473149874","title":"A Lagoa do Cais","render_path":"assets/lote-08/p-3637295212473149874.html","approved_sha256":"a73859226f2fbf7451cebcd5bbd519a66997def3276ceff6b7142778dbe3af95"}];
const generic=document.getElementById('generic');if(!generic)return;
const byId=new Map(records.map(x=>[x.id,x]));
const header=document.querySelector('body>header');
let live=null;
function clear(){
 if(live){live.root.remove();live=null;}
 generic.classList.remove('lote08-active');
}
function resize(){if(live)live.root.style.setProperty('--lote08-head',(header?.getBoundingClientRect().height||0)+'px');}
function mount(){
 const id=document.body.dataset.page;
 const item=(!generic.hidden&&!document.body.classList.contains('focus')&&!new URLSearchParams(location.search).has('estudo'))&&byId.get(id);
 if(!item){clear();return;}
 if(live?.id===id)return; clear();
 const oldFooter=generic.querySelector(':scope > .reading .endnote');if(!oldFooter)return;
 const root=document.createElement('section');root.className='lote08-shell';root.id='dad-lote08-'+id;root.hidden=true;
 const frame=document.createElement('iframe');frame.title=item.title;frame.setAttribute('allow','autoplay');
 const footer=oldFooter.cloneNode(true);
 for(const b of footer.querySelectorAll('[data-step]'))b.addEventListener('click',()=>oldFooter.querySelector('[data-step="'+b.dataset.step+'"]')?.click());
 root.append(frame,footer);live={id,root};resize();
 frame.addEventListener('load',()=>{
  if(live?.root!==root)return;
  if(item.id==='p-4907349557938095065'){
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
 root.hidden=false;root.style.visibility='hidden';frame.addEventListener('load',()=>{if(live?.root===root){root.style.visibility='';frame.contentWindow.dispatchEvent(new frame.contentWindow.Event('resize'))}},{once:true});if(item.id==='p-4907349557938095065'){frame.src=item.render_path;generic.append(root);}else window.DADScrollAudio.mountFrame(frame,item.render_path,item.id,()=>{if(live?.root===root)generic.append(root)});
}
const o=new MutationObserver(mount);o.observe(document.body,{attributes:true,attributeFilter:['data-page','class']});o.observe(generic,{attributes:true,attributeFilter:['hidden']});
addEventListener('hashchange',mount);addEventListener('resize',resize);mount();
})();
