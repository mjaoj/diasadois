/* Venha Me Buscar — O intervalo permanece, Estudo 02 aprovado. */
(()=>{'use strict';
const ID='p-8192549122197207186',generic=document.getElementById('generic'),mode=new URLSearchParams(location.search).get('estudo');if(!generic)return;let current=null;
function fnv(t){let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);return(h>>>0).toString(16)}
function unmount(){if(!current)return;const {root,controller}=current;current=null;controller.abort();root.remove();generic.classList.remove('venha-active')}
function update(){if(document.body.dataset.page!==ID||generic.hidden||document.body.classList.contains('focus')||(mode&&mode!=='venha-estudo-02')){unmount();return}if(current)return;
const post=window.DAD_POSTS?.find(p=>p.id===ID),oldFooter=generic.querySelector(':scope > .reading .endnote');if(!post||post.body.length!==2802||fnv(post.body)!=='ab949323'||!oldFooter||post.pics?.length||post.media?.length||post.comments?.length)return;
const blocks=post.body.split('<br><br>');if(blocks.length!==9||post.title!=='Venha Me Buscar')return;
const root=document.createElement('section');root.id='dad-venha';root.lang='pt';root.setAttribute('aria-label',post.title);
root.innerHTML='<div class="vb-layout"><aside class="vb-field"><h1 class="vb-title" aria-label="Venha Me Buscar"><span>Venha </span><span>Me </span><span>Buscar</span></h1><div class="vb-meta"></div><svg class="vb-art" viewBox="0 0 560 460" role="img" aria-label="Planos oblíquos atravessam o campo; a sobreposição dá lugar a um intervalo. No fim, um traço azul atravessa parte do vazio, mas não toca o plano distante." xmlns="http://www.w3.org/2000/svg"><g id="vb-blue" class="vb-plane"><path d="M-160 -72H160V72H-160Z" fill="#568cbe"/></g><g id="vb-ink" class="vb-plane"><path d="M-86 -150H86V150H-86Z" fill="#292a30"/></g><g id="vb-line"><path d="M0 -4H230V4H0Z" fill="#305b8c"/></g><g id="vb-yellow"><path d="M-12 -12H12V12H-12Z" fill="#e0bf43"/></g></svg><button type="button" class="vb-mode">só texto</button></aside><section class="vb-reading" tabindex="-1"><article class="vb-original"></article></section></div>';
const q=s=>root.querySelector(s),a=q('.vb-original'),field=q('.vb-field');q('.vb-meta').textContent=post.author+' · '+post.date.split('-').reverse().join('.')+' · '+post.cats.join(' · ');
blocks.slice(0,-1).forEach(s=>{const p=document.createElement('p');p.innerHTML=s;a.append(p)});const d=document.createElement('div');d.className='vb-written';d.innerHTML=blocks.at(-1);a.append(d);
const footer=oldFooter.cloneNode(true);for(const b of footer.querySelectorAll('[data-step]'))b.onclick=()=>oldFooter.querySelector('[data-step="'+b.dataset.step+'"]')?.click();q('.vb-reading').append(footer);
const controller=new AbortController(),signal=controller.signal;generic.append(root);generic.classList.add('venha-active');current={root,controller};
try{
const shapes=['vb-blue','vb-ink','vb-line','vb-yellow'].map(x=>q('#'+x)),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const states=[
 [[166,180,-25,1,1],[350,254,18,.93,.9],[101,342,-18,.68,1],[136,103,0,.85,.85]],
 [[195,202,-49,1.05,.88],[325,226,41,.93,.95],[88,315,26,.6,1],[136,103,0,.85,.85]],
 [[236,203,-12,.88,.83],[303,223,12,.88,.83],[165,339,0,.42,1],[136,103,0,.85,.85]],
 [[211,210,9,1,.91],[272,226,9,.98,1.04],[160,325,0,.27,1],[136,103,0,.85,.85]],
 [[147,204,-55,.72,.76],[409,233,28,.75,.78],[159,337,0,.27,1],[136,103,0,.85,.85]],
 [[103,203,-10,.36,.32],[454,258,12,.44,.52],[141,315,0,.1,1],[136,103,0,0,0]],
 [[103,203,-10,.36,.32],[454,258,12,.44,.52],[140,258,0,.84,1],[136,103,0,0,0]]
];
const ps=[...a.querySelectorAll('p')];function phrase(s){const w=document.createTreeWalker(a,NodeFilter.SHOW_TEXT);while(w.nextNode()){let n=w.currentNode,i=n.data.indexOf(s);if(i>=0){let r=document.createRange();r.setStart(n,i);r.setEnd(n,i+s.length);return r}}throw Error('missing anchor')}
const anchors=[ps[0],phrase('Quando cheguei ao Centro da Caparica'),phrase('eu detesto chorar em frente a um espelho'),phrase('ele vem e põe a mão'),phrase('Agora tem medo e dirige em silêncio'),phrase('Eu não quero mais essas coisas'),phrase('Peço à Maria Helena')];
let raf=0;function draw(){raf=0;let phase=0,t=0;const line=innerWidth<=800?(getComputedStyle(field).position==='sticky'?Math.min(innerHeight*.8,Math.max(innerHeight*.55,field.getBoundingClientRect().bottom+30)):innerHeight*.55):innerHeight*.48;const ys=anchors.map(x=>x.getBoundingClientRect().top);if(!reduced.matches&&!document.body.classList.contains('focus')&&scrollY>3){for(let k=1;k<ys.length;k++){if(ys[k]<=line)phase=k;else break}if(phase>0){const span=phase<ys.length-1?Math.min(108,Math.max(12,(ys[phase+1]-ys[phase])*.65)):72;t=Math.max(0,Math.min(1,(line-ys[phase])/span));}else t=1}const u=t*t*(3-2*t);shapes.forEach((g,k)=>{const prev=states[Math.max(0,phase-1)][k],next=states[phase][k];let v=prev.map((x,i)=>x+(next[i]-x)*u);g.setAttribute('transform','translate('+v[0]+' '+v[1]+') rotate('+v[2]+') scale('+v[3]+' '+v[4]+')')});root.dataset.phase=phase;root.dataset.progress=t.toFixed(3)}
function queue(){if(!raf&&!signal.aborted)raf=requestAnimationFrame(draw)}addEventListener('scroll',queue,{passive:true,signal});addEventListener('resize',queue,{signal});reduced.addEventListener('change',queue,{signal});document.fonts?.ready.then(queue);signal.addEventListener('abort',()=>cancelAnimationFrame(raf),{once:true});queue();
q('.vb-mode').onclick=()=>{document.getElementById('focus')?.click();const t=document.getElementById('generic-reading-title');t?.setAttribute('tabindex','-1');requestAnimationFrame(()=>t?.focus({preventScroll:true}))};
function refresh(){const p=footer.querySelector('.position'),s=oldFooter.querySelector('.position');if(p&&s)p.textContent=s.textContent;for(const b of footer.querySelectorAll('[data-step]')){const o=oldFooter.querySelector('[data-step="'+b.dataset.step+'"]');if(o){b.disabled=o.disabled;b.title=o.title}}}refresh();const obs=new MutationObserver(refresh);obs.observe(oldFooter,{subtree:true,childList:true,characterData:true,attributes:true});signal.addEventListener('abort',()=>obs.disconnect(),{once:true});
}catch(e){console.error('Venha Me Buscar fallback',e);unmount()}}
new MutationObserver(update).observe(document.body,{attributes:true,attributeFilter:['data-page','class']});new MutationObserver(update).observe(generic,{attributes:true,attributeFilter:['hidden']});document.querySelector('.skip')?.addEventListener('click',e=>{if(!current)return;e.preventDefault();const r=current.root.querySelector('.vb-reading');r.focus({preventScroll:true});r.scrollIntoView({block:'start'})});update();
})();
