CERTIFICATE="-----BEGIN CERTIFICATE-----\nMIIDMTCCAhmgAwIBAgIUQ2ZOobyEzc8pPiDADVwTy3eMRn4wDQYJKoZIhvcNAQEL\nBQAwKDEmMCQGA1UEAwwdRGlhcyBhIERvaXMgYXJjaGl2YWwgdHJhbnNmZXIwHhcN\nMjYxMjE2MTg0MTQ0WhcNMjYxMjIzMTg0MTQ0WjAoMSYwJAYDVQQDDB1EaWFzIGEg\nRG9pcyBhcmNoaXZhbCB0cmFuc2ZlcjCCASIwDQYJKoZIhvcNAQEBBQADggEPADCC\nAQoCggEBAMWf3/sHSMeGtbi0d2M5HHuvuqdGuHrmlx/ZynOR36QHgkWgm35ib8he\nEW8hahe+Pi/MIpzR3QbxZIf6ErQYY6cXSdgcBy1gMykMOq9154KdE6rMvAjgVpd/\nGC2amszL3r6FYNpSvN2hcEYs73WZGtnz9L+S3wGwPReHjIYTmsuE0hwboHx/GpVG\nc3e5ivFLBif7pSzqDCb8WVF5NIT1POq+aYXupQkjkf/LNTfnWtFfx+m6uRu0rcWs\nfWogq07gtRmIWOJBlHmEjVf4QINQrW1fvW+bHw0aVbCp8N7jyuMurV7S42FTPh3y\nfEuGso7dOA8bK5hAhTNrnXue79F2oAECAwEAAaNTMFEwHQYDVR0OBBYEFFGRBVio\nZqiof8EW28C+29VQ1VVyMB8GA1UdIwQYMBaAFFGRBVioZqiof8EW28C+29VQ1VVy\nMA8GA1UdEwEB/wQFMAMBAf8wDQYJKoZIhvcNAQELBQADggEBAJxvktZy1xyS4j1P\nkF2BDYHByg04UWEopjht10Eg+f6fAox/r9uZkCPhdxAJWrp3uk0L61S5FdCDTg8Q\nX1CUOCeuimimLeO0aJokBXjk0dFDJC7gDnHD7F7/yHloale7w/PFrGtSowIzEy+U\nyGuo9E0icq21BAz75eBhvaatLCIwIwmLdriSyNtWjFLNyC8iYSZDqqYr0th2p+Tb\nxYNuds5StBk3KdxCzt5Hi11MpUbt9BY5OIk+5gB6RpZyk2sdr2fv4Q+MWxVsbLGe\nvk1HLRSSRCic31t9F1g3nvA/rgz9dRRo+yR03GsjYzZWn4b3/xruUFBTTCIoUDem\nsvGN+Z8=\n-----END CERTIFICATE-----"
import concurrent.futures as cf,json,pathlib,hashlib,urllib.request as req,urllib.parse as up,io,zipfile,subprocess,tempfile
from PIL import Image
manifest=json.loads(pathlib.Path('audit/photography-migration-pending.json').read_text())
def allowed(u):
 p=up.urlsplit(u);return p.scheme=='https' and p.hostname=='blogger.googleusercontent.com'
class Guard(req.HTTPRedirectHandler):
 def redirect_request(self,r,fp,code,msg,headers,newurl):
  if not allowed(newurl):raise ValueError('outside verified image host')
  return super().redirect_request(r,fp,code,msg,headers,newurl)
opener=req.build_opener(Guard())
def recover(e):
 candidates=[x for x in e.get('recovery_attempts',[]) if x['status']=='decoded']
 if not candidates:return None
 candidates.sort(key=lambda x:x['dimensions'][0]*x['dimensions'][1],reverse=True)
 for c in candidates:
  try:
   if not allowed(c['url']):continue
   with opener.open(req.Request(c['url'],headers={'User-Agent':'Dias-a-Dois-preservation/1.0'}),timeout=15) as f:b=f.read(25_000_001)
   if len(b)>25_000_000 or hashlib.sha256(b).hexdigest()!=c['sha256']:continue
   im=Image.open(io.BytesIO(b));im.verify();im=Image.open(io.BytesIO(b));im.load()
   ext={'JPEG':'jpg','PNG':'png','GIF':'gif','WEBP':'webp'}[im.format]
   return ({'source':e['url'],'retrieved':c['url'],'sha256':c['sha256'],'bytes':len(b),'dimensions':list(im.size),'path':c['sha256']+'.'+ext,'rights':'pending individual review; preservation copy only'},b)
  except Exception:continue
 return ({'source':e['url'],'status':'not_recovered'},None)
with cf.ThreadPoolExecutor(max_workers=8) as pool:rows=[x for x in pool.map(recover,manifest['pending']) if x is not None]
with tempfile.TemporaryDirectory() as td:
 d=pathlib.Path(td);z=d/'recovered.zip';cert=d/'cert.pem';cert.write_text(CERTIFICATE)
 with zipfile.ZipFile(z,'w',zipfile.ZIP_DEFLATED) as archive:
  for r,b in rows:
   if b is not None:archive.writestr(r['path'],b)
  archive.writestr('manifest.json',json.dumps([r for r,b in rows],indent=2,ensure_ascii=False))
 subprocess.run(['openssl','cms','-encrypt','-binary','-aes256','-in',str(z),'-outform','DER','-out','recovered-photos.cms',str(cert)],check=True)
print('ARCHIVAL_REPORT '+json.dumps([r for r,b in rows],ensure_ascii=False))
if sum(b is not None for r,b in rows)!=16:raise SystemExit(1)
