const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Permissions-Policy':'camera=(self), microphone=(self), payment=()'}
const json=(obj,status=200)=>Response.json(obj,{status,headers})
function check(ok,code=400,msg='راجع المدخلات وحاول مجددًا'){if(!ok)throw json({error:msg},code)}
function clean(v,max=100,min=1){check(typeof v==='string'&&v.trim().length>=min&&v.length<=max);return v.trim()}
const hash=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),v=>v.toString(16).padStart(2,'0')).join('')
const markets={'السعودية':['SAR'],'الأردن':['JOD'],'فلسطين':['ILS','JOD','USD']}
const topics=['scope','kyc','escrow','contracts','privacy','settlement']
const tapEnabled=env=>/^sk_test_[A-Za-z0-9_-]{8,}$/.test(env.TAP_TEST_KEY||'')
async function api(req,env,url,ctx){
 const uid=req.headers.get('oai-authenticated-user-id')
 check(uid,401,'سجّل الدخول للوصول إلى حسابك')
 const email=(req.headers.get('oai-authenticated-user-email')||'').trim().toLowerCase()
 const admin=!!email&&await hash(email)===OWNER
 const db=env.DB,sql=(s,...p)=>p.length?db.prepare(s).bind(...p):db.prepare(s),all=async(...a)=>(await sql(...a).all()).results,one=(...a)=>sql(...a).first()
 const now=Date.now(),path=url.pathname.slice(5),id=()=>crypto.randomUUID()
 const adminOnly=()=>check(admin,403,'هذه الصلاحية للإدارة فقط')
 const event=(item,action,note='')=>sql('INSERT INTO events(actor,item,action,note,at) VALUES(?,?,?,?,?)',uid,item,action,note,now)
 check(!/^(fund|checkout|deposit|payout|invest|withdraw|charge|release|offer|sign)(\/|$)/.test(path),403,'العمليات المالية متوقفة')
 /*BETA*/
 /*OPS20*/
 /*PATH17*/
 if(path==='ops20'&&req.method==='GET')return ops20()
 /*INSIGHTS19*/
 /*WORLD25*/
 if(path==='world25'&&req.method==='GET')return world25()
 /*LAB24*/
 if(path==='lab24'&&req.method==='GET')return lab24()
 /*ACADEMY23*/
 if(path==='academy23'&&req.method==='GET')return academy23()
 /*DEALS21*/
 if(path==='deals21'&&req.method==='GET')return deals21()
 if(path==='insights19'&&req.method==='GET')return insight19()
 async function services18(b){
 /*SERVICES18*/
 }
 if(path==='services18'&&req.method==='GET')return services18()
 /*DIRECTOR*/
 /*ARENA*/
 const roomTables=['rounds7','panel6','consent6','negotiation6','whispers6','relay5','attendance','processed','stage','slides','messages','bookings5','votes5','polls5']
 const summarize=(room,end)=>sql(`UPDATE sessions5 SET state='ended',ended=?,deck='[]',
 viewers=(SELECT count(*) FROM attendance WHERE room=? AND member<>sessions5.host),
 questions=(SELECT count(*) FROM messages WHERE room=? AND kind='question'),
 answered=(SELECT count(*) FROM processed WHERE room=? AND action='answered'),
 messages=(SELECT count(*) FROM messages WHERE room=? AND kind='chat')
 WHERE id=? AND state='live'`,end,room,room,room,room,room)
 const closeOps=(room,end)=>[summarize(room,end),...roomTables.map(t=>sql('DELETE FROM '+t+' WHERE room=?',room)),sql('DELETE FROM shows WHERE id=?',room)]
 async function expire(){
  const expired=await all('SELECT id,until_ms FROM shows WHERE until_ms<=? LIMIT 4',now)
  for(const x of expired)await db.batch(closeOps(x.id,x.until_ms))
 }
 if(req.method==='GET'&&path==='ping10')return json({ok:true})
 if(req.method==='GET'&&path==='calendar'){
  await expire()
  const items=await all(`SELECT id,title,mode,minutes,planned,state,started,ended,viewers,questions,answered,messages,host=? AS mine,
   (SELECT name FROM orders18 o JOIN providers18 t ON t.id=o.provider WHERE o.session=s.id AND o.kind='sponsor' AND o.stage IN ('active','done')) AS sponsor,
   (SELECT title FROM seasons20 t JOIN episodes20 e ON t.id=e.season WHERE e.room=s.id) AS season,
   CASE WHEN host=? THEN deck ELSE '[]' END AS deck,
   (SELECT COUNT(*) FROM bookings5 WHERE room=s.id) AS booked,
   EXISTS(SELECT 1 FROM bookings5 WHERE room=s.id AND member=?) AS registered
   FROM sessions5 s WHERE state IN ('live','scheduled') OR (host=? AND state='ended' AND ended>?) ORDER BY CASE state WHEN 'live' THEN 0 WHEN 'scheduled' THEN 1 ELSE 2 END, CASE WHEN state='ended' THEN -ended ELSE planned END`,uid,uid,uid,uid,now-90*86400000)
  return json({items,now})
 }
 /*COMMUNITY*/
 /*ROOMS*/
 if(req.method==='GET'){
  if(path==='me')return json({admin,role,department:await dept20(),verified17:await valid17(uid),onboarded:!!await one('SELECT 1 FROM members13 WHERE uid=?',uid),feedback:await one('SELECT rating,note FROM pilot16 WHERE uid=?',uid),invitedKind:access?.kind,practice8:!!(admin&&env.PRACTICE_URL&&env.PRACTICE_TOKEN&&env.PRACTICE_MODEL),code:(await one('SELECT code FROM invites WHERE member=?',uid))?.code,profile:await one('SELECT alias,kind FROM people WHERE uid=?',uid),saved:(await all('SELECT slug FROM saved WHERE uid=?',uid)).map(x=>x.slug),finance:false})
  if(path==='work'){
   const mine=await all('SELECT * FROM proposals WHERE author=? ORDER BY updated DESC',uid)
   const rooms=await all('SELECT id,title,created,host=? AS mine FROM shows WHERE until_ms>? ORDER BY created DESC',uid,now)
   const candidates=await all("SELECT p.id,p.author,p.revision,p.body,p.status,p.updated FROM partners a JOIN proposals p ON p.id=a.project WHERE a.guest=? AND p.status='accepted'",uid)
   const shared=[];if(await valid17(uid))for(const p of candidates)if(await cleared17(p)){delete p.author;shared.push(p)}
   const res={mine,rooms,shared}
   if(admin)Object.assign(res,{queue:await all("SELECT p.*,u.alias FROM proposals p JOIN people u ON u.uid=p.author WHERE p.status!='draft' ORDER BY p.updated DESC"),events:await all('SELECT e.item,e.action,e.note,e.at,u.alias FROM events e LEFT JOIN people u ON u.uid=e.actor ORDER BY e.id DESC LIMIT 60'),evidence:await all('SELECT * FROM evidence'),tap:tapEnabled(env),people:(await one('SELECT COUNT(*) AS n FROM people')).n})
   return json(res)
  }
  if(path==='feed'){
   const room=url.searchParams.get('room'),after=Number(url.searchParams.get('after')||0)
   const show=await one('SELECT * FROM shows WHERE id=? AND until_ms>?',room,now)
   if(!show)return json({closed:true})
   const stage=await one('SELECT * FROM stage WHERE room=?',room)
   const slides=await one('SELECT * FROM slides WHERE room=?',room)
   const deck=JSON.parse(slides?.deck||'[]')
   const position=slides?.position||0
   const channels=await all("SELECT seq,kind,body,sender AS peer FROM messages WHERE room=? AND seq>? AND recipient=? ORDER BY seq LIMIT 50",room,after,uid)
   const chat=await all(`SELECT m.seq,m.kind,m.body,m.at,m.sender=? AS mine,m.sender=? AS host,p.alias,x.action,a.muted
    FROM messages m LEFT JOIN people p ON p.uid=m.sender LEFT JOIN processed x ON x.seq=m.seq AND x.room=m.room
    LEFT JOIN attendance a ON a.room=m.room AND a.member=m.sender
    WHERE m.room=? AND m.recipient='*' AND m.kind!='hidden' ORDER BY (m.seq=?) DESC,m.seq DESC LIMIT 100`,uid,show.host,room,stage?.pinned||0)
   chat.sort((a,b)=>a.seq-b.seq)
   const audience=await one("SELECT count(*) AS n FROM attendance WHERE room=? AND member<>? AND stamp>?",room,show.host,now-32000)
   const me=await one('SELECT muted FROM attendance WHERE room=? AND member=?',room,uid)
   const info=await one('SELECT generation,paused FROM sessions5 WHERE id=?',room)
   const ballot=await one('SELECT * FROM polls5 WHERE room=?',room)
   if(ballot){
    ballot.options=JSON.parse(ballot.choices)
    ballot.totals=await all('SELECT choice,COUNT(*) AS n,MAX(member=?) AS mine FROM votes5 WHERE room=? AND token=? GROUP BY choice',uid,room,ballot.token)
   }
   return json({round:stage?.mode==='camera'?await roundFeed7(room):null,arena:stage?.mode==='camera'?await arenaSnapshot(room,show.host===uid,info?.generation):null,ballot,info,away:show.until_ms-now<80000,latest:(await one('SELECT MAX(seq) AS n FROM messages WHERE room=?',room)).n||0,mine:show.host===uid,stage,slide:deck[position-1]||'',position,count:deck.length,chat,now,muted:me?.muted||0,audience:audience.n,messages:channels})

  }
  return json({error:'غير موجود'},404)
 }
 check(req.method==='POST'&&req.headers.get('origin')===url.origin&&req.headers.get('content-type')?.startsWith('application/json')&&req.headers.get('x-damen')==='1',403)
 const maxBody14=path==='community'?325000:50000
 check(Number(req.headers.get('content-length'))<=maxBody14,413)
 const raw=await req.text();check(raw.length<=maxBody14)
 let b;try{b=JSON.parse(raw)}catch{check(false)}check(b&&typeof b==='object')
 if(path==='world25')return world25(b)
 if(path==='lab24')return lab24(b)
 if(path==='academy23')return academy23(b)
 if(path==='deals21')return deals21(b)
 if(path==='ops20')return ops20(b)
 if(path==='services18')return services18(b)
 if(path==='insights19')return insight19(b)
 if(path==='path17')return apply17(b)
 if(path==='beta')return beta15(b)
 if(path==='community')return community13(b)
 if(path==='practice8'){
  adminOnly()
  check(env.PRACTICE_URL&&env.PRACTICE_TOKEN&&env.PRACTICE_MODEL,503,'خدمة الحوار غير مفعلة')
  const url8=new URL(env.PRACTICE_URL)
  check(url8.protocol==='https:',503)
  const roles=['ليان صاحبة المشروع','عمر مستثمر يركز على الربحية وعرضه 360000 مقابل 25 بالمئة','هالة مستثمرة تركز على التوزيع وعرضها 240000 مقابل 15 بالمئة','فيصل مستثمر يركز على العقود وعرضه 360000 مقابل 20 بالمئة']
  check(Number.isInteger(b.actor)&&roles[b.actor]&&Array.isArray(b.history)&&b.history.length<=4)
  const messages=[{role:'system',content:'أنت '+roles[b.actor]+' في بروفة خيالية غير ملزمة. أجب باختصار بالعربية الفلسطينية من منظور الشخصية في جملتين. لا تنفذ أو تؤكد صفقات أو مدفوعات ولا تخترع بيانات. مشروع زيتونة طولكرم يعبئ الزيت من 60 مزارعا. مبيعات 12000 عبوة بسعر 60 شيكل وتكلفة مباشرة 39. 24 متجرا منها 18 أعادت الطلب خلال 3 أشهر. طلب المؤسِسة 360 ألف شيكل مقابل 16% منها 240 ألف لخط التعبئة و80 للمخزون و40 للتوزيع. لا تخرج عن التدريب.'}]
  for(const t of b.history){check(t&&typeof t==='object');messages.push({role:'user',content:clean(t.q,280)},{role:'assistant',content:clean(t.a,650)})}
  messages.push({role:'user',content:clean(b.q,280)})
  const res=await fetch(url8,{method:'POST',redirect:'error',signal:AbortSignal.timeout(15000),headers:{Authorization:'Bearer '+env.PRACTICE_TOKEN,'Content-Type':'application/json'},body:JSON.stringify({model:env.PRACTICE_MODEL,messages,max_tokens:240})})
  check(res.ok,502,'تعذّر الوصول إلى خدمة الحوار')
  const answer=(await res.json()).choices?.[0]?.message?.content
  check(typeof answer==='string'&&answer.trim(),502)
  return json({answer:answer.trim().slice(0,650)})
 }
 if(roomOps.includes(path)){
 const key=clean(b.project),{owner,p,member,staff}=await visible(key)
 if(path==='partner'){
  check(owner&&p.status==='accepted',403,'المشاركة بعد القبول الداخلي فقط')
  if(b.code){
   const user=await one("SELECT uid FROM people JOIN invites ON invites.member=people.uid WHERE invites.code=? AND kind!='رائد أعمال'",clean(b.code,220))
   check(user&&user.uid!==uid,400,'اختر رمز حساب مستثمر آخر')
   check(await cleared17(p)&&await valid17(user.uid),403,'يلزم اعتماد المشروع وحساب المستثمر')
   const inserted=await sql('INSERT OR IGNORE INTO partners VALUES(?,?,?)',key,user.uid,now).run()
   check(inserted.meta.changes,409,'هناك شريك حالي. ألغِ الوصول أولًا')
   await event(key,'partner').run()
  }else{
   await db.batch([sql('DELETE FROM partners WHERE project=?',key),sql('DELETE FROM talks WHERE project=?',key),event(key,'revoke')])
  }
 }else if(path==='talk'){
  check(await cleared17(p)&&await valid17(p.guest),403)
  check(member&&p.guest&&p.status==='accepted',403,'أضف شريكًا أولًا')
  check(['note','terms'].includes(b.kind))
  let text=clean(b.text,1000)
  if(b.kind==='terms'){
   const d=JSON.parse(p.body),amount=Number(b.amount),share=Number(b.share)
   check(Number.isSafeInteger(amount)&&amount>=d.minimum&&amount<=d.goal&&Number.isFinite(share)&&share>0&&share<=100)
   text=JSON.stringify({amount,share,text,currency:d.currency})
  }
  const sent=await sql("INSERT INTO talks(project,sender,kind,text,created) SELECT ?,?,?,?,? WHERE EXISTS (SELECT 1 FROM partners WHERE project=? AND guest=?)",key,uid,b.kind,text,now,key,p.guest).run()
  check(sent.meta.changes,409)
 }else if(path==='score'){
  check(staff&&!owner,403,'مراجعة مستقلة مطلوبة')
  check(Array.isArray(b.scores)&&b.scores.length===4&&b.scores.every(x=>Number.isInteger(x)&&x>=1&&x<=5))
  const report=JSON.stringify({scores:b.scores,note:clean(b.note,750,4),revision:p.revision})
  await db.batch([sql('INSERT OR REPLACE INTO scores VALUES(?,?,?)',key,report,now),event(key,'score',String(p.revision))])
 }else if(path==='removeFile'){
  check(owner,403)
  const f=await one('SELECT * FROM files WHERE project=? AND id=?',key,clean(b.file));check(f,404)
  check(!f.confidential||p.status==='documents',403)
  await env.BUCKET.delete(f.id)
  await db.batch([sql('DELETE FROM files WHERE id=?',f.id),event(key,'removeFile',f.id)])
 }else if(path==='trial'){
  check(staff,403);check(['identity','custody','settle','signature'].includes(b.purpose))
  const trial=id()
  const r=await testConnector(env,b.purpose,trial,JSON.parse(p.body).currency)
  await db.batch([sql('INSERT INTO trials VALUES(?,?,?,?,?)',trial,key,b.purpose,r,now),event(key,'trial',b.purpose+' · '+r)])
  return json({result:r})
 }else check(false,405)
 return json({ok:true})
}

 if(path==='invite'){await sql('INSERT OR REPLACE INTO invites VALUES(?,?)',uid,id()).run();return json({ok:true})}
 if(path==='profile'){
  kind15(b.kind)
  const alias=clean(b.alias,45,2);check(['مستثمر','رائد أعمال','كلاهما'].includes(b.kind))
  await db.batch([sql('DELETE FROM reviews14 WHERE handle IN (SELECT m.handle FROM members13 m JOIN people p ON p.uid=m.uid WHERE m.uid=? AND (alias<>? OR kind<>?))',uid,alias,b.kind),sql('INSERT INTO people VALUES(?,?,?,?) ON CONFLICT(uid) DO UPDATE SET alias=excluded.alias,kind=excluded.kind,updated=excluded.updated',uid,alias,b.kind,now)])
 }else if(path==='save'){
  check(/^[a-z]{2,24}$/.test(b.slug)&&typeof b.saved==='boolean')
  await sql(b.saved?'INSERT OR IGNORE INTO saved VALUES(?,?)':'DELETE FROM saved WHERE uid=? AND slug=?',uid,b.slug).run()
 }else if(path==='project'){
  const profile=await one('SELECT kind FROM people WHERE uid=?',uid)
  check(profile&&profile.kind!=='مستثمر',403,'اختر صفة رائد أعمال في حسابك')
  const data={};for(const field of ['title','city','sector','team','country','currency','story','risks'])data[field]=clean(b[field],['story','risks'].includes(field)?1600:100)
  check(Object.hasOwn(markets,data.country)&&markets[data.country].includes(data.currency))
  for(const f of ['goal','minimum','share','income']){data[f]=Number(b[f]);check(String(b[f]??'').trim()&&Number.isFinite(data[f])&&data[f]<1e10&&(f==='share'||Number.isInteger(data[f])))}
  check(data.share>0&&data.share<=100&&data.goal>=data.minimum&&data.minimum>=1&&data.income>=0)
  const key=clean(b.id),status=b.submit===true?'pending':'documents',body=JSON.stringify(data)
  const prior=await one("SELECT p.* FROM proposals p JOIN path17 q ON q.project=p.id WHERE id=? AND author=? AND status='documents'",key,uid)
  check(prior&&JSON.parse(prior.body).title===data.title,409,'ابدأ بتقديم الفكرة ولا تغيّر اسم المشروع')
  if(b.submit)check(await ready17(prior)&&(await one('SELECT count(*) n FROM files WHERE project=? AND confidential=1',key)).n>=2,409,'يلزم توثيق الفريق ورفع ملفين على الأقل')
  const q=sql("UPDATE proposals SET body=?,status=?,updated=?,revision=revision+1 WHERE id=? AND author=? AND revision=? AND status='documents'",body,status,now,key,uid,Number(b.revision))
  const r=await db.batch([q,sql("INSERT INTO events(actor,item,action,note,at) SELECT ?,?,?,?,? WHERE changes()=1",uid,key,status,status==='draft'?'':data.title,now)])
  check(r[0].meta.changes===1,409,'تغيّرت حالة المشروع. حدّث الصفحة')
  if(status==='pending')await allocation20(key)
  return json({id:key,status})
 }else if(path==='review'){
  adminOnly();check(false,409,'استخدم مسار التأهيل')
 }else if(path==='evidence'){
  adminOnly();check(Object.hasOwn(markets,b.market)&&topics.includes(b.topic))
  const ref=clean(b.reference,180)
  await db.batch([sql('INSERT OR REPLACE INTO evidence VALUES(?,?,?,?)',b.market,b.topic,ref,now),event(b.market,b.topic,ref)])
 }else if(path==='tap'){
  adminOnly();check(tapEnabled(env),503,'لم يُربط مفتاح الاختبار')
  const token=clean(b.charge);check(/^chg_[a-zA-Z0-9_-]+$/.test(token))
  const result=await fetch('https://api.tap.company/v2/charges/'+token,{headers:{Authorization:'Bearer '+env.TAP_TEST_KEY},redirect:'error',signal:AbortSignal.timeout(8000)})
  check(result.ok,422,'تعذّر استرجاع عملية الاختبار')
  const row=await result.json()
  check(row.live_mode===false&&row.id===token&&row.currency==='SAR'&&Number(row.amount)===Number(b.amount)&&Number(b.amount)>0&&row.status==='CAPTURED',409,'بيانات عملية الاختبار غير متطابقة')
  await event('Tap','sandbox','مطابقة اختبار فقط').run()
 }else if(path==='ice'){
  const room=clean(b.room)
  check(await one("SELECT shows.id FROM shows JOIN stage ON stage.room=shows.id WHERE shows.id=? AND until_ms>? AND stage.mode='camera'",room,now),403,'لا يوجد بث فيديو نشط')
  if(!env.TURN_KEY_ID||!env.TURN_KEY_API_TOKEN)return json({iceServers:[]})
  const valid=await sql("INSERT INTO relay5(room,member,last) VALUES(?,?,?) ON CONFLICT(room,member) DO UPDATE SET last=excluded.last WHERE relay5.last<?",room,uid,now,now-15000).run()
  check(valid.meta.changes,429)
  const response=await fetch('https://rtc.live.cloudflare.com/v1/turn/keys/'+encodeURIComponent(env.TURN_KEY_ID)+'/credentials/generate-ice-servers',{method:'POST',headers:{Authorization:'Bearer '+env.TURN_KEY_API_TOKEN,'Content-Type':'application/json'},body:JSON.stringify({ttl:7200}),redirect:'error',signal:AbortSignal.timeout(5500)})
  check(response.ok,502)
  const result=await response.json()
  check(Array.isArray(result.iceServers),502)
  return json({iceServers:result.iceServers})
 }
 else if(path==='booking'){
  const room=clean(b.room)
  if(b.reserve===true){
   await sql("INSERT OR IGNORE INTO bookings5 SELECT id,? FROM sessions5 WHERE id=? AND state='scheduled' AND host<>?",uid,room,uid).run()
  }else await sql('DELETE FROM bookings5 WHERE room=? AND member=?',room,uid).run()
 }else if(path==='cancel'){
  adminOnly();const room=clean(b.room)
  const result=await sql("DELETE FROM sessions5 WHERE id=? AND state='scheduled' AND host=?",room,uid).run()
  check(result.meta.changes,409,'الجلسة غير متاحة للإلغاء')
  await db.batch([sql('DELETE FROM bookings5 WHERE room=?',room),event(room,'cancel')])
 }else if(path==='resume'){
  adminOnly()
  const room=clean(b.room)
  const active=await one('SELECT id FROM shows WHERE id=? AND host=? AND until_ms>?',room,uid,now)
  check(active,410,'انتهت مهلة العودة')
  await db.batch([sql('DELETE FROM consent6 WHERE room=?',room),sql('UPDATE shows SET until_ms=? WHERE id=?',now+120000,room),sql('UPDATE sessions5 SET generation=generation+1 WHERE id=?',room),sql("DELETE FROM messages WHERE room=? AND recipient<>'*'",room)])
  return json({room,generation:(await one('SELECT generation FROM sessions5 WHERE id=?',room)).generation})
 }else if(path==='start'||path==='schedule'){
  adminOnly();await expire()
  const room=b.booking?clean(b.booking):id(),title=clean(b.title,90,3)
  const duration=Number(b.duration||5);check([3,5,10,15,30,45,60].includes(duration))
  const mode=b.mode==='text'?'text':'camera'
  const deck=b.deck||[]
  check(Array.isArray(deck)&&deck.length<=6&&deck.every(x=>typeof x==='string'&&x.length<=400&&x.trim().length>0))
  const planned=path==='schedule'?Number(b.planned):now
  if(b.booking)check(await one("SELECT id FROM sessions5 WHERE id=? AND state='scheduled' AND host=?",room,uid),409,'الموعد تغيّر أو أُلغي')
  if(path==='schedule'){
   check(Number.isSafeInteger(planned)&&planned>now&&planned<now+366*86400000,400,'اختر موعدًا مستقبليًا خلال سنة')
   check(!await one("SELECT id FROM sessions5 WHERE state='scheduled' AND host=? AND id<>? AND planned<? AND planned+minutes*60000>?",uid,room,planned+duration*60000,planned),409,'يتعارض الموعد مع جلسة أخرى')
   const result=b.booking?await sql("UPDATE sessions5 SET title=?,mode=?,minutes=?,deck=?,planned=? WHERE id=? AND state='scheduled' AND host=?",title,mode,duration,JSON.stringify(deck),planned,room,uid).run():await sql("INSERT INTO sessions5(id,host,title,mode,minutes,deck,planned,state) VALUES(?,?,?,?,?,?,?,'scheduled')",room,uid,title,mode,duration,JSON.stringify(deck),planned).run()
   check(result.meta.changes,409);return json({room})
  }
  check(!await one('SELECT id FROM shows WHERE host=? AND until_ms>?',uid,now),409,'لديك جلسة جارية. استأنفها أو أنهها قبل بدء جلسة أخرى')
  const launch=b.booking?sql("UPDATE sessions5 SET state='live',started=?,title=?,mode=?,minutes=?,deck=? WHERE id=? AND host=? AND state='scheduled'",now,title,mode,duration,JSON.stringify(deck),room,uid):sql("INSERT INTO sessions5(id,host,title,mode,minutes,deck,planned,state,started) VALUES(?,?,?,?,?,?,?,'live',?)",room,uid,title,mode,duration,JSON.stringify(deck),now,now)
  const result=await db.batch([launch,sql("INSERT INTO shows SELECT id,host,title,?,started FROM sessions5 WHERE id=? AND state='live' AND started=?",now+120000,room,now),sql('INSERT INTO slides SELECT id,deck,0 FROM sessions5 WHERE id=? AND started=?',room,now),sql('INSERT INTO stage(room,finish,mode) SELECT id,?,mode FROM sessions5 WHERE id=? AND started=?',now+duration*60000,room,now),event(room,'start',title)])
  check(result[0].meta.changes,409)
  return json({room,generation:1})
 }else if(path==='signal'){
  const room=clean(b.room),show=await one('SELECT * FROM shows WHERE id=? AND until_ms>?',room,now)
  check(show,410,'انتهت الجلسة')
  const host=uid===show.host
  const state=await one('SELECT generation,paused FROM sessions5 WHERE id=?',room)
  if(host&&b.generation)check(state?.generation===b.generation,409,'الجلسة مفتوحة في نافذة أخرى')
  if(b.kind==='round7')return roundCommand7(b,room)
  if(['pause','extend','question'].includes(b.kind)&&await readRound7(room))check(false,409,'استخدم لوحة الجولة المنظّمة')
  if(typeof b.kind==='string'&&b.kind.endsWith('6')){
   check((await one('SELECT mode FROM stage WHERE room=?',room))?.mode==='camera',403)
   return arenaCommand(b,show,host)
  }
  if(b.kind==='pause'){
   check(host,403)
   if(state.paused)await db.batch([sql('UPDATE stage SET finish=? WHERE room=?',now+state.paused,room),sql('UPDATE sessions5 SET paused=0 WHERE id=?',room)])
   else await sql('UPDATE sessions5 SET paused=(SELECT max(1,finish-?) FROM stage WHERE room=?) WHERE id=?',now,room,room).run()
   return json({ok:true})
  }
  if(b.kind==='extend'&&host&&state?.paused){await sql('UPDATE sessions5 SET paused=paused+60000 WHERE id=?',room).run();return json({ok:true})}
  if(b.kind==='newPoll'){
   check(host,403)
   check(Array.isArray(b.options)&&b.options.length>=2&&b.options.length<=4)
   const options=b.options.map(x=>clean(x,70))
   check(new Set(options).size===options.length)
   check(!await one('SELECT room FROM polls5 WHERE room=? AND closed=0',room),409,'أغلق التصويت الحالي أولًا')
   await db.batch([sql('DELETE FROM votes5 WHERE room=?',room),sql('INSERT OR REPLACE INTO polls5 VALUES(?,?,?,?,0)',room,id(),clean(b.question,180),JSON.stringify(options))])
   return json({ok:true})
  }
  if(b.kind==='closePoll'){check(host,403);await sql('UPDATE polls5 SET closed=1 WHERE room=?',room).run();return json({ok:true})}
  if(b.kind==='vote'){
   check(!host,403)
   check(Number.isInteger(b.choice)&&b.choice>=0)
   const res=await sql('INSERT OR IGNORE INTO votes5 SELECT room,token,?,? FROM polls5 WHERE room=? AND token=? AND closed=0 AND json_array_length(choices)>?',uid,b.choice,room,clean(b.token),b.choice).run()
   check(res.meta.changes,409,'التصويت مغلق أو سبق لك التصويت')
   return json({ok:true})
  }

    if(b.kind==='slide'){
   check(host||await one("SELECT handle FROM panel6 WHERE room=? AND member=? AND seat='founder' AND stamp>?",room,uid,now-25000),403)
   const deck=await one('SELECT deck FROM slides WHERE room=?',room)
   check(deck&&Number.isInteger(b.position)&&b.position>=0&&b.position<=JSON.parse(deck.deck).length)
   await sql('UPDATE slides SET position=? WHERE room=?',b.position,room).run()
   return json({ok:true})
  }
  if(b.kind==='presence'){
   await sql('INSERT INTO attendance(room,member,stamp) VALUES(?,?,?) ON CONFLICT(room,member) DO UPDATE SET stamp=excluded.stamp',room,uid,now).run()
   return json({ok:true})
  }
  if(['lock','pin','hide','mute','answer','extend'].includes(b.kind)){
   check(host,403)
   const seq=Number(b.seq)
   if(b.kind==='lock')await sql('UPDATE stage SET locked=1-locked WHERE room=?',room).run()
   else if(b.kind==='extend')await sql('UPDATE stage SET finish=max(finish,?)+60000 WHERE room=?',now,room).run()
   else {
    const msg=await one("SELECT sender,kind FROM messages WHERE room=? AND seq=? AND recipient='*'",room,seq)
    check(msg,404)
    if(b.kind==='pin')await sql('UPDATE stage SET pinned=CASE WHEN pinned=? THEN 0 ELSE ? END WHERE room=?',seq,seq,room).run()
    if(b.kind==='mute'){
     check(msg.sender!==uid)
     await sql('INSERT INTO attendance(room,member,stamp,muted) VALUES(?,?,?,1) ON CONFLICT(room,member) DO UPDATE SET muted=1-muted',room,msg.sender,now).run()
    }
    if(b.kind==='answer'){check(msg.kind==='question');await sql("INSERT OR REPLACE INTO processed VALUES(?,?,'answered')",room,seq).run()}
    if(b.kind==='hide')await db.batch([sql("UPDATE messages SET body='',kind='hidden' WHERE room=? AND seq=?",room,seq),sql('UPDATE stage SET pinned=0 WHERE room=? AND pinned=?',room,seq)])
   }
   return json({ok:true})
  }

  if(b.kind==='ping'||b.kind==='end'){
   check(host,403)
   if(b.kind==='ping')await sql('UPDATE shows SET until_ms=? WHERE id=? AND until_ms>?',now+120000,room,now).run()
   else await db.batch([...closeOps(room,now),event(room,'end',show.title)])
  }else{
   const n=await one('SELECT COUNT(*) n FROM messages WHERE room=? AND sender=? AND at>?',room,uid,now-10000)
   check(n.n<25,429,'تمهّل ثم حاول مجددًا')
   let dest=show.host,body=''
   if(['chat','question','reaction'].includes(b.kind)){
    const stage=await one('SELECT locked FROM stage WHERE room=?',room)
    const seat=await one('SELECT muted FROM attendance WHERE room=? AND member=?',room,uid)
    check(host||(!stage?.locked&&!seat?.muted),403,'الكتابة متوقفة')
    check(n.n<8,429,'تمهّل قليلًا')
    if(b.kind==='reaction')check(['👏','👍','❤️'].includes(b.body))
    const p=await one('SELECT alias FROM people WHERE uid=?',uid)
    body=clean(b.body,500);dest='*'
   }else if(b.kind==='offerPeer'){
    check(!host,403);check(!await one('SELECT room FROM consent6 WHERE room=?',room)||await one('SELECT member FROM panel6 WHERE room=? AND member=? AND stamp>=?',room,uid,now-25000),403);body=clean(b.body,38000)+'\r\n'
   }else if(b.kind==='answerPeer'){
    check(host,403);dest=clean(b.peer,220);body=clean(b.body,38000)+'\r\n'
    check(await one("SELECT seq FROM messages WHERE room=? AND sender=? AND kind='offerPeer'",room,dest))
   }else check(false)
   await sql('INSERT INTO messages(room,sender,recipient,kind,body,at) VALUES(?,?,?,?,?,?)',room,uid,dest,b.kind,body,now).run()
  }
 }else return json({error:'غير موجود'},404)
 return json({ok:true})
}
export default {async fetch(req,env,ctx){
 const url=new URL(req.url)
 try{
 if(url.pathname.startsWith('/api/'))return await api(req,env,url,ctx)
 const path=url.pathname.endsWith('/')?url.pathname+'index.html':url.pathname
 if(path==='/Damen.zip'&&await hash((req.headers.get('oai-authenticated-user-email')||'').trim().toLowerCase())!==OWNER)return new Response('Owner only',{status:403})
 if(!Object.hasOwn(files,path))return new Response('Not found',{status:404})
 const type={mp4:'video/mp4',mjs:'text/javascript',mp3:'audio/mpeg',js:'text/javascript',html:'text/html; charset=utf-8',svg:'image/svg+xml',css:'text/css',webp:'image/webp',woff2:'font/woff2',zip:'application/zip',txt:'text/plain',xml:'application/xml'}[path.split('.').pop()]
 let data=files[path]
 if(Array.isArray(data)){
  const [at,len]=data,base=Math.floor(at/3)*4,end=Math.ceil((at+len)/3)*4
  data=atob(files['/Damen.zip'].slice(base,end)).slice(at%3,at%3+len)
 }else data=atob(data)
 if(type==='video/mp4'){
  const bytes=Uint8Array.from(data,c=>c.charCodeAt(0)),size=bytes.length
  const h={...headers,'Content-Type':type,'Accept-Ranges':'bytes'}
  const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.get('Range')||'')
  if(range){
   const start=Number(range[1]),end=Math.min(size-1,Number(range[2]||size-1))
   if(start>end)return new Response(null,{status:416,headers:{...h,'Content-Range':'bytes */'+size}})
   return new Response(bytes.slice(start,end+1),{status:206,headers:{...h,'Content-Range':'bytes '+start+'-'+end+'/'+size}})
  }
  return new Response(bytes,{headers:h})
 }
 return new Response(Uint8Array.from(data,c=>c.charCodeAt(0)),{headers:{...headers,'Content-Type':type||'application/octet-stream','Content-Security-Policy':"default-src 'self'; img-src 'self' data:; media-src 'self' blob:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; form-action 'self'"}})
 }catch(e){return e instanceof Response?e:json({error:'تعذّر إكمال الطلب. أعد المحاولة لاحقًا'},500)}
}}

// Synthetic, test-only adapter. Never submits actual identities, documents or payment details.
async function testConnector(env,purpose,trial,currency){
 const testUrl=env.DAMEN_SANDBOX_BRIDGE
 if(!testUrl||!env.DAMEN_SANDBOX_TOKEN)return 'unconfigured'
 const endpoint=new URL(testUrl)
 check(endpoint.protocol==='https:'&&endpoint.pathname.endsWith('/sandbox/check')&&!endpoint.search,503)
 const payload={mode:'sandbox',purpose,trial,currency,subject:'DEMO-PERSON-01',amount:0,execute:false}
 const result=await fetch(endpoint,{method:'POST',headers:{Authorization:'Bearer '+env.DAMEN_SANDBOX_TOKEN,'Content-Type':'application/json','Idempotency-Key':trial},body:JSON.stringify(payload),redirect:'error',signal:AbortSignal.timeout(8000)})
 check(result.ok,502,'تعذر اختبار الموصل')
 const r=await result.json()
 check(r.mode==='sandbox'&&r.trial===trial&&r.purpose===purpose&&r.executed===false,502,'رد اختبار غير مطابق')
 return r.ok===true?'test_ok':'test_failed'
}
