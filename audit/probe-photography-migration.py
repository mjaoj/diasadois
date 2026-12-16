import concurrent.futures as cf, json, pathlib, re, urllib.request as req, urllib.parse as up, urllib.error as err, hashlib, io
from PIL import Image
manifest=json.loads(pathlib.Path('audit/photography-migration-pending.json').read_text())
def allowed(u):
 p=up.urlsplit(u); h=p.hostname or ''
 return p.scheme=='https' and (h=='blogger.googleusercontent.com' or h.endswith('.blogspot.com') or h.endswith('.ggpht.com') or h.endswith('.googleusercontent.com'))
class Guard(req.HTTPRedirectHandler):
 def redirect_request(self,r,fp,code,msg,headers,newurl):
  if not allowed(newurl): raise ValueError('redirect outside permitted original hosts')
  return super().redirect_request(r,fp,code,msg,headers,newurl)
opener=req.build_opener(Guard())
def probe(record):
 u=record['url']; variants=[u]
 # Same opaque source identity; query original and alternate size renditions, never different images.
 if re.search(r'/s\d+(?:-h)?/',u):
  variants.extend(re.sub(r'/s\d+(?:-h)?/',f'/s{n}/',u) for n in (0,1600,400,128))
 elif u.endswith('/'):
  variants.extend(u+f's{n}' for n in (0,1600,400))
 out=[]
 for v in dict.fromkeys(variants):
  try:
   if not allowed(v):raise ValueError('host')
   with opener.open(req.Request(v,headers={'User-Agent':'Dias-a-Dois-preservation/1.0'}),timeout=10) as f:
    b=f.read(25_000_001)
    if len(b)>25_000_000:raise ValueError('size limit')
    im=Image.open(io.BytesIO(b)); im.verify(); im=Image.open(io.BytesIO(b));im.load()
    out.append({'url':v,'resolved':f.geturl(),'http':f.status,'format':im.format,'dimensions':list(im.size),'bytes':len(b),'sha256':hashlib.sha256(b).hexdigest(),'status':'decoded'})
  except err.HTTPError as e:out.append({'url':v,'http':e.code,'status':'http-error'})
  except Exception as e:out.append({'url':v,'status':'error','detail':str(e)[:160]})
 return {'source':u,'attempts':out}
with cf.ThreadPoolExecutor(max_workers=10) as pool: results=list(pool.map(probe,manifest['pending']))
report={'scope':'Read-only retrieval and full decode, no bytes published; success is not yet local import or rights clearance','count':len(results),'recoverable':sum(any(x['status']=='decoded' for x in r['attempts']) for r in results),'results':results}
print('PHOTO_REPORT '+json.dumps(report,ensure_ascii=False,separators=(',',':')))
