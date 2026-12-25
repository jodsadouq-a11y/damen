async function arenaSnapshot(room,host,gen){
 const list=await all(`SELECT handle,seat,hand,asked,publishing,stamp,consent,member=? AS mine,p.alias,(SELECT json_extract(body,'$.title') FROM proposals WHERE id=a.venture AND status='accepted') AS venture FROM panel6 a LEFT JOIN people p ON p.uid=a.member WHERE room=? ORDER BY asked,handle`,uid,room)
 const current=list.find(x=>x.mine)
 if(!current)return null
 const c=await one('SELECT * FROM consent6 WHERE room=?',room)
 const stale=list.some(x=>x.stamp<now-25000)
 if(c&&(stale||c.state==='pending'&&now-c.started>90000||c.state==='recording'&&list.some(x=>x.consent!==c.token))){
  await sql('DELETE FROM consent6 WHERE room=? AND token=?',room,c.token).run()
  c.state='stopped'
 }
 if(stale&&host){
  const gone="SELECT handle FROM panel6 WHERE room=? AND stamp<?"
  const lost="SELECT id FROM negotiation6 WHERE room=? AND (founder IN ("+gone+") OR investor IN ("+gone+"))"
  const args=[room,room,now-25000,room,now-25000]
  await db.batch([sql("DELETE FROM whispers6 WHERE pair IN ("+lost+")",...args),sql("DELETE FROM negotiation6 WHERE id IN ("+lost+")",...args),sql("DELETE FROM panel6 WHERE room=? AND stamp<?",room,now-25000)])
 }
 const active=list.filter(x=>x.stamp>=now-25000)
 const members=active.map(x=>({handle:x.handle,seat:x.seat,hand:host||x.mine?x.hand:'',venture:x.seat==='founder'||host&&x.hand==='founder'?x.venture:null,alias:x.alias||'مشارك',mine:x.mine,publishing:x.publishing,approved:!!c&&x.consent===c.token}))
 const pairs=await all("SELECT id,founder,investor,initiator,state FROM negotiation6 WHERE room=? AND (founder=? OR investor=?)",room,current.handle,current.handle)
 const notes=pairs.length?await all('SELECT w.seq,w.pair,w.sender,w.body,w.stamp FROM whispers6 w JOIN negotiation6 n ON w.pair=n.id WHERE n.room=? AND (n.founder=? OR n.investor=?) ORDER BY w.seq DESC LIMIT 100',room,current.handle,current.handle):[]
 return {members,pairs,notes:notes.reverse(),record:c&&c.state!=='stopped'?c:null}
}
async function arenaCommand(b,show,host){
 const room=show.id,op=b.kind
 const seat=()=>one('SELECT * FROM panel6 WHERE room=? AND member=?',room,uid)
 const other=k=>one('SELECT * FROM panel6 WHERE room=? AND handle=? AND stamp>=?',room,clean(k),now-25000)
 const cancel=()=>sql('DELETE FROM consent6 WHERE room=?',room)
 const evict=handle=>[
  sql('DELETE FROM whispers6 WHERE pair IN (SELECT id FROM negotiation6 WHERE room=? AND (founder=? OR investor=?))',room,handle,handle),
  sql('DELETE FROM negotiation6 WHERE room=? AND (founder=? OR investor=?)',room,handle,handle)]
 let self=await seat()
 if(op==='enter6'){
  const stale=await all('SELECT handle FROM panel6 WHERE room=? AND stamp<?',room,now-25000)
  if(stale.length)await db.batch([cancel(),...stale.flatMap(x=>evict(x.handle)),sql('DELETE FROM panel6 WHERE room=? AND stamp<?',room,now-25000)])
  self=await seat()
  if(self&&b.handle===self.handle){
   await sql('UPDATE panel6 SET stamp=? WHERE handle=?',now,self.handle).run()
   return json({handle:self.handle})
  }
  const handle=id()
  if(self)await db.batch([cancel(),...evict(self.handle),sql('DELETE FROM panel6 WHERE handle=?',self.handle)])
  const added=await sql("INSERT INTO panel6(room,member,handle,seat,publishing,stamp) SELECT ?,?,?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM consent6 WHERE room=?)",room,uid,handle,host?'host':'watch',host?1:0,now,room).run()
  check(added.meta.changes,409,'الدخول متوقف أثناء طلب التسجيل أو التسجيل. انتظر انتهاءه.')
  return json({handle})
 }
 check(self&&self.handle===b.handle&&self.stamp>=now-25000,403,'انتهت عضوية الجلسة. عُد من غرفة الانتظار')
 if(self.seat==='founder'&&['beat6','publish6'].includes(op))check(await broadcast19(await one('SELECT * FROM proposals WHERE id=? AND author=?',self.venture,uid)),403)
 if(op==='beat6'){
  await sql('UPDATE panel6 SET stamp=? WHERE handle=?',now,self.handle).run()
 }else if(op==='leave6'){
  await db.batch([cancel(),...evict(self.handle),sql('DELETE FROM panel6 WHERE handle=?',self.handle)])
 }else if(op==='hand6'){
  check(!host&&self.seat==='watch'&&['','founder','investor','floor'].includes(b.role),403)
  if(['founder','investor'].includes(b.role))await gate23(uid,b.role)
  if(b.role==='investor')check(await one("SELECT 1 FROM people WHERE uid=? AND kind!='رائد أعمال'",uid),403)
  if(b.role==='founder')check(await broadcast19(await one('SELECT * FROM proposals WHERE id=? AND author=?',b.project||'',uid)),403,'يتطلب مقعد المؤسس مشروعًا مؤهلًا')
  await sql('UPDATE panel6 SET hand=?,asked=?,venture=? WHERE handle=?',b.role,now,b.role==='founder'?b.project:null,self.handle).run()
 }else if(op==='seat6'){
  const target=await other(b.target)
  check(target&&target.seat!=='host'&&(host||target.handle===self.handle&&b.seat==='watch'),403)
  if(b.seat==='deny'){
   await sql("UPDATE panel6 SET hand='' WHERE handle=?",target.handle).run()
  }else{
   check(b.seat==='watch'||target.hand&&((target.hand==='investor'&&['i1','i2','i3'].includes(b.seat))||['floor','founder'].includes(b.seat)&&target.hand===b.seat),409,'يلزم طلب انضمام مناسب')
   if(b.seat!=='watch')await verified17(target.member)
   if(['founder','i1','i2','i3'].includes(b.seat))await gate23(target.member,target.hand)
   if(b.seat==='founder')check(await broadcast19(await one('SELECT * FROM proposals WHERE id=? AND author=?',target.venture,target.member)),403)
   const r=await sql("UPDATE OR IGNORE panel6 SET seat=?,hand='',publishing=0 WHERE handle=? AND NOT EXISTS(SELECT 1 FROM consent6 WHERE room=?)",b.seat,target.handle,room).run()
   check(r.meta.changes,409,'المقعد مشغول أو التسجيل جارٍ. أوقف التسجيل أولًا')
   const remove=evict(target.handle)
   if(b.seat==='founder'){
    remove.push(sql('INSERT OR IGNORE INTO pitches21 VALUES(?,?)',target.venture,room))
    const prior=await one("SELECT handle FROM panel6 WHERE room=? AND seat='host'",room)
    if(prior)remove.push(...evict(prior.handle))
   }
   await db.batch(remove)
  }
 }else if(op==='publish6'){
  check(!host&&self.seat!=='watch',403)
  await db.batch([cancel(),sql('UPDATE panel6 SET publishing=? WHERE handle=?',b.on?1:0,self.handle)])
 }else if(op==='request6'){
  check(host,403)
  const token=id()
  const r=await sql("INSERT OR IGNORE INTO consent6 SELECT ?,?,'pending',? WHERE NOT EXISTS (SELECT 1 FROM panel6 WHERE room=? AND stamp<?)",room,token,now,room,now-25000).run()
  check(r.meta.changes,409,'انتظر تحديث قائمة الحضور أو إنهاء الطلب السابق')
  await event(room,'record_request',token).run()
 }else if(['yes6','no6','record6'].includes(op)){
  const token=clean(b.token)
  const rec=await one('SELECT * FROM consent6 WHERE room=? AND token=?',room,token)
  check(rec,409,'انتهى الطلب')
  if(op==='no6'){
   await db.batch([sql('DELETE FROM consent6 WHERE room=? AND token=?',room,token),event(room,'record_stop',token)])
  }else if(op==='yes6'){
   check(rec.state==='pending'&&now-rec.started<90000,409)
   await db.batch([sql('UPDATE panel6 SET consent=? WHERE handle=?',token,self.handle),event(room,'record_consent',token)])
  }else{
   check(host,403)
   const r=await sql("UPDATE consent6 SET state='recording' WHERE room=? AND token=? AND state='pending' AND started>? AND NOT EXISTS (SELECT 1 FROM panel6 WHERE room=? AND (consent<>? OR stamp<?))",room,token,now-90000,room,token,now-25000).run()
   check(r.meta.changes,409,'لم تكتمل موافقة جميع الحاضرين')
   await event(room,'record_start',token).run()
  }
 }else if(op==='call6'||op==='reply6'){
  const dest=await other(b.target)
  check(dest&&dest.handle!==self.handle&&(op==='call6'?dest.publishing&&dest.seat!=='host':self.publishing&&self.seat!=='host'),403)
  const body=clean(b.body,38000)
  const n=await one("SELECT COUNT(*) n FROM messages WHERE room=? AND sender=? AND at>? AND kind IN ('call6','reply6')",room,self.handle,now-10000)
  check(n.n<40,429)
  await sql('INSERT INTO messages(room,sender,recipient,kind,body,at) VALUES(?,?,?,?,?,?)',room,self.handle,dest.member,op,body,now).run()
 }else if(op==='invite6'){
  const peer=await other(b.target);check(peer&&peer.handle!==self.handle,403)
  const founder=await one("SELECT handle FROM panel6 WHERE room=? AND seat IN ('founder','host') AND stamp>=? ORDER BY seat LIMIT 1",room,now-25000)
  const investor=[self,peer].find(x=>['i1','i2','i3'].includes(x.seat))
  check(investor&&[self.handle,peer.handle].includes(founder?.handle),403,'التفاوض بين المؤسس وأعضاء اللجنة فقط')
  await sql("INSERT OR IGNORE INTO negotiation6 VALUES(?,?,?,?,?,'pending')",room,id(),founder.handle,investor.handle,self.handle).run()
 }else if(['accept6','close6','text6'].includes(op)){
  const pair=await one('SELECT * FROM negotiation6 WHERE room=? AND id=? AND (investor=? OR founder=?)',room,clean(b.pair),self.handle,self.handle)
  check(pair,403)
  if(op==='accept6'){
   check(pair.initiator!==self.handle,403)
   await sql("UPDATE negotiation6 SET state='open' WHERE id=?",pair.id).run()
  }else if(op==='close6'){
   await db.batch([sql('DELETE FROM whispers6 WHERE pair=?',pair.id),sql('DELETE FROM negotiation6 WHERE id=?',pair.id)])
  }else{
   check(pair.state==='open',403)
   await sql("INSERT INTO whispers6(room,pair,sender,body,stamp) SELECT ?,?,?,?,? WHERE EXISTS(SELECT 1 FROM negotiation6 WHERE id=? AND state='open')",room,pair.id,self.handle,clean(b.text,800),now,pair.id).run()
  }
 }else check(false)
 return json({ok:true})
}
