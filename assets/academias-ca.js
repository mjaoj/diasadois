/* As Academias de Ginástica — Partitura e pulsação, composição publicada. */
(()=>{
 const study=new URLSearchParams(location.search).get('estudo');
 if(study&&study!=='academias-ca')return;
 const page=document.getElementById('academias'),article=page?.querySelector('article'),field=page?.querySelector('.field');
 if(!page||!article||!field)return;
 // Move the original nodes, preserving link handlers, emphasis and every word.
 const groups=[[]];let breaks=0;
 for(const node of [...article.childNodes]){
  if(node.nodeType===1&&node.tagName==='BR'){breaks++;continue}
  if(breaks>=2)groups.push([]);
  else if(breaks===1)groups.at(-1).push(document.createElement('br'));
  breaks=0;groups.at(-1).push(node);
 }
 if(groups.length!==7)return;
 const ps=groups.map((nodes,i)=>{const p=document.createElement('p');p.dataset.gymMovement=String(i+1);p.append(...nodes);return p});
 article.replaceChildren(...ps);page.classList.add('gym-study-ca');
 const ns='http://www.w3.org/2000/svg';
 const el=(name,attrs={})=>{const e=document.createElementNS(ns,name);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));return e};
 const svg=el('svg',{viewBox:'0 0 660 410','aria-hidden':'true',class:'gym-score'});
 // Bars and discs are independent graphic voices. Transform origins are fixed in SVG user coordinates.
 const bars=Array.from({length:6},(_,i)=>{const g=el('g',{class:'gym-unit gym-bar'}),r=el('rect',{x:0,y:-1,width:1,height:1,fill:['var(--ink)','var(--a)','var(--ink)','var(--b)','var(--ink)','var(--a)'][i]});g.append(r);svg.append(g);return g});
 const discs=Array.from({length:4},(_,i)=>{const g=el('g',{class:'gym-unit gym-disc'}),r=el('circle',{cx:0,cy:0,r:1,fill:i%2?'var(--c)':'var(--b)'});g.append(r);svg.append(g);return g});
 field.append(svg);
 // bar: x,baseline,width,height,opacity; disc: center x,y,radius,opacity.
 const states=[
 {b:[[100,300,46,158,1],[196,300,46,158,1]],d:[[123,125,59,.9],[219,125,59,.85]]},
 {b:[[45,310,32,85,1],[119,310,48,193,1],[210,310,24,120,1],[268,310,44,246,1],[355,310,30,144,1]],d:[[127,121,48,.72],[306,73,63,.82],[437,221,31,.8]]},
 {b:[[74,245,452,5,1]],d:[[299,245,17,.9]]},
 {b:[[62,316,62,226,1],[188,316,34,82,1],[277,316,60,165,1]],d:[[93,92,68,.76],[205,230,33,.85],[333,152,57,.8]]},
 {b:[[34,335,43,215,1],[113,335,43,215,1],[192,335,43,215,1],[304,335,32,111,1],[369,335,32,111,1],[434,335,32,111,1]],d:[[55,119,43,.86],[134,119,43,.86],[213,119,43,.86],[385,224,61,.76]]},
 {b:[[48,310,44,209,1],[127,310,44,153,1],[206,310,44,95,1],[295,310,44,148,1],[374,310,44,218,1]],d:[[72,102,57,.8],[240,205,35,.7],[411,92,72,.83]]},
 {b:[[100,290,410,4,1]],d:[[510,290,9,.8]]}
 ];
 const hiddenBar=[300,300,1,1,0],hiddenDisc=[300,290,1,0];
 let active=-1,raf=0;
 function bar(g,v){const [x,y,w,h,o]=v;g.style.transform='translate('+x+'px,'+y+'px) scale('+w+','+h+')';g.style.opacity=o}
 function disc(g,v){const [x,y,r,o]=v;g.style.transform='translate('+x+'px,'+y+'px) scale('+r+')';g.style.opacity=o}
 function show(i){if(i===active)return;active=i;page.dataset.gymPhase=String(i+1);bars.forEach((g,j)=>bar(g,states[i].b[j]||hiddenBar));discs.forEach((g,j)=>disc(g,states[i].d[j]||hiddenDisc))}
 function update(){raf=0;if(page.hidden||document.body.dataset.page!=='academias'||document.body.classList.contains('focus'))return;
 const line=innerWidth<=800?Math.min(innerHeight*.82,field.getBoundingClientRect().bottom+innerHeight*.13):innerHeight*.46;
 let i=0;for(let k=1;k<ps.length;k++)if(ps[k].getBoundingClientRect().top<=line)i=k;
 // Allow the final movement to appear when the final paragraph is visible near the page end.
 if(scrollY>4&&ps.at(-1).getBoundingClientRect().top<innerHeight*.78&&document.documentElement.scrollHeight-innerHeight-scrollY<8)i=6;
 if(scrollY<4)i=0;show(i)}
 function queue(){if(!raf)raf=requestAnimationFrame(update)}
 show(0);queue();addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);addEventListener('hashchange',queue);addEventListener('popstate',queue);
 new MutationObserver(queue).observe(document.body,{attributes:true,attributeFilter:['data-page','class']});
 new MutationObserver(queue).observe(page,{attributes:true,attributeFilter:['hidden']});
 if(document.fonts?.ready)document.fonts.ready.then(queue);
})();