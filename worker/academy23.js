 async function gate23(member,track){
  const row=await one("SELECT data FROM academy23 WHERE uid=?",member)
  check(row&&JSON.parse(row.data).cert[track],403,'أكمل المسار والمحاكاة أولًا · Complete the track and simulation first')
 }
 async function academy23(b){
  const tracks=['investor','founder'],record=await one('SELECT * FROM academy23 WHERE uid=?',uid)
  const portfolio=()=>({cash:100000,shares:[0,0,0],prices:[100,100,100],history:[],traded:false})
  const s=record?JSON.parse(record.data):{passed:[0,0],errors:[0,0,0,0,0,0],cert:{},practice:portfolio(),cup:portfolio(),trained:false}
  const verified=await valid17(uid),rev=record?.rev||0
  let nickname=record?.nickname||null,score=record?.score??null
  if(!b){
   const leaders=await all("SELECT d.nickname,d.score FROM academy23 d JOIN identity17 i ON i.uid=d.uid JOIN people p ON i.uid=p.uid WHERE d.nickname IS NOT NULL AND d.score IS NOT NULL AND i.state='approved' AND p.alias=i.alias AND p.kind=i.kind AND EXISTS(SELECT 1 FROM access15 a WHERE a.uid=d.uid AND a.state='active') ORDER BY score DESC,nickname LIMIT 50")
   return json({s,rev,nickname,leaders,verified})
  }
  if(b.op==='verify'){
   const code=clean(b.code,60).toUpperCase()
   const found=await one("SELECT j.key AS track,json_extract(j.value,'$.at') AS issued,json_extract(j.value,'$.name') AS name FROM academy23 d,json_each(d.data,'$.cert') j WHERE json_extract(j.value,'$.code')=?",code)
   return json({found})
  }
  check(b.rev===rev,409,'حدّث الصفحة · Refresh this page')
  let misses=[]
  if(b.op==='quiz'){
   const k=tracks.indexOf(b.track)
   check(k>=0&&s.passed[k]===b.level&&b.level<3,409)
   const i=3*k+b.level,key=[[1,0],[0,1],[1,1],[0,0],[1,0],[0,1]][i]
   check(Array.isArray(b.answers)&&b.answers.length===2&&b.answers.every(a=>a===0||a===1))
   misses=key.map((v,j)=>v===b.answers[j]?-1:j).filter(j=>j>=0)
   if(misses.length)s.errors[i]++
   else s.passed[k]++
  }else if(b.op==='publish'){
   if(b.visible===true){
    check(!admin,403);await verified17(uid);check(score!==null,409)
    nickname=s.tag||(s.tag='D-'+id().slice(0,8))
   }else nickname=null
  }else if(b.op==='restart'){
   s.practice=portfolio()
  }else{
   check(b.op==='round'&&['practice','cup'].includes(b.mode))
   const cup=b.mode==='cup'
   if(cup){if(!admin)await verified17(uid);check(s.trained,403)}
   const p=s[b.mode],r=p.history.length
   check(r<6,409);check(Array.isArray(b.lots)&&b.lots.length===3&&b.lots.every(v=>Number.isInteger(v)&&Math.abs(v)<=50000))
   const cash=p.cash-b.lots.reduce((a,v,i)=>a+v*p.prices[i],0)
   check(cash>=0&&b.lots.every((v,i)=>p.shares[i]+v>=0),400,'راجع الرصيد والوحدات · Check cash and holdings')
   if(b.lots.some(Boolean))p.traded=true
   check(p.traded||r<5,400,'نفّذ صفقة واحدة على الأقل · Place at least one trade')
   p.cash=cash
   const shocks=[[16,-4,3],[-9,22,-5],[4,-12,19],[-18,-8,-7],[12,5,-10],[-3,11,13]]
   const e=(cup?[2,3,0,5,4,1]:[0,1,2,3,4,5])[r]
   p.shares=p.shares.map((v,i)=>v+b.lots[i])
   p.prices=p.prices.map((v,i)=>Math.round(v*(100+shocks[e][i])/100))
   const value=p.shares.reduce((a,v,i)=>a+v*p.prices[i],cash)
   p.history.push({e,lots:b.lots,value,prices:p.prices})
   if(r===5){if(cup)score=value;else s.trained=true}
  }
  for(const [k,t] of tracks.entries())if(s.trained&&s.passed[k]===3&&!s.cert[t]){
   const user=await one('SELECT alias FROM people WHERE uid=?',uid)
   s.cert[t]={code:'DM23-'+id().toUpperCase(),at:now,name:user?.alias||('D-'+id().slice(0,8))}
  }
  const data=JSON.stringify(s)
  const saved=await (record?sql('UPDATE academy23 SET data=?,rev=rev+1,nickname=?,score=? WHERE uid=? AND rev=?',data,nickname,score,uid,rev):sql('INSERT OR IGNORE INTO academy23(uid,rev,data) VALUES(?,1,?)',uid,data)).run()
  check(saved.meta.changes,409,'حدّث الصفحة · Refresh this page')
  return json({misses})
 }
