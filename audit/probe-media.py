#!/usr/bin/env python3
"""One-off, read-only public media audit. Never upload audio or alter the source."""
import concurrent.futures as cf, json, pathlib, re, urllib.request as req, urllib.parse as up, urllib.error as err, datetime, hashlib
raw=pathlib.Path('data/media-reconciled.js').read_text()
data=json.loads(raw.removeprefix('window.DAD_MEDIA=').strip().removesuffix(';'))
images=sorted({x['source'] for rows in data['images'].values() for x in rows if not x['asset']} | {x['url'] for rows in data.get('popups',{}).values() for x in rows if x['kind']=='image'})
audios=sorted({x['url'] for rows in data['audio'].values() for x in rows})
def canonical(u):
    return re.sub(r'^http://','https://',u,flags=re.I)
def allowed(u):
    p=up.urlsplit(u); host=p.hostname or ''
    return p.scheme=='https' and (host=='archive.org' or host.endswith('.archive.org') or host=='blogger.googleusercontent.com' or host.endswith('.googleusercontent.com') or host.endswith('.blogspot.com') or host.endswith('.ggpht.com'))
class Guard(req.HTTPRedirectHandler):
    def redirect_request(self,r,fp,code,msg,headers,newurl):
        if not allowed(newurl): raise ValueError('redirect outside allowed original hosts')
        return super().redirect_request(r,fp,code,msg,headers,newurl)
opener=req.build_opener(Guard())
def read(u,limit=16384,range_header=True):
    u=canonical(u)
    if not allowed(u): return {'status':'legacy-host-not-probed','url':u},b''
    try:
        h={'User-Agent':'Dias-a-Dois-media-audit/1.0'}
        if range_header: h['Range']=f'bytes=0-{limit-1}'
        with opener.open(req.Request(u,headers=h),timeout=12) as f:
            return {'status':'http-ok','http':f.status,'contentType':f.headers.get('Content-Type',''),'url':u,'resolved':f.geturl()},f.read(limit)
    except err.HTTPError as e:return {'status':'http-error','http':e.code,'url':u},b''
    except Exception as e:return {'status':'network-error','error':str(e)[:180],'url':u},b''
def mime(b):
    if b.startswith(b'\xff\xd8\xff'):return 'jpeg'
    if b.startswith(b'\x89PNG\r\n\x1a\n'):return 'png'
    if b.startswith((b'GIF87a',b'GIF89a')):return 'gif'
    if b[:4]==b'RIFF' and b[8:12]==b'WEBP':return 'webp'
    if b.startswith(b'ID3') or (len(b)>1 and b[0]==255 and b[1]&224==224):return 'mp3'
    if b.startswith(b'OggS'):return 'ogg'
    if b.startswith(b'\x30\x26\xb2\x75\x8e\x66\xcf\x11'):return 'wma'
    return ''
def check_image(u):
    r,b=read(u);r['kind']='image';r['format']=mime(b)
    r['status']='image-confirmed' if r['format'] in ('jpeg','png','gif','webp') else ('unexpected-content' if r['status']=='http-ok' else r['status'])
    return r
def meta(item):
    r,b=read('https://archive.org/metadata/'+up.quote(item,safe=''),4_000_000,False)
    if r['status']!='http-ok':return {}
    try:return json.loads(b)
    except Exception:return {}
def check_audio(u):
    r,b=read(u);r['kind']='audio';fmt=mime(b);r['format']=fmt
    if fmt in ('mp3','ogg','wma'):r['status']='audio-confirmed'
    elif r['status']=='http-ok':r['status']='unexpected-content'
    p=up.urlsplit(u); seg=p.path.split('/',3)
    if p.hostname!='archive.org' or len(seg)!=4:return r
    item,name=up.unquote(seg[2]),up.unquote(seg[3])
    if name.lower().endswith('.m3u') and b:
        tracks=[]
        for line in b.decode('utf-8','replace').splitlines():
            line=line.strip()
            if not line or line.startswith('#'):continue
            t=canonical(up.urljoin(u,line))
            if not allowed(t) or not up.urlsplit(t).hostname.endswith('archive.org'):continue
            tr,tb=read(t)
            if mime(tb) in ('mp3','ogg'):tracks.append({'url':t,'format':mime(tb)})
        if tracks:r['status']='playlist-confirmed';r['tracks']=tracks
    if name.lower().endswith('.wma') or r['status'] not in ('audio-confirmed','playlist-confirmed'):
        md=meta(item);fs=md.get('files',[])
        exact=[f for f in fs if f.get('original')==name and str(f.get('name','')).lower().endswith(('.mp3','.ogg'))]
        # Only derivatives explicitly linked to the original file; no guessed replacements.
        for f in exact:
            v='https://archive.org/download/'+up.quote(item,safe='')+'/'+up.quote(f['name'],safe='/')
            vr,vb=read(v)
            if mime(vb) in ('mp3','ogg'):
                r['playableDerivative']={'url':v,'format':mime(vb),'original':name};break
    return r
tasks=[(check_image,u) for u in images]+[(check_audio,u) for u in audios]
with cf.ThreadPoolExecutor(max_workers=12) as pool:
    results=list(pool.map(lambda x:x[0](x[1]),tasks))
report={'generated':datetime.datetime.now(datetime.timezone.utc).isoformat(),'images':len(images),'audios':len(audios),'results':results}
pathlib.Path('media-availability.json').write_text(json.dumps(report,indent=2,ensure_ascii=False))
from collections import Counter
print('MEDIA_SUMMARY '+json.dumps(Counter(x['status'] for x in results)))
for x in results:print('MEDIA_RESULT '+json.dumps(x,ensure_ascii=False,separators=(',',':')))
