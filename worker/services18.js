 const kinds=['academy','incubator','accelerator','sponsor','expert','premium','audit']
 const verified=admin||await valid17(uid)
 await sql("UPDATE orders18 SET stage='done',rev=rev+1,updated=? WHERE expires<=? AND stage='active'",now,now).run()
 if(!b){
  const orders=await all(`SELECT o.*,p.name,u.alias,s.title AS episode,json_extract(v.body,'$.title') AS venture
  FROM orders18 o LEFT JOIN providers18 p ON p.id=o.provider JOIN people u ON u.uid=o.client LEFT JOIN sessions5 s ON o.session=s.id LEFT JOIN proposals v ON v.id=o.project WHERE ?=1 OR o.client=? ORDER BY o.updated DESC`,+admin,uid)
  for(const o of orders)delete o.client
  return json({verified,orders,providers:admin?await all('SELECT * FROM providers18 ORDER BY name'):[],now})
 }
 check(verified,403)
 const {op,kind}=b
 const run=async (stmt,key,action)=>{
  const rows=await db.batch([stmt,sql('INSERT INTO events(actor,item,action,note,at) SELECT ?,?,?,?,? WHERE changes()=1',uid,key,'services18',action,now)])
  check(rows[0].meta.changes,409,'تغيّرت الحالة أو يوجد طلب أو حجز سابق · Refresh or check availability')
  return json({id:key})
 }
 if(op==='provider'){
  adminOnly();check(kinds.includes(kind))
  const key=id()
  return run(sql('INSERT OR IGNORE INTO providers18(id,kind,name,agreement) VALUES(?,?,?,?)',key,kind,clean(b.name,90,2),clean(b.agreement,150,3)),key,op)
 }
 if(op==='toggle'){
  adminOnly();const key=clean(b.id)
  return run(sql('UPDATE providers18 SET enabled=? WHERE id=? AND enabled=?',b.enabled?1:0,key,b.enabled?0:1),key,op)
 }
 const live=async s=>check(await one("SELECT id FROM sessions5 WHERE id=? AND state='scheduled' AND planned>?",s,now),409,'اختر حلقة قادمة')
 const investor=async()=>check(await one("SELECT 1 FROM people WHERE uid=? AND kind!='رائد أعمال'",uid),403)
 if(op==='request'){
  check(!admin&&kinds.includes(kind),403)
  if(kind==='premium')await investor()
  const project=['audit','incubator','accelerator'].includes(kind)?clean(b.project):''
  if(project)check(await one('SELECT id FROM proposals WHERE id=? AND author=?',project,uid),403)
  const session=kind==='sponsor'?clean(b.session):''
  if(session)await live(session)
  const key=id()
  return run(sql("INSERT OR IGNORE INTO orders18(id,client,kind,brief,project,session,stage,updated) VALUES(?,?,?,?,?,?,'requested',?)",key,uid,kind,clean(b.brief,500,5),project,session,now),key,op)
 }
 const key=clean(b.id),r=await one('SELECT * FROM orders18 WHERE id=?',key)
 check(r&&(r.client===uid||admin),403);check(b.rev===r.rev,409)
 const update=(stage,fields='',args=[])=>run(sql('UPDATE OR IGNORE orders18 SET stage=?,updated=?,rev=rev+1'+fields+' WHERE id=? AND rev=?',stage,now,...args,key,r.rev),key,stage)
 if(op==='cancel'){
  check(['requested','quoted','active'].includes(r.stage),409)
  return update('cancelled',',result=?',[clean(b.result,300,3)])
 }
 if(op==='quote'){
  adminOnly();check(['requested','quoted'].includes(r.stage),409)
  const provider=clean(b.provider)
  check(await one('SELECT id FROM providers18 WHERE id=? AND kind=? AND enabled=1',provider,r.kind),409)
  check(['SAR','ILS','JOD','USD'].includes(b.currency))
  const scale=b.currency==='JOD'?1000:100
  check(typeof b.price==='string'&&/^\d{1,7}(\.\d{1,3})?$/.test(b.price)&&+b.price>0&&(b.price.split('.')[1]||'').length<=(scale===100?2:3))
  const price=Math.round(+b.price*scale),share=b.share
  check(Number.isInteger(share)&&share>=0&&share<=100)
  let slot=null
  if(r.kind==='expert'){
   slot=b.slot;check(Number.isSafeInteger(slot)&&slot>now&&slot<now+31536000000&&slot%1800000===0,400,'اختر موعدًا عند :00 أو :30')
  }
  if(r.session)await live(r.session)
  return update('quoted',',provider=?,terms=?,price=?,currency=?,share=?,fee=?,slot=?',[provider,clean(b.terms,700,8),price,b.currency,share,Math.round(price*share/100),slot])
 }
 if(op==='accept'){
  check(!admin&&r.stage==='quoted',403)
  check(await one('SELECT id FROM providers18 WHERE id=? AND enabled=1',r.provider),409)
  if(r.slot)check(r.slot>now,409)
  if(r.session)await live(r.session)
  if(r.kind==='premium')await investor()
  return update('active',',expires=?',[['premium','accelerator'].includes(r.kind)?now+30*86400000:null])
 }
 if(op==='exam'){
  check(!admin&&r.kind==='academy'&&r.stage==='active',403)
  check(JSON.stringify(b.answers)==='[1,0,2]',400,'راجع الدرس وحاول مجددًا · Review the lesson and retry')
  return update('done',',cert=?,result=?',[id(),(await one('SELECT alias FROM people WHERE uid=?',uid)).alias])
 }
 if(op==='deliver'){
  adminOnly();check(r.stage==='active'&&!r.expires&&r.kind!=='academy',409)
  check(!r.slot||now>=r.slot+1800000,409,'لم ينته الموعد بعد')
  if(r.session)check(await one("SELECT id FROM sessions5 WHERE id=? AND state='ended'",r.session),409)
  return update('done',',result=?',[clean(b.result,1000,8)])
 }
 check(false)
