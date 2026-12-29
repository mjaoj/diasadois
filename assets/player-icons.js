/* Text-only playback glyphs must never become platform emoji.
 * Preserve the approved text, audio element, existing events and accessible labels. */
(()=>{'use strict';
const state=new WeakMap(), styled=new WeakSet();
const styleText=`
[data-dad-player-glyph] {
 font-size:0!important;box-sizing:border-box!important;
 min-inline-size:var(--dad-glyph-min-w,0px);
 min-block-size:var(--dad-glyph-min-h,0px);
}
[data-dad-player-glyph]::after {
 content:"";display:block;position:absolute;left:50%;top:50%;
 width:calc(var(--dad-glyph-size,18px) * .77);height:calc(var(--dad-glyph-size,18px) * .77);
 transform:translate(-50%,-50%);background:currentColor;pointer-events:none;
}
[data-dad-player-glyph="play"]::after {clip-path:polygon(13% 0,100% 50%,13% 100%)}
[data-dad-player-glyph="pause"]::after {background:linear-gradient(90deg,currentColor 0 34%,transparent 34% 66%,currentColor 66% 100%);}
[data-dad-player-glyph="stop"]::after {width:calc(var(--dad-glyph-size,18px) * .65);height:calc(var(--dad-glyph-size,18px) * .65)}
`;
const shapes=new Map([['▶','play'],['⏵','play'],['⏸','pause'],['❚❚','pause'],['⏹','stop'],['■','stop']]);
function installStyle(root){
 const container=root.nodeType===11?root:(root.ownerDocument||root).head;
 if(!container||styled.has(container))return;
 const doc=container.ownerDocument||root;
 const st=doc.createElement('style');st.dataset.dadPlayerIcons='';st.textContent=styleText;container.append(st);styled.add(container);
}
function clear(el){const prior=state.get(el);if(!prior)return;el.removeAttribute('data-dad-player-glyph');
 for(const name of ['--dad-glyph-size','--dad-glyph-min-w','--dad-glyph-min-h'])el.style.removeProperty(name);
 if(prior.relative){if(prior.position)el.style.setProperty('position',prior.position,prior.priority);else el.style.removeProperty('position')}
 state.delete(el);
}
function apply(root,id){
 if(!root?.querySelectorAll)return;
 const dimitri=id==='p-8458747309726566818';
 for(const el of root.querySelectorAll(dimitri?'button,#cover .go b,[data-dad-player-glyph]':'button,[data-dad-player-glyph]')){
  const kind=shapes.get(el.textContent.trim().replace(/[\uFE0E\uFE0F]/g,''));
  const semantic=/\b(tocar|ouvir|parar|pausar|reproduzir|retomar|play|pause|stop|resume)\b/i.test((el.getAttribute('aria-label')||'')+' '+(el.title||''));
  const known=dimitri&&(el.matches('#cover .go b')||el.matches('button.pp'));
  if(!kind||el.children.length||!(semantic||known)){clear(el);continue}
  if(!state.has(el)){
   if(!el.getClientRects().length)continue;
   const win=el.ownerDocument.defaultView,cs=win.getComputedStyle(el);
   // Leave already-designed SVG/pseudo-element controls untouched.
   if(!['none','normal','""'].includes(win.getComputedStyle(el,'::after').content))continue;
   const rect=el.getBoundingClientRect();if(!rect.width||!rect.height)continue;
   state.set(el,{relative:cs.position==='static',position:el.style.getPropertyValue('position'),priority:el.style.getPropertyPriority('position')});
   el.style.setProperty('--dad-glyph-size',cs.fontSize);
   el.style.setProperty('--dad-glyph-min-w',Math.ceil(rect.width)+'px');
   el.style.setProperty('--dad-glyph-min-h',Math.ceil(rect.height)+'px');
   if(cs.position==='static')el.style.setProperty('position','relative');
  }
  installStyle(root);
  if(el.getAttribute('data-dad-player-glyph')!==kind)el.setAttribute('data-dad-player-glyph',kind);
 }
}
window.DADPlayerIcons={apply};
})();
