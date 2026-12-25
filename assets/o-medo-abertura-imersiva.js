(()=>{'use strict';
const id='p-6790962272696797424',html=document.documentElement, startHash='#'+id,frames=new WeakSet();
let queued=false;
const onEntry=()=>location.hash===startHash&&!new URLSearchParams(location.search).has('estudo');
function reconcile(){
 queued=false;
 const body=document.body,active=body?.dataset.page===id&&!body.classList.contains('focus')&&onEntry();
 const iframe=active&&document.querySelector('#dad-lote09-'+id+' iframe');let inner=0;
 if(iframe){try{const w=iframe.contentWindow,doc=iframe.contentDocument;inner=Math.max(w.scrollY||0,doc.scrollingElement?.scrollTop||0);if(doc&&!frames.has(doc)){frames.add(doc);w.addEventListener('scroll',queue,{passive:true,capture:true});}}catch{}}
 const atTop=active&&Math.max(window.scrollY||0,document.scrollingElement?.scrollTop||0,inner)<3;
 const was=html.classList.contains('dad-medo-at-top');
 if(atTop!==was){html.classList.toggle('dad-medo-at-top',atTop);dispatchEvent(new Event('resize'));}
}
function queue(){if(!queued){queued=true;requestAnimationFrame(reconcile)}}
addEventListener('scroll',queue,{passive:true,capture:true});addEventListener('hashchange',queue);document.addEventListener('load',e=>{if(e.target?.tagName==='IFRAME')queue()},true);
const body=document.body;new MutationObserver(queue).observe(body,{attributes:true,attributeFilter:['data-page','class']});queue();
})();
