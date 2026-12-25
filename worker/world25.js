 async function world25(b){
  const interval=1800000,day=Math.floor(now/86400000),turn=Math.floor(now/interval)%48
  const rnd=(i,t,a)=>{let v=Math.imul(i+91,39113)^Math.imul(t+13,16127)^Math.imul(day,1187)^Math.imul(a,75481);v=Math.imul(v^(v>>>16),0x45d9f3b);return ((v^(v>>>16))>>>0)%10000}
  const news=t=>{
   const hot=rnd(6,t,2)%8,cold=(hot+1+rnd(8,t,3)%7)%8,crisis=t%12===7
   return {t,hot,cold,crisis,kind:rnd(1,t,5)%3}
  }
  const impact=(x,k)=>(x.hot===k?7:x.cold===k?-5:0)-(x.crisis?6:0)
  const firms=Array.from({length:240},(_,i)=>({i,k:i%8,c:Math.floor(i/8)%3,price:50+rnd(i,0,1)%130,quality:rnd(i,0,3)%11,trend:[]}))
  const snapshots=[]
  for(let t=0;t<=48;t++){
   const x=news(t)
   const prices=[]
   for(const f of firms){
    const last=f.price
    f.price=Math.max(5,Math.round(last*(1+(impact(x,f.k)+(rnd(f.i,t,7)%11-5)+(f.quality-5)*.25)/100)))
    prices.push(f.price)
    if(t<=turn){
     f.change=+(100*(f.price/last-1)).toFixed(1)
     f.trend.push(f.price);if(f.trend.length>10)f.trend.shift()
     f.current=f.price
    }
   }
   snapshots.push(prices)
  }
  // Rising competitors capture demand. Shared sector shocks alone do not count as outperformance.
  function pressure(t,k){
   const prices=snapshots[t],prior=snapshots[Math.max(0,t-1)]
   const hurdle=1+(impact(news(t),k)+2)/100
   let rising=0
   for(let i=k;i<240;i+=8)if(prices[i]/prior[i]>hurdle)rising++
   return Math.min(4,1+Math.floor(rising/4))
  }
  const row=await one('SELECT * FROM economy25 WHERE uid=? AND day=?',uid,day)
  const rev=row?.rev||0,tag=row?.tag||'W-'+id().slice(0,8)
  const s=row?JSON.parse(row.data):{at:turn,cash:100000,holds:{},deals:[],firm:null,agents:[0,1,2].map(()=>({cash:100000,hold:null,trades:[],talk:[],stake:0})),stats:[]}
  const value=(a,t)=>a.cash+Object.entries(a.holds).reduce((n,[i,u])=>n+u*snapshots[t][i],0)
  function settle(a,t){
   const f=a.firm,x=news(t)
   if(f&&f.cash>0){
    x.pressure=pressure(t,f.k)
    const demand=Math.max(0,22+impact(x,f.k)*2+Math.floor(Math.sqrt(f.ads)*1.4)-x.pressure*3-(f.price-60))
    const sales=Math.min(f.staff*12,demand),income=sales*f.price,cost=sales*24+f.staff*195+f.ads+120
    f.cash=Math.max(0,f.cash+income-cost)
    f.history.push({t,sales,income,cost,net:income-cost,pressure:x.pressure})
   }
   a.stats.push(value(a,t))
  }
  function act(agent,k,t){
   const prices=snapshots[t],x=news(t)
   if(agent.hold&&(t-agent.hold.t>=[4,2,6][k]||x.crisis)){
    const {i,u}=agent.hold
    agent.cash+=prices[i]*u
    agent.trades.push({i,t,u:-u,price:prices[i]});agent.hold=null
   }
   if(!agent.hold&&!x.crisis){
    const rank=f=>k===0?f.quality*6-prices[f.i]/10:k===1?impact(x,f.k)*5+prices[f.i]/snapshots[Math.max(0,t-1)][f.i]*100:f.quality*4-Math.abs(prices[f.i]-snapshots[Math.max(0,t-1)][f.i])*3
    const pick=firms.reduce((best,f)=>rank(f)>rank(best)?f:best)
    const i=pick.i,u=Math.floor(agent.cash*[.28,.55,.15][k]/prices[i])
    if(u){agent.cash-=u*prices[i];agent.hold={i,u,t};agent.trades.push({i,t,u,price:prices[i]})}
   }
  }
  const missed=turn-s.at
  for(let t=row?s.at+1:0;t<=turn;t++){
   if(row)settle(s,t)
   s.agents.forEach((v,k)=>act(v,k,t))
  }
  s.at=turn
  const f=s.firm
  const score=(a,t)=>value(a,t)+(a.firm?Math.round(a.firm.cash*(100-a.firm.given)/100):0)
  const historySQL="SELECT a.tag,a.day,a.score,a.entered,a.certificate,1+(SELECT count(*) FROM economy25 r WHERE r.day=a.day AND r.entered=1 AND r.score>a.score) AS place FROM economy25 a WHERE a.day<? AND a.uid=? ORDER BY day DESC LIMIT 12"
  if(!b){
   const history=await all(historySQL,day,uid)
   const board=await all('SELECT tag,score FROM economy25 WHERE day=? AND entered=1 ORDER BY score DESC,tag LIMIT 30',day-1)
   return json({s,day,turn,now,next:(Math.floor(now/interval)+1)*interval,missed,rev,tag,entered:!!row?.entered,verified:await valid17(uid),competition:f?pressure(turn,f.k):0,value:value(s,turn),total:score(s,turn),history,board,
    firms:firms.map(({price,...v})=>v),news:Array.from({length:Math.min(8,turn+1)},(_,j)=>news(turn-j))})
  }
  if(b.op==='verify'){
   const result=await one('SELECT tag,day,score FROM economy25 WHERE certificate=? AND day<? AND entered=1 AND score>=105000',clean(b.code,60),day)
   return json({result})
  }
  check(b.rev===rev&&b.day===day&&b.turn===turn,409,'تغيّر السوق، حدّث الصفحة · Refresh market')
  let entered=row?.entered||0
  const num=(v,lo,hi)=>{check(Number.isInteger(v)&&v>=lo&&v<=hi);return v}
  if(b.op==='trade'){
   const i=num(b.i,0,239),u=num(b.u,-1000000,1000000),price=snapshots[turn][i]
   check(u&&s.cash>=price*u&&(s.holds[i]||0)+u>=0,400,'راجع الرصيد والوحدات · Check balance and units')
   s.cash-=price*u;s.holds[i]=(s.holds[i]||0)+u
   if(!s.holds[i])delete s.holds[i]
   s.deals.unshift({i,u,t:turn,price});s.deals=s.deals.slice(0,80)
  }else if(b.op==='found'){
   check(!f&&s.cash>=20000,409)
   s.cash-=20000;s.firm={name:clean(b.name,40,2),k:num(b.k,0,7),cash:20000,staff:2,price:60,ads:100,history:[],given:0}
  }else if(b.op==='manage'){
   check(f?.cash>0,409)
   f.staff=num(b.staff,1,15);f.price=num(b.price,30,100);f.ads=num(b.ads,0,3000)
  }else if(b.op==='pitch'){
   check(f?.cash>0,409)
   const k=num(b.k,0,2),agent=s.agents[k],ask=num(b.share,1,40)
   check(!agent.stake&&agent.talk.length<5&&f.given+ask<=49,409)
   const trend=f.history.at(-1),evidence=[trend?.net>0,trend?.sales>=30,f.cash>=15000][k]
   const target=[23,18,27][k]-(evidence?4:0)-agent.talk.length
   const ok=ask>=target&&agent.cash>=5000
   agent.talk.push({t:turn,ask,target,ok})
   if(ok){agent.stake=ask;agent.cash-=5000;f.cash+=5000;f.given+=ask}
  }else if(b.op==='enter'){
   await verified17(uid);check(!admin&&(s.deals.length||f),403)
   entered=1
  }else if(b.op==='leave')entered=0
  else check(b.op==='sync')
  // Seal the passive close without exposing future market values, even if the player stays offline.
  const end=JSON.parse(JSON.stringify(s))
  for(let t=turn+1;t<=48;t++)settle(end,t)
  const final=score(end,48),cert=entered&&final>=105000?(row?.certificate||id()):null
  const data=JSON.stringify(s)
  const saved=await (row?sql('UPDATE economy25 SET rev=rev+1,data=?,score=?,entered=?,certificate=? WHERE day=? AND uid=? AND rev=?',data,final,entered,cert,day,uid,rev):sql('INSERT OR IGNORE INTO economy25 VALUES(?,?,1,?,?,?,?,?)',day,uid,data,tag,final,entered,cert)).run()
  check(saved.meta.changes,409)
  return json({ok:true})
 }
