// Shared simulation. All monetary values use integer minor units and stakes use 1/100 of a percent.
function init22(d){
 return {shares:[...d.offer.table.after],held:d.offer.table.total,released:0,paid:0,plans:[],goals:[],meetings:[],log:[],pending:null}
}
function allocate22(amount,shares){
 const parts=shares.map((s,i)=>({i,f:Number(BigInt(s)*BigInt(amount)%10000n),n:Number(BigInt(s)*BigInt(amount)/10000n)}))
 const left=amount-parts.reduce((a,v)=>a+v.n,0)
 const sorted=[...parts].sort((a,b)=>b.f-a.f||a.i-b.i)
 for(let i=0;i<left;i++)sorted[i].n++
 return parts.map(x=>x.n)
}
function status22(d,s){
 const last=d.months.at(-1),earn=d.months.reduce((a,x)=>a+x.sales-x.cost,0)
 const available=Math.max(0,Math.min(earn-s.paid,(last?.cash||0)-s.paid))
 const burn=last?last.cost-last.sales:0
 const alerts=[]
 if(earn<s.paid)alerts.push(['loss',''])
 if(burn>0&&last.cash<3*burn)alerts.push(['cash',last.month])
 for(const x of d.months){
  const plan=s.plans.find(t=>t.month===x.month)
  if(plan&&x.cost>plan.limit)alerts.push(['over',x.month])
  if(plan&&x.sales<plan.target)alerts.push(['below',x.month])
 }
 return {available,earn,alerts}
}
function act22(d,actor,b,now){
 const fail=(ok,msg='بيانات غير صالحة أو إجراء غير متاح · Invalid action')=>{if(!ok)throw Error(msg)}
 const txt=(v,max=400)=>{fail(typeof v==='string'&&v.trim().length>=3&&v.length<=max);return v.trim()}
 const money=(v,low=1)=>{fail(Number.isSafeInteger(v)&&v>=low&&v<1e13);return v}
 const month=v=>{fail(typeof v==='string'&&/^\d{4}-(0[1-9]|1[0-2])$/.test(v)&&v>=new Date(d.closed).toISOString().slice(0,7));return v}
 const s=structuredClone(d.board||init22(d)),manager=d.people[actor]?.role==='founder'
 const holder=i=>Number.isInteger(i)&&s.shares[i]>0
 const majority=()=>s.pending.yes.reduce((a,i)=>a+s.shares[i],0)>5000
 fail(d.stage==='closed'&&d.people[actor]&&(holder(actor)||manager))
 const open=s.pending,kind=b.kind
 const finish=outcome=>{s.log.push({...s.pending,outcome,at:now});s.pending=null}
 if(b.action==='schedule'){
  fail(manager&&s.meetings.length<90)
  fail(Number.isSafeInteger(b.time)&&b.time>now&&b.time<now+366*86400000)
  fail([1,3,6,12].includes(b.repeat))
  const base=new Date(b.time)
  for(let j=0;j<b.repeat;j++){
   const t=new Date(base);t.setUTCDate(1);t.setUTCMonth(t.getUTCMonth()+j)
   const last=new Date(t);last.setUTCMonth(last.getUTCMonth()+1);last.setUTCDate(0)
   t.setUTCDate(Math.min(base.getUTCDate(),last.getUTCDate()))
   fail(!s.meetings.some(m=>Math.abs(m.time-t.getTime())<3600000),'تعارض مواعيد · Meeting overlap')
   s.meetings.push({time:t.getTime(),agenda:txt(b.note),messages:[]})
  }
  s.meetings.sort((a,b)=>a.time-b.time)
 }else if(['comment','minutes'].includes(b.action)){
  const m=s.meetings.find(m=>m.time===b.time)
  fail(m&&!m.minutes)
  if(b.action==='minutes'){fail(manager&&now>=m.time);m.minutes=txt(b.note,900)}
  else{fail(m.messages.length<50);m.messages.push({actor,text:txt(b.note),at:now})}
 }else if(b.action==='goal'){
  fail(manager&&s.goals.length<60)
  const amount=money(b.amount)
  fail(amount<=s.held-s.goals.filter(x=>!x.done).reduce((a,x)=>a+x.amount,0),'المبلغ يتجاوز التمويل غير المخصص · Exceeds unallocated funds')
  s.goals.push({title:txt(b.note,150),month:month(b.month),amount})
 }else if(b.action==='propose'){
  fail(!open&&s.log.length<150&&holder(actor),'أغلق التصويت الحالي أولًا · Resolve the current vote first')
  const p={kind,actor,note:txt(b.note),weights:[...s.shares],yes:[],no:[],started:now}
  if(kind==='budget'){
   p.month=month(b.month);p.target=money(b.target,0);p.limit=money(b.limit,0)
   fail(!s.plans.some(x=>x.month===p.month),'توجد ميزانية لهذا الشهر · Month already budgeted')
  }else if(kind==='release'){
   const g=s.goals[b.goal]
   fail(Number.isInteger(b.goal)&&g&&!g.done&&g.amount<=s.held)
   p.amount=g.amount;p.goal=b.goal;p.title=g.title
  }else if(kind==='dividend'){
   p.amount=money(b.amount)
   fail(p.amount<=status22(d,s).available,'يتجاوز المتاح للتوزيع · Exceeds available surplus')
   p.parts=allocate22(p.amount,s.shares)
  }else if(kind==='round'||kind==='sale'){
   fail(holder(b.to)&&Number.isInteger(b.stake)&&b.stake>0&&b.stake<=10000)
   p.to=b.to;p.amount=money(b.amount);p.stake=b.stake
   if(kind==='round'){
    fail(b.stake<10000&&s.held+s.released+p.amount<1e14)
    const t=capital21(s.shares,[p.amount],p.stake)
    p.after=t.after.slice(0,-1);p.after[p.to]+=p.stake
    fail(p.after.every((a,i)=>a>0||s.shares[i]===0),'التخفيف يلغي حصة صغيرة · Dilution below precision')
   }else{
    fail(actor!==p.to&&p.stake<=s.shares[actor])
    p.after=[...s.shares];p.after[actor]-=p.stake;p.after[p.to]+=p.stake
   }
  }else if(kind!=='motion')fail(false)
  s.pending=p
 }else if(b.action==='withdraw'){
  fail(open&&(open.actor===actor||manager));finish('withdrawn')
 }else if(b.action==='vote'){
  fail(open&&holder(actor)&&typeof b.yes==='boolean'&&!open.yes.includes(actor)&&!open.no.includes(actor),'التصويت غير متاح · Vote unavailable')
  open[b.yes?'yes':'no'].push(actor)
  const must=open.kind==='sale'?[open.actor,open.to]:open.kind==='round'?[open.to]:[]
  if(must.some(i=>open.no.includes(i))||open.no.reduce((a,i)=>a+s.shares[i],0)>=5000)finish('rejected')
  else if(majority()&&must.every(i=>open.yes.includes(i))){
   if(open.kind==='budget')s.plans.push({month:open.month,target:open.target,limit:open.limit})
   if(open.kind==='release'){
    const g=s.goals[open.goal];fail(!g.done&&g.amount<=s.held)
    g.done=true;g.evidence=open.note;s.held-=g.amount;s.released+=g.amount
   }
   if(open.kind==='dividend'){fail(open.amount<=status22(d,s).available);s.paid+=open.amount}
   if(open.kind==='round')s.held+=open.amount
   if(open.after)s.shares=open.after
   finish('passed')
  }
 }else fail(false)
 return s
}
