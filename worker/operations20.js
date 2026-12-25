 const dept20=async()=>admin?'owner':(await one('SELECT dept FROM roster20 WHERE uid=?',uid))?.dept||'member'
 const allocation20=async key=>{
  const q=sql(`INSERT OR IGNORE INTO jobs20(project,revision,worker,stamp)
   SELECT p.id,p.revision,e.uid,? FROM proposals p JOIN eligible20 e ON e.project=p.id AND e.dept='review'
   WHERE p.id=? AND p.status IN ('pending','idea')
   ORDER BY (SELECT count(*) FROM jobs20 j JOIN proposals v ON v.id=j.project AND v.revision=j.revision WHERE j.worker=e.uid AND j.opinion IS NULL),e.id LIMIT 1`,now,key)
  await q.run()
 }
 async function distribute20(){
  await sql("DELETE FROM jobs20 WHERE opinion IS NULL AND NOT EXISTS(SELECT 1 FROM eligible20 e WHERE e.project=jobs20.project AND e.uid=jobs20.worker AND dept='review')").run()
  const todo=await all("SELECT p.id FROM proposals p WHERE p.status IN ('idea','pending') AND NOT EXISTS(SELECT 1 FROM jobs20 j WHERE j.project=p.id AND j.revision=p.revision) ORDER BY p.updated LIMIT 15")
  for(const p of todo)await allocation20(p.id)
 }
 const ballot20=`SELECT v.project,v.revision,v.report,v.worker,v.vote,v.note,e.alias FROM votes20 v JOIN eligible20 e ON e.uid=v.worker AND e.project=v.project AND e.dept='committee' JOIN proposals p ON p.id=v.project AND p.revision=v.revision JOIN insights19 i ON i.project=p.id AND i.revision=v.report AND i.state='approved' WHERE p.status='final' AND v.withdrawn=0`
 async function gate20(p,next){
  const report=await one("SELECT * FROM insights19 WHERE project=? AND state='approved'",p.id)
  check(report&&report.source===(await source19(p,JSON.parse(p.data))).source,409,'اعتمد تقريرًا حديثًا أولًا · Current reviewed report required')
  const votes=await all(ballot20+' AND p.id=?',p.id)
  check(votes.length===3&&votes.filter(x=>x.vote===next).length>=2,409,'يلزم صوتان متوافقان من لجنة مكتملة · Two matching votes required')
  return report.revision
 }
 async function ops20(b){
  const dept=await dept20(),lead=admin,board=lead||dept==='analyst',support=lead||dept==='support',studio=lead||dept==='production',judge=dept==='committee',review=dept==='review'
  const run=async(stmt,item,action)=>{
   const result=await db.batch([stmt,sql('INSERT INTO events(actor,item,action,note,at) SELECT ?,?,?,?,? WHERE changes()=1',uid,item,'ops20',action,now)])
   check(result[0].meta.changes,409,'تغيّرت الحالة، حدّث الصفحة · Refresh and retry')
   return json({ok:true,id:item})
  }
  if(!b){
   const out={dept,now}
   out.tickets=await all('SELECT t.id,t.category,t.details,t.stage,t.reply,t.stamp,t.author=? AS mine,p.alias FROM tickets20 t LEFT JOIN people p ON p.uid=t.author WHERE t.author=? OR ?=1 ORDER BY t.stamp DESC',uid,uid,+support)
   out.inbox=await all("SELECT id,subject,stamp,seen FROM inbox20 WHERE recipient=? ORDER BY stamp DESC LIMIT 60",uid)
   if(dept==='member')return json(out)
   out.tasks=await all("SELECT t.id,t.body,t.due,t.stage,t.stamp,p.alias,t.worker=? AS mine FROM tasks20 t JOIN people p ON p.uid=t.worker WHERE t.worker=? OR ?=1 ORDER BY t.stage='done',t.due",uid,uid,+lead)
   if(lead){
    out.people=await all("SELECT a.id,p.alias,p.kind,coalesce(s.dept,'off') AS dept,r.uid IS NOT NULL AS active FROM access15 a JOIN people p ON p.uid=a.uid LEFT JOIN staff20 s ON s.uid=a.uid LEFT JOIN roster20 r ON r.uid=a.uid WHERE a.state='active' AND EXISTS(SELECT 1 FROM identity17 i WHERE i.uid=a.uid AND i.alias=p.alias AND i.kind=p.kind AND i.state='approved') ORDER BY p.alias")
    out.conflicts=await all("SELECT c.reason,c.stamp,u.alias,json_extract(p.body,'$.title') AS title FROM conflicts20 c JOIN people u ON u.uid=c.worker JOIN proposals p ON p.id=c.project ORDER BY stamp DESC")
    out.minutes=await all("SELECT v.revision,v.report,v.vote,v.note,v.stamp,v.withdrawn,p.alias,json_extract(q.body,'$.title') AS title FROM votes20 v JOIN proposals q ON q.id=v.project JOIN people p ON p.uid=v.worker WHERE v.vote IS NOT NULL ORDER BY v.stamp DESC LIMIT 100")
    out.frequent=await all("SELECT p.alias,count(*) AS n FROM orders18 o JOIN people p ON p.uid=o.client WHERE o.stage='cancelled' AND o.updated>? GROUP BY o.client HAVING count(*)>=3",now-604800000)
    out.alerts=await all("SELECT kind,target,count(DISTINCT reporter) AS n FROM flags15 WHERE state='open' GROUP BY kind,target HAVING COUNT(DISTINCT reporter)>=2")
    out.mismatches=await all("SELECT p.id,json_extract(p.body,'$.title') AS title FROM insights19 i JOIN proposals p ON p.id=i.project WHERE json_array_length(i.report,'$.differences')>0 AND i.state!='approved'")
    out.audit=await all("SELECT e.at,e.note,e.item,p.alias FROM events e LEFT JOIN people p ON p.uid=e.actor WHERE e.action='ops20' ORDER BY e.id DESC LIMIT 40")
   }
   if(board){
    const day=86400000
    out.metrics=await one(`SELECT (SELECT count(*) FROM access15 WHERE state='active') AS members,(SELECT count(*) FROM proposals WHERE status='accepted') AS qualified,(SELECT count(*) FROM proposals) AS total,(SELECT count(*) FROM tickets20 WHERE stage!='closed') AS waiting,(SELECT count(*) FROM sessions5 WHERE state='ended') AS episodes,(SELECT count(*) FROM tasks20 WHERE stage!='done' AND due<?) AS overdue`,now)
    out.growth=await all("SELECT CAST((?-joined)/86400000 AS INTEGER) AS day,count(*) AS n FROM access15 WHERE joined>? AND joined<=? GROUP BY day",now,now-14*day,now)
    out.revenue=await all("SELECT currency,kind,count(*) AS n,sum(fee) AS fee,sum(price) AS value FROM orders18 WHERE stage IN ('active','done') GROUP BY currency,kind")
    out.performance=await all("SELECT u.alias,count(*) AS reviews FROM jobs20 j JOIN people u ON u.uid=j.worker WHERE j.opinion IS NOT NULL GROUP BY j.worker,u.alias")
   }
   if(studio){
    out.seasons=await all('SELECT * FROM seasons20 ORDER BY title')
    out.shows=await all("SELECT s.id,s.title,s.planned,s.state,e.season,r.name AS sponsor FROM sessions5 s LEFT JOIN episodes20 e ON e.room=s.id LEFT JOIN orders18 o ON o.session=s.id AND o.kind='sponsor' AND o.stage IN ('active','done') LEFT JOIN providers18 r ON r.id=o.provider ORDER BY s.planned DESC")
   }
   if(lead||review||judge){
    const jobs=await all(`SELECT p.id,p.body,p.status,p.revision,j.opinion,j.note,u.alias AS reviewer,j.worker=? AS mine,i.revision AS report,i.state AS approval,i.feedback AS findings,i.report AS analysis
     FROM proposals p LEFT JOIN jobs20 j ON j.project=p.id AND j.revision=p.revision LEFT JOIN people u ON u.uid=j.worker LEFT JOIN insights19 i ON i.project=p.id
     WHERE p.status IN ('idea','pending','final') AND (?=1 OR EXISTS(SELECT 1 FROM eligible20 e WHERE e.project=p.id AND e.uid=? AND ((e.dept='review' AND j.worker=e.uid) OR (e.dept='committee' AND EXISTS(SELECT 1 FROM votes20 v WHERE v.project=p.id AND v.revision=p.revision AND v.report=i.revision AND v.worker=e.uid AND v.withdrawn=0 AND i.state='approved'))))) ORDER BY p.updated`,uid,+lead,uid)
    const votes=await all(ballot20)
    const pool=lead?await all("SELECT e.project,e.id,e.alias,e.dept FROM eligible20 e JOIN proposals p ON p.id=e.project JOIN insights19 i ON i.project=e.project WHERE e.dept='committee' AND NOT EXISTS(SELECT 1 FROM votes20 v WHERE v.project=e.project AND v.worker=e.uid AND v.withdrawn=1 AND v.revision=p.revision AND v.report=i.revision)"):[]
    out.jobs=jobs.map(x=>{
     const group=votes.filter(t=>t.project===x.id)
     const result={...x,body:JSON.parse(x.body),pool:pool.filter(t=>t.project===x.id),votes:group.filter(t=>lead||t.worker===uid).map(({alias,vote,note})=>({alias,vote,note})),score:x.analysis?JSON.parse(x.analysis).score:null}
     if(x.analysis&&x.approval==='approved')result.amounts=JSON.parse(x.analysis).amounts
     delete result.analysis
     return result
    })
    const docs=await all("SELECT id,project,title FROM files WHERE confidential=1")
    for(const j of out.jobs)j.files=docs.filter(f=>f.project===j.id)
   }
   return json(out)
  }
  const op=b.op,k=b.id?clean(b.id):id()
  if(op==='seen')return run(sql('UPDATE inbox20 SET seen=1 WHERE id=? AND recipient=? AND seen=0',k,uid),k,'seen')
  if(op==='staff'){
   adminOnly();check(['review','committee','support','production','analyst','off'].includes(b.dept))
   const a=await one("SELECT uid FROM access15 WHERE id=? AND state='active'",k)
   check(a&&await valid17(a.uid),409)
   const res=await run(sql('INSERT OR REPLACE INTO staff20 VALUES(?,?,?)',a.uid,b.dept,now),k,'staff '+b.dept)
   await sql('INSERT INTO inbox20 VALUES(?,?,?,?,0)',id(),a.uid,'dept:'+b.dept,now).run()
   await distribute20();return res
  }
  if(op==='task'){
   adminOnly();const person=await one('SELECT uid FROM roster20 WHERE id=?',clean(b.person))
   check(person&&Number.isSafeInteger(b.due)&&b.due>now)
   return run(sql("INSERT INTO tasks20 VALUES(?,?,?,?,'new',?)",k,person.uid,clean(b.body,400,4),b.due,now),k,'task')
  }
  if(op==='complete'||op==='read'){
   check(dept!=='member',403)
   return run(sql("UPDATE tasks20 SET stage=?,stamp=? WHERE worker=? AND id=? AND stage=?",op==='read'?'read':'done',now,uid,k,op==='read'?'new':'read'),k,op)
  }
  if(op==='ticket'){
   check(['complaint','dispute'].includes(b.category))
   return run(sql("INSERT INTO tickets20 VALUES(?,?,?,?,'open',NULL,?)",k,uid,b.category,clean(b.details,1200,10),now),k,b.category)
  }
  if(op==='respond'){
   check(support,403);check(['working','closed'].includes(b.next))
   const changed=await run(sql('UPDATE tickets20 SET stage=?,reply=?,stamp=? WHERE id=? AND stage=? AND author<>?',b.next,clean(b.reply,700,5),now,k,b.next==='working'?'open':'working',uid),k,b.next)
   await sql('INSERT INTO inbox20 SELECT ?,author,?,?,0 FROM tickets20 WHERE id=?',id(),'ticket:'+b.next,now,k).run()
   return changed
  }
  if(op==='season'||op==='episode'){
   check(studio,403)
   if(op==='season')return run(sql('INSERT OR IGNORE INTO seasons20 VALUES(?,?)',k,clean(b.title,90,3)),k,op)
   return run(sql("INSERT OR REPLACE INTO episodes20 SELECT s.id,t.id FROM sessions5 s JOIN seasons20 t ON t.id=? WHERE s.id=?",clean(b.season),k),k,op)
  }
  if(op==='distribute'){adminOnly();await distribute20();return json({ok:true})}
  const p=await one('SELECT p.*,q.data FROM proposals p JOIN path17 q ON q.project=p.id WHERE p.id=?',k)
  check(p&&p.revision===b.rev,409)
  if(op==='panel'){
   adminOnly();check(p.status==='final'&&Array.isArray(b.people)&&b.people.length===3&&new Set(b.people).size===3)
   const i=await one("SELECT * FROM insights19 WHERE project=? AND state='approved'",k)
   check(i&&i.revision===b.report&&i.source===(await source19(p,JSON.parse(p.data))).source,409)
   const candidates=await all("SELECT id,uid FROM eligible20 WHERE project=? AND dept='committee' AND NOT EXISTS(SELECT 1 FROM votes20 old WHERE old.project=eligible20.project AND old.worker=eligible20.uid AND old.withdrawn=1 AND old.revision=? AND old.report=?)",k,p.revision,i.revision)
   const selected=b.people.map(key=>candidates.find(x=>x.id===key)?.uid)
   check(selected.every(Boolean),403)
   const prior=await all(ballot20+' AND p.id=?',k)
   check(prior.length<3&&prior.every(x=>selected.includes(x.worker)),409)
   const existing=await all('SELECT worker FROM votes20 WHERE project=? AND revision=? AND report=?',k,p.revision,i.revision)
   const ops=selected.map(u=>sql('INSERT OR IGNORE INTO votes20 SELECT ?,?,?,?,NULL,NULL,?,0 WHERE (SELECT count(*) FROM votes20 WHERE project=? AND revision=? AND report=? AND withdrawn=0)<3',k,p.revision,i.revision,u,now,k,p.revision,i.revision))
   const stale=existing.filter(z=>!selected.includes(z.worker))
   const purge=stale.map(t=>sql('UPDATE votes20 SET withdrawn=1 WHERE project=? AND revision=? AND report=? AND worker=?',k,p.revision,i.revision,t.worker))
   const notices=selected.filter(u=>!prior.some(z=>z.worker===u)).map(u=>sql("INSERT INTO inbox20 VALUES(?,?,'project:committee',?,0)",id(),u,now))
   await db.batch([...purge,...ops,...notices,event(k,'ops20','panel')]);return json({ok:true})
  }
  const assigned=review&&await one("SELECT 1 FROM jobs20 j JOIN eligible20 e ON j.project=e.project AND j.worker=e.uid WHERE j.project=? AND j.revision=? AND j.worker=? AND opinion IS NULL",k,p.revision,uid)
  const seat=judge&&await one(ballot20+' AND p.id=? AND v.worker=? AND v.vote IS NULL',k,uid)
  if(op==='recuse'){
   check(assigned||seat,403)
   const res=await run(sql('INSERT INTO conflicts20 VALUES(?,?,?,?)',k,uid,clean(b.reason,500,4),now),k,op)
   await distribute20();return res
  }
  if(op==='recommend'){
   check(assigned,403);check(['advance','revise','decline'].includes(b.choice)&&b.clear===true)
   return run(sql('UPDATE jobs20 SET opinion=?,note=?,stamp=? WHERE project=? AND revision=? AND worker=? AND opinion IS NULL',b.choice,clean(b.note,700,6),now,k,b.rev,uid),k,b.choice)
  }
  if(op==='vote'){
   check(seat&&seat.report===b.report,403);check(['accepted','rejected'].includes(b.choice)&&b.clear===true)
   return run(sql('UPDATE votes20 SET vote=?,note=?,stamp=? WHERE project=? AND revision=? AND report=? AND worker=? AND vote IS NULL',b.choice,clean(b.note,700,6),now,k,b.rev,b.report,uid),k,'vote')
  }
  check(false)
 }
