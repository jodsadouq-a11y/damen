 const access=admin?null:await one('SELECT role,state,kind FROM access15 WHERE uid=?',uid)
 const role=admin?'owner':access?.role,moderator=admin||role==='moderator',verifier=admin||role==='reviewer'
 const admitted=admin||access?.state==='active'
 const auth15=()=>check(req.method==='POST'&&req.headers.get('origin')===url.origin&&req.headers.get('x-damen')==='1'&&req.headers.get('content-type')?.startsWith('application/json'),403)
 if(path==='redeem'){
  auth15();check(!admitted&&!access&&email,403)
  const raw=await req.text();check(raw.length<1024)
  const b=JSON.parse(raw),token=await hash(clean(b.token,90)),mail=await hash(email)
  const result=await sql("UPDATE access15 SET state='active',uid=?,joined=? WHERE token=? AND mail=? AND expires>? AND state='pending' AND uid IS NULL",uid,now,token,mail,now).run()
  check(result.meta.changes,403,'الدعوة غير صالحة أو لا تطابق بريد الحساب')
  return json({ok:true})
 }
 if(!admitted){
  if(path==='me'&&req.method==='GET')return json({locked:true,suspended:access?.state==='suspended',saved:[]})
  check(false,403,'العضوية غير مفعلة')
 }
 const kind15=k=>check(admin||access.kind==='كلاهما'||access.kind===k,403,'اختر الصفة المحددة في الدعوة')
 const excluded15=async h=>{
  const rows=await all("SELECT dst AS x FROM blocks15 WHERE src=? UNION SELECT src FROM blocks15 WHERE dst=? UNION SELECT handle FROM members13 JOIN access15 USING(uid) WHERE state='suspended'",h,h)
  return new Set(rows.map(r=>r.x))
 }
 async function beta15(b){
  const m=await one('SELECT handle,visible FROM members13 WHERE uid=?',uid),h=m?.handle||''
  const analytics=admin||role==='analyst'
  if(!b){
   const result={prefs:await one('SELECT messages,comments FROM prefs15 WHERE uid=?',uid),blocks:await all('SELECT dst,p.alias FROM blocks15 JOIN members13 m ON m.handle=dst JOIN people p ON p.uid=m.uid WHERE src=?',h)}
   if(admin)result.members=await all('SELECT a.id,a.kind,a.role,a.state,a.expires,a.joined,a.hint,p.alias,EXISTS(SELECT 1 FROM members13 WHERE uid=a.uid) AS ready,CASE WHEN a.kind=\'مستثمر\' THEN EXISTS(SELECT 1 FROM saved WHERE uid=a.uid) ELSE EXISTS(SELECT 1 FROM proposals WHERE author=a.uid) END AS task,f.lang,f.rating,f.note,f.at AS rated FROM access15 a LEFT JOIN people p ON a.uid=p.uid LEFT JOIN pilot16 f ON f.uid=a.uid ORDER BY expires DESC LIMIT 300')
   if(moderator)result.flags=await all("SELECT id,kind,target,snapshot,reason,at,state FROM flags15 ORDER BY state='open' DESC,at DESC LIMIT 100")
   if(analytics){
    result.stats=await one(`SELECT (SELECT COUNT(*) FROM access15 WHERE state='active') AS members,(SELECT COUNT(*) FROM access15 WHERE state='pending' AND expires>?) AS waiting,(SELECT COUNT(*) FROM members13 WHERE visible=1) AS published,(SELECT COUNT(*) FROM firms14) AS firms,(SELECT COUNT(*) FROM flags15 WHERE state='open') AS reports,(SELECT COUNT(*) FROM sessions5 WHERE state='ended') AS episodes,(SELECT COUNT(*) FROM bookings5) AS bookings`,now)
    result.days=await all(`SELECT CAST((?-stamp)/86400000 AS INTEGER) AS day,COUNT(*) AS total,COUNT(DISTINCT person) AS participants FROM (SELECT at AS stamp,sender AS person FROM posts13 UNION ALL SELECT at,author FROM comments14) WHERE stamp>? GROUP BY day`,now,now-604800000)
   }
   return json(result)
  }
  const op=b.op
  if(op==='feedback'){
   check(!admin&&m,403)
   check(['ar','en'].includes(b.lang)&&Number.isInteger(b.rating)&&b.rating>=1&&b.rating<=5&&typeof b.note==='string'&&b.note.length<=500)
   await sql('INSERT INTO pilot16 VALUES(?,?,?,?,?) ON CONFLICT(uid) DO UPDATE SET lang=excluded.lang,rating=excluded.rating,note=excluded.note,at=excluded.at',uid,b.lang,b.rating,b.note.trim(),now).run()
   return json({ok:true})
  }
  if(op==='issue'){
   adminOnly();const mail=clean(b.email,200).toLowerCase()
   check(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)&&mail!==email&&['رائد أعمال','مستثمر'].includes(b.kind))
   const token=id(),expires=now+604800000,digest=await hash(mail)
   check(!await one("SELECT 1 FROM access15 WHERE mail=? AND uid IS NOT NULL",digest),409,'الحساب مسجل بالفعل')
   await db.batch([sql("UPDATE access15 SET state='cancelled' WHERE mail=? AND state='pending'",digest),sql('INSERT INTO access15(id,token,mail,hint,kind,expires) VALUES(?,?,?,?,?,?)',id(),await hash(token),digest,mail.slice(0,2)+'…@'+mail.split('@')[1],b.kind,expires)])
   return json({token,expires})
  }else if(['cancel','role','suspend','resume'].includes(op)){
   adminOnly()
   let cmd
   if(op==='role'){
    check(['member','moderator','analyst','reviewer'].includes(b.role))
    cmd=sql("UPDATE access15 SET role=? WHERE id=? AND state='active'",b.role,b.id)
   }else{
    const [src,dst]={cancel:['pending','cancelled'],suspend:['active','suspended'],resume:['suspended','active']}[op]
    cmd=sql('UPDATE access15 SET state=? WHERE id=? AND state=?',dst,b.id,src)
   }
   const res=await cmd.run();check(res.meta.changes,409)
   if(op==='suspend')await sql('DELETE FROM devices15 WHERE uid=(SELECT uid FROM access15 WHERE id=?)',b.id).run()
  }else if(op==='prefs'){
   await sql('INSERT OR REPLACE INTO prefs15 VALUES(?,?,?)',uid,+!!b.messages,+!!b.comments).run()
  }else if(op==='block'||op==='unblock'){
   const t=clean(b.target,80);check(h&&h!==t&&await one('SELECT 1 FROM members13 WHERE handle=?',t))
   if(op==='block')await db.batch([sql('INSERT OR IGNORE INTO blocks15 VALUES(?,?)',h,t),sql('DELETE FROM follows13 WHERE (src=? AND dst=?) OR (dst=? AND src=?)',h,t,h,t)])
   else await sql('DELETE FROM blocks15 WHERE src=? AND dst=?',h,t).run()
  }else if(op==='flag'){
   const t=clean(String(b.target),80)
   const q={member:'SELECT handle AS subject,bio AS body FROM members13 WHERE handle=?',post:'SELECT sender AS subject,body FROM posts13 WHERE id=?',comment:'SELECT author AS subject,body FROM comments14 WHERE id=?',firm:'SELECT owner AS subject,bio AS body FROM firms14 WHERE id=?'}
   check(Object.hasOwn(q,b.kind))
   const rec=await one(q[b.kind],t)
   check(rec&&rec.subject!==h&&!(await excluded15(h)).has(rec.subject)&&await one('SELECT 1 FROM members13 WHERE visible=1 AND handle=?',rec.subject),403)
   check(!await one("SELECT 1 FROM flags15 WHERE reporter=? AND kind=? AND target=? AND state='open'",uid,b.kind,t),409,'البلاغ قيد المراجعة')
   await sql('INSERT INTO flags15(id,reporter,kind,target,subject,snapshot,reason,at) VALUES(?,?,?,?,?,?,?,?)',id(),uid,b.kind,t,rec.subject,rec.body,clean(b.reason,500,3),now).run()
  }else if(op==='resolve'){
   check(moderator,403)
   const f=await one("SELECT * FROM flags15 WHERE id=? AND state='open'",b.id)
   check(f&&f.subject!==h&&f.reporter!==uid,403,'يلزم مشرف مستقل')
   const ops=[sql("UPDATE flags15 SET state=?,actor=? WHERE id=? AND state='open'",b.remove?'removed':'closed',uid,b.id)]
   if(b.remove){
    if(f.kind==='member')check(await one("SELECT 1 FROM access15 JOIN members13 USING(uid) WHERE handle=? AND state='active'",f.subject),409,'لا يمكن تعليق هذا الحساب')
    if(f.kind==='post')ops.push(sql('DELETE FROM posts13 WHERE id=?',f.target),sql('DELETE FROM cheers13 WHERE post=?',f.target),sql('DELETE FROM comments14 WHERE post=?',f.target))
    else if(f.kind==='comment')ops.push(sql('DELETE FROM comments14 WHERE id=?',f.target))
    else if(f.kind==='member'){adminOnly();ops.push(sql("UPDATE access15 SET state='suspended' WHERE uid=(SELECT uid FROM members13 WHERE handle=?)",f.subject),sql('DELETE FROM devices15 WHERE uid=(SELECT uid FROM members13 WHERE handle=?)',f.subject))}
    else{adminOnly();ops.push(sql('DELETE FROM media14 WHERE subject=?',f.target),sql('DELETE FROM comments14 WHERE post IN (SELECT id FROM posts13 WHERE firm=?)',f.target),sql('DELETE FROM cheers13 WHERE post IN (SELECT id FROM posts13 WHERE firm=?)',f.target),sql('DELETE FROM posts13 WHERE firm=?',f.target),sql('DELETE FROM firms14 WHERE id=?',f.target))}
   }
   const res=await db.batch(ops);check(res[0].meta.changes,409)
  }else return pushAction15(b)
  return json({ok:true})
 }
 if(path==='beta'&&req.method==='GET')return beta15()
 function base15(bytes){return btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')}
 async function keyPair15(){
  const row=await one('SELECT * FROM key15 WHERE id=1')
  if(row)return row
  const pair=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify'])
  const secret=JSON.stringify(await crypto.subtle.exportKey('jwk',pair.privateKey))
  const pub=base15(await crypto.subtle.exportKey('raw',pair.publicKey))
  await sql('INSERT OR IGNORE INTO key15 VALUES(1,?,?)',secret,pub).run()
  return one('SELECT * FROM key15 WHERE id=1')
 }
 async function pushAction15(b){
  if(b.op==='testPush'){
   const account=await one('SELECT handle FROM members13 WHERE uid=? AND visible=1',uid)
   check(account,400,'فعّل ظهور ملف المجتمع أولًا')
   const status=await pingDevice15(account.handle)
   check(status,502,'لم تقبل خدمة الإشعارات الاختبار. تحقق من تسجيل جهازك وإعدادات المتصفح.')
   return json({ok:true})
  }
  if(b.op==='key')return json({key:(await keyPair15()).pub})
  check(['subscribe','unsubscribe'].includes(b.op))
  const endpoint=clean(b.endpoint,2048)
  let u;try{u=new URL(endpoint)}catch{}
  check(u&&u.protocol==='https:'&&!u.port&&!u.username&&!u.password&&!u.hash&&['fcm.googleapis.com','updates.push.services.mozilla.com','web.push.apple.com'].includes(u.hostname)&&u.pathname.length>12,400,'خدمة التنبيهات لهذا المتصفح غير مدعومة')
  if(b.op==='subscribe')await sql('INSERT OR REPLACE INTO devices15 VALUES(?,?)',u.href,uid).run()
  else await sql('DELETE FROM devices15 WHERE endpoint=? AND uid=?',u.href,uid).run()
  return json({ok:true})
 }
 async function pingDevice15(target){
  const endpoints=await all('SELECT endpoint FROM devices15 JOIN members13 USING(uid) WHERE handle=? AND visible=1 LIMIT 5',target)
  if(!endpoints.length)return
  const pair=await keyPair15()
  const key=await crypto.subtle.importKey('jwk',JSON.parse(pair.secret),{name:'ECDSA',namedCurve:'P-256'},false,['sign'])
  const enc=x=>new TextEncoder().encode(x)
  const results=await Promise.allSettled(endpoints.map(async({endpoint})=>{
   const jwt=base15(enc('{"typ":"JWT","alg":"ES256"}'))+'.'+base15(enc(JSON.stringify({aud:new URL(endpoint).origin,exp:Math.floor(Date.now()/1000)+3600,sub:url.origin+'/desk/'})))
   const sig=await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,enc(jwt))
   const res=await fetch(endpoint,{method:'POST',redirect:'error',headers:{Authorization:'vapid t='+jwt+'.'+base15(sig)+', k='+pair.pub,TTL:'900',Urgency:'normal'},body:new Uint8Array(0),signal:AbortSignal.timeout(5000)})
   if([404,410].includes(res.status))await sql('DELETE FROM devices15 WHERE endpoint=?',endpoint).run()
   return res.ok
  }))
  return results.some(x=>x.status==='fulfilled'&&x.value)
 }
 function enqueue15(work){const job=work.catch(()=>{});if(ctx?.waitUntil)ctx.waitUntil(job);return job}
