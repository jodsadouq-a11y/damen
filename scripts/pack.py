from pathlib import Path as P
import base64,json,zipfile,io
b=io.BytesIO()
with zipfile.ZipFile(b,'w',compression=zipfile.ZIP_DEFLATED) as z:
 for d in ('web','mobile','supabase','drizzle','scripts','worker'):
  for f in P(d).rglob('*'):
   if f.is_file() and f.name!='owner.sha256' and not (d=='mobile' and f.suffix=='.webp'):z.write(f,compress_type=zipfile.ZIP_STORED if d=='web' and f.suffix in ('.mp3','.webp','.woff2','.mjs','.mp4') else zipfile.ZIP_DEFLATED)
 for f in ['README.md','package.json','build.py','icons.json','font-license.txt','icons-license.txt']:z.write(f,compress_type=zipfile.ZIP_STORED if d=='web' and f.suffix in ('.mp3','.webp','.woff2','.mjs','.mp4') else zipfile.ZIP_DEFLATED)
assets={'/'+str(p.relative_to('web')):base64.b64encode(p.read_bytes()).decode() for p in P('web').rglob('*') if p.is_file()}
# Already compressed media live once, inside the owner archive.
with zipfile.ZipFile(b) as z:
 for f in z.infolist():
  if f.compress_type==zipfile.ZIP_STORED and f.filename.startswith('web/'):
   start=f.header_offset+30+len(f.filename.encode())+len(f.extra)
   assert b.getvalue()[start:start+f.file_size]==P(f.filename).read_bytes()
   assets[f.filename[3:]]=[start,f.file_size]
assets['/Damen.zip']=base64.b64encode(b.getvalue()).decode()
P('dist/server/index.js').write_text("const OWNER="+json.dumps(P('worker/owner.sha256').read_text().strip())+";\n"+P('web/desk/engine.js').read_text()+'\n'+P('worker/server.js').read_text().replace('/*SERVICES18*/',P('worker/services18.js').read_text()).replace('/*INSIGHTS19*/',P('worker/insights19.js').read_text()).replace('/*OPS20*/',P('worker/operations20.js').read_text()).replace('/*DEALS21*/',P('web/desk/capital21.js').read_text()+'\n'+P('web/desk/board-engine22.js').read_text()+'\n'+P('worker/deals21.js').read_text()).replace('/*WORLD25*/',P('worker/world25.js').read_text()).replace('/*LAB24*/',P('worker/lab24.js').read_text()).replace('/*ACADEMY23*/',P('worker/academy23.js').read_text()).replace('/*PATH17*/',P('worker/path17.js').read_text()).replace('/*BETA*/',P('worker/beta.js').read_text()).replace('/*DIRECTOR*/',P('worker/director.js').read_text()).replace('/*ARENA*/',P('worker/arena.js').read_text()).replace('/*COMMUNITY*/',P('worker/community.js').read_text()).replace('/*ROOMS*/',P('worker/rooms.js').read_text())+'\nconst files='+json.dumps(assets))
