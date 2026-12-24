/* A Sorrir — Depois da festa, Estudo 02, approved 14/12/2026.
   Scope: one work. Reuses the common photographic engine, viewer and preferences.
   No changes to the corpus or other compositions. */
(()=>{
'use strict';
const id='p-4103520854312803644',mode=new URLSearchParams(location.search).get('estudo');
if(mode&&mode!=='sorrir-depois-da-festa')return;
const engine=window.DADPhotoFlow,original=engine.prepare,page=document.getElementById('generic'),field=page.querySelector('.field'),title=document.getElementById('generic-title'),meta=document.getElementById('generic-meta'),root=document.getElementById('generic-prose'),reading=page.querySelector('.reading');
const names=['54','55','56','57','58','59','60','61','62','63','65','67','68','69'].map(x=>x+'.jpg');
const desc=['Pés descalços junto a um sofá','Mãos segurando um copo','Duas figuras sentadas, imagem granulada','Mãos em movimento junto a um recipiente vermelho','Pés com sandálias e tecido no chão','Mãos e cartas de baralho sobre superfície verde','Rosto parcialmente encoberto por um copo','Pessoa com cigarro aceso, fotografia vertical','Dois pratos de comida','Uma pessoa recebe maquilhagem','Rosto e braço desfocados em luz baixa','Dois rostos em imagem panorâmica de tons vermelhos','Mãos junto a pratos e pia','Três figuras no chão junto a uma parede amarela'];
const phases=[['#4e5c35','9%','-.035em',420,'0deg','1em','0'],['#4e5c35','17%','-.075em',660,'-3deg','.98em','12px'],['#93472f','4%','-.085em',700,'2deg','1.04em','0'],['#8a6225','20%','-.005em',430,'-1deg','.86em','5px'],['#292a30','28%','.065em',400,'0deg','.75em','0']];
const phaseBy=[0,0,1,1,1,1,2,2,2,2,3,3,3,4],pos=[[82,42,50],[69,64,47],[92,49,50],[91,51,47],[75,38,53],[96,51,50],[88,55,47],[70,37,49],[95,50,50],[80,60,49],[76,40,52],[98,50,45],[72,59,54],[62,62,48]];
const source='https://archive.org/download/Epistolas/10_vbr.mp3',fmt=i=>String(i+1).padStart(2,'0');
let state=null,raf=0,serial=0;
const active=()=>document.body.dataset.page===id&&!page.hidden;
function fnv(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return(h>>>0).toString(16)}
function mask(i){const l=[5,11,5,4,7,4,6,8,3,7,8,3,9,8][i],r=[11,5,6,6,5,3,7,8,3,6,7,3,9,11][i];return 'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="h"><stop stop-color="white" stop-opacity="0"/><stop offset="'+l+'%" stop-color="white"/><stop offset="'+(100-r)+'%" stop-color="white"/><stop offset="100%" stop-color="white" stop-opacity="0"/></linearGradient><linearGradient id="v" x2="0" y2="1"><stop stop-color="white" stop-opacity="0"/><stop offset="6%" stop-color="white"/><stop offset="94%" stop-color="white"/><stop offset="100%" stop-color="white" stop-opacity="0"/></linearGradient><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100" style="mask-type:alpha"><rect width="100" height="100" fill="url(#v)"/></mask></defs><rect width="100" height="100" fill="url(#h)" mask="url(#m)"/></svg>')+'")'}
function cleanup(){
 if(!state)return;
 ++serial;state.observer?.disconnect();state.score?.remove();state.compact?.remove();state.written?.remove();page.classList.remove('sorrir-composition');field.classList.remove('sorrir-past');delete field.dataset.sorrirPhase;
 for(const k of ['--sorrir-tone','--sorrir-offset','--sorrir-tracking','--sorrir-weight','--sorrir-slant','--sorrir-size','--sorrir-shift'])field.style.removeProperty(k);
 title.removeAttribute('aria-label');state=null;
}
function phase(i){if(!state||state.phase===phaseBy[i])return;state.phase=phaseBy[i];const p=phases[state.phase];field.dataset.sorrirPhase=String(state.phase);for(const [k,v] of Object.entries({'--sorrir-tone':p[0],'--sorrir-offset':p[1],'--sorrir-tracking':p[2],'--sorrir-weight':p[3],'--sorrir-slant':p[4],'--sorrir-size':p[5],'--sorrir-shift':p[6]}))field.style.setProperty(k,v)}
function player(s){return typeof genericPlayer!=='undefined'&&genericButton===s.cue?genericPlayer:null}
function playing(s){const a=player(s);return Boolean(a&&!a.paused&&!a.ended&&!a.error)}
function refresh(s){if(state!==s)return;const on=playing(s)||s.starting;s.score.setAttribute('aria-pressed',String(on));s.score.setAttribute('aria-label',(on?'Pausar':'Escutar')+' gravação original');s.score.querySelector('.sorrir-action').textContent=on?'Ⅱ':'▷';s.cue.textContent=on?'Ⅱ':'▷';s.cue.setAttribute('aria-label',(on?'Pausar':'Escutar')+' gravação original');s.score.querySelector('.sorrir-label').firstChild.data=s.failed?'tocar para ouvir ':'música ';}
function fail(s,err){if(state!==s)return;s.starting=false;s.failed=true;s.status.hidden=false;const a=document.createElement('a');a.href=source;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Fonte original ↗';s.status.replaceChildren(document.createTextNode(err?.name==='NotAllowedError'?'Toque em música para iniciar. ':'Não foi possível reproduzir a gravação. '),a);refresh(s);queue()}
function play(s,automatic=false){
 if(state!==s||!active())return;s.attempted=true;const token=++serial;let a=player(s);
 if(!automatic&&(playing(s)||s.starting)){s.starting=false;s.manualPause=true;a?.pause();refresh(s);return}
 if(!automatic)s.manualPause=false;s.failed=false;s.status.hidden=true;s.status.replaceChildren();
 // Use the shared player state and lifecycle, but retain the documented external source:
 // the archive's rights register has not established permission for a local copy.
 if(!a||a.error){stopGeneric();a=new Audio();genericPlayer=a;genericButton=s.cue;genericStatus=s.status;a.src='media/local/audio/d2e8b59a931515877819693bc55a0e630f0e64a7fda9929a3d80c55f6a22de23.mp3';
 for(const e of ['play','playing','pause','ended','error'])a.addEventListener(e,()=>{if(state!==s||player(s)!==a)return;if(e==='ended'){s.starting=false;s.manualPause=true}if(e==='error')fail(s,a.error);refresh(s);queue()})}
 if(a.ended)a.currentTime=0;s.starting=true;refresh(s);
 a.play().then(()=>{if(state===s&&token===serial){s.starting=false;refresh(s);queue()}}).catch(e=>{if(state===s&&token===serial)fail(s,e)});
}
function wire(s){
 if(state!==s||!active())return;
 const cues=[...root.querySelectorAll('.sound-cue')];if(cues.length!==1)return;
 s.cue=cues[0];s.status=s.cue.nextElementSibling;if(!s.status?.classList.contains('cue-status'))return;
 s.status.setAttribute('role','status');s.cue.classList.add('sorrir-cue');s.cue.onclick=e=>play(s,!e.isTrusted);
 s.score=document.createElement('button');s.score.type='button';s.score.className='sorrir-score';s.score.hidden=true;s.score.setAttribute('aria-pressed','false');s.score.setAttribute('aria-label','Escutar gravação original');
 s.score.innerHTML='<svg aria-hidden="true" viewBox="0 0 250 90"><path d="M4 22 C41 19 69 7 104 22 C141 39 165 49 244 48 C173 59 142 50 101 33 C63 16 38 27 4 22Z" fill="currentColor"/><path class="sorrir-line2" d="M5 72 C47 67 72 75 112 61 C151 48 190 54 244 48" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6"/></svg><span class="sorrir-label">música <span aria-hidden="true" class="sorrir-action">▷</span></span>';
 s.score.onclick=()=>play(s);field.insertBefore(s.score,s.controls);
 s.compact=document.createElement('div');s.compact.className='sorrir-compact';s.compact.textContent='A Sorrir';s.compact.setAttribute('aria-hidden','true');page.append(s.compact);
 const a=document.createElement('span'),b=document.createElement('span');a.className='sorrir-a';b.className='sorrir-word';a.textContent='A';b.textContent='Sorrir';title.replaceChildren(a,document.createTextNode(' '),b);title.setAttribute('aria-label','A Sorrir');
 s.written=document.createElement('span');s.written.className='sorrir-written';s.written.textContent='escrita · 21.09.2002';meta.append(s.written);
 s.frames.forEach((f,i)=>{const [w,x,y]=pos[i],img=f.querySelector('img');f.dataset.sorrirIndex=String(i);for(const [k,v] of Object.entries({'--sw':Math.min(w,2*Math.min(x,100-x))+'%','--sx':x+'%','--sy':y+'%','--sr':i===7?.75:i===11?362/132:4/3,'--smask':mask(i)}))f.style.setProperty(k,v);img.alt=desc[i];f.setAttribute('aria-label','Abrir fotografia '+fmt(i)+' — '+desc[i]);const size=()=>{if(img.naturalWidth&&img.naturalHeight)f.style.setProperty('--sr',img.naturalWidth/img.naturalHeight)};img.addEventListener('load',size);size()});
 s.observer=new MutationObserver(queue);s.observer.observe(s.stage,{subtree:true,attributes:true,attributeFilter:['class']});page.classList.add('sorrir-composition');phase(0);queue();
}
engine.prepare=function(body,post,owner,open,opts){
 if(body===root&&state)cleanup();
 const ok=original.call(engine,body,post,owner,open,opts);
 if(!ok||post?.id!==id||body!==root)return ok;
 const normalized=post.body.replace(/<img[^>]+data-pic="([^"]+)"[^>]*>/g,(_,n)=>'<i data-photo="'+n+'"></i>').replace(/<a href="[^"]*\/(\d+\.jpg)">\[Imagem original — referência externa\]<\/a>/g,(_,n)=>'<i data-photo="'+n+'"></i>');
 if(normalized.length!==6433||fnv(normalized)!=='551b456b')return ok;
 const stage=owner.querySelector('.photo-flow-stage'),controls=owner.querySelector('.photo-flow-controls'),frames=[...stage.querySelectorAll('.photo-flow-frame')],buttons=[...body.querySelectorAll('.photo-flow-number')];
 if(frames.length!==14||buttons.length!==14||buttons.some((b,i)=>Number(b.dataset.photoIndex)!==i))return ok;
 const template=document.createElement('template');template.innerHTML=normalized.split('<br><br>').map(p=>'<div class="sorrir-passage">'+p+'</div>').join('');
 const markers=[...template.content.querySelectorAll('i[data-photo]')];if(markers.length!==14||markers.some((m,i)=>m.dataset.photo!==names[i]))return ok;
 const anchors=markers.map((m,i)=>{const n=document.createElement('span');n.className='sorrir-marker';n.dataset.sorrirPhoto=names[i];const b=buttons[i];b.setAttribute('aria-label','Abrir fotografia '+fmt(i)+' — '+desc[i]);n.append(b);m.replaceWith(n);return n});
 body.replaceChildren(template.content);
 const s={stage,controls,frames,anchors,phase:-1,lastY:0,attempted:false,manualPause:false,starting:false,failed:false,score:null};state=s;queueMicrotask(()=>wire(s));return ok;
};
function update(){
 raf=0;const s=state;if(!s||!active()||!s.score)return;
 let i=s.frames.findIndex(f=>f.classList.contains('is-current'));if(i<0)i=0;phase(i);
 const left=root.getBoundingClientRect().left;for(const a of s.anchors)a.style.setProperty('--sorrir-rail',(Math.max(1,left-48)-a.getBoundingClientRect().left)+'px');
 const rect=field.getBoundingClientRect(),head=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--head'))||64,focus=document.body.classList.contains('focus'),small=innerWidth<=800&&innerHeight<=650,past=small&&rect.bottom<head&&!focus;
 s.compact.classList.toggle('visible',past);field.classList.toggle('sorrir-past',past);
 const line=focus?innerHeight*.47:innerWidth<=800?Math.min(innerHeight*.86,Math.max(head+50,rect.bottom+Math.max(24,(innerHeight-rect.bottom)*.22))):innerHeight*.47;
 const reached=s.cue.getBoundingClientRect().top<=line,forward=scrollY>s.lastY+1;s.lastY=scrollY;
 s.score.hidden=!(reached||playing(s)||s.starting||s.score.matches(':focus'));
 if(!window.DADScrollAudio&&forward&&reached&&!s.attempted&&!s.manualPause&&!document.querySelector('dialog[open]'))play(s,true);
 refresh(s);
}
function queue(){if(!raf)raf=requestAnimationFrame(update)}
new MutationObserver(()=>{if(state&&!active())cleanup();else queue()}).observe(document.body,{attributes:true,attributeFilter:['data-page','class']});
for(const e of ['scroll','resize','pageshow'])addEventListener(e,queue,{passive:true});document.fonts?.ready.then(queue);addEventListener('pagehide',()=>{if(state)player(state)?.pause()});
})();