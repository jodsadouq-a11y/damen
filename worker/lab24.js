 async function lab24(b){
  const row=await one('SELECT * FROM lab24 WHERE uid=?',uid),rev=row?.rev||0
  const start=()=>({prices:[100,100,100,100],units:[0,0,0,0],cash:100000,log:[],active:0,sold:false})
  const s=row?JSON.parse(row.data):{p:start(),best:0,records:[],awards:[]},p=s.p
  const team=await one('SELECT * FROM team24 WHERE founder=? OR investor=?',uid,uid)
  const t=team?JSON.parse(team.data):null,side=team?.founder===uid?'founder':'investor'
  const available=!!(env.PRACTICE_URL&&env.PRACTICE_TOKEN&&env.PRACTICE_MODEL)
  const roles=['founder','investor']
  const allowed=async(u,r)=>{await verified17(u);check(await one('SELECT 1 FROM people WHERE uid=? AND kind!=?',u,r==='founder'?'مستثمر':'رائد أعمال'),403)}
  if(!b){
   const a=await one('SELECT data FROM academy23 WHERE uid=?',uid)
   const study=a?JSON.parse(a.data):null
   const badges=[...s.awards,...Object.keys(study?.cert||{}),...(team?.score!=null?['team']:[])]
   const xp=s.best*10+(study?.passed.reduce((a,v)=>a+v,0)||0)*25+badges.length*50
   const board=await all("SELECT json_extract(data,'$.tag') tag,score FROM team24 WHERE score IS NOT NULL ORDER BY score DESC,tag LIMIT 30")
   return json({s,rev,available,badges,xp,board,verified:await valid17(uid),team:team?{side,code:team.investor?null:team.code,rev:team.rev,tag:t.tag,history:t.history,value:t.value,mine:t[side],waiting:!team.investor}:null})
  }
  if(b.op==='coach'){
   check(available&&b.consent===true,503)
   check(Number.isInteger(b.actor)&&b.actor>=0&&b.actor<=3&&Array.isArray(b.history)&&b.history.length<=4)
   const url24=new URL(env.PRACTICE_URL);check(url24.protocol==='https:',503)
   const messages=[{role:'system',content:'Role: '+['educational portfolio coach','profit-focused investor asking for margins','growth investor seeking distribution','risk investor requiring contracts'][b.actor]+'. Fictional negotiation only. Reply in '+(b.en?'English':'Arabic')+' in two short sentences. Ask one follow-up, no real financial advice or execution. Virtual cash '+p.cash+', equity '+(p.log.at(-1)?.value??100000)+', quarter '+p.log.length}]
   for(const x of b.history)messages.push({role:'user',content:clean(x.q,300)},{role:'assistant',content:clean(x.a,700)})
   messages.push({role:'user',content:clean(b.q,300)})
   const res=await fetch(url24,{method:'POST',redirect:'error',signal:AbortSignal.timeout(15000),headers:{Authorization:'Bearer '+env.PRACTICE_TOKEN,'Content-Type':'application/json'},body:JSON.stringify({model:env.PRACTICE_MODEL,messages,max_tokens:240})})
   check(res.ok,502);return json({answer:clean((await res.json()).choices?.[0]?.message?.content,3000).slice(0,700)})
  }
  if(b.op==='create'||b.op==='join'){
   check(!team,409)
   const create=b.op==='create'
   await allowed(uid,create?'founder':'investor')
   const result=create?await sql('INSERT OR IGNORE INTO team24(code,founder,rev,data) SELECT ?,?,0,? WHERE NOT EXISTS(SELECT 1 FROM team24 WHERE investor=?)',id(),uid,JSON.stringify({tag:'D-'+id().slice(0,7),history:[],value:100000,founder:null,investor:null}),uid).run():
   await sql('UPDATE OR IGNORE team24 SET investor=?,rev=rev+1 WHERE code=? AND investor IS NULL AND founder!=? AND NOT EXISTS(SELECT 1 FROM team24 WHERE founder=?)',uid,clean(b.code,45),uid,uid).run()
   check(result.meta.changes,409,'تعذّر الانضمام · Check invitation or existing team')
   return json({ok:true})
  }
  if(b.op==='cancel'){
   check(team&&team.founder===uid&&!team.investor,403)
   check((await sql('DELETE FROM team24 WHERE founder=? AND investor IS NULL',uid).run()).meta.changes,409)
   return json({ok:true})
  }
  if(b.op==='vote'){
   check(team?.investor&&team.rev===b.version&&t.history.length<5&&t[side]===null,409,'حدّث بيانات الفريق · Refresh team')
   for(const role of roles)await allowed(team[role],role)
   check([0,1,2].includes(b.choice))
   t[side]=b.choice
   if(roles.every(k=>t[k]!==null)){
    const phase=[1,2,0,2,1][t.history.length]
    const delta=12-6*Math.abs(phase-t.founder)-5*Math.abs(phase-t.investor)-3*Math.abs(t.founder-t.investor)
    t.value=Math.round(t.value*(100+delta)/100)
    t.history.push({phase,delta,value:t.value,founder:t.founder,investor:t.investor})
    t.founder=t.investor=null
   }
   check((await sql('UPDATE team24 SET rev=rev+1,data=?,score=? WHERE code=? AND rev=?',JSON.stringify(t),t.history.length===5?t.value:null,team.code,team.rev).run()).meta.changes,409)
   return json({ok:true})
  }
  check(rev===b.rev,409,'حدّث الصفحة · Refresh page')
  const award=k=>{if(!s.awards.includes(k))s.awards.push(k)}
  if(b.op==='reset'){check(p.log.length===20,409);s.p=start()}
  else{
   const q=p.log.length+1
   check(b.op==='advance'&&q<=20&&Array.isArray(b.orders)&&b.orders.length===4)
   const changes=[],before=p.prices.slice()
   for(const [i,v] of b.orders.entries()){
    check(Number.isInteger(v)&&Math.abs(v)<=1000000&&p.units[i]+v>=0&&(!v||p.prices[i]>0))
    p.cash-=v*p.prices[i];p.units[i]+=v
    if(v<0&&p.units[i]===0)p.sold=true
   }
   check(p.cash>=0,400,'رصيد غير كافٍ · Insufficient cash')
   if(p.units.filter(Boolean).length>=3)award('mix')
   if(p.sold)award('exit')
   const cycle=[2,4,6,-3,-8,-4,3,7,5,1,-6,-3,4,8,3,-2,5,2,3,6][q-1]
   p.prices=p.prices.map((price,i)=>price?Math.max(1,Math.round(price*(100+cycle+((i*5+q*7)%13-6))/100)):0)
   if(q===6){changes.push(['bankrupt',p.units[3]]);p.units[3]=p.prices[3]=0}
   if(q===10){
    const ratio=p.prices[1]/p.prices[0],amount=p.units[1]*p.prices[1],units=Math.floor(amount/p.prices[0])
    p.cash+=amount%p.prices[0];p.units[0]+=units;changes.push(['merge',units,amount%p.prices[0],ratio]);p.units[1]=p.prices[1]=0
   }
   if(q===15){const proceeds=p.units[2]*Math.round(p.prices[2]*1.25);p.cash+=proceeds;changes.push(['buyout',proceeds]);p.units[2]=p.prices[2]=0}
   const value=p.units.reduce((a,v,i)=>a+v*p.prices[i],p.cash)
   p.log.push({q,cycle,value,changes,orders:b.orders,before,prices:p.prices})
   if(p.units.some(Boolean)||b.orders.some(Boolean))s.best=Math.max(s.best,++p.active)
   if(q===20){
    if(p.log.filter(x=>x.orders.some(Boolean)).length>=2)award('five')
    if(value>100000)award('gain')
    s.records=[{value,at:now,trades:p.log.filter(x=>x.orders.some(Boolean)).length},...s.records].slice(0,10)
   }
  }
  const data=JSON.stringify(s)
  check((await (row?sql('UPDATE lab24 SET rev=rev+1,data=? WHERE uid=? AND rev=?',data,uid,rev):sql('INSERT OR IGNORE INTO lab24 VALUES(?,1,?)',uid,data)).run()).meta.changes,409)
  return json({ok:true})
 }
