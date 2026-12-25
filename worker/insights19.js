 async function source19(p,d){
  const docs=await all('SELECT id,title FROM files WHERE project=? AND confidential=1 ORDER BY id',p.id)
  const source=await hash(JSON.stringify([p.body,d.audit?.at,d.attempts,docs]))
  return {source,docs}
 }
 async function broadcast19(p){
  if(!await cleared17(p))return false
  const row=await one("SELECT i.source,q.data FROM insights19 i JOIN path17 q USING(project) WHERE i.project=? AND state='approved'",p.id)
  return !!row&&row.source===(await source19(p,JSON.parse(row.data))).source
 }
 function analyze19(v,d,x,docs){
  const ok=n=>Number.isFinite(n),sales=v.income,cost=x.expenses
  const post=v.share>0?v.goal*100/v.share:null
  const net=ok(sales)&&ok(cost)?sales-cost:null
  const burn=ok(x.inflow)&&ok(x.outflow)?x.outflow-x.inflow:null
  const run=ok(x.cash)&&burn>0?x.cash/burn:null
  const amounts={sales,cost,net,post,pre:post===null?null:post-v.goal,margin:sales>0&&ok(net)?100*net/sales:null,burn,run}
  const differences=[]
  for(const f of x.sources){
   for(const k of ['sales','cost','post']){
    if(ok(f[k])&&ok(amounts[k])&&Math.abs(f[k]-amounts[k])>0.005)differences.push({id:f.id,k,expected:amounts[k],found:f[k]})
   }
  }
  const linked=new Set(x.sources.map(t=>t.id))
  const plan=(v.story||'')+' '+(d.summary||'')
  const flags={
   customer:/عملاء|عميل|زبائن|مستهلك|مستخدم|شركات|متاجر|customers?|users?|retailers?|buyers?|clients?/i.test(plan),
   need:/مشكلة|صعوبة|تحدي|نقص|هدر|تأخير|بطء|problem|lack|waste|delay|challenge/i.test(plan),
   spend:/توظيف|توس[عي]|شراء|تطوير|تسويق|معدات|تجهيز|hiring|equipment|marketing|expand|development/i.test(v.story||''),
   risks:(v.risks||'').trim().length>=20,
   team:!!v.team,
   finance:ok(sales)&&ok(cost),
   cash:ok(run)||ok(burn)&&burn<=0&&ok(x.cash),
   round:ok(post)&&v.goal>0,
   evidence:linked.size>=2&&!differences.length&&x.sources.some(f=>ok(f.sales))&&x.sources.some(f=>ok(f.cost))&&ok(cost)&&ok(sales),
   checked:!!d.audit&&docs.length>=2&&docs.every(f=>d.audit.docs.includes(f.id)),
   exam:d.score>=3
  }
  const weights={customer:8,need:8,spend:9,risks:10,team:5,finance:12,cash:10,round:8,evidence:12,checked:10,exam:8}
  const score=Object.keys(flags).reduce((n,k)=>n+(flags[k]?weights[k]:0),0)
  return {score,flags,weights,amounts,differences}
 }
 async function insight19(b){
  if(!b&&url.searchParams.get('id')==='example'){
   const v={title:'Damen Lab',goal:50000,share:10,currency:'JOD',country:'الأردن',team:'Demo',income:125000,story:'Retailers face stock waste. Funding for equipment and marketing.',risks:'Seasonal demand and shipping delays.'}
   const inputs={expenses:110000,cash:12000,inflow:8000,outflow:11000,sources:[{id:'sales',page:1,sales:121000},{id:'cost',page:2,cost:110000}]}
   const docs=[{id:'sales',title:'Demo sales.pdf'},{id:'cost',title:'Demo costs.pdf'}]
   return json({example:true,v,inputs,docs,report:analyze19(v,{},inputs,docs),state:'new',summary:'متاجر تواجه مشكلة هدر المخزون. التمويل لشراء المعدات والتسويق.',own:false,rev:0})
  }
  const key=clean(b?.id||url.searchParams.get('id')),p=await one('SELECT p.*,q.data FROM proposals p JOIN path17 q ON q.project=p.id WHERE p.id=?',key)
  check(p&&(admin||p.author===uid),403)
  if(!admin)await verified17(uid)
  const v=JSON.parse(p.body),d=JSON.parse(p.data),{source,docs}=await source19(p,d)
  const row=await one('SELECT * FROM insights19 WHERE project=?',key)
  const fresh=row?.source===source,rev=row?.revision||0
  const x=row?JSON.parse(row.inputs):{sources:[]}
  if(!fresh)x.sources=[]
  const report=analyze19(v,d,x,docs)
  if(!b)return json({v,summary:d.summary,source,docs,rev,inputs:x,report,state:fresh?row.state:row?'stale':'new',feedback:fresh?row.feedback:'',updated:fresh?row.updated:null,stage:p.status,own:p.author===uid})
  check(b.source===source&&b.rev===rev,409,'تغيّر الملف، حدّث التقرير · Refresh this report')
  const commit=async(q,action)=>{
   const r=await db.batch([q,sql('INSERT INTO events(actor,item,action,note,at) SELECT ?,?,?,?,? WHERE changes()=1',uid,key,'insights19',action,now)])
   check(r[0].meta.changes,409);return json({ok:true})
  }
  if(b.op==='save'){
   check(p.author===uid&&(!fresh||row.state!=='approved'),403)
   const amount=n=>{if(n==null)return null;check(Number.isFinite(n)&&n>=0&&n<=1e12);return n}
   check(Array.isArray(b.sources)&&b.sources.length<=12)
   const seen=new Set()
   const input={expenses:amount(b.expenses),cash:amount(b.cash),inflow:amount(b.inflow),outflow:amount(b.outflow),sources:b.sources.map(f=>{
    check(docs.some(t=>t.id===f.id)&&!seen.has(f.id)&&Number.isInteger(f.page)&&f.page>=1&&f.page<=10000);seen.add(f.id)
    const sales=amount(f.sales),cost=amount(f.cost),post=amount(f.post)
    check([sales,cost,post].some(Number.isFinite))
    return {id:f.id,page:f.page,sales,cost,post}
   })}
   const result=analyze19(v,d,input,docs)
   return commit(sql(`INSERT INTO insights19 VALUES(?,?,?,?,?,'pending','',?) ON CONFLICT(project) DO UPDATE SET revision=excluded.revision,source=excluded.source,inputs=excluded.inputs,report=excluded.report,state='pending',feedback='',updated=excluded.updated WHERE insights19.revision=?`,key,rev+1,source,JSON.stringify(input),JSON.stringify(result),now,rev),'pending')
  }
  adminOnly();check(p.author!==uid&&fresh&&['return','approved'].includes(b.op),403)
  if(b.op==='approved'){
   check(row.state==='pending'&&['final','accepted'].includes(p.status)&&d.score>=3&&d.audit&&await ready17(p),409)
   check(b.checked===true&&report.flags.finance&&report.flags.cash&&report.flags.checked&&report.flags.evidence,409,'أكمل البيانات وطابق الإيرادات والمصروفات مع ملفين مختلفين قبل الاعتماد · Reconcile figures and complete evidence first')
  }
  return commit(sql('UPDATE insights19 SET revision=revision+1,state=?,feedback=?,updated=? WHERE project=? AND revision=?',b.op,clean(b.feedback,750,8),now,key,rev),b.op)
 }
