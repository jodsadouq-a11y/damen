const visible=async key=>{
 const p=await one("SELECT p.*,a.guest FROM proposals p LEFT JOIN partners a ON a.project=p.id WHERE p.id=?",clean(key))
 const owner=p?.author===uid, staff=admin&&p?.status!=='draft',guest=p?.guest===uid&&await valid17(uid)&&await cleared17(p)
 check(p&&(owner||staff||guest),403,'لا تملك صلاحية هذه الغرفة')
 return {p,owner,staff,guest,member:owner||guest}
}
const roomOps=['file','talk','partner','score','trial','removeFile']
if(req.method==='GET'&&path==='room'){
 const key=url.searchParams.get('id'),{p,owner,staff,member}=await visible(key)
 const guest=await one('SELECT alias FROM people WHERE uid=?',p.guest||'')
 const talks=member?await all("SELECT t.seq,t.sender=? AS mine,t.text,t.kind,t.created,u.alias FROM talks t JOIN people u ON u.uid=t.sender WHERE project=? ORDER BY seq DESC LIMIT 200",uid,key):[]
 return json({id:key,revision:p.revision,project:JSON.parse(p.body),owner,staff,member,guest:guest?.alias,status:p.status,talks:talks.reverse(),files:await all('SELECT * FROM files WHERE project=? AND (confidential=0 OR ?=1) ORDER BY created DESC',key,+(owner||staff)),rating:await one('SELECT * FROM scores WHERE project=?',key),trials:staff?await all('SELECT * FROM trials WHERE project=? ORDER BY created DESC LIMIT 10',key):[]})
}
if(req.method==='GET'&&path==='download'){
 const f=await one('SELECT * FROM files WHERE id=?',url.searchParams.get('id'))
 check(f,404)
 const reviewer=f.confidential&&await one(`SELECT 1 FROM eligible20 e JOIN proposals p ON p.id=e.project JOIN jobs20 j ON j.project=p.id AND p.revision=j.revision AND e.uid=j.worker WHERE p.id=? AND e.uid=? AND e.dept='review'`,f.project,uid)
 const voting=f.confidential&&await one(ballot20+' AND p.id=? AND v.worker=?',f.project,uid)
 if(!reviewer&&!voting){const access=await visible(f.project);check(!f.confidential||access.owner||access.staff,403)}
 const obj=await env.BUCKET.get(f.id);check(obj,404)
 await event(f.project,'download',f.id).run()
 return new Response(obj.body,{headers:{...headers,'Content-Type':'application/octet-stream','Content-Disposition':"attachment; filename=project.pdf; filename*=UTF-8''"+encodeURIComponent(f.title),'Content-Security-Policy':"sandbox; default-src 'none'"}})
}
if(req.method==='POST'&&path==='file'){
 check(req.headers.get('origin')===url.origin&&req.headers.get('x-damen')==='1'&&req.headers.get('content-type')==='application/pdf',403)
 const key=url.searchParams.get('id'),{owner,p}=await visible(key)
 check(owner&&['documents','accepted'].includes(p.status),403);const name=clean(url.searchParams.get('name'),120)
 check(/^[^/\\<>\x00-\x1f]+\.pdf$/i.test(name))
 const size=Number(req.headers.get('content-length'))
 check(size>0&&size<=5242880,413,'اختر ملف PDF حتى 5 ميغابايت')
 check((await one('SELECT COUNT(*) n FROM files WHERE project=?',key)).n<12,409,'الحد الأقصى 12 ملفًا')
 const data=new Uint8Array(await req.arrayBuffer())
 check(data.length===size&&new TextDecoder().decode(data.slice(0,5))==='%PDF-')
 const f=id()
 await env.BUCKET.put(f,data)
 try{await db.batch([sql('INSERT INTO files VALUES(?,?,?,?,?,?)',f,key,name,size,now,+(p.status==='documents')),event(key,'file',f)])}catch(e){await env.BUCKET.delete(f);throw e}
 return json({id:f})
}
