async function readRound7(room){
 const row=await one('SELECT body FROM rounds7 WHERE room=?',room)
 return row?JSON.parse(row.body):null
}
async function roundFeed7(room){
 const r=await readRound7(room)
 if(!r)return null
 const m=await one('SELECT seat,handle FROM panel6 WHERE room=? AND member=? AND stamp>=?',room,uid,now-25000)
 return m?view7(r,m):null
}
async function roundCommand7(b,room){
 const members=await all("SELECT handle,seat,member=? AS mine,coalesce(alias,'مشارك') AS alias FROM panel6 a LEFT JOIN people p ON p.uid=a.member WHERE room=? AND stamp>=?",uid,room,now-25000)
 const m=members.find(x=>x.mine)
 check(m&&m.handle===b.handle,403,'ادخل إلى جلسة الفيديو أولًا')
 const r=await readRound7(room)
 let next
 if(!r){
  check(m.seat==='host'&&b.action==='init',403)
  try{next=new7(b)}catch(e){check(false,400,e.message)}
  const a=await sql('INSERT OR IGNORE INTO rounds7 SELECT id,1,? FROM shows WHERE id=? AND until_ms>?',JSON.stringify(next),room,now).run()
  check(a.meta.changes,409,'بدأت الجولة بالفعل')
  await sql('UPDATE stage SET locked=1 WHERE room=?',room).run()
 }else{
  const old=r.version
  if(b.action!=='submit')check(b.version===old,409,'تغيّرت الجولة، راجع آخر تحديث وأعد المحاولة')
  if(['submit','jointChat','jointEdit'].includes(b.action))check(!await one('SELECT member FROM attendance WHERE room=? AND member=? AND muted=1',room,uid),403,'المشاركة موقوفة')
  try{next=apply7(r,m,members,b,now)}catch(e){check(false,409,e.message)}
  const a=await sql('UPDATE rounds7 SET version=?,body=? WHERE room=? AND version=?',next.version,JSON.stringify(next),room,old).run()
  check(a.meta.changes,409,'وصل تحديث آخر. حاول مجددًا')
 }
 return json({round:view7(next,m),now})
}
