/* A Linguagem Esquecida — A fresta e o limiar. Port of the authorized Study 01.
 * Scoped to this work; source, common archive, photo viewer and preferences remain authoritative. */
(()=>{
'use strict';
const id='p-5515196175712266752',mode=new URLSearchParams(location.search).get('estudo');
if(mode&&mode!=='linguagem-fresta-limiar')return;
const engine=window.DADPhotoFlow,prepare=engine.prepare,page=document.getElementById('generic'),field=page.querySelector('.field'),title=document.getElementById('generic-title'),root=document.getElementById('generic-prose'),reading=page.querySelector('.reading');
const original='http://www.archive.org/download/MarchaParaACerimniaDosTurcos/02.wma',playable='https://archive.org/download/MarchaParaACerimniaDosTurcos/02.mp3',song='Marcha Para A Cerimônia dos Turcos';
const states={waiting:['#292a30','6%','-.055em','1','400','clamp(22px,6vh,60px)'],light:['#8b5329','15%','-.035em','1','450','9px'],objects:['#34594b','3%','-.06em','.96','400','13px'],threshold:['#34594b','18%','.025em','1.03','500','clamp(12px,3vh,30px)'],quiet:['#292a30','9%','-.02em','.88','400','clamp(12px,4vh,38px)']};
const keys=['--lim-tone','--lim-indent','--lim-letter','--lim-scale','--lim-weight','--lim-gap'];
const descriptions=['Violão e livros iluminados por uma fresta de luz','Aparelho de som antigo parcialmente coberto por uma peça de tricô verde'];
let s=null,raf=0,serial=0;
const active=()=>document.body.dataset.page===id&&!page.hidden;
function fnv(t){let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);return(h>>>0).toString(16)}
function mask(i){const [l,r,t,b]=i===0?[4,13,6,8]:[7,4,5,12];return 'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="h"><stop stop-color="white" stop-opacity="0"/><stop offset="'+l+'%" stop-color="white"/><stop offset="'+(100-r)+'%" stop-color="white"/><stop offset="100%" stop-color="white" stop-opacity="0"/></linearGradient><linearGradient id="v" x1="0" y1="0" x2="0" y2="1"><stop stop-color="white" stop-opacity="0"/><stop offset="'+t+'%" stop-color="white"/><stop offset="'+(100-b)+'%" stop-color="white"/><stop offset="100%" stop-color="white" stop-opacity="0"/></linearGradient><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100" style="mask-type:alpha"><rect width="100" height="100" fill="url(#v)"/></mask></defs><rect width="100" height="100" fill="url(#h)" mask="url(#m)"/></svg>')+'")'}
function player(v){return typeof genericPlayer!=='undefined'&&genericButton===v.cue?genericPlayer:null}
function playing(v){const a=player(v);return !!(a&&!a.paused&&!a.ended&&!a.error)}
function clean(){
 if(!s)return;++serial;
 const old=s;s=null;const a=player(old);if(a)stopGeneric();
 old.score?.remove();old.compact?.remove();old.fstatus?.remove();old.sourceNote?.remove();old.live?.remove();old.observer?.disconnect();
 page.classList.remove('limiar-composition');field.classList.remove('limiar-past');delete field.dataset.limiarPhase;
 keys.forEach(k=>field.style.removeProperty(k));title.removeAttribute('aria-label');
}
function phase(v,p){if(v.phase===p)return;v.phase=p;field.dataset.limiarPhase=p;states[p].forEach((x,i)=>field.style.setProperty(keys[i],x))}
function refresh(v){if(s!==v||!v.score)return;const p=playing(v)||v.starting,label=(p?'Pausar':'Escutar')+' '+song;v.score.setAttribute('aria-pressed',String(p));v.score.setAttribute('aria-label',label);v.score.querySelector('.lim-action').textContent=p?'Ⅱ':'▷';v.cue.textContent=p?'Ⅱ':'▷';v.cue.setAttribute('aria-label',label);v.link.setAttribute('aria-pressed',String(p));v.link.title=p?'Pausar escuta':'Escutar gravação'}
function feedback(v,e){if(s!==v||!active())return;v.starting=false;const blocked=e?.name==='NotAllowedError';v.failed=!blocked;v.status.hidden=true;v.fstatus.hidden=true;v.fstatus.replaceChildren();v.noteMessage.textContent='';if(blocked){v.live.textContent='Reprodução automática bloqueada. Ative o título musical ou a partitura para ouvir.';}else{const msg='Não foi possível reproduzir a gravação. ';const a=document.createElement('a');a.href=original;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Fonte original ↗';v.fstatus.append(document.createTextNode(msg),a);v.noteMessage.textContent=msg;v.live.textContent=msg+'A fonte original está disponível após o texto.';}refresh(v);queue()}
function pause(v){++serial;v.starting=false;player(v)?.pause();refresh(v)}
function start(v,manual){
 if(s!==v||!active())return;
 const token=++serial;v.attempted=true;v.manual=manual;v.autoStopped=false;v.failed=false;v.starting=true;v.status.hidden=true;v.status.replaceChildren();v.fstatus.replaceChildren();v.noteMessage.textContent='';v.live.textContent='';
 let a=player(v);
 if(!a||a.error){stopGeneric();a=new Audio();genericPlayer=a;genericButton=v.cue;genericStatus=v.status;
  for(const e of ['play','playing','pause','ended','error'])a.addEventListener(e,()=>{if(s!==v||!active()||player(v)!==a)return;if(e==='ended'){v.starting=false;v.manual=true}if(e==='error')feedback(v,a.error);refresh(v);queue()});
  a.src='media/local/audio/74f021e6df0d83ee577650f06784b1e3301358d573c1d30d3182d341378c1915.mp3';
 }
 if(a.ended||(!manual&&a.currentTime>0&&a.paused))a.currentTime=0;
 refresh(v);a.play().then(()=>{if(s===v&&token===serial){v.starting=false;refresh(v);queue()}}).catch(e=>{if(s===v&&token===serial)feedback(v,e)});
}
function toggle(v){if(s!==v||!active())return;v.attempted=true;if(playing(v)||v.starting){v.manual=true;pause(v)}else start(v,true);queue()}
function wire(v){
 if(s!==v||!active())return;
 const cues=[...root.querySelectorAll('.sound-cue')],cue=cues[0],st=cue?.nextElementSibling,txt=cue?.previousSibling;
 if(cues.length!==1||!st?.classList.contains('cue-status')||txt?.nodeType!==3||txt.data!==song){clean();return}
 v.cue=cue;v.status=st;cue.hidden=true;st.hidden=true;
 const link=document.createElement('a');link.href=original;link.className='lim-cue-link';link.textContent=txt.data;link.setAttribute('role','button');link.setAttribute('aria-pressed','false');link.setAttribute('aria-label',song);link.title='Escutar gravação';link.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();if(e.isTrusted)toggle(v);else start(v,false)};link.addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();if(!e.repeat)toggle(v)}});txt.replaceWith(link);v.link=link;
 // Move only presentation controls outside the original italic span, as in the approved study.
 cue.remove();st.remove();
 v.score=document.createElement('button');v.score.type='button';v.score.className='lim-score';v.score.hidden=true;v.score.setAttribute('aria-pressed','false');v.score.setAttribute('aria-label','Escutar '+song);
 v.score.innerHTML='<svg aria-hidden="true" viewBox="0 0 240 92"><path class="lim-upper" d="M3 36 L83 36 L142 8 L237 8 L237 15 L145 15 L85 39 L3 39Z" fill="currentColor"/><path class="lim-lower" d="M3 53 L83 53 L143 78 L237 78 L237 84 L141 84 L82 56 L3 56Z" fill="currentColor"/></svg><span class="lim-label">Marcha Para A Cerimônia dos Turcos <span aria-hidden="true" class="lim-action">▷</span></span>';
 v.score.onclick=()=>toggle(v);v.score.addEventListener('blur',queue);field.insertBefore(v.score,v.controls);
 v.fstatus=document.createElement('p');v.fstatus.className='lim-status';v.fstatus.hidden=true;field.append(v.fstatus);
 v.sourceNote=document.createElement('p');v.sourceNote.className='lim-source-note';v.noteMessage=document.createElement('span');const sourceLink=document.createElement('a');sourceLink.href=original;sourceLink.target='_blank';sourceLink.rel='noopener noreferrer';sourceLink.textContent='fonte sonora original ↗';v.sourceNote.append(v.noteMessage,sourceLink);root.after(v.sourceNote);
 v.live=document.createElement('span');v.live.className='lim-live';v.live.setAttribute('role','status');v.live.setAttribute('aria-live','polite');v.live.setAttribute('aria-atomic','true');v.sourceNote.after(v.live);
 v.compact=document.createElement('div');v.compact.className='lim-compact';v.compact.textContent='A Linguagem Esquecida';v.compact.setAttribute('aria-hidden','true');page.append(v.compact);
 const a=document.createElement('span'),b=document.createElement('span');a.className='lim-a';b.className='lim-b';a.textContent='A Linguagem';b.textContent='Esquecida';title.replaceChildren(a,document.createTextNode(' '),b);title.setAttribute('aria-label','A Linguagem Esquecida');
 const pos=[[86,54,43],[75,43,60]];
 v.frames.forEach((f,i)=>{const [w,x,y]=pos[i],img=f.querySelector('img');f.dataset.limiarIndex=String(i);for(const [k,val] of Object.entries({'--lim-w':Math.min(w,2*Math.min(x,100-x))+'%','--lim-x':x+'%','--lim-y':y+'%','--lim-ratio':i===0?640/480:573/358,'--lim-mask':mask(i)}))f.style.setProperty(k,val);img.alt=descriptions[i];f.setAttribute('aria-label','Abrir fotografia 0'+(i+1)+' — '+descriptions[i]);v.buttons[i].setAttribute('aria-label','Abrir fotografia 0'+(i+1)+' — '+descriptions[i]);const size=()=>{if(img.naturalWidth&&img.naturalHeight)f.style.setProperty('--lim-ratio',img.naturalWidth/img.naturalHeight)};img.addEventListener('load',size);size()});
 page.classList.add('limiar-composition');phase(v,'waiting');queue()
}
engine.prepare=function(body,post,owner,open,opts){
 if(body===root&&s)clean();
 const ok=prepare.call(engine,body,post,owner,open,opts);
 if(!ok||body!==root||post?.id!==id||post.body.length!==5100||fnv(post.body)!=='c251826b')return ok;
 const stage=owner.querySelector('.photo-flow-stage'),controls=owner.querySelector('.photo-flow-controls'),frames=[...stage.querySelectorAll('.photo-flow-frame')],buttons=[...body.querySelectorAll('.photo-flow-number')],passages=[...body.querySelectorAll('.photo-flow-passage')];
 if(frames.length!==2||buttons.length!==2||passages.length!==10||buttons.some((b,i)=>Number(b.dataset.photoIndex)!==i)||!passages[9].textContent.startsWith('Comemos em silêncio'))return ok;
 const v={stage,controls,frames,buttons,passages,phase:'',lastY:0,attempted:false,manual:false,autoStopped:false,starting:false,failed:false};s=v;queueMicrotask(()=>wire(v));return ok;
};
function update(){
 raf=0;const v=s;if(!v||!active()||!v.score)return;
 const r=field.getBoundingClientRect(),head=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--head'))||64,focus=document.body.classList.contains('focus'),small=innerWidth<=800&&innerHeight<=650;
 const compact=small&&title.getBoundingClientRect().top<head&&!focus,past=small&&r.bottom<head&&!focus;
 v.compact.classList.toggle('visible',compact);field.classList.toggle('limiar-past',past);
 const line=focus?innerHeight*.50:innerWidth<=800?Math.min(innerHeight*.78,Math.max(r.bottom+32,innerHeight*.48)):innerHeight*.48;
 const y=scrollY,forward=y>v.lastY+1;v.lastY=y;
 const reached=v.link.getBoundingClientRect().top<=line,atEnd=document.documentElement.scrollHeight-innerHeight-y<=4,quiet=v.passages[9].getBoundingClientRect().top<=line||(atEnd&&v.passages[9].getBoundingClientRect().top<innerHeight);
 let i=-1;v.buttons.forEach((b,j)=>{if(b.getBoundingClientRect().top<=line)i=j});
 if(!document.getElementById('viewer')?.open)phase(v,quiet?'quiet':reached?'threshold':i===1?'objects':i===0?'light':'waiting');
 if(quiet&&!v.manual&&!v.autoStopped&&(playing(v)||v.starting)){v.autoStopped=true;pause(v)}
 if(!window.DADScrollAudio&&forward&&reached&&!quiet&&!v.attempted&&!document.querySelector('dialog[open]'))start(v,false);
 v.score.hidden=!((reached&&!quiet)||playing(v)||v.starting||v.score.matches(':focus'));
 v.fstatus.hidden=v.score.hidden||!v.failed||!v.fstatus.textContent;refresh(v);
}
function queue(){if(!raf)raf=requestAnimationFrame(update)}
new MutationObserver(()=>{if(s&&!active())clean();else queue()}).observe(document.body,{attributes:true,attributeFilter:['data-page','class']});
for(const e of ['scroll','resize','pageshow'])addEventListener(e,queue,{passive:true});document.fonts?.ready.then(queue);
document.querySelector('.skip')?.addEventListener('click',e=>{if(!s||!active())return;e.preventDefault();reading.tabIndex=-1;reading.focus({preventScroll:true});const rect=field.getBoundingClientRect(),low=innerWidth<=800&&!document.body.classList.contains('focus')?Math.max(80,rect.bottom+12):80;scrollTo({top:Math.max(0,scrollY+reading.getBoundingClientRect().top-low),behavior:'instant'});queue()});
addEventListener('pagehide',()=>{if(s)pause(s)});
})();