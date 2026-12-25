/* Dias a Dois — photographic reading. Original content is retained in data/posts-*.js. */
window.DADPhotoFlow=(()=>{
 const states=new WeakMap();
 let scheduled=false;
 const number=i=>String(i+1).padStart(2,'0');
 const norm=s=>{try{return decodeURIComponent(String(s).split(/[?#]/)[0].split('/').pop().replace(/\+/g,' ')).toLowerCase()}catch{return String(s).toLowerCase()}};
 const matinsDescriptions={'01.jpg':'Vista noturna de Lisboa, luzes distantes e edifícios em silhueta','03.jpg':'Janelas iluminadas de um edifício, em enquadramento panorâmico','02.jpg':'Livro Love On The Left Bank ao lado de uma luz artificial','04.jpg':'Cortina junto à janela e céu que clareia','05.jpg':'Edifícios sob o céu azul da manhã','06.jpg':'Nuvens iluminadas por tons quentes'};
 const isBlock=n=>n.nodeType===1&&/^(P|DIV|BLOCKQUOTE|H[1-6]|UL|OL|TABLE|PRE|SECTION|HR)$/.test(n.tagName);
 const isBreak=n=>n?.nodeType===1&&n.tagName==='BR';
 const isSpace=n=>n?.nodeType===3&&!n.data.trim();
 const levadaMissing=new Set(['happy_over_the_pipe.jpg','view.jpg','river.jpg','no_hay_paso.jpg']);
 const hideLevada=post=>post.id==='p-3311739619945567509';
 function getItems(post){
  return (window.DAD_MEDIA?.images?.[post.id]||[]).filter(r=>!hideLevada(post)||!levadaMissing.has(norm(r.name))).map(r=>{
   const asset=r.asset&&window.DAD_ASSETS?.[r.asset]?.data;
   const remote=String(r.source||'').replace(/^http:/i,'https:');
   const local=window.DAD_LOCAL?.images?.[remote]?.path||window.DAD_LOCAL?.images?.[r.source]?.path;
   return {name:r.name,src:asset||local||'',available:Boolean(asset||local),record:r};
  });
 }
 function markerNode(i){const s=document.createElement('span');s.className='photo-flow-anchor';s.dataset.photoIndex=String(i);s.setAttribute('aria-hidden','true');return s}
 function mark(root,items,matins){
  const candidates=[...root.querySelectorAll(matins?'figure[data-dawn-anchor]':'img[data-pic],a[href]')].filter(n=>matins||n.matches('img[data-pic]')||n.textContent.trim()==='[Imagem original — referência externa]'||n.textContent.trim()==='Complemento.gif (imagem original)');
  const used=new Set();let count=0;
  for(const n of candidates){
   const name=matins?n.querySelector('img')?.alt:n.dataset.pic||n.getAttribute('href');
   const i=items.findIndex((r,j)=>!used.has(j)&&norm(r.name)===norm(name));
   if(i<0)continue;
   used.add(i);count++;
   const marker=markerNode(i);
   const a=n.closest('a');if(n.tagName==='IMG'&&a&&a.childNodes.length===1)a.replaceWith(marker);else n.replaceWith(marker);
  }
  return count===items.length;
 }
 function buildPassages(root,items,open,update){
  const nodes=[...root.childNodes],groups=[];let g=[];
  const flush=()=>{if(g.length)groups.push(g);g=[]};
  for(let i=0;i<nodes.length;i++){
   const n=nodes[i];
   if(isBreak(n)){
    let j=i+1;while(isSpace(nodes[j]))j++;
    if(isBreak(nodes[j])){flush();i=j;while(isBreak(nodes[i+1]))i++;continue}
   }
   if(isBlock(n)){flush();groups.push([n]);continue}
   g.push(n);
  }flush();
  const buttons=new Map();
  for(const group of groups){
   const refs=group.flatMap(n=>n.nodeType===1?[...(n.matches('.photo-flow-anchor')?[n]:[]),...n.querySelectorAll('.photo-flow-anchor')]:[]);
   const passage=document.createElement('div');passage.className='photo-flow-passage';
   const body=document.createElement('div');body.className='photo-flow-copy';passage.append(body);
   for(const n of group)body.append(n);
   if(refs.length){
    const rail=document.createElement('div');rail.className='photo-flow-rail';rail.setAttribute('aria-label','Fotografias referenciadas neste trecho');
    for(const ref of refs){
     const i=Number(ref.dataset.photoIndex),b=document.createElement('button');b.type='button';b.className='photo-flow-number';b.textContent=number(i);b.dataset.photoIndex=String(i);
     const detail=items[i].description;b.setAttribute('aria-label','Abrir fotografia '+number(i)+' — '+(detail||items[i].name));b.title=detail||('Ver fotografia '+number(i)+' integralmente');
     b.addEventListener('click',()=>{update(i);open(items,i)});rail.append(b);buttons.set(i,b);
     // A break following a photograph is a layout remnant, not textual punctuation.
     const next=ref.nextSibling;if(isBreak(next))next.remove();ref.remove();
    }
    passage.classList.add('has-photo-refs');passage.prepend(rail);
   }
   if(body.textContent.trim()||body.querySelector('button,a,img,svg,hr')||refs.length)root.append(passage);
  }
  // Remove the old paragraph separators, which were replaced by passage spacing.
  for(const n of nodes)if(n.parentNode===root)n.remove();
  return buttons;
 }
 function prepare(root,post,field,open,{matins=false}={}){
  const previous=states.get(root);
  if(previous){previous.stage.remove();previous.controls.remove();states.delete(root)}
  field.classList.remove('photo-flow-field');root.classList.remove('photo-flow-prose');
  if(hideLevada(post))for(const a of root.querySelectorAll('a[href]'))if(a.textContent.trim()==='[Imagem original — referência externa]'&&levadaMissing.has(norm(a.getAttribute('href')))){const next=a.nextSibling;if(isBreak(next))next.remove();a.remove()}
  const items=getItems(post);if(!items.length)return false;
  if(matins)for(const item of items)item.description=matinsDescriptions[norm(item.name)];
  // All records must match actual markers; never invent a position for an unmatched image.
  const original=root.innerHTML;
  if(!mark(root,items,matins)){root.innerHTML=original;return false}
  field.classList.add('photo-flow-field');root.classList.add('photo-flow-prose');
  if(matins){field.querySelector('.dawn-stage')?.remove();field.querySelector('.dawn-nav')?.remove()}
  const stage=document.createElement('div');stage.className='photo-flow-stage';stage.setAttribute('aria-label','Sequência fotográfica da publicação');
  const controls=document.createElement('div');controls.className='photo-flow-controls';
  const prev=document.createElement('button'),next=document.createElement('button'),counter=document.createElement('span');
  for(const b of [prev,next])b.type='button';
  prev.textContent='←';next.textContent='→';prev.setAttribute('aria-label','Fotografia anterior');next.setAttribute('aria-label','Fotografia seguinte');
  counter.className='photo-flow-count';controls.append(prev,counter,next);if(items.length===1){prev.hidden=true;next.hidden=true;controls.classList.add('photo-flow-single');}
  const variants=['soft','wide','portrait','edge','wide','soft'];
  const frames=items.map((r,i)=>{
   const b=document.createElement('button');b.type='button';b.className='photo-flow-frame';b.dataset.effect=variants[i%variants.length];b.tabIndex=-1;b.setAttribute('aria-hidden','true');b.setAttribute('aria-label','Ver fotografia '+number(i)+(r.description?' — '+r.description:' integralmente'));
   const img=document.createElement('img');img.alt=r.description||r.name;img.decoding='async';b.append(img);
   const status=document.createElement('span');status.className='photo-flow-unavailable';status.textContent='Fotografia '+number(i)+' · original indisponível';status.hidden=r.available;b.append(status);
   img.addEventListener('error',()=>{status.hidden=false;img.hidden=true});img.addEventListener('load',()=>{status.hidden=true;img.hidden=false});
   b.addEventListener('click',()=>open(items,i));stage.append(b);return {b,img};
  });
  const state={root,field,items,frames,stage,controls,buttons:null,index:-1};
  function load(i){if(i<0||i>=items.length)return;const {img}=frames[i];if(!img.hasAttribute('src')&&items[i].available&&items[i].src)img.src=items[i].src}
  function update(i){i=Math.max(0,Math.min(items.length-1,i));if(state.index===i)return;state.index=i;load(i);load(i+1);load(i-1);
   frames.forEach(({b},j)=>{const active=j===i;b.classList.toggle('is-current',active);b.tabIndex=active?0:-1;b.setAttribute('aria-hidden',String(!active))});
   state.buttons?.forEach((b,j)=>{b.classList.toggle('is-current',j===i);if(j===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
   counter.textContent=items.length===1?'01':number(i)+' / '+String(items.length).padStart(2,'0');prev.disabled=i===0;next.disabled=i===items.length-1;
  }
  function go(i){i=Math.max(0,Math.min(items.length-1,i));const b=state.buttons.get(i);if(!b)return;const line=readingLine(state);window.scrollTo({top:Math.max(0,window.scrollY+b.getBoundingClientRect().top-line+3),behavior:'instant'});update(i)}
  state.update=update;state.buttons=buildPassages(root,items,open,update);
  prev.addEventListener('click',()=>go(state.index-1));next.addEventListener('click',()=>go(state.index+1));
  field.append(stage,controls);states.set(root,state);update(0);return true;
 }
 function readingLine(state){const rect=state.field.getBoundingClientRect();return innerWidth<=800?Math.min(innerHeight*.78,Math.max(rect.bottom+32,innerHeight*.48)):innerHeight*.48}
 function sync(){
  scheduled=false;const active=[...document.querySelectorAll('.photo-flow-prose')].find(x=>!x.closest('.page')?.hidden);
  const s=active&&states.get(active);if(!s||document.body.classList.contains('focus')||document.getElementById('viewer')?.open)return;
  if(window.scrollY<=3){s.update(0);return}const line=readingLine(s);let i=0;for(const [j,b] of s.buttons){const rect=b.getBoundingClientRect();if(rect.height>0&&rect.top<=line)i=j;else break}s.update(i);
 }
 function queue(){if(!scheduled){scheduled=true;requestAnimationFrame(sync)}}
 window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);window.addEventListener('popstate',queue);
 return {prepare,queue};
})();
