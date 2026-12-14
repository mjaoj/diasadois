"""Isolated browser audit of A Linguagem Esquecida on the complete site."""
import io,json,shutil,threading,urllib.request,wave
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
from pathlib import Path
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*_):pass
server=ThreadingHTTPServer(("127.0.0.1",0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f"http://127.0.0.1:{server.server_port}/"
route="p-5515196175712266752"
results=[]
def check(name,ok,details=None):
    results.append(dict(test=name,passed=bool(ok),details=details))
    print(json.dumps(results[-1],ensure_ascii=False),flush=True)
def load(page):
    page.goto(base+"#"+route,wait_until="load",timeout=90000)
    page.locator("#generic.limiar-composition").wait_for(timeout=12000)
    page.wait_for_timeout(200)
def block(r):
    if r.request.url.startswith(base) or r.request.url.startswith("data:"):r.continue_()
    else:r.abort()
def goto_state(page,phase,selector):
    if selector is None:
        page.evaluate("scrollTo(0,0)")
        page.wait_for_timeout(150)
        return
    for _ in range(4):
        page.evaluate("""sel=>{const g=document.querySelector('#generic'),f=g.querySelector('.field').getBoundingClientRect(),line=innerWidth<=800?Math.min(innerHeight*.78,Math.max(f.bottom+32,innerHeight*.48)):innerHeight*.48;const a=g.querySelector(sel);scrollTo(0,Math.max(0,scrollY+a.getBoundingClientRect().top-line+8))}""",selector)
        page.wait_for_timeout(180)
        if page.locator("#generic .field").get_attribute("data-limiar-phase")==phase:return
def snapshot(page):
    return page.evaluate("""()=>{const g=document.querySelector('#generic'),f=g.querySelector('.field'),t=g.querySelector('#generic-title').getBoundingClientRect(),h=document.querySelector('header').getBoundingClientRect(),c=g.querySelector('.lim-compact'),cr=c.getBoundingClientRect(),p=g.querySelector('.photo-flow-stage'),current=p.querySelector('.photo-flow-frame.is-current');return {phase:f.dataset.limiarPhase,titleVisible:(t.top>=h.bottom-2&&t.bottom<=innerHeight+2&&t.width>0)||(c.classList.contains('visible')&&cr.top>=h.bottom-2&&cr.bottom<=innerHeight),overflow:document.documentElement.scrollWidth>innerWidth+1,anchors:g.querySelectorAll('.photo-flow-number').length,stageVisible:getComputedStyle(p).visibility==='visible',stageHeight:p.getBoundingClientRect().height,index:current?.dataset.limiarIndex,decoded:!!current?.querySelector('img')?.naturalWidth,score:!g.querySelector('.lim-score').hidden,rails:[...g.querySelectorAll('.photo-flow-number')].map(b=>{const r=b.getBoundingClientRect();return [r.left,r.right,r.width,r.height]})}}""")
phases=[("waiting",None),("light",".photo-flow-number[data-photo-index='0']"),("objects",".photo-flow-number[data-photo-index='1']"),("threshold",".lim-cue-link"),("quiet",".photo-flow-passage:nth-child(10)")]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=shutil.which("google-chrome") or shutil.which("chromium"),headless=True,args=["--no-sandbox","--autoplay-policy=no-user-gesture-required"])
    for w,h in [(256,900),(320,568),(390,844),(430,932),(768,1024),(1024,768),(1440,900),(640,450)]:
        ctx=browser.new_context(viewport={"width":w,"height":h},reduced_motion="reduce")
        page=ctx.new_page();errors=[];page.on("pageerror",lambda e:errors.append(str(e)));page.route("**/*",block)
        try:
            load(page);snaps=[]
            for phase,sel in phases:
                goto_state(page,phase,sel);snaps.append(snapshot(page))
                if (w,h) in [(390,844),(1440,900)]:
                    page.screenshot(path=f"limiar-{w}-{phase}.png")
            check(f"{w}x{h} states and layout",all(x["phase"]==phases[i][0] and x["titleVisible"] and not x["overflow"] and x["anchors"]==2 and all(a[0]>=-1 and a[1]<=w+1 and a[2]>=43 and a[3]>=43 for a in x["rails"]) for i,x in enumerate(snaps)),snaps)
            check(f"{w}x{h} silence and images",not snaps[0]["stageVisible"] and snaps[1]["stageVisible"] and snaps[1]["index"]=="0" and snaps[1]["decoded"] and snaps[2]["stageVisible"] and snaps[2]["index"]=="1" and snaps[2]["decoded"] and snaps[3]["score"] and not snaps[4]["stageVisible"] and not snaps[4]["score"],snaps)
            check(f"{w}x{h} JS",not errors,errors)
            if (w,h)==(390,844):
                integrity=page.evaluate("""()=>{const post=DAD_POSTS.find(x=>x.id==='p-5515196175712266752'),t=document.createElement('template');t.innerHTML=post.body;for(const n of t.content.querySelectorAll('a'))if(n.textContent==='[Imagem original — referência externa]')n.remove();const a=document.querySelector('#generic-prose').cloneNode(true);a.querySelectorAll('button,.cue-status').forEach(n=>n.remove());const norm=s=>s.replace(/\\s+/g,' ').trim();return {same:norm(t.content.textContent)===norm(a.textContent),paragraphs:a.querySelectorAll('.photo-flow-passage').length,source:a.querySelector('.lim-cue-link')?.getAttribute('href')}}""")
                check("authorial body and source link",integrity["same"] and integrity["paragraphs"]==10 and integrity["source"]=="http://www.archive.org/download/MarchaParaACerimniaDosTurcos/02.wma",integrity)
                assets=page.evaluate("""async()=>Promise.all(DAD_MEDIA.images['p-5515196175712266752'].map(async r=>{const i=new Image();i.src=DAD_ASSETS[r.asset].data;await i.decode();return {name:r.name,width:i.naturalWidth,height:i.naturalHeight}}))""")
                check("two original assets decoded",len(assets)==2 and all(a["width"]>0 for a in assets),assets)
                goto_state(page,"light",phases[1][1])
                first=page.locator("#generic .photo-flow-number").first;first.click();page.locator("#viewer[open]").wait_for(timeout=5000);page.wait_for_function("document.querySelector('#full').naturalWidth>0")
                page.keyboard.press("Escape");check("viewer focus return",first.evaluate("(b)=>document.activeElement===b"))
                goto_state(page,"light",phases[1][1]);page.locator("#generic .photo-flow-controls button").nth(1).click();page.wait_for_timeout(300);check("next photo",snapshot(page)["index"]=="1")
                page.locator("#generic .photo-flow-controls button").first.click();page.wait_for_timeout(300);check("previous photo",snapshot(page)["index"]=="0")
                page.locator("header button[data-panel='índice']").click();page.locator("#settings").click();page.locator("#focus").click();page.locator("#archive [data-close='archive']").click()
                check("shared focus mode",page.evaluate("document.body.classList.contains('focus')&&getComputedStyle(document.querySelector('#generic .field')).display==='none'&&getComputedStyle(document.querySelector('#generic .readhead')).display!=='none'"))
        except Exception as e:check(f"{w}x{h} execution",False,str(e))
        ctx.close()
    ctx=browser.new_context(viewport={"width":390,"height":844},reduced_motion="reduce")
    page=ctx.new_page();seen=[];buf=io.BytesIO()
    with wave.open(buf,"wb") as wf:
        wf.setnchannels(1);wf.setsampwidth(2);wf.setframerate(8000);wf.writeframes(b"\0\0"*8000*30)
    def audio_route(r):
        if "MarchaParaACerimniaDosTurcos/02.mp3" in r.request.url:
            seen.append(r.request.url);r.fulfill(status=200,content_type="audio/wav",body=buf.getvalue())
        else:block(r)
    page.route("**/*",audio_route)
    try:
        load(page);goto_state(page,"objects",phases[2][1]);check("no early playback",not seen,seen)
        goto_state(page,"threshold",phases[3][1]);page.wait_for_timeout(500)
        check("contextual automatic playback",len(seen)==1 and page.locator("#generic .lim-score").get_attribute("aria-pressed")=="true",seen)
        goto_state(page,"quiet",phases[4][1]);page.wait_for_timeout(250)
        check("pause at final silence",page.locator("#generic .lim-score").get_attribute("aria-pressed")=="false")
        goto_state(page,"threshold",phases[3][1]);page.wait_for_timeout(250)
        check("no automatic restart",len(seen)==1 and page.locator("#generic .lim-score").get_attribute("aria-pressed")=="false")
        page.locator("#generic .lim-score").click();page.wait_for_timeout(200);goto_state(page,"quiet",phases[4][1])
        check("manual playback may continue in final paragraph",page.locator("#generic .lim-score").get_attribute("aria-pressed")=="true")
        page.locator("#generic .lim-score").click();page.wait_for_timeout(200)
        check("manual pause",page.locator("#generic .lim-score").get_attribute("aria-pressed")=="false")
        page.locator("#generic .endnote [data-step='1']").click();page.wait_for_timeout(250)
        check("route cleanup",page.evaluate("document.body.dataset.page!=='"+route+"'&&!document.querySelector('.lim-score')&&!document.querySelector('#generic.limiar-composition')"))
        page.goto(base+"?estudo=linguagem-anterior#"+route,wait_until="load")
        check("previous composition retained",page.evaluate("!document.querySelector('#generic.limiar-composition')&&document.querySelectorAll('#generic .photo-flow-number').length===2"))
    except Exception as e:check("audio and navigation",False,str(e))
    ctx.close();browser.close()
for label,url in [("external MP3 derivative HTTP","https://archive.org/download/MarchaParaACerimniaDosTurcos/02.mp3"),("historical WMA HTTP","https://archive.org/download/MarchaParaACerimniaDosTurcos/02.wma")]:
    try:
        req=urllib.request.Request(url,headers={"Range":"bytes=0-4095"})
        with urllib.request.urlopen(req,timeout=18) as r:
            first=r.read(4096);check(label,r.status in (200,206) and len(first)>0,{"status":r.status,"type":r.headers.get("Content-Type"),"bytes":len(first)})
    except Exception as e:check(label,False,str(e))
try:
    url="https://mjaoj.github.io/diasadois/"
    with urllib.request.urlopen(url+"?audit=limiar",timeout=18) as r:html=r.read()
    check("public HTML references integrated modules",b"assets/linguagem-fresta-limiar.js?v=1" in html and b"assets/linguagem-fresta-limiar.css?v=1" in html)
    for f in ["assets/linguagem-fresta-limiar.js","assets/linguagem-fresta-limiar.css"]:
        with urllib.request.urlopen(url+f+"?audit=limiar",timeout=18) as r:data=r.read()
        check("public asset matches repository: "+f,data==Path(f).read_bytes())
except Exception as e:check("public asset verification",False,str(e))
Path("audit-limiar-result.json").write_text(json.dumps(results,ensure_ascii=False,indent=2))
print("RESULT",sum(x["passed"] for x in results),"/",len(results),"passed",flush=True)
server.shutdown()
raise SystemExit(not all(x["passed"] for x in results))
