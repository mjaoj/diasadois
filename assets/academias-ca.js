/* As Academias de Ginástica — Movimento, edição autorizada. */
(()=>{'use strict';
const page=document.getElementById('academias'),header=document.querySelector('body>header');if(!page)return;
const id="academias",hash="e73d47c249e1618253d05828d1ca48bf1ac7016deb47512f6d2ba76b7306c9f8",path="assets/aprovados/academias.html?v=e73d47c2";let active=null;
const eligible=()=>document.body.dataset.page===id&&!page.hidden&&!document.body.classList.contains('focus');
function release(){if(!active)return;active.abort.abort();active.root.remove();active=null;delete page.dataset.academiasSource;}
async function sync(){
 if(!eligible()){release();return;}if(active)return;
 const abort=new AbortController(),root=document.createElement('section'),frame=document.createElement('iframe'),state={root,abort};active=state;
 root.className='academias-motion-shell';frame.title='As Academias de Ginástica';frame.hidden=true;
 const status=document.createElement('p');status.className='academias-motion-status';status.textContent='Carregando…';root.append(status,frame);page.append(root);
 function measure(){root.style.setProperty('--gym-outer-head',(header?.getBoundingClientRect().height||0)+'px');}
 window.addEventListener('resize',measure,{signal:abort.signal});measure();
 try{
  const url=new URL(path,location.href);const res=await fetch(url,{signal:abort.signal});if(!res.ok)throw Error('HTML '+res.status);
  const bytes=await res.arrayBuffer();if(globalThis.crypto?.subtle){
   const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
   if(digest!==hash)throw Error('SHA-256 divergente');
  }
  if(!eligible()||active!==state)return;
  const doc=new DOMParser().parseFromString(new TextDecoder('utf-8',{fatal:true}).decode(bytes),'text/html'),base=doc.createElement('base');base.href=url.href;doc.head.prepend(base);
  const buttons=doc.querySelectorAll('button.aa');
  if(doc.querySelectorAll('article p[data-i]').length!==7||buttons.length!==2||!doc.querySelector('.gym svg'))throw Error('Composição incompleta');
  doc.querySelector('body>header')?.remove();
  for(const n of buttons)n.classList.add('dad-reading-toggle','dad-fragment-native');
  for(const n of doc.querySelectorAll('.meta'))n.dataset.dadMeta=id;
  for(const link of doc.querySelectorAll('a[href]')){const dest=new URL(link.href,url.href);if(dest.origin===location.origin&&dest.pathname.startsWith('/diasadois/'))link.target='_top';}
  const css=doc.createElement('style');css.textContent=':root,body{--h:0px!important}.dad-reading-toggle:not(.dad-fragment-native),article details{display:none!important}';doc.head.append(css);
  frame.addEventListener('load',()=>{if(active!==state||!eligible())return;const v=frame.contentDocument;if(!v?.querySelector('.gym svg'))return;page.dataset.academiasSource=hash;status.remove();frame.hidden=false;measure();window.DADIntegration?.cleanFrame(frame,id);frame.contentWindow.dispatchEvent(new frame.contentWindow.Event('resize'));},{once:true});
  frame.srcdoc='<!doctype html>'+doc.documentElement.outerHTML;
 }catch(err){if(abort.signal.aborted)return;status.textContent='Não foi possível carregar esta edição. Recarregue para tentar novamente.';console.error('Academias:',err);}
}
const o=new MutationObserver(sync);o.observe(document.body,{attributes:true,attributeFilter:['data-page','class']});o.observe(page,{attributes:true,attributeFilter:['hidden']});addEventListener('hashchange',sync);sync();
})();