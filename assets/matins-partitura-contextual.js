/* Partitura contextual — approved Matins composition; historical variants retained.
   The four paths are authored visual gestures, not measured waveforms. */
(()=>{
 const mode=new URLSearchParams(location.search).get('estudo');
 if(mode&&mode!=='matins-partitura-contextual')return;
 const page=document.getElementById('matins'),field=page?.querySelector('.photo-flow-field'),article=page?.querySelector('article'),title=field?.querySelector('.title'),stage=field?.querySelector('.photo-flow-stage'),controls=field?.querySelector('.photo-flow-controls');
 if(!field||!article||!title||!stage||!controls)return;
 const frames=[...stage.querySelectorAll('.photo-flow-frame')],cues=[...article.querySelectorAll('.sound-cue')],profiles=window.DAD_MATINS_ACOUSTICS?.profiles;
 if(frames.length!==6||cues.length!==4||profiles?.length!==4)return;
 page.classList.add('matins-partitura');
 const first=document.createElement('span'),second=document.createElement('span');first.className='matins-constant';first.textContent='Tout Les';second.className='matins-variable';second.textContent='Matins';title.setAttribute('aria-label','Tout Les Matins');title.replaceChildren(first,document.createTextNode(' '),second);
 for(const m of page.querySelectorAll('.meta')){const d=document.createElement('span');d.className='matins-written';d.textContent='Lisboa · 14.08.2002 · 6:43h';m.append(d)}
 const tone=['#383634','#514334','#654b38','#405e71','#536d79','#795b35'],tracking=[-.045,-.025,.005,.038,.067,.095],weights=[680,625,570,520,465,430],lights=[.015,.045,.065,.12,.19,.24],glows=['#a9a48b','#caa06b','#e9b16b','#a0c3dd','#b6d5df','#eecb98'];
 const descriptions=['Vista noturna de Lisboa, luzes distantes e edifícios em silhueta','Janelas iluminadas de um edifício, em enquadramento panorâmico','Livro Love On The Left Bank ao lado de uma luz artificial','Cortina junto à janela e céu que clareia','Edifícios sob o céu azul da manhã','Nuvens iluminadas por tons quentes'];
 frames.forEach((b,i)=>{b.dataset.matinsPhoto=String(i+1);b.querySelector('img').alt=descriptions[i];b.setAttribute('aria-label','Ver fotografia '+(i+1)+' de 6: '+descriptions[i])});
 const phrases=['um ou outro ruído','o sol nunca mais vai nascer','está para acontecer','É dia'],colors=['#305b8c','#8c4f35','#326b66','#94651a'],romans=['I','II','III','IV'];
 const gestures=[
 ['M4 34 C15 34 18 27 30 28 C42 30 42 13 55 14 C66 15 68 38 80 34 C90 31 101 27 116 29 L116 30 C102 31 92 37 80 42 C65 47 60 25 54 23 C45 22 44 37 30 35 C18 33 12 36 4 34 Z','M4 34 Q27 39 47 32 T87 22 T116 29'],
 ['M4 29 C28 29 35 12 61 10 C81 9 94 27 116 30 C95 31 82 22 62 22 C41 22 27 33 4 29 Z','M4 34 C31 36 46 48 70 44 C91 41 100 33 116 30'],
 ['M4 46 C24 46 36 39 54 30 C71 21 81 15 116 10 C92 20 79 30 60 38 C39 47 23 49 4 46 Z','M4 42 C31 37 50 20 72 20 C89 20 104 14 116 10'],
 ['M4 33 C24 35 30 15 52 10 C73 5 95 22 116 31 C96 25 78 17 57 22 C36 27 24 40 4 33 Z M4 35 C26 36 36 40 55 45 C78 51 98 37 116 32 C96 43 77 58 54 54 C35 50 24 39 4 35 Z','M4 34 C43 37 79 26 116 31']];
 const score=document.createElement('div');score.className='matins-score-context';score.dataset.state='silent';score.setAttribute('role','group');score.setAttribute('aria-label','Escuta contextual');field.insertBefore(score,controls);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),observed=new WeakSet();let raf=0,phase=-1,near=-1,retained=-1,finished=-1,focused=-1;
 const buttons=gestures.map((paths,i)=>{const b=document.createElement('button');b.type='button';b.className='matins-gesture';b.hidden=true;b.style.setProperty('--gesture',colors[i]);b.title='Excerto '+romans[i]+' · '+profiles[i].duration.toFixed(1).replace('.',',')+' s';b.innerHTML='<svg viewBox="0 0 120 64" aria-hidden="true"><g class="ink"><path class="primary" d="'+paths[0]+'"/><path class="counterline" d="'+paths[1]+'"/></g></svg><span class="gesture-phrase"><span>'+phrases[i]+'</span><span class="gesture-icon" aria-hidden="true">▷</span></span>';b.addEventListener('click',()=>cues[i].click());b.addEventListener('focus',()=>{if(b.matches(':focus-visible')){focused=i;queue()}});b.addEventListener('blur',()=>{focused=-1;queue()});score.append(b);return b});
 function activePage(){return !page.hidden&&document.body.dataset.page==='matins'}
 function playerState(){const gi=typeof genericButton!=='undefined'?cues.indexOf(genericButton):-1,ii=typeof activeCue!=='undefined'?cues.indexOf(activeCue):-1;const g=typeof genericPlayer!=='undefined'?genericPlayer:null,p=typeof inlinePlayer!=='undefined'?inlinePlayer:null;return gi>=0&&g?{i:gi,p:g}:ii>=0&&p?{i:ii,p}: {i:-1,p:null}}
 function bind(p){if(!p||observed.has(p))return;observed.add(p);for(const e of ['play','playing','pause','timeupdate','ended','error','loadedmetadata','emptied','seeked'])p.addEventListener(e,()=>{const s=playerState();if((e==='ended'||e==='error')&&s.p===p){finished=s.i;retained=-1}queue()})}
 cues.forEach((b,i)=>{b.title='M. Marais · Improvisation sur les Folies d’Espagne · excerto '+(i+1);b.addEventListener('click',e=>{finished=-1;retained=i;const st=playerState();if(st.i===i&&st.p&&st.p.paused&&!st.p.ended&&!st.p.error&&st.p.currentTime>0){e.stopImmediatePropagation();st.p.play().then(()=>{b.textContent='Ⅱ';queue()}).catch(()=>queue())}queue()},true);});
 function readingLine(){return innerWidth<=800?Math.min(innerHeight*.82,Math.max(innerHeight*.55,field.getBoundingClientRect().bottom+42)):innerHeight*.48}
 function readingAnchor(){if(scrollY<=3)return -1;const line=readingLine(),low=innerWidth<=800?Math.max(0,field.getBoundingClientRect().bottom):0;let candidate=-1,dist=Infinity;for(let i=0;i<cues.length;i++){const r=cues[i].getBoundingClientRect(),d=Math.abs((r.top+r.bottom)/2-line);if(r.width>0&&r.height>0&&r.bottom>low&&r.top<innerHeight&&d<dist){candidate=i;dist=d}}if(scrollY+innerHeight>=document.documentElement.scrollHeight-5){const r=cues[3].getBoundingClientRect();if(r.top<innerHeight&&r.bottom>low)candidate=3}return candidate}
 function update(){raf=0;const s=playerState();bind(s.p);const playing=activePage()&&s.i>=0&&s.p&&!s.p.paused&&!s.p.ended&&!s.p.error?s.i:-1;
 cues.forEach((b,i)=>{const on=playing===i;b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',(on?'Pausar':'Escutar')+' excerto '+romans[i]+': '+phrases[i])});
 if(!activePage()||document.body.classList.contains('focus')||!field.getClientRects().length){score.dataset.state='silent';buttons.forEach(b=>b.hidden=true);page.style.setProperty('--matins-sound','0');page.style.setProperty('--matins-sound-open','0em');if(!activePage()){near=retained=focused=finished=-1}return}
 const photo=frames.findIndex(b=>b.classList.contains('is-current'));if(photo>=0&&photo!==phase){phase=photo;page.dataset.matinsPhase=String(photo+1);page.style.setProperty('--matins-tone',tone[photo]);page.style.setProperty('--matins-open',tracking[photo]+'em');page.style.setProperty('--matins-weight',weights[photo]);page.style.setProperty('--matins-light',lights[photo]);page.style.setProperty('--matins-glow',glows[photo])}
 const n=readingAnchor();if(n!==near){retained=-1;if(n!==finished)finished=-1;near=n}
 if(s.p?.ended||s.p?.error){finished=s.i;retained=-1}
 const idx=playing>=0?playing:focused>=0?focused:retained>=0?retained:near!==finished?near:-1;
 score.dataset.state=playing>=0?'playing':idx>=0?'near':'silent';
 buttons.forEach((b,i)=>{b.hidden=i!==idx;const on=playing===i;b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',(on?'Pausar':'Escutar')+' excerto '+romans[i]+': '+phrases[i]);b.querySelector('.gesture-icon').textContent=on?'Ⅱ':'▷'});
 let energy=0;if(playing>=0&&!reduced.matches&&Number.isFinite(s.p.duration)&&s.p.duration>0){const p=profiles[playing],f=Math.min(1,Math.max(0,s.p.currentTime/s.p.duration));energy=Math.min(1,Math.max(0,(p.bins[Math.min(63,Math.floor(f*64))]+55)/40))}
 page.style.setProperty('--matins-sound',String(energy));page.style.setProperty('--matins-sound-open',(energy*.032).toFixed(4)+'em');
 }
 function queue(){if(!raf)raf=requestAnimationFrame(update)}
 const watch=new MutationObserver(queue);frames.forEach(b=>watch.observe(b,{attributes:true,attributeFilter:['class']}));cues.forEach(b=>watch.observe(b,{childList:true}));watch.observe(page,{attributes:true,attributeFilter:['hidden']});watch.observe(document.body,{attributes:true,attributeFilter:['data-page','class']});if(typeof inlinePlayer!=='undefined')bind(inlinePlayer);for(const e of ['scroll','resize','hashchange','pageshow'])addEventListener(e,queue,{passive:true});reduced.addEventListener?.('change',queue);document.fonts?.ready.then(queue);queue();
})();
