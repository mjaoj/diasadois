/* Lote 09: renderização isolada das composições autorizadas. */
(()=>{'use strict';
const records=[{"id":"p-6790962272696797424","title":"O Medo","render_path":"assets/lote-09/p-6790962272696797424-medo-estudo02-rev1-video-mobile.html?v=medo-video-mobile-20261225","approved_sha256":"80c6ab0cdcb8a88046322fc2e650ea8e7069bf25b7ec72e11bc265f188b5bbdb","owns_sequence":true},{"id":"p-6064491475622953146","title":"A Igreja de São Jorge","render_path":"assets/lote-09/p-6064491475622953146.html","approved_sha256":"d8c4aad3f329024f6e73e1c0562b459c0aad6ead3ccaabe177d2be47fd17ba6a","igreja19":true},{"id":"p-1057243028551411118","title":"O Jardim do Mar","render_path":"assets/lote-09/p-1057243028551411118-estudo05-rev1.html?v=jardim-escuta-rev1-20261225","approved_sha256":"45362cb2635fdca72096c1a06c7d47964841fd112eaae6c6dd5e236e1c904021"},{"id":"p-8093491598519804459","title":"O Pico Ruivo","render_path":"assets/lote-09/p-8093491598519804459-pico-descida-estudo05-rev1.html?v=pico-descida-rev1-20261225-render2","approved_sha256":"d7235bdb0ef82789f4f84c8e94a65f7f3e5dd18145995d1b92e9633f1b0eeeb5"},{"id":"p-7344521993868236727","title":"Machico","render_path":"assets/lote-09/p-7344521993868236727.html?v=mare-cheia-36c2e038","approved_sha256":"36c2e038bd2a0b07240bd77424894040e8f6a54f3d5b162be658422d390a9d6e","machico04":true},{"id":"p-6796195907213985036","title":"O Vinho de Volta","render_path":"assets/lote-09/p-6796195907213985036-estudo07-20261226.html","approved_sha256":"951032f824d74c23ed04a32a2b87d3f80bfed28461073df68c11a579777d2d62","exact_source":true},{"id":"p-2246828270682064613","title":"Nume","render_path":"assets/lote-09/p-2246828270682064613-nume-estudo-03-20261225.html","approved_sha256":"497a4b05bdf24f89de926c4edb0648cbc40e9ae9494d7c6cbb8778cdd863569a"},{"id":"p-2950888701244843335","title":"O Miradouro do Radar","render_path":"assets/lote-09/p-2950888701244843335.html","approved_sha256":"81e403b42c468f788fc5dfcc0bc4f537bd96784abeaf81220ee67409af06e700"},{"id":"p-6482840177698718276","title":"Paula","render_path":"assets/lote-09/p-6482840177698718276.html","approved_sha256":"09920c5dc6cd6ab1ca738875059fac6bca73e9f4a2ef4180429de261dfc0885c"},{"id":"p-3798335440704150338","title":"A Flor do Mal","render_path":"assets/lote-09/p-3798335440704150338.html?v=flor-09-3fd38f70","approved_sha256":"3fd38f705587015398f27928f40918e5539b392718ad71349e515659812ee8d0","flor09":true}];
const generic=document.getElementById('generic');if(!generic)return;
const byId=new Map(records.map(x=>[x.id,x]));
const header=document.querySelector('body>header');
let live=null;
function clear(){
 if(live){live.root.remove();live=null;}
 generic.classList.remove('lote09-active');
}
function resize(){if(live)live.root.style.setProperty('--lote09-head',(header?.getBoundingClientRect().height||0)+'px');}
function mount(){
 const id=document.body.dataset.page;
 const item=(id!=='p-6482840177698718276'&&!generic.hidden&&!document.body.classList.contains('focus')&&!new URLSearchParams(location.search).has('estudo'))&&byId.get(id);
 if(!item){clear();return;}
 if(live?.id===id&&(!live.mounted||live.root.isConnected))return; clear();
 const oldFooter=generic.querySelector(':scope > .reading .endnote');if(!oldFooter)return;
 const root=document.createElement('section');root.className='lote09-shell';root.id='dad-lote09-'+id;root.hidden=true;
 const frame=document.createElement('iframe');frame.title=item.title;frame.setAttribute('allow','autoplay');if(item.owns_sequence)frame.setAttribute('data-dad-owned-audio','');
 const footer=oldFooter.cloneNode(true);
 for(const b of footer.querySelectorAll('[data-step]'))b.addEventListener('click',()=>oldFooter.querySelector('[data-step="'+b.dataset.step+'"]')?.click());
 root.append(frame,footer);live={id,root};resize();
 frame.addEventListener('load',()=>{
  if(live?.root!==root)return;
  const doc=frame.contentDocument;
  if(item.igreja19){
   const source=doc?.querySelector('#author-body');
   const toggle=doc?.querySelector('.meta button.aa');
   if(doc?.title!=='A Igreja de São Jorge — Estudo 19 · A camélia'||!source?.dataset.sourceId?.endsWith('.post-6064491475622953146')||!toggle||!doc.querySelector('#fim video')){clear();return;}
   toggle.classList.add('dad-reading-toggle');
  }else if(item.machico04){
   if(doc?.title!=='Machico · Dias a Dois'||!doc.querySelector('#stage canvas')||!doc.querySelector('#field .meta > button')){clear();return;}
  }else if(item.flor09){
   if(doc?.title!=='A Flor do Mal — Estudo 09 — O nome'||!doc.querySelector('button#mode')||!doc.querySelector('#end canvas')){clear();return;}
   doc.querySelector('body>header.site')?.style.setProperty('display','none','important');
   doc.documentElement.style.setProperty('--head','0px','important');
   doc.querySelector('#mode').classList.add('dad-reading-toggle');
  }else if(item.exact_source?(doc?.title!=='O Vinho de Volta · Estudo 07'||!doc.querySelector('#aa')||!doc.querySelector('.stage canvas')):doc?.body?.dataset.dadApprovedSource!==item.approved_sha256){clear();return;}
  for(const a of generic.querySelectorAll(':scope > .reading audio, :scope > .field audio'))a.pause();
  window.DADIntegration?.cleanFrame(frame,item.id);
  root.dataset.sourceSha=item.approved_sha256;root.hidden=false;generic.classList.add('lote09-active');
 },{once:true});
 root.hidden=false;root.style.visibility='hidden';frame.addEventListener('load',()=>{if(live?.root===root){root.style.visibility='';frame.contentWindow.dispatchEvent(new frame.contentWindow.Event('resize'))}},{once:true});window.DADScrollAudio.mountFrame(frame,item.render_path,item.id,()=>{if(live?.root===root)generic.append(root)});
}
const o=new MutationObserver(mount);o.observe(document.body,{attributes:true,attributeFilter:['data-page','class']});o.observe(generic,{attributes:true,attributeFilter:['hidden']});
new MutationObserver(()=>{if(!live)return;if(live.root.isConnected)live.mounted=true;else if(live.mounted)mount()}).observe(generic,{childList:true});
addEventListener('hashchange',mount);addEventListener('resize',resize);mount();
})();
