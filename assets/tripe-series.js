/* Navigation for the first fourteen Tripe posts. The approved HTML files stay intact. */
(()=>{
'use strict';
const parts=[["i","p-8295708312011776020","Primeira Viagem"],["ii","p-6670903597393221003","Lugar Como Imaginado"],["iii","p-8493380267995414069","Os Bongós"],["iv","p-723692448273492729","Luminosidade"],["v","p-4380000098845683355","Os Bonequinhos"],["vi","p-4679678341478645279","Será Que Já São Três Horas?"],["vii","p-6957404488293942450","Cor-de-Rosa"],["viii","p-8834523172710499224","Sincronia"],["ix","p-2676870487441968633","Um Azul"],["x","p-1819860714327341383","O Que é Que Vieram Cá Fazer?"],["xi","p-7128867155722858038","Tudo Muda"],["xii","p-8547289000665143467","A Guerra"],["xiii","p-4579250933649195539","Exercícios"],["xiv","p-899124692656639173","Muda Tudo"]];
const ids=new Set(parts.map(([,id])=>id)),generic=document.getElementById('generic');
if(!generic)return;
const suffix=/\(?\bTripe\s+i[-–][ivx]+\b\)?/i, watched=new WeakSet(), frames=new WeakSet();
let menu, opener, pending=false;
const triggerCSS='.dad-tripe-link{appearance:none;border:0;background:none;color:inherit;font:inherit;letter-spacing:inherit;line-height:inherit;padding:0;vertical-align:baseline;cursor:pointer;text-decoration:none;text-underline-offset:.14em}.dad-tripe-link:hover,.dad-tripe-link:focus-visible{text-decoration:underline}';
const menuCSS='#dad-tripe-menu{background:#f5f3ed;color:#151411;border:1px solid #151411;box-sizing:border-box;width:min(32rem,calc(100% - 2rem));max-height:min(78dvh,42rem);padding:1.25rem 1.5rem;margin:auto;overflow:auto;z-index:1000;font:1rem/1.45 Georgia,serif}#dad-tripe-menu::backdrop{background:#0008}#dad-tripe-menu .tripe-head{display:flex;align-items:baseline;justify-content:space-between;gap:1rem;margin-bottom:.45rem}#dad-tripe-menu h2{font:600 1.45rem/1.15 Georgia,serif;margin:0}#dad-tripe-menu ol{list-style:none;margin:0;padding:0}#dad-tripe-menu a{display:grid;grid-template-columns:3.3em minmax(0,1fr);gap:.5em;color:inherit;padding:.45em .15em;border-top:1px solid #b8b4aa;text-decoration:none;overflow-wrap:anywhere}#dad-tripe-menu a:hover,#dad-tripe-menu a:focus-visible{text-decoration:underline}#dad-tripe-menu small{color:#504b45}#dad-tripe-menu button{appearance:none;background:none;color:inherit;border:0;font:inherit;cursor:pointer;padding:.25rem .4rem}';
function style(root,key,css){
 const host=root.nodeType===9?root.head:root;
 if(!host||host.querySelector('style['+key+']'))return;
 const el=(root.ownerDocument||root).createElement('style');el.setAttribute(key,'');el.textContent=css;host.append(el);
}
function openMenu(button){
 if(!menu){
  style(document,'data-dad-tripe-menu-css',menuCSS);
  menu=document.createElement('dialog');menu.id='dad-tripe-menu'; menu.setAttribute('aria-labelledby','dad-tripe-title');
  const head=document.createElement('div'),title=document.createElement('h2'),close=document.createElement('button');
  head.className='tripe-head';title.id='dad-tripe-title';title.textContent='Tripe';close.type='button';close.textContent='Fechar';close.addEventListener('click',()=>menu.close());head.append(title,close);
  const list=document.createElement('ol');
  for(const [no,id,name] of parts){
   const li=document.createElement('li'),a=document.createElement('a'),n=document.createElement('small'),t=document.createElement('span');
   a.href='#'+id;a.dataset.tripePart=no;n.textContent=no;t.textContent=name;a.append(n,t);li.append(a);list.append(li);
   a.addEventListener('click',()=>menu.close());
  }
  menu.append(head,list);document.body.append(menu);
  menu.addEventListener('close',()=>{if(opener?.isConnected)opener.focus({preventScroll:true});opener=null;});
  menu.addEventListener('click',e=>{if(e.target===menu){const r=menu.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)menu.close();}});
 }
 opener=button;
 for(const a of menu.querySelectorAll('a')){
  if(a.hash.slice(1)===document.body.dataset.page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 }
 if(!menu.open)menu.showModal();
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
   const b=d.createElement('button');b.className='dad-tripe-link';b.textContent=match[0];b.type='button';
   b.title='Ver postagens da série Tripe';b.setAttribute('aria-haspopup','dialog');
   b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();openMenu(b);});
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
new MutationObserver(()=>{if(menu?.open)menu.close();schedule();}).observe(document.body,{attributes:true,attributeFilter:['data-page']});
schedule();
})();
