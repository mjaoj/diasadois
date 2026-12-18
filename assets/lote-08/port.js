/* Lote 08: renderização isolada das composições autorizadas. */
(()=>{'use strict';
const records=[{"id":"p-786208632970583564","title":"Sou","render_path":"assets/lote-08/p-786208632970583564.html","approved_sha256":"3206c9758c69860283a90fd3099eab75133cfccb2176edaf003c5a8dee7bb47c"},{"id":"p-3949423304395641811","title":"Last Romance","render_path":"assets/lote-08/p-3949423304395641811.html","approved_sha256":"625c42db63f5bb1b9c97c488a94cc25fe5c642e86aeef60189ac609a6ef8439d"},{"id":"p-5404435154875788231","title":"Último Romance","render_path":"assets/lote-08/p-5404435154875788231.html","approved_sha256":"4208302a903b2c649de3bd84ef630d84253c620640d417e670ae8cf7eb57f5a3"},{"id":"p-1991973810824756521","title":"Camelo","render_path":"assets/lote-08/p-1991973810824756521.html","approved_sha256":"4d1509c2eb3ad862f90c6fa6d2be02cfc9c751e180cba21e7730399c52a49ab5"},{"id":"p-3703402877385437828","title":"It Came So Slow","render_path":"assets/lote-08/p-3703402877385437828.html","approved_sha256":"0504fd23a8599a1efd7878e264d54fea569c575fe54a8633a8e467efd6a3f308"}];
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
  if(frame.contentDocument?.body?.dataset.dadApprovedSource!==item.approved_sha256){clear();return;}
  root.dataset.sourceSha=item.approved_sha256;root.hidden=false;generic.classList.add('lote08-active');
 },{once:true});
 frame.src=item.render_path;generic.append(root);
}
const o=new MutationObserver(mount);o.observe(document.body,{attributes:true,attributeFilter:['data-page','class']});o.observe(generic,{attributes:true,attributeFilter:['hidden']});
addEventListener('hashchange',mount);addEventListener('resize',resize);mount();
})();
