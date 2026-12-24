/* Estudo 05 — O intervalo entre o dito e o pretendido. Port isolated to one publication. */
(()=>{'use strict';
const ID='p-663983606375899593',generic=document.getElementById('generic'),mode=new URLSearchParams(location.search).get('estudo');
let current=null;
function fnv(t){let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);return(h>>>0).toString(16)}
function unmount(){if(!current)return;const {root,controller}=current;current=null;controller.abort();const a=root.querySelector('audio');a.pause();a.removeAttribute('src');a.load();root.remove();generic.classList.remove('intervalo-active')}
function update(){
 if(document.body.dataset.page!==ID||generic.hidden||document.body.classList.contains('focus')||(mode&&mode!=='queria-dizer-estudo-05')){unmount();return}if(current)return;
 const post=window.DAD_POSTS?.find(p=>p.id===ID),asset=window.DAD_ASSETS?.['photo-096']?.data;
 if(!post||post.body.length!==4482||fnv(post.body)!=='5f482a43'||asset!=='media/local/photos/a0fedc04a7aa9730253319d0e766b8e3749b888aff781312ebb0f8971cd82a00.jpg')return;
 const blocks=post.body.split('<br><br>');if(blocks.length!==10)return;
 const oldFooter=generic.querySelector(':scope > .reading .endnote');if(!oldFooter)return;
 const root=document.createElement('section');root.id='dad-intervalo';root.setAttribute('aria-label',post.title);
 root.innerHTML=`<div class="intervalo-layout"><section class="intervalo-field" data-phase="0" aria-label="Identidade da publicação"><h1 aria-label="O Que Eu Queria Dizer, De Fato"><span class="clause"><span>O Que Eu <br>Queria Dizer,</span></span> <span class="fact"><span>De Fato</span></span></h1><div class="intervalo-meta"><p><strong>Saavedra</strong><br>Epíst(o)l(a)s</p><p class="date">Lisboa · 16.08.2002 · 00:04h<br>03.09.2009 · publicação</p></div><button type="button" class="intervalo-mode">só texto</button><p aria-hidden="true" class="feedback"></p></section><article class="intervalo-reading" tabindex="-1"><div class="intervalo-original"></div><div class="intervalo-source"><a href="https://diasadois.blogspot.com/2009/09/o-que-eu-queria-dizer-de-fato_03.html">Publicação original</a><a href="https://archive.org/download/Epistolas/05.wma">Fonte sonora original</a></div></article></div><audio preload="none" src="media/local/audio/a0e06f32794307d9918bd4501ddc36be68c5244c039779e7608cfc5e1c8d3eb9.mp3"></audio>`;
 const original=root.querySelector('.intervalo-original');
 blocks.forEach((body,i)=>{const div=document.createElement('div');div.className='passage'+(i===0?' salute':'');div.dataset.phase=Math.min(7,i);div.innerHTML=body;original.append(div)});
 const photo=[...original.querySelectorAll('a')].find(a=>a.textContent.trim()==='[Imagem original — referência externa]');const sound=[...original.querySelectorAll('a')].find(a=>a.getAttribute('href')==='http://www.archive.org/download/Epistolas/05.wma');
 if(!photo||!sound||sound.textContent!=='Bob Dylan')return;
 const fig=document.createElement('figure');fig.className='original-photo';const link=photo.cloneNode(false);link.setAttribute('aria-label','Consultar fotografia original 08.jpg');const img=document.createElement('img');img.src=asset;img.alt='Luz do sol entre folhas e ramos, em fotografia horizontal.';img.width=180;img.height=70;img.decoding='async';link.append(img);fig.append(link);photo.replaceWith(fig);
 sound.className='sound';sound.setAttribute('role','button');sound.setAttribute('aria-pressed','false');sound.setAttribute('aria-label','Bob Dylan — escutar gravação original');
 const live=document.createElement('p');live.className='audio-live';live.setAttribute('role','status');live.setAttribute('aria-live','polite');original.children[2].after(live);
 const footer=oldFooter.cloneNode(true);footer.classList.add('intervalo-footer');for(const b of footer.querySelectorAll('[data-step]'))b.onclick=()=>oldFooter.querySelector('[data-step="'+b.dataset.step+'"]')?.click();root.querySelector('.intervalo-reading').append(footer);
 for(const a of root.querySelectorAll('a[href^="http"]:not(.sound)')){a.target='_blank';a.rel='noopener noreferrer'}
 const controller=new AbortController();generic.append(root);generic.classList.add('intervalo-active');current={root,controller};
 try{start(root,controller.signal,oldFooter,footer)}catch(e){console.error('Intervalo fallback',e);unmount()}
}
function start(root,signal,oldFooter,footer){
 const q=s=>root.querySelector(s),f=q('.intervalo-field'),a=q('audio'),b=q('.sound'),status=q('.feedback'),live=q('.audio-live'),r=q('.intervalo-reading'),blocks=[...root.querySelectorAll('.passage')];let pending=0,failed=false,playing=false;
 function updatePhase(){pending=0;let i=0;for(const p of blocks){if(p.getBoundingClientRect().top<=innerHeight*.45)i=Number(p.dataset.phase);else break}if(scrollY<2)i=0;if(scrollY>0&&document.documentElement.scrollHeight-innerHeight-scrollY<5)i=7;f.dataset.phase=String(i)}
 function queue(){if(!pending&&!signal.aborted)pending=requestAnimationFrame(updatePhase)}
 window.addEventListener('scroll',queue,{passive:true,signal});window.addEventListener('resize',queue,{signal});document.fonts?.ready.then(queue);signal.addEventListener('abort',()=>cancelAnimationFrame(pending),{once:true});queue();
 function sync(){const active=playing&&!failed&&!a.paused&&!a.ended;f.classList.toggle('playing',active);b.setAttribute('aria-pressed',String(active));b.setAttribute('aria-label',active?'Bob Dylan — pausar gravação original':'Bob Dylan — escutar gravação original')}
 function message(t){status.textContent=t;live.textContent=t}
 function fail(){if(signal.aborted)return;failed=true;playing=false;sync();message('Gravação indisponível. Fonte original ao final da carta.')}
 b.onclick=async e=>{e.preventDefault();if(!a.paused){a.pause();return}failed=false;playing=false;message('');try{if(a.error)a.load();if(a.ended)a.currentTime=0;await a.play()}catch(e){if(signal.aborted)return;if(e.name==='NotAllowedError'){message('Acione novamente Bob Dylan para ouvir.');sync()}else fail()}};
 b.addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();b.click()}},{signal});
 a.addEventListener('playing',()=>{playing=true;failed=false;message('');sync()},{signal});for(const ev of ['pause','ended'])a.addEventListener(ev,()=>{playing=false;sync()},{signal});a.addEventListener('error',fail,{signal});
 window.addEventListener('pagehide',()=>a.pause(),{signal});
 q('.intervalo-mode').onclick=()=>{const target=document.getElementById('focus');if(target){target.click();document.getElementById('generic-reading-title')?.setAttribute('tabindex','-1');requestAnimationFrame(()=>document.getElementById('generic-reading-title')?.focus({preventScroll:true}))}};
 const refreshFooter=()=>{const p=footer.querySelector('.position'),source=oldFooter.querySelector('.position');if(p&&source)p.textContent=source.textContent;for(const btn of footer.querySelectorAll('[data-step]')){const ob=oldFooter.querySelector('[data-step="'+btn.dataset.step+'"]');if(ob){btn.disabled=ob.disabled;btn.title=ob.title}}};refreshFooter();const obs=new MutationObserver(refreshFooter);obs.observe(oldFooter,{subtree:true,childList:true,characterData:true,attributes:true});signal.addEventListener('abort',()=>obs.disconnect(),{once:true});
}
new MutationObserver(update).observe(document.body,{attributes:true,attributeFilter:['data-page','class']});
new MutationObserver(update).observe(generic,{attributes:true,attributeFilter:['hidden']});
document.querySelector('.skip')?.addEventListener('click',e=>{if(!current)return;e.preventDefault();const r=current.root.querySelector('.intervalo-reading');r.focus({preventScroll:true});r.scrollIntoView({block:'start'})});
update();
})();
