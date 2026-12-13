/* Voz e interrupção — approved composition. Previous version: ?estudo=letter-anterior. */
(()=>{
 if(new URLSearchParams(location.search).get('estudo')==='letter-anterior')return;
 const page=document.getElementById('letter'),field=page?.querySelector('.field'),article=page?.querySelector('article'),title=field?.querySelector('.title');
 if(!page||!field||!article||!title)return;
 const ps=[...article.querySelectorAll(':scope > p')],words=[...title.querySelectorAll('span')];
 if(ps.length!==16||words.length!==3)return;
 page.classList.add('letter-study-voice');
 // Both dates are documentary; preserve the closing timestamp verbatim.
 for(const meta of page.querySelectorAll('.meta')){const d=document.createElement('span');d.className='letter-written';d.textContent='Escrita em 24.08.2002 · 10:29h';meta.append(d)}
 // Anchor each channel to the original expression, including implicit consecutive channels.
 const phrases=['No canal 1','No canal dois','No canal 3','No canal 4','ocupa o canal 5','no canal 6','do canal 7','no canal 8','do canal 9','Canal 10:','BBC de novo.','no canal 12','Canal Galícia, treze','BBC Prime no canal seguinte','no canal 15','canal dezesseis','canal 17','canal 18','no 19','CNBC next','canal 21','no canal 22','no 23'];
 const channelAnchors=[];
 const walker=document.createTreeWalker(ps[5],NodeFilter.SHOW_TEXT);const textNodes=[];while(walker.nextNode())textNodes.push(walker.currentNode);
 const whole=textNodes.map(n=>n.data).join('');let from=0;
 for(const [i,phrase] of phrases.entries()){const at=whole.indexOf(phrase,from);if(at<0)continue;from=at+phrase.length;let off=0;for(const n of textNodes){if(at<off+n.length){const range=document.createRange();range.setStart(n,at-off);range.setEnd(n,Math.min(n.length,at-off+1));channelAnchors.push({n:i+1,range});break}off+=n.length}}

 const notation=document.createElement('div');notation.className='letter-notation';notation.setAttribute('aria-hidden','true');
 const mark=document.createElement('span');mark.className='letter-mark';
 const echo=document.createElement('span');echo.className='letter-echo';
 const rule=document.createElement('span');rule.className='letter-rule';
 notation.append(mark,echo,rule);field.append(notation);
 const anchors=[0,2,3,5,6,8,10,13,15];
 // Offsets (percent of title line width), scale, spacing in em, graphic mark, echo, accent strength.
 const states=[
  {x:[0,7,2],s:[1,1,1],l:[-.045,-.045,-.045],mark:'…',echo:'',a:.15},
  {x:[0,13,0],s:[1,.93,1],l:[-.045,-.025,-.04],mark:'?',echo:'?',a:.35},
  {x:[0,0,0],s:[1,1,1],l:[-.045,-.045,-.045],mark:'…',echo:'',a:.08},
  {x:[2,15,4],s:[.96,.9,.97],l:[-.02,-.018,-.02],mark:'01',echo:'23',a:.8},
  {x:[0,9,1],s:[1,.95,1],l:[-.04,-.04,-.04],mark:'/',echo:'?',a:.38},
  {x:[0,3,0],s:[1,1,1],l:[-.045,-.045,-.045],mark:'?',echo:'',a:.19},
  {x:[4,0,9],s:[.96,1,.94],l:[-.04,-.045,-.03],mark:'10:00',echo:'/',a:.55},
  {x:[0,8,0],s:[1,.94,1],l:[-.045,-.035,-.045],mark:'?',echo:'…',a:.35},
  {x:[0,0,0],s:[1,1,1],l:[-.045,-.045,-.045],mark:'',echo:'',a:0}
 ];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const mix=(x,y,t)=>x+(y-x)*t;let raf=0,last=-1;
 function show(i,t){
  const a=states[i],b=states[Math.min(i+1,states.length-1)],v=reduced.matches?0:t;
  words.forEach((w,k)=>{const x=mix(a.x[k],b.x[k],v),scale=mix(a.s[k],b.s[k],v);w.style.letterSpacing=mix(a.l[k],b.l[k],v)+'em';const limit=Math.max(0,title.clientWidth-w.scrollWidth*scale);const shift=Math.min(w.offsetWidth*x/100,limit);w.style.transform='translateX('+shift+'px) scaleX('+scale+')'});
  notation.style.setProperty('--accent-strength',mix(a.a,b.a,v));
  if(last!==i){last=i;mark.textContent=a.mark;echo.textContent=a.echo;page.dataset.voicePhase=String(i+1)}
  // Channel numbers follow actual text positions rather than proportional guesses.
  if(i===3){const line=innerWidth<=800?Math.min(innerHeight*.82,field.getBoundingClientRect().bottom+innerHeight*.13):innerHeight*.46;let n=1;for(const a of channelAnchors){if(a.range.getBoundingClientRect().top<=line)n=a.n;else break}mark.textContent=reduced.matches?'01–23':String(n).padStart(2,'0');echo.textContent=reduced.matches?'':'23'}
 }
 function update(){raf=0;if(page.hidden||document.body.dataset.page!=='letter'||document.body.classList.contains('focus'))return;
  const line=innerWidth<=800?Math.min(innerHeight*.82,field.getBoundingClientRect().bottom+innerHeight*.13):innerHeight*.46;
  let i=0;for(let k=1;k<anchors.length;k++)if(ps[anchors[k]].getBoundingClientRect().top<=line)i=k;
  if(scrollY<4)i=0;else if(document.documentElement.scrollHeight-innerHeight-scrollY<8&&ps[15].getBoundingClientRect().top<innerHeight*.92)i=8;
  let t=0;if(i<anchors.length-1&&scrollY>=4){const y=ps[anchors[i]].getBoundingClientRect().top,z=ps[anchors[i+1]].getBoundingClientRect().top;const progress=Math.max(0,Math.min(1,(line-y)/Math.max(1,z-y)));t=Math.max(0,(progress-.58)/.42);t=t*t*(3-2*t)}
  show(i,t);
 }
 function queue(){if(!raf)raf=requestAnimationFrame(update)}
 show(0,0);queue();addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);addEventListener('hashchange',queue);addEventListener('popstate',queue);
 reduced.addEventListener?.('change',queue);
 new MutationObserver(queue).observe(document.body,{attributes:true,attributeFilter:['data-page','class']});
 new MutationObserver(queue).observe(page,{attributes:true,attributeFilter:['hidden']});
 document.fonts?.ready.then(queue);
})();