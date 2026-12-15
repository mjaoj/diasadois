/* Gentileza — A palavra que permanece. Port isolated to one post. */
(()=>{'use strict';
const ID='p-1631626455689249598',generic=document.getElementById('generic'),mode=new URLSearchParams(location.search).get('estudo');
if(!generic)return;let current=null;
function fnv(t){let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);return(h>>>0).toString(16)}
function unmount(){if(!current)return;const {root,controller}=current;current=null;controller.abort();const a=root.querySelector('audio');a.pause();a.removeAttribute('src');a.load();root.remove();generic.classList.remove('gentileza-active')}
function update(){
 if(document.body.dataset.page!==ID||generic.hidden||document.body.classList.contains('focus')||(mode&&mode!=='gentileza-estudo-01')){unmount();return}if(current)return;
 const post=window.DAD_POSTS?.find(p=>p.id===ID);
 if(!post||post.body.length!==4208||fnv(post.body)!=='4cdc3498')return;
 const blocks=post.body.split('<br><br>'),oldFooter=generic.querySelector(':scope > .reading .endnote');
 if(blocks.length!==9||!oldFooter||post.comments?.length!==1||post.pics?.[0]!=='gentileza.jpg'||post.media?.[0]!=='http://www.archive.org/download/Gentileza/gentileza.mp3')return;
 const root=document.createElement('section');root.id='dad-gentileza';root.setAttribute('aria-label',post.title);
 root.innerHTML='<div class="g-layout"><section class="g-field" data-phase="0" aria-label="Identidade da publicação"><div class="g-wordmark"><h1 class="g-band g-title">Gentileza</h1><div class="g-band g-verb" aria-hidden="true">gera</div><div class="g-band g-echo" aria-hidden="true">Gentileza</div></div><div class="g-meta"><p><strong></strong><br><time></time></p><p class="g-cats"></p></div><div class="g-tools"><button type="button" class="g-listen" aria-pressed="false" aria-label="Escutar gravação original">Escuta</button><button type="button" class="g-mode">só texto</button></div><p class="g-status" role="status"></p><audio preload="none" src="https://archive.org/download/Gentileza/gentileza.mp3"></audio></section><article class="g-read" tabindex="-1" lang="en"><div class="g-original"></div><section class="g-historical" lang="pt-BR"><h2>Comentário histórico</h2><p class="g-comment-meta"><strong></strong> · <time></time></p><p class="g-comment"></p></section><div class="g-sources" lang="pt-BR"><a href="https://diasadois.blogspot.com/2008/02/gentileza_06.html">Publicação original</a><a href="http://www.archive.org/download/Gentileza/gentileza.mp3">Fonte sonora original</a></div></article></div>';
 const q=s=>root.querySelector(s),original=q('.g-original'),date=(el,d)=>{el.dateTime=d;el.textContent=d.split('-').reverse().join('.')};
 q('.g-meta strong').textContent=post.author;date(q('.g-meta time'),post.date);q('.g-cats').textContent=post.cats.join(' · ');
 const comment=post.comments[0];q('.g-comment-meta strong').textContent=comment.author;date(q('.g-comment-meta time'),comment.date);q('.g-comment').textContent=comment.body;
 blocks.slice(0,8).forEach((body,i)=>{const div=document.createElement('p');div.className='g-passage'+(i===4?' g-verse':'');div.dataset.phase=String(i);div.innerHTML=body;original.append(div)});
 const marker=document.createElement('div');marker.innerHTML=blocks[8];if(marker.querySelector('img')?.dataset.pic!=='gentileza.jpg')return;
 const fig=document.createElement('figure');fig.className='g-original-image';
 const link=document.createElement('a');link.href='https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhxOKOoRv7cptLo9XdgRe4vC3xPpIRI5A28cAujOik-KkM-7xx4uogpl-FUa_aoNoFazl5ajT9Uj7ycuEyyIEgvU9YM5uTTpTD8To2ZTxkoP2oqnS7jbrm3kSffqZSmYHR8sfYxGiOtK7A/s400/gentileza.jpg';
 const photo=document.createElement('img');photo.alt='Montagem original com inscrições coloridas e dois retratos do Profeta Gentileza.';photo.decoding='async';photo.loading='lazy';
 const note=document.createElement('span');note.className='g-photo-status';note.lang='pt-BR';note.textContent='Carregando fotografia do acervo…';photo.hidden=true;link.append(photo,note);fig.append(link);original.append(fig);
 const footer=oldFooter.cloneNode(true);footer.classList.add('g-footer');footer.lang='pt-BR';for(const b of footer.querySelectorAll('[data-step]'))b.onclick=()=>oldFooter.querySelector('[data-step="'+b.dataset.step+'"]')?.click();q('.g-read').append(footer);
 for(const a of root.querySelectorAll('a[href^="http"]')){a.target='_blank';a.rel='noopener noreferrer'}
 const controller=new AbortController(),signal=controller.signal;generic.append(root);generic.classList.add('gentileza-active');current={root,controller};
 try{
  photo.addEventListener('load',()=>{photo.hidden=false;note.hidden=true},{signal});
  photo.addEventListener('error',()=>{if(!photo.dataset.remote){photo.dataset.remote='1';photo.src=link.href;return}photo.hidden=true;note.hidden=false;note.textContent='Fotografia indisponível nesta sessão · consultar original'},{signal});
  const src=window.DAD_ASSETS?.['photo-001']?.data;photo.dataset.remote=src?'':'1';photo.src=src||link.href;
  start(root,signal,oldFooter,footer);
 }catch(e){console.error('Gentileza fallback',e);unmount()}
}
function start(root,signal,oldFooter,footer){
 const q=s=>root.querySelector(s),f=q('.g-field'),a=q('audio'),b=q('.g-listen'),status=q('.g-status'),blocks=[...root.querySelectorAll('.g-passage')];let playing=false,failed=false,pending=0;
 function phase(){pending=0;let n=0;for(const p of blocks){if(p.getBoundingClientRect().top<=innerHeight*.46)n=+p.dataset.phase;else break}if(scrollY<2)n=0;if(scrollY>2&&document.documentElement.scrollHeight-innerHeight-scrollY<4)n=7;f.dataset.phase=String(n)}
 function queue(){if(!pending&&!signal.aborted)pending=requestAnimationFrame(phase)}
 window.addEventListener('scroll',queue,{passive:true,signal});window.addEventListener('resize',queue,{signal});document.fonts?.ready.then(queue);signal.addEventListener('abort',()=>cancelAnimationFrame(pending),{once:true});queue();
 function sync(){const on=playing&&!failed&&!a.paused&&!a.ended;b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',on?'Pausar gravação original':'Escutar gravação original');b.textContent=on?'Pausa':'Escuta'}
 function fail(){if(signal.aborted)return;failed=true;playing=false;sync();status.textContent='Gravação indisponível. Consulte a fonte original ao final.'}
 b.onclick=async()=>{if(!a.paused){a.pause();return}failed=false;status.textContent='';try{if(a.error)a.load();if(a.ended)a.currentTime=0;await a.play()}catch(e){if(signal.aborted)return;if(e.name==='NotAllowedError'){status.textContent='Acione novamente Escuta.';sync()}else fail()}};
 a.addEventListener('playing',()=>{playing=true;failed=false;status.textContent='';sync()},{signal});for(const e of ['pause','ended'])a.addEventListener(e,()=>{playing=false;sync()},{signal});a.addEventListener('error',fail,{signal});window.addEventListener('pagehide',()=>a.pause(),{signal});
 q('.g-mode').onclick=()=>{document.getElementById('focus')?.click();const t=document.getElementById('generic-reading-title');t?.setAttribute('tabindex','-1');requestAnimationFrame(()=>t?.focus({preventScroll:true}))};
 function refreshFooter(){const p=footer.querySelector('.position'),source=oldFooter.querySelector('.position');if(p&&source)p.textContent=source.textContent;for(const btn of footer.querySelectorAll('[data-step]')){const ob=oldFooter.querySelector('[data-step="'+btn.dataset.step+'"]');if(ob){btn.disabled=ob.disabled;btn.title=ob.title}}}refreshFooter();const obs=new MutationObserver(refreshFooter);obs.observe(oldFooter,{subtree:true,childList:true,characterData:true,attributes:true});signal.addEventListener('abort',()=>obs.disconnect(),{once:true});
}
new MutationObserver(update).observe(document.body,{attributes:true,attributeFilter:['data-page','class']});
new MutationObserver(update).observe(generic,{attributes:true,attributeFilter:['hidden']});
document.querySelector('.skip')?.addEventListener('click',e=>{if(!current)return;e.preventDefault();const r=current.root.querySelector('.g-read');r.focus({preventScroll:true});r.scrollIntoView({block:'start'})});
update();
})();