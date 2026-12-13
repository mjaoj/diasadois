/* A Polidez Britânica / approved Proposal C. Previous static composition available with ?estudo=polidez-anterior. */
(()=>{
 if(new URLSearchParams(location.search).get('estudo')==='polidez-anterior')return;
 const page=document.getElementById('polidez'),article=page?.querySelector('article'),field=page?.querySelector('.field'),original=field?.querySelector('svg.art');
 if(!page||!article||!field||!original)return;
 const segments=article.innerHTML.split(/<br\s*\/?\s*>\s*<br\s*\/?\s*>/i);
 if(segments.length!==5)return;
 const ps=segments.map((html,i)=>{const p=document.createElement('p');p.dataset.movement=String(i);p.innerHTML=html.replace(/<\/?br\s*\/?\s*>\s*$/i,'');return p});
 // The original text is retained verbatim; only paragraph boundaries are made semantic.
 article.replaceChildren(...ps);
 page.classList.add('polidez-study-c');
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
 svg.setAttribute('viewBox','0 0 660 400');svg.setAttribute('aria-hidden','true');svg.classList.add('polidez-score');
 const palette=['var(--a)','var(--b)','var(--c)'];
 const shapes=palette.map((color,i)=>{const g=document.createElementNS(ns,'g'),r=document.createElementNS(ns,'rect');g.classList.add('polidez-shape','shape-'+i);r.setAttribute('fill',color);r.setAttribute('x','0');r.setAttribute('y','0');r.setAttribute('width','1');r.setAttribute('height','1');g.append(r);svg.append(g);return g});
 field.append(svg);
 const states=[
  [[-25,246,-24,420,70],[230,42,45,365,62],[450,100,-20,162,40]],
  [[20,104,0,392,55],[20,192,0,392,55],[20,280,0,245,38]],
  [[-12,230,-13,436,36],[145,150,-13,306,67],[392,98,-13,195,31]],
  [[25,251,-29,430,66],[212,39,53,390,64],[436,261,13,181,42]],
  [[-38,297,-33,455,78],[365,-25,64,343,62],[435,314,-43,195,46]]
 ];
 let active=-1,raf=0;
 function show(i){if(active===i)return;active=i;page.dataset.movement=String(i);states[i].forEach(([x,y,angle,w,h],k)=>{shapes[k].style.transform='translate('+x+'px,'+y+'px) rotate('+angle+'deg) scale('+w+','+h+')'})}
 function update(){raf=0;if(page.hidden||document.body.dataset.page!=='polidez'||document.body.classList.contains('focus'))return;
 const line=innerWidth<=800?Math.min(innerHeight*.82,field.getBoundingClientRect().bottom+innerHeight*.13):innerHeight*.46;
 let i=0;for(let k=1;k<ps.length;k++)if(ps[k].getBoundingClientRect().top<=line)i=k;
 if(scrollY<4)i=0;show(i)}
 function queue(){if(!raf)raf=requestAnimationFrame(update)}
 show(0);queue();
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);addEventListener('hashchange',queue);addEventListener('popstate',queue);
 new MutationObserver(queue).observe(document.body,{attributes:true,attributeFilter:['data-page','class']});
 new MutationObserver(queue).observe(page,{attributes:true,attributeFilter:['hidden']});
 if(document.fonts?.ready)document.fonts.ready.then(queue);
})();