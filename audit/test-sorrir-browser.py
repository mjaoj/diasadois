"""Isolated browser audit of the approved A Sorrir composition. No site or media changes."""
import io, json, os, shutil, threading, urllib.request, wave
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
from pathlib import Path

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *_): pass
server = ThreadingHTTPServer(("127.0.0.1", 0), Quiet)
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}/"
route = "p-4103520854312803644"
results, failures = [], []
def check(name, ok, details=None):
    item={"test": name, "passed": bool(ok), "details": details}
    results.append(item)
    if not ok: failures.append(item)
    print(json.dumps(item, ensure_ascii=False), flush=True)

def snapshot(page):
    return page.evaluate("""() => {
        const g=document.querySelector('#generic'),t=document.querySelector('#generic-title'),
        compact=g.querySelector('.sorrir-compact'),f=g.querySelector('.field'),r=t.getBoundingClientRect(),
        c=compact?.getBoundingClientRect(),header=document.querySelector('header').getBoundingClientRect(),
        p=g.querySelector('.photo-flow-stage'),a=[...g.querySelectorAll('.sorrir-marker')];
        return {visible: (r.top>=header.bottom-2&&r.bottom<=innerHeight+2&&r.width>0)||
          (compact?.classList.contains('visible')&&c.top>=header.bottom-2&&c.bottom<=innerHeight),
          overflow: document.documentElement.scrollWidth>innerWidth+1, anchors:a.length,
          index: g.querySelector('.photo-flow-frame.is-current')?.dataset.sorrirIndex,
          phase: f.dataset.sorrirPhase,stageHeight:p?.getBoundingClientRect().height,
          score:!g.querySelector('.sorrir-score')?.hidden,
          imageLoaded:!!g.querySelector('.photo-flow-frame.is-current img')?.naturalWidth,
          rail:a.every(n=>{const b=n.querySelector('button').getBoundingClientRect();return b.left>=-1&&b.right<=innerWidth+1&&b.width>=43&&b.height>=43}),
          controls:[...g.querySelectorAll('.photo-flow-controls button')].map(b=>[b.offsetWidth,b.offsetHeight])};
    }""")

def load(page, suffix=""):
    page.goto(base+suffix+"#"+route,wait_until="load",timeout=90000)
    page.locator("#generic.sorrir-composition").wait_for(timeout=20000)
    page.wait_for_timeout(200)

def block_external(r):
    if r.request.url.startswith(base) or r.request.url.startswith("data:"): r.continue_()
    else: r.abort()

