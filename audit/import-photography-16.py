import concurrent.futures as cf, json, pathlib, hashlib, urllib.request as req, urllib.parse as up, io
from PIL import Image
root=pathlib.Path('.')
expected=json.loads((root/'audit/photography-import-exact.json').read_text())
def allowed(u):
 p=up.urlsplit(u);return p.scheme=='https' and p.hostname=='blogger.googleusercontent.com'
class Guard(req.HTTPRedirectHandler):
 def redirect_request(self,r,fp,code,msg,headers,newurl):
  if not allowed(newurl):raise ValueError('outside verified host')
  return super().redirect_request(r,fp,code,msg,headers,newurl)
opener=req.build_opener(Guard())
def recover(e):
 if not allowed(e['retrieved']):raise ValueError('source')
 with opener.open(req.Request(e['retrieved'],headers={'User-Agent':'Dias-a-Dois-preservation/1.0'}),timeout=25) as f:b=f.read(25_000_001)
 if len(b)!=e['bytes'] or hashlib.sha256(b).hexdigest()!=e['sha256']:raise ValueError('bytes changed: '+e['source'])
 im=Image.open(io.BytesIO(b));im.verify();im=Image.open(io.BytesIO(b));im.load()
 if list(im.size)!=e['dimensions']:raise ValueError('dimensions')
 ext={'JPEG':'jpg','PNG':'png','GIF':'gif','WEBP':'webp'}[im.format]
 p=root/'media'/'local'/'images'/(e['sha256']+'.'+ext);p.parent.mkdir(parents=True,exist_ok=True)
 if p.exists() and p.read_bytes()!=b:raise ValueError('collision')
 if not p.exists():p.write_bytes(b)
 return {'status':'local','path':p.as_posix(),'sha256':e['sha256'],'size':len(b),'format':ext,'source':e['source'],'retrieved':e['retrieved'],'dimensions':e['dimensions'],'rights':'Miguel: titularidade declarada e migração autorizada 16/12/2026'}
with cf.ThreadPoolExecutor(max_workers=8) as pool:rows=list(pool.map(recover,expected))
assert len(rows)==16
p=root/'data/media-local.js';local=json.loads(p.read_text().removeprefix('window.DAD_LOCAL=').strip().removesuffix(';'))
a=root/'audit/media-local-archive.json';archive=json.loads(a.read_text())
m=root/'audit/photography-migration-pending.json';manifest=json.loads(m.read_text())
for row in rows:
 local['images'][row['source']]=row;archive['images'][row['source']]=row
 for item in manifest['pending']:
  if item['url']==row['source']:item['recovery_status']='imported_candidate_verified_bytes';item['local_path']=row['path'];item['sha256']=row['sha256']
archive['policy']+='; 16/12/2026: Miguel declara titularidade e autoriza migração integral das 16 imagens publicadas recuperadas; sem alterar política sonora.'
p.write_text('window.DAD_LOCAL='+json.dumps(local,ensure_ascii=False,separators=(',',':'))+';\n');a.write_text(json.dumps(archive,ensure_ascii=False,indent=2)+'\n');m.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
for row in rows:assert hashlib.sha256((root/row['path']).read_bytes()).hexdigest()==row['sha256']
print('IMPORT_REPORT '+json.dumps(rows,ensure_ascii=False))
