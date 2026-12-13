#!/usr/bin/env python3
"""Recover copies of verified public blog media; never copy unassociated Takeout files or unlicensed third-party music."""
import concurrent.futures as cf, datetime, hashlib, json, pathlib, re, urllib.parse as up, urllib.request as req, urllib.error as err, unicodedata
root=pathlib.Path('.')
data=json.loads((root/'data/media-reconciled.js').read_text().removeprefix('window.DAD_MEDIA=').strip().removesuffix(';'))
report=json.loads((root/'audit/media-availability.json').read_text())
def canonical(u):
    u=re.sub(r'^http://','https://',u,flags=re.I)
    return re.sub(r'^https://(?:[^/]+\.)?archive\.org/(?:\d+/items|download)/','https://archive.org/download/',u,flags=re.I)
def allowed(u):
    p=up.urlsplit(u); h=p.hostname or ''
    return p.scheme=='https' and (h=='archive.org' or h.endswith('.archive.org') or h=='blogger.googleusercontent.com' or h.endswith('.googleusercontent.com') or h.endswith('.blogspot.com') or h.endswith('.ggpht.com'))
class Guard(req.HTTPRedirectHandler):
    def redirect_request(self,r,fp,code,msg,headers,newurl):
        if not allowed(newurl):raise ValueError('redirect outside original media hosts')
        return super().redirect_request(r,fp,code,msg,headers,newurl)
opener=req.build_opener(Guard())
def get(u,limit):
    u=canonical(u)
    if not allowed(u):raise ValueError('unapproved host')
    with opener.open(req.Request(u,headers={'User-Agent':'Dias-a-Dois-archive/1.0'}),timeout=20) as f:
        size=f.headers.get('Content-Length')
        if size and int(size)>limit:raise ValueError('size limit')
        b=f.read(limit+1)
        if not b or len(b)>limit:raise ValueError('empty or oversized')
        return b
def fmt(b):
    if b.startswith(b'\xff\xd8\xff'):return 'jpg'
    if b.startswith(b'\x89PNG\r\n\x1a\n'):return 'png'
    if b.startswith((b'GIF87a',b'GIF89a')):return 'gif'
    if b[:4]==b'RIFF' and b[8:12]==b'WEBP':return 'webp'
    if b.startswith(b'ID3') or (len(b)>1 and b[0]==255 and b[1]&224==224):return 'mp3'
    if b.startswith(b'OggS'):return 'ogg'
    if b.startswith(b'\x30\x26\xb2\x75\x8e\x66\xcf\x11'):return 'wma'
    return ''
prior=json.loads((root/'data/media-local.js').read_text().removeprefix('window.DAD_LOCAL=').strip().removesuffix(';'))
def store(u,kind,limit):
    try:
        old=prior.get(kind,{}).get(canonical(u))
        if old and (root/old['path']).exists():
            b=(root/old['path']).read_bytes()
            if hashlib.sha256(b).hexdigest()==old['sha256'] and len(b)==old['size']:return old
        b=get(u,limit); ext=fmt(b)
        if ext not in (('jpg','png','gif','webp') if kind=='images' else ('mp3','ogg','wma')):raise ValueError('file signature inconsistent')
        sha=hashlib.sha256(b).hexdigest()
        p=root/'media'/'local'/kind/(sha+'.'+ext)
        p.parent.mkdir(parents=True,exist_ok=True)
        if not p.exists():p.write_bytes(b)
        return {'status':'local','path':p.as_posix(),'sha256':sha,'size':len(b),'format':ext,'source':u}
    except Exception as e:
        return {'status':'external-only','source':u,'reason':str(e)[:200]}
# Copy the blog's original embedded image renditions. Obvious third-party covers,
# maps, advertisements and popup material retain their verified original links.
excluded={'sou.jpg','meshuggah_obzeno_29k.jpg','guide_cover.jpg','arnold_antunes_live_in_the_studio.jpg','map.jpg','jn_pinpointed.png','janela.jpg'}
images={}
image_sources={}
for rows in data['images'].values():
    for r in rows:
        if not r['asset'] and (r.get('availability') or {}).get('status')=='image-confirmed':
            image_sources[canonical(r['source'])]=r['name']
for rows in data.get('popups',{}).values():
    for r in rows:
        if r['kind']=='image' and (r.get('availability') or {}).get('status')=='image-confirmed':
            images[canonical(r['url'])]={'status':'external-only','reason':'interactive image: provenance or third-party rights not established','source':canonical(r['url'])}
def recover_image(kv):
    u,name=kv
    if name.casefold() in excluded:return u,{'status':'external-only','source':u,'reason':'possible third-party artwork or map; preserve source'}
    return u,store(u,'images',12_000_000)