with sync_playwright() as p:
    executable=shutil.which("google-chrome") or shutil.which("chromium") or shutil.which("chromium-browser")
    browser=p.chromium.launch(executable_path=executable,headless=True,args=["--no-sandbox","--autoplay-policy=no-user-gesture-required"])
    for w,h in [(390,844)]:
        ctx=browser.new_context(viewport={"width":w,"height":h},reduced_motion="reduce")
        page=ctx.new_page(); errors=[]; page.on("pageerror",lambda e: errors.append(str(e)))
        page.route("**/*",block_external)
        try:
            load(page)
            states=[]
            for part in [0,.25,.5,.75,1]:
                page.evaluate("(n)=>scrollTo(0,n*(document.documentElement.scrollHeight-innerHeight))",part)
                page.wait_for_timeout(220);states.append(snapshot(page))
            check(f"{w}x{h} layout",all(s["visible"] and not s["overflow"] and s["anchors"]==14 and s["rail"] and all(x>=43 and y>=43 for x,y in s["controls"]) for s in states),states)
            check(f"{w}x{h} start/end",states[0]["index"]=="0" and states[-1]["index"]=="13" and states[-1]["phase"]=="4", [states[0],states[-1]])
            check(f"{w}x{h} JS",not errors,errors)
            if (w,h)==(390,844):
                integrity=page.evaluate("""() => {
                  const post=DAD_POSTS.find(x=>x.id==='p-4103520854312803644'), t=document.createElement('template');
                  t.innerHTML=post.body;
                  for(const n of t.content.querySelectorAll('img[data-pic],a[href]'))if(n.matches('img')||n.textContent==='[Imagem original — referência externa]')n.remove();
                  const a=document.querySelector('#generic-prose').cloneNode(true);a.querySelectorAll('button,.cue-status').forEach(n=>n.remove());
                  const norm=s=>s.replace(/\\s+/g,' ').trim();
                  return {same:norm(t.content.textContent)===norm(a.textContent), photos:[...document.querySelectorAll('.sorrir-marker')].map(n=>n.dataset.sorrirPhoto)};
                }""")
                check("authorial body and sequence",integrity["same"] and integrity["photos"]==[f"{n}.jpg" for n in [54,55,56,57,58,59,60,61,62,63,65,67,68,69]],integrity)
                page.evaluate("scrollTo(0,0)");page.wait_for_timeout(200)
                first=page.locator(".sorrir-marker button").first
                first.click(); page.locator("#viewer[open]").wait_for(timeout=10000)
                page.wait_for_function("document.querySelector('#full').naturalWidth>0")
                page.keyboard.press("Escape")
                check("viewer image and focus",first.evaluate("(b)=>document.activeElement===b"))
                page.evaluate("scrollTo(0,0)");page.wait_for_timeout(200)
                loaded=[]
                assets=page.evaluate("""async () => {
                    const records=DAD_MEDIA.images['p-4103520854312803644'];
                    return await Promise.all(records.map(async r=>{const img=new Image();img.src=DAD_ASSETS[r.asset].data;try{await img.decode();return {name:r.name,width:img.naturalWidth,height:img.naturalHeight}}catch(e){return {name:r.name,error:String(e)}}}));
                }""")
                check("14 original image assets decoded",len(assets)==14 and all(x.get("width",0)>0 for x in assets),assets)
                for i in range(14):
                    page.wait_for_timeout(250)
                    snap=page.evaluate("""() => {const f=document.querySelector('#generic .field').getBoundingClientRect(),line=Math.min(innerHeight*.78,Math.max(f.bottom+32,innerHeight*.48));return {i:document.querySelector('#generic .photo-flow-frame.is-current')?.dataset.sorrirIndex,scrollY,line,rects:[...document.querySelectorAll('.sorrir-marker button')].map(b=>Math.round(b.getBoundingClientRect().top)),loaded:!!document.querySelector('#generic .photo-flow-frame.is-current img')?.naturalWidth,nextDisabled:document.querySelectorAll('#generic .photo-flow-controls button')[1].disabled}}""")
                    check(f"sequence step {i+1}",snap["i"]==str(i) and snap["loaded"],snap)
                    if snap["i"]!=str(i):break
                    loaded.append(i+1)
                    if i<13:page.locator("#generic .photo-flow-controls button").nth(1).click(timeout=5000)
                check("complete sequential navigation",len(loaded)==14,loaded)
        except Exception as e: check(f"{w}x{h} execution",False,str(e))
        ctx.close()

    ctx=browser.new_context(viewport={"width":390,"height":844},reduced_motion="reduce")
    page=ctx.new_page();buf=io.BytesIO()
    with wave.open(buf,"wb") as wf:
        wf.setnchannels(1);wf.setsampwidth(2);wf.setframerate(8000);wf.writeframes(b"\0\0"*8000*20)
    seen=[]
    def audio_route(r):
        if "Epistolas/10_vbr.mp3" in r.request.url:
            seen.append(r.request.url);r.fulfill(status=200,content_type="audio/wav",body=buf.getvalue())
        else:block_external(r)
    page.route("**/*",audio_route)
    try:
        load(page);page.evaluate("scrollTo(0,150)");page.wait_for_timeout(300)
        check("silence before cue",not seen,seen)
        page.evaluate("scrollTo(0,document.documentElement.scrollHeight)");page.wait_for_timeout(800)
        check("cue requests original recording",len(seen)>0,seen)
        if page.locator(".sorrir-score").get_attribute("aria-pressed")!="true":
            page.locator(".sorrir-score").click();page.wait_for_timeout(300)
        check("audio control playback with synthetic WAV",page.locator(".sorrir-score").get_attribute("aria-pressed")=="true")
        page.locator(".sorrir-score").click();page.wait_for_timeout(300)
        page.evaluate("scrollTo(0,0)");page.wait_for_timeout(150);page.evaluate("scrollTo(0,document.documentElement.scrollHeight)");page.wait_for_timeout(300)
        check("manual pause not rearmed",page.locator(".sorrir-score").get_attribute("aria-pressed")=="false")
        page.locator("footer.endnote [data-step='1']").last.click();page.wait_for_timeout(350)
        check("route cleanup",page.evaluate("document.body.dataset.page!=='"+route+"' && !document.querySelector('.sorrir-score') && !document.querySelector('#generic.sorrir-composition')"))
        page.goto(base+"?estudo=sorrir-anterior#"+route,wait_until="load")
        check("previous composition retained",page.evaluate("!document.querySelector('#generic.sorrir-composition')&&document.querySelectorAll('#generic .photo-flow-number').length===14"))
    except Exception as e:check("audio and navigation execution",False,str(e))
    ctx.close();browser.close()
try:
    req=urllib.request.Request("https://archive.org/download/Epistolas/10_vbr.mp3",headers={"Range":"bytes=0-4095"})
    with urllib.request.urlopen(req,timeout=15) as r:
        first=r.read(4096);check("original source HTTP (not listening)",r.status in (200,206) and len(first)>0,{"status":r.status,"type":r.headers.get("Content-Type"),"bytes":len(first)})
except Exception as e:check("original source HTTP",False,str(e))
Path("audit-sorrir-result.json").write_text(json.dumps(results,ensure_ascii=False,indent=2))
print("RESULT",len(results)-len(failures),"/",len(results),"passed",flush=True)
server.shutdown()
raise SystemExit(bool(failures))
