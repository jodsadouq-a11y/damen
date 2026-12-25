async function community13(b){
 const mine=await one('SELECT handle,bio,market,sector,visible FROM members13 WHERE uid=?',uid)
 const h=mine?.handle||''
 const excluded=await excluded15(h)
 const allowed=key=>!excluded.has(key)
 const open15=async(t,field)=>check(allowed(t)&&!await one('SELECT 1 FROM prefs15 JOIN members13 USING(uid) WHERE handle=? AND '+field+'=0',t),403,'إعدادات الخصوصية تمنع هذا الإجراء')
 const active=()=>check(mine?.visible,403,'فعّل ظهور ملفك في المجتمع أولًا')
 const mutual=async target=>{
  active();check(allowed(target),403)
  check(await one('SELECT 1 FROM members13 WHERE handle=? AND visible=1 AND EXISTS(SELECT 1 FROM follows13 WHERE src=? AND dst=?) AND EXISTS(SELECT 1 FROM follows13 WHERE src=? AND dst=?)',target,h,target,target,h),403,'المراسلة متاحة عند المتابعة المتبادلة فقط')
 }
 const news=()=>all(`SELECT n.actor,n.id,n.kind,n.subject,n.at,n.seen,p.alias FROM notices14 n LEFT JOIN members13 m ON m.handle=n.actor LEFT JOIN people p ON p.uid=m.uid WHERE n.recipient=? AND (n.actor IS NULL OR m.visible=1) ORDER BY n.id DESC LIMIT 80`,h).then(rows=>rows.filter(x=>allowed(x.actor)))
 const notify=async(to,kind,subject,actor=h)=>{
  if(to&&to!==actor&&allowed(to)){await sql('INSERT INTO notices14(recipient,actor,kind,subject,at) VALUES(?,?,?,?,?)',to,actor,kind,String(subject),now).run();enqueue15(pingDevice15(to))}
 }
 const owns=async subject=>subject===h||await one('SELECT 1 FROM firms14 WHERE owner=? AND id=?',h,subject)
 const web14=v=>{if(!v)return '';const s=clean(v,400);let u;try{u=new URL(s)}catch{}check(u?.protocol==='https:'&&!u.username&&!u.password,400,'أدخل رابط HTTPS صالحًا');return u.href}
 if(!b&&url.searchParams.has('alerts'))return json({alerts:h?await news():[]})
 if(!b&&url.searchParams.has('photo')){
  const subject=url.searchParams.get('photo'),slot=url.searchParams.get('slot')
  check(allowed(subject)&&allowed((await one('SELECT owner FROM firms14 WHERE id=?',subject))?.owner),404)
  const media=await one('SELECT data FROM media14 WHERE subject=? AND slot=? AND EXISTS(SELECT 1 FROM members13 WHERE (handle=? OR handle=(SELECT owner FROM firms14 WHERE id=?)) AND (visible=1 OR uid=?))',subject,slot,subject,subject,uid)
  check(media,404)
  return new Response(Uint8Array.from(atob(media.data),c=>c.charCodeAt(0)),{headers:{...headers,'Content-Type':'image/jpeg','Content-Security-Policy':"default-src 'none'; sandbox"}})
 }
 if(!b&&url.searchParams.has('thread')){
  const post=Number(url.searchParams.get('thread'))
  const row=await one('SELECT p.* FROM posts13 p JOIN members13 m ON m.handle=p.sender WHERE p.id=? AND m.visible=1',post)
  check(row&&allowed(row.sender),404,'المنشور غير متاح')
  return json({row,comments:await all('SELECT c.* FROM comments14 c JOIN members13 m ON m.handle=c.author WHERE post=? AND visible=1 ORDER BY c.id',post).then(rows=>rows.filter(x=>allowed(x.author)))})
 }
 if(!b){
  const peer=url.searchParams.get('peer')
  if(peer){
   await mutual(peer)
   const before=Number(url.searchParams.get('before')||Number.MAX_SAFE_INTEGER)
   check(Number.isSafeInteger(before)&&before>0)
   const rows=await all('SELECT id,sender,body,at FROM letters13 WHERE id<? AND ((sender=? AND recipient=?) OR (sender=? AND recipient=?)) ORDER BY id DESC LIMIT 60',before,h,peer,peer,h)
   return json({rows:rows.reverse()})
  }
  const people=await all(`SELECT m.handle,EXISTS(SELECT 1 FROM reviews14 WHERE handle=m.handle AND state='approved') AS verified,p.alias,p.kind,m.bio,m.market,m.sector,
    (SELECT count(*) FROM follows13 WHERE dst=m.handle) AS fans,
    EXISTS(SELECT 1 FROM follows13 WHERE src=? AND dst=m.handle) AS following,
    EXISTS(SELECT 1 FROM follows13 WHERE src=m.handle AND dst=?) AS follows,
    (SELECT count(*) FROM letters13 WHERE recipient=? AND sender=m.handle AND seen=0) AS unread,
    (SELECT max(id) FROM letters13 WHERE (sender=m.handle AND recipient=?) OR (sender=? AND recipient=m.handle)) AS recent
    FROM members13 m JOIN people p ON m.uid=p.uid WHERE visible=1 ORDER BY p.alias`,h,h,h,h,h)
  const posts=await all(`SELECT p.*,(SELECT count(*) FROM comments14 c JOIN members13 u ON u.handle=c.author WHERE u.visible=1 AND c.post=p.id) AS comments,(SELECT count(*) FROM cheers13 WHERE post=p.id) AS cheers,EXISTS(SELECT 1 FROM cheers13 WHERE post=p.id AND member=?) AS liked FROM posts13 p JOIN members13 m ON p.sender=m.handle WHERE m.visible=1 ORDER BY p.id DESC LIMIT 300`,h)
  const episodes=await all("SELECT s.id,s.title,s.started,s.ended,s.mode,s.host=? AS mine,e.summary FROM sessions5 s LEFT JOIN episodes13 e ON s.id=e.room WHERE s.state='ended' AND (s.host=? OR e.room IS NOT NULL) ORDER BY s.ended DESC",uid,uid)
  const firms=await all('SELECT f.* FROM firms14 f JOIN members13 m ON f.owner=m.handle WHERE m.visible=1 ORDER BY updated DESC')
  const photos=await all('SELECT subject,slot FROM media14 WHERE EXISTS(SELECT 1 FROM members13 m WHERE (m.handle=subject OR m.handle=(SELECT owner FROM firms14 WHERE id=subject)) AND (m.visible=1 OR m.uid=?))',uid)
  const review=await one('SELECT * FROM reviews14 WHERE handle=?',h)
  const requests=verifier?await all("SELECT r.* FROM reviews14 r JOIN members13 m ON m.handle=r.handle WHERE visible=1 AND state IN ('pending','approved') ORDER BY at DESC"):[]
  return json({mine,people:people.filter(x=>allowed(x.handle)),posts:posts.filter(x=>allowed(x.sender)),episodes,firms:firms.filter(x=>allowed(x.owner)),photos:photos.filter(x=>allowed(x.subject)&&!firms.some(f=>f.id===x.subject&&!allowed(f.owner))),review,requests,alerts:h?await news():[]})
 }
 const op=b.op
 if(!admin){
  if(!['profile','verify','read','delete','removeComment'].includes(op))await verified17(uid)
  if(op==='firm'||op==='post'&&(b.firm||(await one('SELECT kind FROM people WHERE uid=?',uid))?.kind!=='مستثمر'))check(await pitch17(uid),403,'نشر المؤسسين متاح بعد اعتماد المشروع')
 }
 if(op==='read'){
  check(Number.isSafeInteger(b.last));await sql('UPDATE notices14 SET seen=1 WHERE recipient=? AND id<=?',h,b.last).run()
 }else if(op==='moderate'){
  check(verifier,403)
  const state=b.state
  check(['approved','rejected','revoked'].includes(state)&&h!==b.target,403,'لا يمكن اعتماد حسابك بنفسك')
  const res=await sql("UPDATE reviews14 SET state=?,note=?,at=? WHERE handle=? AND revision=? AND state=? AND EXISTS(SELECT 1 FROM members13 WHERE handle=? AND visible=1 AND uid<>?)",state,clean(b.note,300),now,b.target,b.rev,state==='revoked'?'approved':'pending',b.target,uid).run()
  check(res.meta.changes,409,'تغيّر الطلب أو لم يعد متاحًا')
  await notify(b.target,'review','verify',null)
 }else if(op==='verify'){
  active()
  const evidence=web14(b.url);check(evidence)
  const res=await sql("INSERT INTO reviews14 VALUES(?,?,'pending','',?,?) ON CONFLICT(handle) DO UPDATE SET state='pending',evidence=excluded.evidence,revision=excluded.revision,at=excluded.at,note='' WHERE state NOT IN ('approved','pending')",h,evidence,id(),now).run()
  check(res.meta.changes,409)
 }else if(op==='firm'){
  active()
  const title=clean(b.title,80),bio=clean(b.bio,700),sector=clean(b.sector,60),website=web14(b.website)
  check(Object.hasOwn(markets,b.market))
  const firm=b.id?clean(b.id):id()
  if(b.id){
   const res=await sql('UPDATE firms14 SET title=?,sector=?,market=?,bio=?,website=?,updated=? WHERE id=? AND owner=?',title,sector,b.market,bio,website,now,firm,h).run()
   check(res.meta.changes,403)
  }else await sql('INSERT INTO firms14 VALUES(?,?,?,?,?,?,?,?)',firm,h,title,sector,b.market,bio,website,now).run()
  return json({firm})
 }else if(op==='photo'){
  check(h&&typeof b.subject==='string'&&await owns(b.subject)&&['avatar','cover'].includes(b.slot),403)
  if(b.remove===true)await sql('DELETE FROM media14 WHERE subject=? AND slot=?',b.subject,b.slot).run()
  else{
   const data=clean(b.data,320000)
   check(data.startsWith('/9j/')&&/^[A-Za-z0-9+/]+={0,2}$/.test(data)&&data.length%4===0)
   const bytes=atob(data);check(bytes.endsWith('\xff\xd9')&&bytes.length>100)
   await sql('INSERT OR REPLACE INTO media14 VALUES(?,?,?)',b.subject,b.slot,data).run()
  }
 }else if(op==='comment'){
  active()
  const post=await one('SELECT p.sender FROM posts13 p JOIN members13 m ON m.handle=p.sender WHERE p.id=? AND visible=1',b.post)
  check(post&&allowed(post.sender),404);if(post.sender!==h)await open15(post.sender,'comments')
  await sql('INSERT INTO comments14(post,author,body,at) VALUES(?,?,?,?)',b.post,h,clean(b.body,800),now).run()
  await notify(post.sender,'comment',b.post)
 }else if(op==='uncomment'){
  const res=await sql('DELETE FROM comments14 WHERE id=? AND (author=? OR ?=1 OR post IN (SELECT id FROM posts13 WHERE sender=?))',b.id,h,+admin,h).run()
  check(res.meta.changes,403)
 }else
 if(op==='profile'){
  kind15(b.kind)
  const alias=clean(b.alias,45,2),bio=clean(b.bio,280),market=clean(b.market,30),sector=clean(b.sector,60)
  check(['مستثمر','رائد أعمال','كلاهما'].includes(b.kind)&&Object.hasOwn(markets,market)&&typeof b.visible==='boolean')
  const ops=[sql('INSERT INTO people VALUES(?,?,?,?) ON CONFLICT(uid) DO UPDATE SET alias=excluded.alias,kind=excluded.kind,updated=excluded.updated',uid,alias,b.kind,now),
   sql('INSERT INTO members13 VALUES(?,?,?,?,?,?) ON CONFLICT(uid) DO UPDATE SET bio=excluded.bio,market=excluded.market,sector=excluded.sector,visible=excluded.visible',uid,h||id(),bio,market,sector,+b.visible)]
  if(!b.visible&&h)ops.push(sql('DELETE FROM follows13 WHERE src=? OR dst=?',h,h))
  ops.push(sql("DELETE FROM reviews14 WHERE handle=? AND EXISTS(SELECT 1 FROM members13 m JOIN people p ON p.uid=m.uid WHERE m.handle=? AND (p.alias<>? OR p.kind<>? OR m.bio<>? OR m.sector<>? OR m.market<>?))",h,h,alias,b.kind,bio,sector,b.market))
  ops.unshift(ops.pop())
  await db.batch(ops)
 }else if(op==='episode'){
  const room=clean(b.room)
  check(await one("SELECT 1 FROM sessions5 WHERE host=? AND id=? AND state='ended'",uid,room),403)
  if(b.remove===true)await sql('DELETE FROM episodes13 WHERE room=?',room).run()
  else await sql('INSERT OR REPLACE INTO episodes13 VALUES(?,?)',room,clean(b.summary,1500)).run()
 }else if(op==='delete'){
  check(await one('SELECT 1 FROM posts13 WHERE id=? AND (sender=? OR ?=1)',b.post,h,+admin),403)
  await db.batch([sql('DELETE FROM posts13 WHERE id=?',b.post),sql('DELETE FROM cheers13 WHERE post=?',b.post),sql('DELETE FROM comments14 WHERE post=?',b.post)])
 }else{
  active()
  if(op==='post'){
   if(b.firm)check(await one('SELECT 1 FROM firms14 WHERE id=? AND owner=?',b.firm,h),403)
   const result=await sql('INSERT INTO posts13(sender,body,at,firm) VALUES(?,?,?,?)',h,clean(b.body,1200),now,b.firm||null).run()
   await sql("INSERT INTO notices14(recipient,actor,kind,subject,at) SELECT src,?,'post',?,? FROM follows13 WHERE dst=?",h,String(result.meta.last_row_id??result.meta.lastInsertRowid),now,h).run()
   enqueue15((async()=>{const recipients=await all('SELECT DISTINCT src FROM follows13 JOIN members13 ON src=handle JOIN devices15 USING(uid) WHERE dst=?',h);await Promise.allSettled(recipients.filter(x=>allowed(x.src)).map(x=>pingDevice15(x.src)))})())
  }
  else if(op==='like'){
   check(allowed((await one('SELECT sender FROM posts13 WHERE id=?',b.post))?.sender),403)
   check(typeof b.value==='boolean'&&await one('SELECT 1 FROM posts13 p JOIN members13 m ON p.sender=m.handle WHERE p.id=? AND m.visible=1',b.post))
   const res=await sql(b.value?'INSERT OR IGNORE INTO cheers13 VALUES(?,?)':'DELETE FROM cheers13 WHERE post=? AND member=?',b.post,h).run()
    if(b.value&&res.meta.changes)await notify((await one('SELECT sender FROM posts13 WHERE id=?',b.post))?.sender,'like',b.post)
  }else{
   const t=clean(b.target,60)
   check(t!==h&&allowed(t),403)
   if(op==='follow'){
    check(typeof b.value==='boolean'&&await one('SELECT 1 FROM members13 WHERE handle=? AND visible=1',t))
    const res=await sql(b.value?'INSERT OR IGNORE INTO follows13 VALUES(?,?)':'DELETE FROM follows13 WHERE src=? AND dst=?',h,t).run()
    if(b.value&&res.meta.changes)await notify(t,'follow',h)
   }else{
    await mutual(t)
    if(op==='seen')await sql('UPDATE letters13 SET seen=1 WHERE sender=? AND recipient=? AND id<=?',t,h,b.last).run()
    else{
     check(op==='send');await open15(t,'messages');await open15(h,'messages')
     const result=await sql('INSERT INTO letters13(sender,recipient,body,at) SELECT ?,?,?,? WHERE EXISTS(SELECT 1 FROM follows13 WHERE src=? AND dst=?) AND EXISTS(SELECT 1 FROM follows13 WHERE src=? AND dst=?)',h,t,clean(b.body,1200),now,h,t,t,h).run()
     check(result.meta.changes,403);await notify(t,'mail',h)
    }
   }
  }
 }
 return json({ok:true})
}
if(req.method==='GET'&&path==='community')return community13()
