/* Luz, escuta e silêncio — opt-in; original body, files and audio player unchanged. */
(()=>{
 if(new URLSearchParams(location.search).get('estudo')!=='matins-luz-escuta-silencio')return;
 const page=document.getElementById('matins'),field=page?.querySelector('.photo-flow-field'),article=page?.querySelector('article'),title=field?.querySelector('.title'),stage=field?.querySelector('.photo-flow-stage'),controls=field?.querySelector('.photo-flow-controls');
 if(!field||!article||!title||!stage||!controls)return;
 const frames=[...stage.querySelectorAll('.photo-flow-frame')],cues=[...article.querySelectorAll('.sound-cue')],profiles=window.DAD_MATINS_ACOUSTICS?.profiles;
 if(frames.length!==6||cues.length!==4||profiles?.length!==4)return;
 page.classList.add('matins-light-study');
 const first=document.createElement('span'),second=document.createElement('span');
 first.className='matins-constant';first.textContent='Tout Les';second.className='matins-variable';second.textContent='Matins';
 title.setAttribute('aria-label','Tout Les Matins');title.replaceChildren(first,document.createTextNode(' '),second);
 for(const m of page.querySelectorAll('.meta')){const d=document.createElement('span');d.className='matins-written';d.textContent='Lisboa · 14.08.2002 · 6:43h';m.append(d)}
 // Distinct luminosity of the title and diffuse light in the photographic field only.
 const tones=['#383634','#514334','#654b38','#405e71','#536d79','#795b35'];
 const tracking=[-.045,-.025,.005,.038,.067,.095],weights=[680,625,570,520,465,430],lights=[.015,.045,.065,.12,.19,.24],glows=['#a9a48b','#caa06b','#e9b16b','#a0c3dd','#b6d5df','#eecb98'];
 const descriptions=['Vista noturna de Lisboa, luzes distantes e edifícios em silhueta','Janelas iluminadas de um edifício, em enquadramento panorâmico','Livro Love On The Left Bank ao lado de uma luz artificial','Cortina junto à janela e céu que clareia','Edifícios sob o céu azul da manhã','Nuvens iluminadas por tons quentes'];
 frames.forEach((b,i)=>{b.dataset.matinsPhoto=String(i+1);b.querySelector('img').alt=descriptions[i];b.setAttribute('aria-label','Ver fotografia '+(i+1)+' de 6: '+descriptions[i])});
 const phrases=['um ou outro ruído','o sol nunca mais vai nascer','está para acontecer','É dia'];
 const svgNS='http://www.w3.org/2000/svg',score=document.createElement('div');score.className='matins-acoustic';score.setAttribute('aria-hidden','true');score.dataset.state='silent';
 const svg=document.createElementNS(svgNS,'svg');svg.setAttribute('viewBox','0 0 600 64');svg.setAttribute('preserveAspectRatio','none');
 const path=document.createElementNS(svgNS,'path');svg.append(path);score.append(svg);field.insertBefore(score,controls);
 // One measured envelope at a time, shared dBFS scale. No invented sound, no autoplay.
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)), level=db=>clamp((db+55)/40,0,1);
 const maxDuration=Math.max(...profiles.map(p=>p.duration));
 function envelope(i){const p=profiles[i],w=590*p.duration/maxDuration,n=p.bins.length;const top=p.bins.map((v,j)=>[5+w*j/(n-1),32-30*level(v)]),bottom=top.slice().reverse().map(([x,y])=>[x,64-y]);return 'M '+top.concat(bottom).map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join(' L ')+' Z'}
 const shapes=profiles.map((_,i)=>envelope(i));
 const media=typeof inlinePlayer!=='undefined'?inlinePlayer:null;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 cues.forEach((b,i)=>{b.setAttribute('aria-pressed','false');b.setAttribute('aria-label','Escutar excerto '+(i+1)+': '+phrases[i]);b.title='M. Marais · Improvisation sur les Folies d’Espagne · excerto '+(i+1)});
 let raf=0,phase=-1,near=-1,lastFinished=-1,previousPlaying=-1,shown=-2;
 function activePage(){return !page.hidden&&document.body.dataset.page==='matins'}
 function visible(){return activePage()&&!document.body.classList.contains('focus')&&field.getClientRects().length>0}
 function readingAnchor(){
  if(window.scrollY<=3)return -1; // No last cue at initialization or top.
  const line=innerWidth<=800?Math.min(innerHeight*.78,Math.max(field.getBoundingClientRect().bottom+32,innerHeight*.48)):innerHeight*.48;
  let candidate=-1;
  for(let i=0;i<cues.length;i++){const r=cues[i].getBoundingClientRect();if(r.width>0&&r.height>0&&r.top<=line&&r.bottom>=Math.max(0,line-100))candidate=i}
  return candidate;
 }
 function update(){
  raf=0;
  const selected=typeof activeCue!=='undefined'?cues.indexOf(activeCue):-1;
  const playing=activePage()&&selected>=0&&media&&!media.paused&&!media.ended&&!media.error?selected:-1;
  cues.forEach((b,i)=>{const on=playing===i;b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',(on?'Pausar':'Escutar')+' excerto '+(i+1)+': '+phrases[i])});
  if(!visible()){score.dataset.state='silent';page.style.setProperty('--matins-sound','0');page.style.setProperty('--matins-sound-open','0em');return}
  const photo=frames.findIndex(b=>b.classList.contains('is-current'));
  if(photo>=0&&photo!==phase){phase=photo;page.dataset.matinsPhase=String(photo+1);page.style.setProperty('--matins-tone',tones[photo]);page.style.setProperty('--matins-open',tracking[photo]+'em');page.style.setProperty('--matins-weight',weights[photo]);page.style.setProperty('--matins-light',lights[photo]);page.style.setProperty('--matins-glow',glows[photo])}
  if(previousPlaying>=0&&playing!==previousPlaying)lastFinished=previousPlaying;
  previousPlaying=playing;
  const nextNear=readingAnchor();
  if(nextNear!==near){near=nextNear;if(near!==lastFinished)lastFinished=-1}
  const active=playing>=0?playing:near>=0&&near!==lastFinished?near:-1;
  if(active!==shown){shown=active;path.setAttribute('d',active>=0?shapes[active]:'')}
  score.dataset.state=playing>=0?'playing':active>=0?'near':'silent';
  let energy=0;
  if(playing>=0&&!reduced.matches&&Number.isFinite(media.duration)&&media.duration>0){const p=profiles[playing],f=clamp(media.currentTime/media.duration,0,1)*(p.bins.length-1),j=Math.floor(f),k=Math.min(j+1,p.bins.length-1);energy=level(p.bins[j]+(p.bins[k]-p.bins[j])*(f-j))}
  page.style.setProperty('--matins-sound',String(energy));page.style.setProperty('--matins-sound-open',(energy*.032).toFixed(4)+'em');

 }
 function queue(){if(!raf)raf=requestAnimationFrame(update)}
 const watch=new MutationObserver(queue);
 for(const b of frames)watch.observe(b,{attributes:true,attributeFilter:['class']});
 watch.observe(page,{attributes:true,attributeFilter:['hidden']});watch.observe(document.body,{attributes:true,attributeFilter:['data-page','class']});
 if(media)for(const e of ['play','playing','pause','ended','error','timeupdate','loadedmetadata','emptied','seeked'])media.addEventListener(e,queue);
 for(const e of ['scroll','resize','hashchange','pageshow'])addEventListener(e,queue,{passive:true});
 reduced.addEventListener?.('change',queue);document.fonts?.ready.then(queue);queue();
})();
