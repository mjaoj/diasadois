/* Entre a noite e o dia — isolated experiment; original media and reading engine preserved. */
(()=>{
 if(new URLSearchParams(location.search).get('estudo')!=='matins-noite-dia')return;
 const page=document.getElementById('matins'),field=page?.querySelector('.photo-flow-field'),article=page?.querySelector('article'),title=field?.querySelector('.title'),stage=field?.querySelector('.photo-flow-stage'),controls=field?.querySelector('.photo-flow-controls');
 if(!field||!article||!title||!stage||!controls)return;
 const frames=[...stage.querySelectorAll('.photo-flow-frame')],cues=[...article.querySelectorAll('.sound-cue')];
 if(frames.length!==6||cues.length!==4)return;
 page.classList.add('matins-study-c');
 // Preserve the title's accessible wording, changing only its visual segmentation.
 const first=document.createElement('span'),second=document.createElement('span');
 first.textContent='Tout Les';second.textContent='Matins';second.className='matins-title-light';
 title.setAttribute('aria-label','Tout Les Matins');title.replaceChildren(first,document.createTextNode(' '),second);
 for(const meta of page.querySelectorAll('.meta')){const date=document.createElement('span');date.className='matins-written';date.textContent='Lisboa · 14.08.2002 · 6:43h';meta.append(date)}
 const colors=['#62563B','#806439','#895837','#476574','#466879','#795B3B'];
 const spacing=[-.055,-.052,-.045,-.041,-.035,-.03];
 const descriptions=['Cidade à noite, com luzes urbanas ao longe','Janelas iluminadas de um edifício','Livro Love On The Left Bank junto a uma luz artificial','Janela e cortina diante do céu que clareia','Edifícios sob o céu azulado da manhã','Nuvens iluminadas por tons quentes'];
 frames.forEach((b,i)=>{b.dataset.matinsPhoto=String(i+1);b.querySelector('img').alt=descriptions[i];b.setAttribute('aria-label','Ver fotografia '+(i+1)+' de 6: '+descriptions[i])});
 const phrases=['um ou outro ruído','o sol nunca mais vai nascer','está para acontecer','É dia'],durations=[20.67,13.61,12.97,12.96];
 const score=document.createElement('div');score.className='matins-score';
 const credit=document.createElement('span');credit.className='matins-score-credit';credit.textContent='Marin Marais · Folies d’Espagne';
 const track=document.createElement('div');track.className='matins-score-track';track.setAttribute('aria-hidden','true');
 const segments=durations.map((d,i)=>{const b=document.createElement('span');b.className='matins-score-part';b.style.flexGrow=String(d);b.style.setProperty('--played','0%');b.title=phrases[i]+' · '+d.toFixed(2)+' s';track.append(b);return b});
 score.append(credit,track);field.append(score);
 const media=typeof inlinePlayer!=='undefined'?inlinePlayer:null;
 cues.forEach((b,i)=>{b.dataset.matinsCue=String(i+1);b.setAttribute('aria-pressed','false');b.setAttribute('aria-label','Escutar excerto '+(i+1)+': '+phrases[i]);b.title='Marin Marais · excerto '+(i+1)+' · '+durations[i].toFixed(2).replace('.',',')+' s'});
 let photo=-1,raf=0;
 function updateAudio(){
  const playing=typeof activeCue!=='undefined'?cues.indexOf(activeCue):-1;
  const active=playing>=0&&media&&!media.paused&&!media.ended&&!media.error;
  cues.forEach((b,i)=>{const on=active&&playing===i;b.setAttribute('aria-pressed',String(Boolean(on)));b.setAttribute('aria-label',(on?'Pausar':'Escutar')+' excerto '+(i+1)+': '+phrases[i]);b.classList.toggle('matins-playing',Boolean(on))});
  const line=innerWidth<=800?Math.min(innerHeight*.78,Math.max(field.getBoundingClientRect().bottom+32,innerHeight*.48)):innerHeight*.48;
  let reading=-1;for(let i=0;i<cues.length;i++)if(cues[i].getBoundingClientRect().top<=line)reading=i;
  segments.forEach((b,i)=>{b.classList.toggle('is-near',i===reading);b.classList.toggle('is-playing',active&&i===playing);b.style.setProperty('--played',i===playing&&media&&Number.isFinite(media.duration)&&media.duration>0?Math.max(0,Math.min(100,100*media.currentTime/media.duration))+'%':'0%')});
 }
 function update(){raf=0;if(page.hidden||document.body.dataset.page!=='matins')return;
  const i=frames.findIndex(b=>b.classList.contains('is-current'));
  if(i>=0&&i!==photo){photo=i;page.dataset.matinsPhase=String(i+1);page.style.setProperty('--matins-tone',colors[i]);page.style.setProperty('--matins-spacing',spacing[i]+'em')}
  updateAudio();
 }
 function queue(){if(!raf)raf=requestAnimationFrame(update)}
 const watch=new MutationObserver(queue);frames.forEach(b=>watch.observe(b,{attributes:true,attributeFilter:['class']}));
 watch.observe(page,{attributes:true,attributeFilter:['hidden']});watch.observe(document.body,{attributes:true,attributeFilter:['data-page','class']});
 cues.forEach(b=>watch.observe(b,{childList:true})); // Existing player remains responsible for playback.
 if(media)for(const e of ['play','playing','pause','ended','error','timeupdate','loadedmetadata','emptied'])media.addEventListener(e,queue);
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);addEventListener('hashchange',queue);queue();
})();