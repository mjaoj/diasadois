// Lote 01: ensaio integrado sem ativação/publicação. Mídia autêntica, sem substitutos.
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdtemp,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {resolve,extname,sep} from 'node:path';
import {createHash} from 'node:crypto';
const base=resolve('.');
const entries=[
['p-5713692733865415110','dad-festa'],
['p-8192549122197207186','dad-venha'],
['p-3885308368987332380','dad-anonas'],
['p-1952829215101036996','dad-nao-sou-eu'],
['p-5928207239501075227','dad-silence-estudo03'],
['p-2743500895237122204','dad-primeiras-impressoes-port'],
['p-8329847561649905661','dad-ultimas-impressoes-port'],
['p-990727968734429900','dad-janela-port'],
['p-1276500696245752926','dad-doentes']
];
const staged=['silence-estudo03','primeiras-impressoes-port','ultimas-impressoes-port','janela-port'];
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.mp3':'audio/mpeg','.svg':'image/svg+xml','.json':'application/json'};
const server=createServer(async(req,res)=>{try{
 let p=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(p==='/')p='/index.html';
 const file=resolve(base,'.'+p);if(!file.startsWith(base+sep)){res.writeHead(403);res.end();return}
 let b=await readFile(file);
 if(p==='/index.html'){let html=b.toString().replace('</head>','<link rel="stylesheet" href="assets/silence-estudo03.css"><link rel="stylesheet" href="assets/lote-01-ports.css"></head>').replace('</body>',staged.map(n=>'<script src="assets/'+n+'.js"></script>').join('')+'</body>');b=Buffer.from(html)}
 res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream','Content-Length':b.length});res.end(b)
 }catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+'/';





import {spawn,execFileSync} from 'node:child_process';
import {stat} from 'node:fs/promises';
const dir=await mkdtemp(resolve(tmpdir(),'dad-orca-')), debug=resolve(dir,'orca.log');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const report={reader:'Orca',scope:'Actual Orca process, keyboard interaction and speech debug evidence, not VoiceOver',tests:[],issues:[]};
let context,orca,wm;
try{
 execFileSync('gsettings',['set','org.gnome.desktop.interface','toolkit-accessibility','true']);
 wm=spawn('openbox',[],{stdio:'ignore'});await sleep(1000);
 execFileSync('pulseaudio',['--start','--exit-idle-time=-1']);
 execFileSync('pactl',['load-module','module-null-sink','sink_name=orca_audit']);
 execFileSync('pactl',['set-default-sink','orca_audit']);
 execFileSync('speech-dispatcher',['--spawn']);
 execFileSync('timeout',['15','spd-say','-w','Teste de saída de voz']);
 report.speechDispatcherProbe='completed';
 context=await chromium.launchPersistentContext(resolve(dir,'profile'),{headless:false,viewport:null,args:['--force-renderer-accessibility','--window-size=1440,900','--autoplay-policy=user-gesture-required']});
 const page=context.pages()[0]||await context.newPage();
 await page.goto(url+'#'+entries[0][0]);await page.locator('#'+entries[0][1]).waitFor({state:'visible'});
 orca=spawn('script',['-qefc','orca --replace --debug-file=/dev/tty','/dev/null'],{stdio:['ignore','pipe','pipe'],env:{...process.env,NO_AT_BRIDGE:'0',PYTHONUNBUFFERED:'1'}});
 let stderr='',speechLog='';orca.stderr.on('data',b=>{stderr+=String(b)});orca.stdout.setEncoding('utf8');orca.stdout.on('data',b=>{speechLog+=b});
 for(let i=0;i<40;i++){if(speechLog.includes('SPEECH'))break;await sleep(500)}
 if(orca.exitCode!==null)throw Error('Orca exited '+orca.exitCode+': '+stderr.slice(-1500));
 const names=['A Alegria de Poder Aproveitar Uma Festa','Venha Me Buscar','Um Forte Sabor de Anonas Frescas','Não Sou Eu','Silence','Primeiras Impressões','Últimas Impressões','Janela','Doentes'];
 const read=async()=>speechLog;
 const key=k=>execFileSync('xdotool',['key','--clearmodifiers',k]);
 const norm=s=>s.normalize('NFC').toLocaleLowerCase('pt').replace(/\s+/g,' ');
 // Match actual spoken text, not speech-generation metadata. Account for log buffering.
 const utterances=s=>Array.from(s.replace(/\r/g,'').matchAll(/SPEECH OUTPUT:\s*'([\s\S]*?)'\s*\{'established'/g),m=>m[1]);
 async function awaitSpeech(offset,expected,timeout=8000){
  const deadline=Date.now()+timeout;let spoken=[];
  do{spoken=utterances((await read()).slice(offset));if(spoken.some(x=>norm(x).includes(norm(expected))))return{announced:true,spoken:spoken.slice(-12)};await sleep(250)}while(Date.now()<deadline);
  return{announced:false,spoken:spoken.slice(-12)};
 }
 for(let i=0;i<entries.length;i++){
  const [id,root]=entries[i],t={id,root};try{
   await page.goto(url+'?orcaaudit='+i+'#'+id);await page.locator('#'+root).waitFor({state:'visible',timeout:10000});await page.bringToFront();await sleep(1800);
   const windows=execFileSync('xdotool',['search','--onlyvisible','--class','chromium'],{encoding:'utf8'}).trim().split('\n');
   const top=windows.find(w=>execFileSync('xdotool',['getwindowname',w],{encoding:'utf8'}).includes('dias a dois'))||windows.at(-1);execFileSync('xdotool',['windowactivate','--sync',top]);await sleep(1200);t.documentFocused=await page.evaluate(()=>document.hasFocus());
   const loc=page.locator('#'+root),heading=loc.locator('h1').first();
   const start=(await read()).length;
   await heading.evaluate(h=>{h.setAttribute('tabindex','-1');h.focus()});
   const title=await awaitSpeech(start,names[i]);t.titleHeard=title.announced;t.headingSpeech=title.spoken;
   const controls=[];
   for(const dir of ['-1','1']){
    const b=loc.locator('button[data-step="'+dir+'"]');const offset=(await read()).length;await b.focus();const expected=dir==='-1'?'Publicação anterior':'Próxima publicação';
    const spoken=await awaitSpeech(offset,expected);controls.push({expected,...spoken});
   }
   t.controls=controls;t.passed=t.documentFocused&&t.titleHeard&&controls.every(x=>x.announced);
  }catch(e){t.error=String(e).slice(0,1000);t.passed=false}
  report.tests.push(t);if(!t.passed)report.issues.push(id);console.log(JSON.stringify(t));
 }
 report.orcaAlive=orca.exitCode===null;report.diagnostic=stderr.slice(-1000);
 if(report.issues.length)report.logTail=(await read()).slice(-4000);
}catch(e){report.error=String(e);try{report.logTail=(await readFile(debug,'utf8')).slice(-4000)}catch{}}
finally{orca?.kill();wm?.kill();await context?.close();server.close();await rm(dir,{recursive:true,force:true})}
console.log('REPORT '+JSON.stringify(report));
if(report.error||report.issues.length||report.tests.length!==9||!report.orcaAlive)process.exitCode=1;
