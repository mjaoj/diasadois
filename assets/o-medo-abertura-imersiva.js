(()=>{'use strict';
const id='p-6790962272696797424',html=document.documentElement, startHash='#'+id,frames=new WeakSet();
let queued=false;const narrow=matchMedia('(max-width: 800px)');
const onEntry=()=>location.hash===startHash&&!new URLSearchParams(location.search).has('estudo');
function reconcile(){
 queued=false;
 const body=document.body,active=body?.dataset.page===id&&!body.classList.contains('focus')&&onEntry();
 const iframe=active&&document.querySelector('#dad-lote09-'+id+' iframe');let inner=0,film=false;
 if(iframe){try{const w=iframe.contentWindow,doc=iframe.contentDocument;inner=Math.max(w.scrollY||0,doc.scrollingElement?.scrollTop||0);const overlay=doc?.getElementById('film');film=Boolean(overlay?.classList.contains('on'));if(overlay&&!frames.has(overlay)){frames.add(overlay);w.addEventListener('scroll',queue,{passive:true,capture:true});new w.MutationObserver(queue).observe(overlay,{attributes:true,attributeFilter:['class']});}}catch{}}
 const atTop=active&&Math.max(window.scrollY||0,document.scrollingElement?.scrollTop||0,inner)<3;
 const mobileFilm=Boolean(active&&film&&narrow.matches);
 const changed=atTop!==html.classList.contains('dad-medo-at-top')||mobileFilm!==html.classList.contains('dad-medo-mobile-film');
 html.classList.toggle('dad-medo-at-top',atTop);html.classList.toggle('dad-medo-mobile-film',mobileFilm);
 if(changed)dispatchEvent(new Event('resize'));
}
function queue(){if(!queued){queued=true;requestAnimationFrame(reconcile)}}
narrow.addEventListener('change',queue);addEventListener('scroll',queue,{passive:true,capture:true});addEventListener('hashchange',queue);document.addEventListener('load',e=>{if(e.target?.tagName==='IFRAME')queue()},true);
const body=document.body;new MutationObserver(queue).observe(body,{attributes:true,attributeFilter:['data-page','class']});queue();
})();
