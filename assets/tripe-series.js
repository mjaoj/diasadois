/* Navigation for the first fourteen Tripe posts. The approved HTML files stay intact. */
(()=>{
'use strict';
const parts=[["i","p-8295708312011776020","Primeira Viagem"],["ii","p-6670903597393221003","Lugar Como Imaginado"],["iii","p-8493380267995414069","Os Bongós"],["iv","p-723692448273492729","Luminosidade"],["v","p-4380000098845683355","Os Bonequinhos"],["vi","p-4679678341478645279","Será Que Já São Três Horas?"],["vii","p-6957404488293942450","Cor-de-Rosa"],["viii","p-8834523172710499224","Sincronia"],["ix","p-2676870487441968633","Um Azul"],["x","p-1819860714327341383","O Que é Que Vieram Cá Fazer?"],["xi","p-7128867155722858038","Tudo Muda"],["xii","p-8547289000665143467","A Guerra"],["xiii","p-4579250933649195539","Exercícios"],["xiv","p-899124692656639173","Muda Tudo"]];
const ids=new Set(parts.map(([,id])=>id)),generic=document.getElementById('generic');
if(!generic)return;
const suffix=/\(?\bTripe\s+i[-–][ivx]+\b\)?/i, watched=new WeakSet(), frames=new WeakSet();
let pending=false;
const triggerCSS='.dad-tripe-link{color:inherit;font:inherit;letter-spacing:inherit;line-height:inherit;cursor:pointer;text-decoration:none;text-underline-offset:.14em}.dad-tripe-link:hover,.dad-tripe-link:focus-visible{text-decoration:underline}';
function style(root,key,css){
 const host=root.nodeType===9?root.head:root;
 if(!host||host.querySelector('style['+key+']'))return;
 const el=(root.ownerDocument||root).createElement('style');el.setAttribute(key,'');el.textContent=css;host.append(el);
}
function decorate(root){
 if(!ids.has(document.body.dataset.page))return;
 const d=root.ownerDocument||root;
 for(const el of root.querySelectorAll('h1,h2,h3,#generic-title,#generic-reading-title')){
  if(el.querySelector('.dad-tripe-link')||!suffix.test(el.textContent))continue;
  const walk=d.createTreeWalker(el,NodeFilter.SHOW_TEXT); let node;
  while((node=walk.nextNode())){
   if(node.parentElement?.closest('a,button'))continue;
   const match=node.data.match(suffix);if(!match)continue;
   const b=d.createElement('a');b.className='dad-tripe-link';b.textContent=match[0];
   const route=new URL(location.href);route.search='';route.searchParams.set('acervo','categoria');route.searchParams.set('categoria','Tripe');route.hash=document.body.dataset.page;
   b.href=route.href;b.target='_top';b.title='Ver postagens da série Tripe no acervo';
   b.addEventListener('click',e=>{if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!window.DADNavigation?.tripe)return;e.preventDefault();window.DADNavigation.tripe(b.href);});
   style(el.getRootNode(),'data-dad-tripe-link-css',triggerCSS);
   const rest=node.splitText(match.index);rest.splitText(match[0].length);rest.replaceWith(b);break;
  }
 }
}
function schedule(){
 if(pending||!ids.has(document.body.dataset.page))return;
 pending=true;requestAnimationFrame(()=>{pending=false;scan();});
}
const observer=new MutationObserver(schedule);
function watch(root){if(!root||watched.has(root))return;watched.add(root);observer.observe(root,{subtree:true,childList:true});}
function scan(){
 if(!ids.has(document.body.dataset.page))return;
 decorate(generic);
 for(const node of generic.querySelectorAll('*')){
  if(node.shadowRoot){watch(node.shadowRoot);decorate(node.shadowRoot);}
  if(node.localName==='iframe'){
   if(!frames.has(node)){frames.add(node);node.addEventListener('load',schedule);}
   try{const doc=node.contentDocument;if(doc?.body){watch(doc.body);decorate(doc);}}catch{}
  }
 }
}
watch(generic);
new MutationObserver(()=>{schedule();}).observe(document.body,{attributes:true,attributeFilter:['data-page']});
schedule();
})();