with cf.ThreadPoolExecutor(max_workers=8) as pool:
    images.update(dict(pool.map(recover_image,image_sources.items())))
# Archive audio only for identifiable original author/voice/research recordings;
# commercial or uncertain recordings stay linked to the verified source.
def normalize(s):
    return ''.join(c for c in unicodedata.normalize('NFKD',str(s).casefold()) if not unicodedata.combining(c))
def metadata(item):
    try:return json.loads(get('https://archive.org/metadata/'+up.quote(item,safe=''),4_000_000)).get('metadata',{})
    except Exception:return {}
def audio_item(u):
    p=up.urlsplit(u); a=p.path.split('/',3)
    return up.unquote(a[2]) if p.hostname=='archive.org' and len(a)==4 else ''
author_names=('angelus','saavedra','tiago anjo freitas','tiago freitas','miguel oliveira','miguel oliveira jr','miguel oliveira junior')
def author_ok(creator):
    c=normalize(creator)
    return any(re.search(r'(?<![a-z])'+re.escape(n)+r'(?![a-z])',c) for n in author_names)
def own_item(item):
    return item in ('Epistolas','RegistosDeVoz','MetricModulation','UmaOpinioFonolgicaSobreONovoAcordo','NinguemMerece') or item.startswith('TheProsodyOfEpExpressiveSpeech')
allitems=sorted({audio_item(k) for k in data['playback'] if audio_item(k)})
with cf.ThreadPoolExecutor(max_workers=8) as pool:meta=dict(zip(allitems,pool.map(metadata,allitems)))
audios={}
provenance={}
todo={}
for u,v in data['playback'].items():
    if not v.get('url'):continue
    item=audio_item(u); md=meta.get(item,{})
    creator=md.get('creator',''); licenseurl=md.get('licenseurl',''); title=md.get('title','')
    provenance[u]={'item':item,'creator':creator,'license':licenseurl,'title':title,'status':'external-only'}
    # Creator must match a project author AND the item must be one of the
    # original speech/voice/epistle works, not an album, cover or music excerpt.
    pd=item in ('RegistosDeVoz','NinguemMerece') and str(licenseurl).rstrip('/') in ('http://creativecommons.org/licenses/publicdomain','https://creativecommons.org/licenses/publicdomain','https://creativecommons.org/publicdomain/zero/1.0','https://creativecommons.org/publicdomain/mark/1.0')
    if not own_item(item) or not (author_ok(creator) or pd):continue
    for source in (u,v['url']):
        if not source.lower().endswith(('.mp3','.ogg','.wma')):continue
        todo[canonical(source)]={'creator':creator,'license':licenseurl,'item':item}
    provenance[u]['status']='author-recording-eligible'
def recover_audio(u):
    r=store(u,'audio',30_000_000)
    r.update(todo[u])
    return u,r
with cf.ThreadPoolExecutor(max_workers=6) as pool:
    audios.update(dict(pool.map(recover_audio,todo)))
local={'images':{**prior.get('images',{}),**{k:v for k,v in images.items() if v['status']=='local'}},'audio':{k:v for k,v in audios.items() if v['status']=='local'}}
report={'date':datetime.datetime.now(datetime.timezone.utc).isoformat(),'images':images,'audio':audios,'audioProvenance':provenance,'policy':'Only published embedded Blogger images other than possible third-party art/maps; interactive/uncertain material remains linked. Local audio only original speech/epistle works whose Archive.org metadata explicitly identifies a project author. No rascunhos, private or unmatched Takeout materials.'}
(root/'data/media-local.js').write_text('window.DAD_LOCAL='+json.dumps(local,ensure_ascii=False,separators=(',',':'))+';\n')
(root/'audit/media-local-archive.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
print('ARCHIVE_SUMMARY '+json.dumps({'image_local_urls':len(local['images']),'image_local_files':len({x['sha256'] for x in local['images'].values()}),'image_external_only':sum(x['status']!='local' for x in images.values()),'audio_local_urls':len(local['audio']),'audio_local_files':len({x['sha256'] for x in local['audio'].values()}),'audio_author_eligible':sum(x['status']=='author-recording-eligible' for x in provenance.values()),'audio_external_only':sum(x['status']=='external-only' for x in provenance.values())}))
for k,v in images.items():
    if v['status']=='local':print('IMAGE_SHA '+json.dumps({'sha256':v['sha256'],'source':k,'path':v['path']}))
for k,v in audios.items():print('AUDIO_ARCHIVE '+json.dumps(v,ensure_ascii=False))
