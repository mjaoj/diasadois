/* Travessia da Madeira — Travessia e Paragem, Estudo 03. Scoped port. */
(()=>{
'use strict';
const id='p-2888583947136442517', mode=new URLSearchParams(location.search).get('estudo');
if(mode&&mode!=='madeira-travessia-paragem')return;
const engine=window.DADPhotoFlow, prepare=engine.prepare, page=document.getElementById('generic'), field=page.querySelector('.field'), title=document.getElementById('generic-title'), root=document.getElementById('generic-prose'), reading=page.querySelector('.reading');
const source='https://archive.org/download/TravessiaDaMadeira/TravessiaDaMadeira.mp3';
let current=null, raf=0;
const active=()=>document.body.dataset.page===id&&!page.hidden;
function fnv(t){let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);return(h>>>0).toString(16)}
function node(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n}
function clean(){
 if(!current)return;const v=current;current=null;v.audio.pause();v.audio.removeAttribute('src');v.audio.load();
 for(const el of v.added)el.remove();
 v.stage.querySelector('.madeira-trace')?.remove();v.frame.removeAttribute('data-madeira-photo');
 page.classList.remove('madeira-composition');delete field.dataset.madeiraPhase;title.removeAttribute('aria-label');
}
function phase(v,i){if(v.phase===i)return;v.phase=i;field.dataset.madeiraPhase=String(i);v.year.textContent=i===5?'2009':'2002'}
function sync(v){if(current!==v)return;const a=v.audio,p=!a.paused&&!a.ended;for(const b of [v.play,v.focusPlay]){b.setAttribute('aria-pressed',String(p));b.setAttribute('aria-label',p?'Pausar gravação original':'Reproduzir gravação original');b.querySelector('.madeira-label').textContent=p?'Pausa':'Escuta'}const t=Math.floor(a.currentTime||0);v.clock.textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');v.played.style.width=Number.isFinite(a.duration)&&a.duration>0?100*a.currentTime/a.duration+'%':'0%'}
function feedback(v,e){if(current!==v||!active())return;v.status.textContent=e?.name==='NotAllowedError'?'Toque em Escuta para iniciar.':'Não foi possível reproduzir a gravação. Consulte a fonte sonora após o texto.';v.status.hidden=false;v.focusStatus.textContent=v.status.textContent;sync(v)}
async function toggle(v){if(current!==v||!active())return;if(!v.audio.paused){v.audio.pause();return}v.status.hidden=true;v.focusStatus.textContent='';try{if(v.audio.ended)v.audio.currentTime=0;await v.audio.play()}catch(e){feedback(v,e)}if(current===v)sync(v)}
function playButton(v){const b=node('button','madeira-play');b.type='button';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label','Reproduzir gravação original');b.innerHTML='<span class="madeira-mark" aria-hidden="true"><svg viewBox="0 0 12 12"><path class="madeira-triangle" d="M2 1 L11 6 L2 11Z"/><path class="madeira-pause" d="M2 1H5V11H2ZM7 1H10V11H7Z"/></svg></span><span class="madeira-label">Escuta</span>';b.addEventListener('click',()=>toggle(v));return b}
function wire(v){
 if(current!==v||!active())return;
 const a=node('span','madeira-first','Travessia'), b=node('span','madeira-second'), small=node('i','madeira-small','da');b.append(small,document.createTextNode(' Madeira'));title.replaceChildren(a,document.createTextNode(' '),b);title.setAttribute('aria-label','Travessia da Madeira');
 const written=node('span','madeira-written','Escrito em 05.09.2002');document.getElementById('generic-meta').append(written);v.added.push(written);
 const trace=node('div','madeira-trace');trace.setAttribute('aria-hidden','true');v.stage.prepend(trace);v.frame.dataset.madeiraPhoto='true';v.frame.setAttribute('aria-label','Ver fotografia original Paragem.jpg');v.img.alt='Figura isolada num percurso estreito entre vegetação e rocha, com luz ao fundo.';
 const remote=window.DAD_MEDIA?.images?.[id]?.[0]?.source;let tried=false;v.img.addEventListener('error',()=>{if(!tried&&remote){tried=true;v.img.src=remote}});
 const caption=node('div','madeira-caption'),year=node('span','madeira-year','2002');year.setAttribute('aria-hidden','true');caption.append(node('span','','Paragem'),year);v.year=year;v.stage.after(caption);v.added.push(caption);
 const anchor=v.anchor.cloneNode(false);anchor.textContent='Paragem ↗';anchor.classList.add('madeira-anchor');anchor.setAttribute('aria-label','Ver fotografia original Paragem.jpg');anchor.removeAttribute('aria-current');v.anchor.replaceWith(anchor);anchor.onclick=()=>{if(document.body.classList.contains('focus')||!v.frame.getBoundingClientRect().height||innerHeight<=300){v.open([{src:v.img.currentSrc||v.img.src,name:'Paragem.jpg'}],0);return}phase(v,3);v.frame.focus({preventScroll:true})};
 v.passages[5].classList.add('madeira-written-date');v.passages[6].classList.add('madeira-note');const heading=node('h2','madeira-note-heading','Nota da publicação · 21 de agosto de 2009');v.passages[6].prepend(heading);
 const listen=node('div','madeira-listen'),line=node('span','madeira-soundline'),played=node('span','madeira-played'),clock=node('time','madeira-clock','0:00');line.setAttribute('aria-hidden','true');line.append(played);clock.setAttribute('aria-label','Tempo decorrido');v.played=played;v.clock=clock;v.play=playButton(v);listen.append(v.play,line,clock,v.audio);caption.after(listen);v.added.push(listen);
 const status=node('div','madeira-status');status.setAttribute('role','status');status.hidden=true;listen.after(status);v.status=status;v.added.push(status);
 const note=node('p','madeira-source'),sourceLink=node('a','','Fonte sonora original ↗');sourceLink.href=source;sourceLink.target='_blank';sourceLink.rel='noopener noreferrer';v.focusPlay=playButton(v);v.focusStatus=node('span','madeira-focus-status');v.focusStatus.setAttribute('role','status');note.append(v.focusPlay,sourceLink,v.focusStatus);root.after(note);v.added.push(note);
 for(const e of ['play','pause','timeupdate','ended','loadedmetadata'])v.audio.addEventListener(e,()=>sync(v));v.audio.addEventListener('playing',()=>{if(current===v){v.status.hidden=true;v.focusStatus.textContent=''}});v.audio.addEventListener('error',()=>feedback(v,v.audio.error));
 page.classList.add('madeira-composition');phase(v,0);sync(v);queue();
}
engine.prepare=function(body,post,owner,open,opts){
 if(body===root&&current)clean();
 const ok=prepare.call(engine,body,post,owner,open,opts);
 if(!ok||body!==root||post?.id!==id||post.body.length!==3942||fnv(post.body)!=='120ad4f9')return ok;
 const stage=owner.querySelector('.photo-flow-stage'),frames=[...stage.querySelectorAll('.photo-flow-frame')],passages=[...body.querySelectorAll('.photo-flow-passage')],anchors=[...body.querySelectorAll('.photo-flow-number')];
 if(frames.length!==1||passages.length!==7||anchors.length!==1||!passages[3].contains(anchors[0])||!passages[3].textContent.includes('Estava-se muito bem')||!passages[6].textContent.startsWith('Está programada'))return ok;
 const audio=document.createElement('audio');audio.preload='none';audio.src=source;
 const v={stage,frame:frames[0],img:frames[0].querySelector('img'),passages,anchor:anchors[0],audio,open,added:[],phase:-1};current=v;queueMicrotask(()=>wire(v));return ok;
};
function update(){raf=0;const v=current;if(!v||!active()||!v.year)return;if(document.getElementById('viewer')?.open)return;const mobile=innerWidth<=800,focus=document.body.classList.contains('focus'),header=document.querySelector('header').getBoundingClientRect(),bound=field.getBoundingClientRect();const base=mobile&&!focus?Math.max(header.bottom,bound.bottom):header.bottom;const line=base+Math.max(12,(innerHeight-base)*.32);let i=0;const indices=[0,1,2,3,4,5,5];for(let j=0;j<v.passages.length;j++)if(v.passages[j].getBoundingClientRect().top<=line)i=indices[j];if(scrollY<=3)i=0;if(document.documentElement.scrollHeight-innerHeight-scrollY<=4&&v.passages[6].getBoundingClientRect().top<innerHeight)i=5;phase(v,i)}
function queue(){if(!raf)raf=requestAnimationFrame(update)}
new MutationObserver(()=>{if(current&&!active())clean();else queue()}).observe(document.body,{attributes:true,attributeFilter:['data-page','class']});
for(const e of ['scroll','resize','pageshow'])addEventListener(e,queue,{passive:true});document.fonts?.ready.then(queue);
addEventListener('pagehide',()=>current?.audio.pause());
document.querySelector('.skip')?.addEventListener('click',e=>{if(!current||!active())return;e.preventDefault();reading.tabIndex=-1;reading.focus({preventScroll:true});const offset=innerWidth<=800&&!document.body.classList.contains('focus')?Math.max(80,field.getBoundingClientRect().bottom+12):80;scrollTo({top:Math.max(0,scrollY+reading.getBoundingClientRect().top-offset),behavior:'instant'});queue()});
})();