 const valid17=async u=>!!await one("SELECT 1 FROM identity17 i JOIN people p ON i.uid=p.uid JOIN access15 a ON a.uid=i.uid WHERE i.uid=? AND i.state='approved' AND a.state='active' AND p.alias=i.alias AND p.kind=i.kind",u)
 const verified17=async u=>check(await valid17(u),403,'يلزم اعتماد الحساب أولًا · Account review required')
 const team17=async key=>all('SELECT member,consent,alias FROM team17 JOIN people ON uid=member WHERE project=?',key)
 async function ready17(p){
  if(!p||!await valid17(p.author))return false
  for(const x of await team17(p.id))if(!x.consent||!await valid17(x.member))return false
  return true
 }
 async function cleared17(p){
  if(!p||p.status!=='accepted')return false
  const data=await one('SELECT data FROM path17 WHERE project=?',p.id)
  return !!data&&JSON.parse(data.data).approved===p.revision&&await ready17(p)
 }
 async function pitch17(u){
  for(const p of await all("SELECT * FROM proposals WHERE author=? AND status='accepted'",u))if(await cleared17(p))return true
  return false
 }
 if(!admin&&['booking','signal','partner','talk','project','file'].includes(path))await verified17(uid)
 if(path==='path17'&&req.method==='GET'){
  const verified=await valid17(uid)
  const identity=await one('SELECT state,note FROM identity17 WHERE uid=?',uid)
  const requests=verifier?await all("SELECT ref,alias,kind,proof,state,stamp FROM identity17 WHERE state IN ('pending','approved') AND uid<>? ORDER BY stamp DESC",uid):[]
  const items=[],offers=[],joins=[]
  for(const r of await all("SELECT p.*,q.data,u.alias FROM path17 q JOIN proposals p ON p.id=q.project JOIN people u ON u.uid=p.author WHERE p.author=? OR ?=1 OR p.status='accepted' OR EXISTS(SELECT 1 FROM team17 t WHERE t.project=p.id AND member=?) ORDER BY p.updated DESC",uid,+admin,uid)){
   const d=JSON.parse(r.data),v=JSON.parse(r.body),own=r.author===uid
   const team=await team17(r.id),link=team.find(t=>t.member===uid)
   if(link)joins.push({id:r.id,title:v.title,alias:r.alias,consent:link.consent})
   if(own||admin){
    const documents=await all('SELECT id,title FROM files WHERE project=? AND confidential=1',r.id)
    items.push({broadcast:r.status==='accepted'&&await broadcast19(r),id:r.id,own,alias:r.alias,status:r.status,rev:r.revision,note:r.note,v,d,documents,ready:await ready17(r),team:team.map(t=>({alias:t.alias,consent:t.consent}))})
   }
   if(verified&&d.listed&&await cleared17(r))offers.push({title:v.title,story:d.summary,alias:r.alias,sector:v.sector,country:v.country})
  }
  const interests=await one('SELECT sector,market FROM members13 WHERE uid=?',uid)
  return json({verified,identity,requests,items,offers,joins,interests})
 }
 async function apply17(b){
  const op=b.op
  if(op==='identity'){
   const p=await one('SELECT alias,kind FROM people WHERE uid=?',uid);check(p&&!await valid17(uid),409)
   const proof=clean(b.proof,400,10);check(URL.canParse(proof)&&!new URL(proof).username&&!new URL(proof).password&&/^https:\/\/[^\s]+$/i.test(proof))
   await sql("INSERT OR REPLACE INTO identity17 VALUES(?,?,?,?,?,'pending','',?)",uid,id(),p.alias,p.kind,proof,now).run()
   return json({ok:true})
  }
  if(op==='decide'){
   check(verifier,403)
   const state=b.state
   check(['approved','rejected','revoked'].includes(state))
   const result=await db.batch([sql('UPDATE identity17 SET state=?,note=?,stamp=? WHERE ref=? AND uid<>? AND state=?',state,clean(b.note,400,4),now,clean(b.ref),uid,state==='revoked'?'approved':'pending'),sql("INSERT INTO events(actor,item,action,note,at) SELECT ?,?,'identity17',?,? WHERE changes()=1",uid,b.ref,state,now)])
   check(result[0].meta.changes,409);return json({ok:true})
  }
  if(!admin)await verified17(uid)
  if(op==='idea'){
   check(!admin&&await one("SELECT 1 FROM people WHERE uid=? AND kind!='مستثمر'",uid),403)
   const key=id(),v={title:clean(b.title,100,3),story:clean(b.story,1000,20),country:clean(b.country),sector:clean(b.sector,80),goal:'',city:'',currency:{'فلسطين':'ILS','السعودية':'SAR','الأردن':'JOD'}[b.country]}
   check(Object.hasOwn(markets,v.country))
   const codes=clean(b.codes||'',600,0).split(/[،,\s]+/).filter(Boolean),team=new Set()
   check(codes.length<=8)
   for(const code of codes){
    const user=await one('SELECT member FROM invites WHERE code=?',code)
    check(user&&user.member!==uid&&await valid17(user.member),400,'تحقق من رمز كل شريك واعتماد حسابه')
    team.add(user.member)
   }
   await db.batch([sql("INSERT INTO proposals VALUES(?,?,?,'idea',1,'',?)",key,uid,JSON.stringify(v),now),sql('INSERT INTO path17 VALUES(?,?)',key,JSON.stringify({summary:v.story,attempts:0})),...Array.from(team,u=>sql('INSERT INTO team17(project,member) VALUES(?,?)',key,u)),event(key,'idea')])
   await allocation20(key)
   return json({id:key})
  }
  const key=clean(b.id),p=await one('SELECT p.*,q.data FROM proposals p JOIN path17 q ON p.id=q.project WHERE p.id=?',key)
  check(p,404)
  if(op==='consent'){
   const r=await sql('UPDATE team17 SET consent=? WHERE project=? AND member=?',b.yes===true?1:0,key,uid).run()
   check(r.meta.changes,403);return json({ok:true})
  }
  const own=p.author===uid,d=JSON.parse(p.data),s=p.status
  check(own||admin,403);check(p.revision===b.rev,409)
  let next=s,note=p.note,ballotRevision=0
  if(op==='decision'){
   adminOnly();check(!own,403)
   next=clean(b.next);note=clean(b.note,600,4)
   const options={idea:['documents','rejected','incubator','accelerator'],pending:['exam','documents','incubator','accelerator','rejected'],final:['accepted','documents','training','rejected'],incubator:['documents'],accelerator:['documents'],accepted:['documents']}
   check(options[s]?.includes(next),409)
   if(!['rejected','documents'].includes(next))check(await ready17(p),409,'بانتظار اعتماد الفريق وموافقته')
   if(['incubator','accelerator'].includes(s)&&next==='documents')check(d.program?.report,409,'بانتظار تقرير الإنجاز من المؤسس')
   if(next==='documents'){d.request=note;d.listed=false;delete d.approved;delete d.audit;delete d.score}
   if(['accelerator','incubator'].includes(next))d.program={sponsor:clean(b.sponsor,100,2),goal:note,track:next}
   if(next==='exam'){
    const docs=await all('SELECT id FROM files WHERE project=? AND confidential=1',key)
    check(docs.length>=2&&b.checked===true,409,'راجع الملفات والأرقام أولًا')
    d.audit={docs:docs.map(f=>f.id),findings:note,at:now}
   }
   if(s==='final'&&['accepted','rejected'].includes(next))ballotRevision=await gate20(p,next)
   if(next==='accepted'){check(d.audit&&d.score>=3,409);d.approved=p.revision+1;d.listed=false}
  }else if(op==='progress'){
   check(own&&['accelerator','incubator'].includes(s),403)
   d.program.report=clean(b.report,600,20);d.program.sent=now
  }else if(op==='list'){
   check(own&&await cleared17(p),403);d.listed=b.yes===true;d.approved=p.revision+1
  }else if(op==='test'||op==='course'){
   check(own&&s===(op==='test'?'exam':'training'),403)
   const answers=op==='test'?[1,2,0,1]:[2,0]
   check(Array.isArray(b.answers)&&b.answers.length===answers.length&&b.answers.every(v=>[0,1,2].includes(v)))
   const score=answers.filter((v,i)=>v===b.answers[i]).length
   if(op==='test'){d.score=score;d.attempts++;next=score>=3?'final':'training'}
   else{d.course=score;next=score===2?'exam':'training'}
  }else check(false)
  const guard=ballotRevision?' AND EXISTS(SELECT 1 FROM ('+ballot20+') b WHERE b.project=? AND b.report=? GROUP BY b.project HAVING COUNT(*)=3 AND SUM(b.vote=?)>=2)':''
  const result=await db.batch([sql('UPDATE proposals SET status=?,note=?,revision=revision+1,updated=? WHERE id=? AND revision=?'+guard,next,note,now,key,p.revision,...(ballotRevision?[key,ballotRevision,next]:[])),sql('UPDATE path17 SET data=? WHERE project=? AND changes()=1',JSON.stringify(d),key),sql('INSERT INTO events(actor,item,action,note,at) SELECT ?,?,?,?,? WHERE changes()=1',uid,key,next,op==='decision'?note:op,now)])
  check(result[0].meta.changes,409);return json({next})
 }
