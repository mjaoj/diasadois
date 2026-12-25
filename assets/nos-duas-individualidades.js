/* Nós — Duas individualidades. Composição aprovada em 14/12/2026; escuta sequencial. */
(()=>{
'use strict';
const study=new URLSearchParams(location.search);if(!study.has('estudo')||['nos-dialogo','nos-anterior'].includes(study.get('estudo')))return; // padrão: composição fornecida de Nós
const id='p-8493091643744715237',post=window.DAD_POSTS?.find(p=>p.id===id),page=document.getElementById('generic'),field=page?.querySelector('.field'),article=document.getElementById('generic-prose');
if(!post||!field||!article)return;
const chunks=post.body.split(/<br><br>\*\*\*<br><br>/),first=chunks[0]?.split(/<br><br>/);
if(chunks.length!==3||first?.length!==3)return;
const turns=first[1].replace(/^<span class="media-marker"><\/span>/,'').split('<br>');
if(turns.length!==87||turns.filter(t=>t.startsWith('A: ')).length!==44||turns.filter(t=>t.startsWith('S: ')).length!==43||turns.some(t=>!(/^[AS]: /).test(t)))return;
const imageTpl=document.createElement('template');imageTpl.innerHTML=first[0];
const imageRef=imageTpl.content.querySelector('a[href]');if(!imageRef)return;
const imageUrl="media/local/images/5d1e6544f0e50c111ac619b95e0257b4a17569bd3d924a15d5effd4021df59b6.jpg";imageRef.remove();
const audioSources=[
 {label:'Registro original',url:'media/local/audio/6addbefac3cec49ca6e155b55705e77cdf597c970e6709af33667a82e7e00871.mp3',original:'https://archive.org/download/LastPhoneCall-MarceloCamelo-Sou/LastPhoneCall-MarceloCamelo-Sou_vbr.m3u'},
 {label:'Tudo Passa',url:'media/local/audio/343939b390a388824c1a1ef4b8630d500938c55c29f42903709ab43df6285be1.mp3',original:'https://archive.org/download/TudoPassa/TudoPassa_vbr.m3u'}
];
const css=document.createElement('style');css.id='nos-study-style';css.textContent=
'body[data-page="'+id+'"]{overflow-x:clip}'+
'#generic.nos-study{--nos-a:#344f58;--nos-s:#795b3c;grid-template-columns:minmax(0,46%) minmax(0,54%)}'+
'#generic.nos-study .field{position:sticky;top:var(--head);height:calc(100svh - var(--head));min-height:0;overflow:visible;align-self:start;display:flex;flex-direction:column;z-index:8;isolation:isolate;padding:clamp(28px,6vh,72px) var(--gutter) 18px;background:var(--paper)}'+
'#generic.nos-study .field:after,#generic.nos-study .generic-visual,#generic.nos-study .photo-flow-stage,#generic.nos-study .photo-flow-controls{display:none!important}'+
'#generic.nos-study .field .title{font:400 clamp(76px,11vw,180px)/.86 var(--display);letter-spacing:-.075em;margin:0 0 16px;pointer-events:auto;text-shadow:none;color:var(--ink)}'+
'#generic.nos-study .field .meta{font:12px/1.4 var(--ui);margin:0 0 10px;text-shadow:none;pointer-events:auto}'+
'#generic.nos-study .nos-field{display:flex;min-height:0;flex:1;flex-direction:column;gap:10px}'+
'#generic.nos-study .nos-art{display:grid;grid-template-columns:minmax(0,1fr) minmax(62px,31%);align-items:center;flex:1;min-height:0;gap:12px}'+
'#generic.nos-study .nos-letters{position:relative;min-width:0;height:clamp(100px,24vh,240px);display:grid;grid-template-columns:1fr 1fr;align-items:center;isolation:isolate}'+
'#generic.nos-study .nos-letter{font:400 clamp(52px,8.5vw,133px)/1 var(--display);letter-spacing:-.08em;position:relative;display:block;transform:translateY(var(--y,0));transition:transform .28s,opacity .28s;opacity:.38;color:var(--ink);white-space:nowrap}'+
'#generic.nos-study .nos-letter-a{text-align:left;color:var(--nos-a);--y:-.12em}#generic.nos-study .nos-letter-s{text-align:right;color:var(--nos-s);--y:.12em}'+
'#generic.nos-study[data-voice=A] .nos-letter-a,#generic.nos-study[data-voice=S] .nos-letter-s{opacity:1;--y:0px}'+
'#generic.nos-study[data-voice=A] .nos-letter-s,#generic.nos-study[data-voice=S] .nos-letter-a{opacity:.46}'+
'#generic.nos-study .nos-rule{height:2px;width:100%;position:absolute;top:50%;left:0;background:linear-gradient(90deg,var(--nos-a) 0 var(--share,50%),transparent var(--share,50%) calc(var(--share,50%) + 4%),var(--nos-s) calc(var(--share,50%) + 4%) 100%);z-index:-1;opacity:.65;transition:background .25s}'+
'#generic.nos-study[data-short=true] .nos-letter{--y:0px;opacity:.85}'+
'#generic.nos-study[data-part=letter] .nos-letter-s,#generic.nos-study[data-part=note] .nos-letter-s{opacity:0}'+
'#generic.nos-study .nos-cover{display:flex;flex-direction:column;align-items:center;margin:0;min-width:0;gap:4px}#generic.nos-study .nos-cover a{display:block;max-width:100%;text-align:center}#generic.nos-study .nos-cover img{display:block;width:auto;height:auto;max-width:100%;max-height:min(23vh,150px);object-fit:contain}#generic.nos-study .nos-cover figcaption,#generic.nos-study .nos-cover span{font:10px/1.3 var(--ui);overflow-wrap:anywhere}'+
'#generic.nos-study .nos-state{font:11px/1.4 var(--ui);letter-spacing:.04em;display:flex;gap:8px;align-items:baseline;justify-content:space-between;min-height:1.5em;color:var(--ink)}'+
'#generic.nos-study .nos-player{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4px 12px;border-top:1px solid var(--ink);padding-top:6px;flex:none}'+
'#generic.nos-study .nos-play{font:12px/1.2 var(--ui);min-height:44px;display:flex;gap:8px;align-items:center;justify-content:flex-start;text-align:left}#generic.nos-study .nos-play .nos-icon{font:20px/1 var(--ui)}#generic.nos-study .nos-play[data-active=true]{font-weight:700}'+
'#generic.nos-study .nos-progress{grid-column:1/-1;display:flex;align-items:center;gap:8px}#generic.nos-study .nos-progress input{min-width:0;flex:1;accent-color:var(--nos-a);height:18px;margin:0}#generic.nos-study .nos-clock{font:10px/1.25 var(--ui);white-space:nowrap}'+
'#generic.nos-study .nos-status,#generic.nos-study .nos-fallback{grid-column:1/-1;font:11px/1.3 var(--ui);margin:0}#generic.nos-study .nos-status:empty,#generic.nos-study audio{display:none}#generic.nos-study .nos-fallback{text-decoration:underline}'+
'#generic.nos-study .reading{padding:clamp(40px,8vh,100px) 6.3vw 80px 5.4vw;min-width:0}#generic.nos-study .readhead{display:none}#generic.nos-study .nos-epigraph{font-size:1.15em;margin:0 0 2.2em 12%;line-height:1.45}'+
'#generic.nos-study .nos-turn{position:relative;display:grid;grid-template-columns:1.6em minmax(0,1fr);gap:.35em;margin:0 0 .8em;align-items:baseline}#generic.nos-study .nos-turn[data-speaker=S]{margin-left:clamp(12px,2vw,32px)}#generic.nos-study .nos-turn[data-speaker=A]{margin-right:clamp(0px,1vw,18px)}'+
'#generic.nos-study .nos-speaker{font:500 .7em/1.5 var(--ui);letter-spacing:.02em;color:var(--nos-a)}#generic.nos-study [data-speaker=S] .nos-speaker{color:var(--nos-s)}#generic.nos-study .nos-utterance{min-width:0;overflow-wrap:anywhere}#generic.nos-study .nos-turn[data-short=true]{margin-bottom:.45em}'+
'#generic.nos-study .nos-document{margin:0 0 1.4em}#generic.nos-study .nos-datestamp{font:12px/1.5 var(--ui);margin:1.6em 0}#generic.nos-study .nos-cut{font:400 18px/1 var(--display);letter-spacing:.3em;margin:2em 0;color:var(--ink)}#generic.nos-study .nos-legacy{ text-decoration-style:dotted; text-underline-offset:3px}'+
'#generic.nos-study #generic-audio{display:none}#generic.nos-study .nos-source-note{font:12px/1.5 var(--ui);border-top:1px solid #292a3044;padding-top:12px;margin-top:28px;color:var(--ink)}#generic.nos-study .nos-source-note summary{cursor:pointer}#generic.nos-study .nos-source-note a{overflow-wrap:anywhere}'+
'@media(max-width:800px){#generic.nos-study{display:block}#generic.nos-study .field{height:auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,43%);grid-template-rows:auto auto auto;gap:0 10px;padding:9px var(--gutter) 8px;box-shadow:0 8px 0 var(--paper)}#generic.nos-study .field .title{grid-column:1;grid-row:1;font-size:clamp(49px,15vw,86px);margin-bottom:5px}#generic.nos-study .field .meta{grid-column:1;grid-row:2;font-size:10px;line-height:1.25;margin:0 0 5px}#generic.nos-study .meta .author{font-size:12px;margin-bottom:3px}#generic.nos-study .nos-field{display:contents}#generic.nos-study .nos-art{grid-column:2;grid-row:1/3;grid-template-columns:1fr minmax(34px,32%);gap:5px;margin:0}#generic.nos-study .nos-letters{height:70px}#generic.nos-study .nos-letter{font-size:clamp(29px,9vw,49px)}#generic.nos-study .nos-cover img{max-height:59px}#generic.nos-study .nos-cover figcaption{display:none}#generic.nos-study .nos-state{grid-column:1/-1;grid-row:3;font-size:10px;margin-top:2px}#generic.nos-study .nos-player{grid-column:1/-1;grid-row:4;padding-top:2px;gap:0 10px}#generic.nos-study .nos-play{font-size:11px;min-height:44px}#generic.nos-study .nos-progress{gap:6px}#generic.nos-study .reading{padding:26px var(--gutter) 65px}#generic.nos-study .nos-epigraph{margin-left:0}#generic.nos-study .nos-turn[data-speaker=S]{margin-left:10px}#generic.nos-study .nos-turn{grid-template-columns:1.2em minmax(0,1fr);gap:.25em}}'+
'@media(max-height:520px){#generic.nos-study .field{height:auto;padding-top:5px;padding-bottom:5px}#generic.nos-study .field .title{font-size:clamp(35px,5vw,62px);margin-bottom:3px}#generic.nos-study .nos-art{display:none}#generic.nos-study .field .meta{margin-bottom:3px}#generic.nos-study .nos-state{display:none}}'+
'@media(max-width:300px){#generic.nos-study .nos-art{grid-template-columns:1fr}#generic.nos-study .nos-cover{display:none}}'+
'body.focus #generic.nos-study{display:block}body.focus #generic.nos-study .field{display:block;height:auto;padding:8px var(--gutter)}body.focus #generic.nos-study .field .title{font-size:clamp(38px,5vw,60px);margin-bottom:4px}body.focus #generic.nos-study .nos-art,body.focus #generic.nos-study .nos-state{display:none}body.focus #generic.nos-study .nos-player{max-width:65ch}'+
'@media(prefers-reduced-motion:reduce){#generic.nos-study .nos-letter,#generic.nos-study .nos-rule{transition:none!important}}';
css.textContent += `
#generic.nos-study .field{height:auto;max-height:calc(100svh - var(--head));padding-top:clamp(28px,6vh,66px);padding-bottom:18px;gap:0}
#generic.nos-study .field .title{position:relative;isolation:isolate;display:grid;width:max-content;max-width:100%;padding:0 .15em .10em 0;margin:0 0 12px;line-height:1;letter-spacing:-.075em;font-size:clamp(76px,10.6vw,166px);--echo-x:.12em;--echo-y:.10em;--echo-color:var(--nos-a)}
#generic.nos-study .title span{grid-area:1/1;display:block;white-space:nowrap;margin:0;font-style:normal}
#generic.nos-study .nos-word-main{position:relative;z-index:1;color:var(--ink)}
#generic.nos-study .nos-word-echo{position:relative;z-index:0;color:transparent;-webkit-text-stroke:1.25px var(--echo-color);transform:translate(var(--echo-x),var(--echo-y));opacity:.8;transition:transform .42s ease,opacity .36s ease,-webkit-text-stroke-color .3s ease;pointer-events:none}
#generic.nos-study[data-voice=S] .title{--echo-color:var(--nos-s)}
#generic.nos-study[data-part=letter] .nos-word-echo{opacity:.28}#generic.nos-study[data-part=note] .nos-word-echo{opacity:.12}#generic.nos-study[data-part=comment] .nos-word-echo{opacity:0}
#generic.nos-study .field .meta{margin:0 0 14px}
#generic.nos-study .nos-field{flex:none;gap:0}
#generic.nos-study .nos-art{flex:none;min-height:0;grid-template-columns:minmax(0,1fr) minmax(65px,29%);gap:clamp(12px,2.2vw,32px);margin:14px 0 12px;align-items:center}
#generic.nos-study .nos-duet{height:clamp(56px,9vh,104px);min-width:0;display:flex;align-items:center}
#generic.nos-study .nos-duet svg{display:block;width:100%;height:100%;overflow:visible}
#generic.nos-study .nos-duet path{fill:none;stroke-width:1.35;vector-effect:non-scaling-stroke;stroke-linecap:round;transition:opacity .3s ease}
#generic.nos-study .nos-voice-a{stroke:var(--nos-a)}#generic.nos-study .nos-voice-s{stroke:var(--nos-s)}
#generic.nos-study[data-voice=A] .nos-voice-s,#generic.nos-study[data-voice=S] .nos-voice-a{opacity:.48}
#generic.nos-study[data-part=letter] .nos-voice-s,#generic.nos-study[data-part=note] .nos-voice-s,#generic.nos-study[data-part=comment] .nos-voice-s{opacity:0}
#generic.nos-study[data-part=comment] .nos-voice-a{opacity:.3}
#generic.nos-study .nos-cover img{max-height:min(19vh,134px)}
#generic.nos-study .nos-cover span{font-size:11px;text-decoration:underline;text-underline-offset:3px}
#generic.nos-study .nos-state{margin:1px 0 10px;min-height:0;font-size:11px;letter-spacing:.025em}
#generic.nos-study .nos-player{border-top-color:#73736a;gap:1px 12px;padding-top:3px}
#generic.nos-study .nos-progress input{height:22px}
#generic.nos-study .nos-epigraph{margin-bottom:1.8em}
#generic.nos-study .nos-turn{margin-bottom:.76em}#generic.nos-study .nos-turn[data-short=true]{margin-bottom:.45em}
#generic.nos-study .reading:focus-visible{outline:2px solid var(--nos-a);outline-offset:-3px}
@media(max-width:800px){
#generic.nos-study .field{grid-template-columns:minmax(0,1fr) minmax(55px,30%);grid-template-rows:auto auto auto;gap:0 9px;padding:7px var(--gutter) 6px;box-shadow:0 7px 0 var(--paper);max-height:none}
#generic.nos-study .field .title{font-size:clamp(44px,13vw,72px);margin:0 0 3px;line-height:.96;padding-bottom:.1em}
#generic.nos-study .nos-word-echo{-webkit-text-stroke-width:1px}
#generic.nos-study .field .meta{margin:0 0 5px;font-size:10px;line-height:1.3}#generic.nos-study .meta .author{margin-bottom:1px}
#generic.nos-study .nos-art{display:flex;flex-direction:column;justify-content:center;gap:2px;align-items:center;margin:0;align-self:stretch}
#generic.nos-study .nos-duet{width:100%;height:22px;order:2}#generic.nos-study .nos-cover{order:1}#generic.nos-study .nos-cover img{max-height:51px}#generic.nos-study .nos-cover span{font-size:9px}
#generic.nos-study .nos-state{display:none}#generic.nos-study .nos-player{grid-row:3;padding-top:0;gap:0 10px}#generic.nos-study .nos-progress input{height:18px}#generic.nos-study .reading{padding-top:24px}}
@media(max-height:520px){#generic.nos-study .field{padding-top:4px;padding-bottom:4px;max-height:none}#generic.nos-study .field .title{font-size:clamp(34px,5vw,62px);margin-bottom:3px}#generic.nos-study .nos-art,#generic.nos-study .nos-state{display:none}#generic.nos-study .field .meta{margin-bottom:4px}}
@media(max-width:300px){#generic.nos-study .field{grid-template-columns:minmax(0,1fr) 45px;gap:0 6px}#generic.nos-study .field .title{font-size:40px}#generic.nos-study .nos-cover{display:none}#generic.nos-study .nos-duet{height:28px}}
body.focus #generic.nos-study .field .title{font-size:clamp(38px,5vw,60px)}
@media(prefers-reduced-motion:reduce){#generic.nos-study .nos-word-echo,#generic.nos-study .nos-duet path{transition:none!important}#generic.nos-study .nos-word-echo{transform:translate(.09em,.07em)}}
`;
document.head.append(css);
let ui=null,utterances=[],sections=[],audio=null,mode=-1,serial=0,raf=0,attempted=[false,false],manualPause=false,lastY=0,starting=false;const title=field.querySelector('.title'),reading=page.querySelector('.reading');
const active=()=>document.body.dataset.page===id&&!page.hidden;
const time=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
function clean(){++serial;starting=false;attempted=[false,false];manualPause=false;if(audio){audio.pause();audio.removeAttribute('src');audio.load()}audio=null;mode=-1;ui?.remove();ui=null;utterances=[];sections=[];page.classList.remove('nos-study');for(const k of ['voice','short','part'])delete page.dataset[k]}
function node(tag,cls,html){let n=document.createElement(tag);if(cls)n.className=cls;if(html!==undefined)n.innerHTML=html;return n}
function updatePlayer(){if(!ui||!audio)return;for(const [i,b] of [...ui.querySelectorAll('.nos-play')].entries()){const playing=mode===i&&(!audio.paused||starting);b.dataset.active=String(playing);b.querySelector('.nos-icon').textContent=playing?'Ⅱ':'▷';b.setAttribute('aria-label',(playing?'Pausar ':mode===i&&audio.currentTime>0&&!audio.ended?'Retomar ':'Ouvir ')+audioSources[i].label)}let seek=ui.querySelector('input'),clock=ui.querySelector('.nos-clock');seek.disabled=!Number.isFinite(audio.duration)||audio.duration<=0;if(!seek.disabled){seek.max=audio.duration;seek.value=audio.currentTime}clock.textContent=time(audio.currentTime||0)+(seek.disabled?'':' / '+time(audio.duration))}
function play(i,automatic=false){
 if(!active()||!audio)return;attempted[i]=true;
 if(i===1)attempted[0]=true;
 const token=++serial,status=ui.querySelector('.nos-status'),fallback=ui.querySelector('.nos-fallback');
 status.textContent='';fallback.hidden=true;
 if(!automatic&&mode===i&&(!audio.paused||starting)){manualPause=true;starting=false;audio.pause();updatePlayer();return}
 if(!automatic)manualPause=false;
 if(mode!==i){audio.pause();audio.src=audioSources[i].url;mode=i}
 if(audio.ended)audio.currentTime=0;
 starting=true;updatePlayer();
 audio.play().then(()=>{if(token===serial){starting=false;updatePlayer()}}).catch(e=>{if(token!==serial||!ui)return;starting=false;status.textContent=e.name==='NotAllowedError'?'Toque num dos controles para ouvir.':'Não foi possível reproduzir o áudio.';fallback.hidden=true;updatePlayer()});
}
function update(){raf=0;if(!active()||!ui)return;const line=innerWidth<=800?Math.min(innerHeight*.9,field.getBoundingClientRect().bottom+28):innerHeight*.43;
 let index=0;for(let i=0;i<utterances.length;i++){if(utterances[i].getBoundingClientRect().top<=line)index=i;else break}
 const comment=page.querySelector('.original-comments'),cr=comment?.getBoundingClientRect(),atEnd=document.documentElement.scrollHeight-innerHeight-scrollY<=5;
 let part=cr&&(cr.top<=line||(atEnd&&cr.top<innerHeight-8))?'comment':sections[2].getBoundingClientRect().top<=line?'note':sections[1].getBoundingClientRect().top<=line?'letter':'dialogue';
 if(scrollY<4){index=0;part='dialogue'}
 const turn=utterances[index];page.dataset.part=part;page.dataset.voice=part==='dialogue'?turn.dataset.speaker:'A';page.dataset.short=String(part==='dialogue'&&turn.dataset.short==='true');
 ui.querySelector('.nos-state-label').textContent=({dialogue:'31.10.2008 · diálogo',letter:'31.10.2008 · mensagem',note:'01.11.2008 · anotação',comment:'comentário'})[part];
 const length=turn.lastElementChild.textContent.trim().length,other=utterances[Math.max(0,index-1)].lastElementChild.textContent.trim().length,spread=Math.min(1,Math.log1p(length)/Math.log(260)),balance=Math.max(-1,Math.min(1,Math.log((length+12)/(other+12))/3)),sign=page.dataset.voice==='A'?1:-1;
 title.style.setProperty('--echo-x',(part==='dialogue'?sign*(.055+.10*spread):.055)+'em');title.style.setProperty('--echo-y',(part==='dialogue'?.04+.08*Math.abs(balance):.035)+'em');
 const y=part==='dialogue'?10+23*spread:5,a=47-y,b=47+y,mid=47+balance*12,pathA=ui.querySelector('.nos-voice-a'),pathS=ui.querySelector('.nos-voice-s');
 pathA.setAttribute('d',part==='dialogue'?'M2 '+a+' C94 '+a+' 115 '+mid+' 178 '+mid+' S264 '+b+' 298 '+b:'M2 47 C100 47 210 47 298 47');
 pathS.setAttribute('d',part==='dialogue'?'M2 '+b+' C94 '+b+' 115 '+mid+' 178 '+mid+' S264 '+a+' 298 '+a:'M2 56 C100 56 210 56 298 56');
 const forward=scrollY>lastY;lastY=scrollY;
 if(window.DADScrollAudio||!forward||manualPause||document.querySelector('dialog[open]'))return;
 // Trigger at the original subject in the published message, not at a guessed audio timestamp.
 const subject=sections[1].querySelector('strong a');if(!attempted[1]&&subject&&subject.getBoundingClientRect().top<=line){play(1,true);return}
 if(!attempted[0]&&scrollY>=16&&part==='dialogue')play(0,true);
}
function queue(){if(!raf)raf=requestAnimationFrame(update)}
function apply(){if(!active()){if(ui)clean();return}if(ui&&article.querySelector('.nos-transcript')){queue();return}if(ui)clean();
const root=node('div','nos-transcript');
const epigraph=node('div','nos-epigraph');epigraph.append(imageTpl.content.cloneNode(true));root.append(epigraph);
const dialog=node('section','nos-dialogue');dialog.setAttribute('aria-label','Diálogo transcrito — Angelus e Saavedra');
utterances=turns.map(t=>{const p=node('p','nos-turn'),speaker=t[0];p.dataset.speaker=speaker;const label=node('span','nos-speaker',speaker+':');label.setAttribute('aria-label',speaker==='A'?'Angelus:':'Saavedra:');const text=node('span','nos-utterance',t.slice(3));p.dataset.short=String(text.textContent.trim().length<=24);p.append(label,document.createTextNode(' '),text);dialog.append(p);return p});root.append(dialog);
const date=node('p','nos-datestamp',first[2]);root.append(date);
const letter=node('section','nos-document',chunks[1]);letter.setAttribute('aria-label','Mensagem publicada de 31 de outubro de 2008');
const note=node('section','nos-document',chunks[2]);note.setAttribute('aria-label','Anotação publicada de 1 de novembro de 2008');
root.append(node('div','nos-cut','***'),letter,node('div','nos-cut','***'),note);sections=[dialog,letter,note];
/* Integrity: reconstruct the source without the presentation-only image marker. */
const tmp=document.createElement('template');tmp.innerHTML=post.body;tmp.content.querySelector('a[href]')?.remove();tmp.content.querySelector('.media-marker')?.remove();
const canonical=s=>s.replace(/\s+/g,' ').trim();if(canonical(tmp.content.textContent)!==canonical(root.textContent)){// Compare exact per-turn and per-section text, excluding added structural whitespace.
 if(utterances.some((p,i)=>{let t=document.createElement('template');t.innerHTML=turns[i];return canonical(t.content.textContent)!==canonical(p.textContent)}))return;
 for(const [n,h] of [[letter,chunks[1]],[note,chunks[2]]]){let t=document.createElement('template');t.innerHTML=h;if(t.content.textContent!==n.textContent)return}
}
for(const a of root.querySelectorAll('a[href]')){const href=a.getAttribute('href');if(!/^https?:\/\//i.test(href))continue;a.target='_blank';a.rel='noopener noreferrer';if(/rapidshare\.com/i.test(href)){a.classList.add('nos-legacy');a.title='Referência histórica; reprodução ou recuperação não confirmada'}if(!a.textContent.trim()&&/TudoPassa_vbr\.m3u/i.test(href)){a.hidden=true;a.setAttribute('aria-label','Playlist original de Tudo Passa — disponível no controle fixo')}}
article.replaceChildren(root);
const provenance=node('details','nos-source-note');provenance.hidden=true;provenance.innerHTML='<summary>fontes sonoras e imagem</summary><p>Os dois controles remetem a arquivos do Internet Archive anteriormente verificados por HTTP; a audição e a correspondência com a transcrição ainda não foram homologadas. As três referências MP3 do RapidShare não foram recuperadas; os links históricos, inclusive de álbuns, permanecem no texto. A imagem é referenciada na fonte original.</p><p><a target="_blank" rel="noopener noreferrer" href="'+audioSources[0].original+'">Playlist original do registro</a> · <a target="_blank" rel="noopener noreferrer" href="'+audioSources[1].original+'">Playlist original de Tudo Passa</a></p>';article.append(provenance);
ui=node('div','nos-field');ui.innerHTML='<div class="nos-art"><div class="nos-duet" aria-hidden="true"><svg viewBox="0 0 300 94" preserveAspectRatio="none"><path class="nos-voice-a" d="M2 26 C88 26 136 65 298 65"/><path class="nos-voice-s" d="M2 67 C88 67 136 29 298 29"/></svg></div><figure class="nos-cover"><a target="_blank" rel="noopener noreferrer" aria-label="Consultar imagem original sou.jpg"><img alt="sou.jpg — imagem original da publicação"><span hidden>Consultar imagem original</span></a><figcaption>sou.jpg</figcaption></figure></div><div class="nos-state" aria-hidden="true"><span class="nos-state-label"></span></div><div class="nos-player"><button type="button" class="nos-play"><span class="nos-icon" aria-hidden="true">▷</span><span>Registro original</span></button><button type="button" class="nos-play"><span class="nos-icon" aria-hidden="true">▷</span><span>Tudo Passa</span></button><div class="nos-progress"><input type="range" aria-label="Posição no áudio" min="0" max="1" value="0" step=".1" disabled><span class="nos-clock">0:00</span></div><p class="nos-status" role="status"></p><a class="nos-fallback" hidden target="_blank" rel="noopener noreferrer">Tentar ouvir</a><audio preload="none" aria-label="Áudio original da publicação"></audio></div>';
const cover=ui.querySelector('.nos-cover a'),im=cover.querySelector('img');cover.href=imageUrl;im.addEventListener('error',()=>{im.hidden=true;cover.querySelector('span').hidden=false});im.src=imageUrl;audio=ui.querySelector('audio');ui.querySelectorAll('.nos-play').forEach((b,i)=>b.onclick=()=>play(i));ui.querySelector('input').oninput=e=>{if(Number.isFinite(audio.duration))audio.currentTime=Number(e.target.value)};for(const ev of ['play','pause','ended','timeupdate','durationchange','loadedmetadata','seeked'])audio.addEventListener(ev,updatePlayer);

audio.addEventListener('error',()=>{if(!ui||mode<0)return;starting=false;ui.querySelector('.nos-status').textContent='Fonte sonora indisponível neste navegador.';const a=ui.querySelector('.nos-fallback');a.hidden=true;updatePlayer()});
title.innerHTML='<span class="nos-word-echo" aria-hidden="true">Nós</span><span class="nos-word-main">Nós</span>';reading.tabIndex=-1;lastY=scrollY;field.append(ui);page.classList.add('nos-study');updatePlayer();queue();if(!attempted[0])play(0,true)}
new MutationObserver(apply).observe(document.body,{attributes:true,attributeFilter:['data-page']});new MutationObserver(apply).observe(page,{attributes:true,attributeFilter:['hidden']});window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);document.querySelector('.skip')?.addEventListener('click',e=>{if(!active())return;e.preventDefault();reading.focus({preventScroll:true});const boundary=innerWidth<=800?field.getBoundingClientRect().bottom+8:document.querySelector('header').getBoundingClientRect().bottom+8;window.scrollTo(0,Math.max(0,reading.getBoundingClientRect().top+scrollY-boundary));queue()});window.addEventListener('pagehide',()=>{++serial;starting=false;audio?.pause()});apply();
})();