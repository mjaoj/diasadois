const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('assets/site.js','utf8'),initial=src.slice(0,src.indexOf('\n\nconst data=')),fns=src.slice(src.indexOf('let genericPlayer='),src.indexOf('// Editorial link reconciliation'));
let blocked=false,created=[],microtasks=[];
class MockAudio {constructor(){created.push(this);this.paused=true;this.ended=false;this.currentTime=0;this.src=''}play(){if(blocked)return Promise.reject(Object.assign(new Error(),{name:'NotAllowedError'}));this.paused=false;return Promise.resolve()}pause(){this.paused=true}removeAttribute(n){if(n==='src')this.src=''}load(){}}
const ctx={window:{},Audio:MockAudio,console,document:{body:{dataset:{page:'demo'}},querySelector:()=>null},queueMicrotask:fn=>microtasks.push(fn)};
vm.createContext(ctx);
for(const f of ['data/media-local.js','data/media-reconciled.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
vm.runInContext(initial+'\nconst inlinePlayer=new Audio();let activeCue=null;\n'+fns+'\nthis.api={archivedTracks,playSource,stopGeneric,requestGenericAutoplay,getPlayer:()=>genericPlayer};',ctx);
const {archivedTracks,playSource,stopGeneric,requestGenericAutoplay,getPlayer}=ctx.api;
const rows=JSON.parse(fs.readFileSync('audit/inventory.json')).publications.flatMap(p=>p.originalAudio||[]);let hits=0;for(const r of rows){const tracks=archivedTracks(r.original);assert(tracks.length,r.original);assert(tracks.every(x=>/^media\/local\/audio\/[a-f0-9]{64}\.mp3$/i.test(x.path)));hits++}
const btn=()=>({textContent:'▷',dataset:{},parentElement:{querySelector:()=>null}});const status=()=>({hidden:true,textContent:'',replaceChildren(){this.textContent=''}});
(async()=>{const first=rows[0].original,b=btn(),s=status();playSource(first,b,s,true);await Promise.resolve();assert.equal(b.textContent,'Ⅱ');const one=getPlayer();one.currentTime=9;playSource(first,b,s);assert(one.paused);playSource(first,b,s);await Promise.resolve();assert.equal(one.currentTime,9);assert(!one.paused);
const b2=btn(),s2=status();playSource(rows[1].original,b2,s2);await Promise.resolve();assert(one.paused);assert.equal(one.src,'');assert.notEqual(getPlayer(),one);
stopGeneric();assert.equal(getPlayer(),null);
blocked=true;const b3=btn(),s3=status();playSource(first,b3,s3,true);await Promise.resolve();await Promise.resolve();assert.equal(s3.textContent,'Toque para ouvir.');assert(getPlayer().paused);blocked=false;playSource(first,b3,s3);await Promise.resolve();assert.equal(b3.textContent,'Ⅱ');
stopGeneric();const missing=status(),b4=btn();playSource('https://example.com/unmapped.mp3',b4,missing);assert.equal(getPlayer(),null);assert.equal(missing.textContent,'Áudio indisponível no acervo.');
const sequence='https://rapidshare.com/files/156821257/UQT2008_Marcelo_Camelo_-_Sou.rar';const seq=archivedTracks(sequence);assert(seq.length>1);playSource(sequence,b4,missing);await Promise.resolve();const player=getPlayer();assert.equal(player.src,seq[0].path);player.onended();assert.equal(player.src,seq[1].path);stopGeneric();assert(player.paused);
const bb=btn(),ss=status();bb.dataset.dadAudio=first;bb.nextElementSibling=ss;ss.classList={contains:x=>x==='cue-status'};ctx.document.querySelector=()=>bb;requestGenericAutoplay('demo',false);microtasks.shift()();assert(getPlayer());stopGeneric();requestGenericAutoplay('demo',false);ctx.document.body.dataset.page='away';microtasks.shift()();assert.equal(getPlayer(),null);
console.log(hits+'/'+rows.length+' inventory references; local-only, pause/resume, exclusive generic player, navigation, blocked autoplay, missing source, sequence, stale route: PASS (test double)');})().catch(e=>{console.error(e);process.exit(1)});
