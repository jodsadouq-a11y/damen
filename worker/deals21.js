 async function deals21(b){
  if(!b&&!url.searchParams.has('id')){
   if(admin||!await valid17(uid))return json({rooms:[]})
   const rooms=await all(`SELECT p.id,json_extract(p.body,'$.title') title,p.author=? AS founder,d.rev,d.updated,json_extract(d.body,'$.stage') stage,
   (SELECT s.title FROM pitches21 x JOIN sessions5 s ON x.room=s.id WHERE x.project=p.id AND s.state='ended' ORDER BY s.ended DESC LIMIT 1) AS episode,
   (SELECT json_extract(m.value,'$.status') FROM json_each(d.body,'$.people') m WHERE json_extract(m.value,'$.uid')=?) AS membership
   FROM proposals p LEFT JOIN deals21 d ON p.id=d.project WHERE (p.author=? AND p.status='accepted') OR EXISTS(SELECT 1 FROM json_each(d.body,'$.people') m WHERE json_extract(m.value,'$.uid')=?) ORDER BY d.updated DESC`,uid,uid,uid,uid)
   return json({rooms})
  }
  const key=clean(b?.id||url.searchParams.get('id'))
  const p=await one('SELECT * FROM proposals WHERE id=?',key)
  check(p&&!admin&&await valid17(uid),403)
  const own=p.author===uid,profile=await one('SELECT alias,kind FROM people WHERE uid=?',uid)
  const current=await one('SELECT * FROM deals21 WHERE project=?',key)
  const state=current?JSON.parse(current.body):null
  const self=state?.people.find(t=>t.uid===uid)
  check(own||self,403)
  const v=JSON.parse(p.body),scale=v.currency==='JOD'?1000:100
  const pitch=await one("SELECT s.id,s.title FROM pitches21 x JOIN sessions5 s ON x.room=s.id WHERE x.project=? AND s.state='ended' ORDER BY s.ended DESC LIMIT 1",key)
  check(pitch&&await broadcast19(p),409,'يلزم عرض منتهٍ وتقرير معتمد وفريق موثّق · Check pitch and approvals')
  const revision=current?.rev||0
  const who=async (u,role)=>({uid:u,key:id(),name:(await one('SELECT alias FROM people WHERE uid=?',u)).alias,role,status:'joined'})
  const viewer=t=>{const {uid:user,...safe}=t;return {...safe,mine:user===uid}}
  const intro={id:key,title:v.title,currency:v.currency,goal:v.goal,minimum:v.minimum,share:v.share,episode:state?.episode||pitch.title,rev:revision}
  if(!b){
   if(!state)return json({...intro,stage:'open'})
   if(self.status==='invited')return json({...intro,stage:'invited',by:state.people[0].name})
   const {people,...data}=state
   if(self.role==='investor'){
    data.history=state.history.filter(o=>o.version>(self.after||0))
    data.timeline=state.timeline.filter(e=>e.rev>=(self.since||0))
   }
   return json({...intro,...data,people:people.filter(t=>own||t.status==='joined').map(viewer)})
  }
  check(b.rev===revision,409,'تغيّرت الصفقة. حدّث الغرفة · Refresh the room')
  const op=b.op
  if(!state){
   check(own&&op==='open',403)
   const people=[await who(uid,'founder')]
   for(const t of await team17(key))people.push(await who(t.member,'partner'))
   const initial={people,stage:'setup',episode:pitch.title,history:[],checks:{},approvals:[],months:[],timeline:[]}
   const r=await sql('INSERT OR IGNORE INTO deals21 VALUES(?,1,?,?)',key,JSON.stringify(initial),now).run()
   check(r.meta.changes,409);return json({ok:true})
  }
  const {people,stage}=state
  const investor=self.role==='investor',joined=self.status==='joined'
  const owners=people.filter(x=>x.role!=='investor'),investors=people.filter(x=>x.role==='investor'&&x.status==='joined')
  const reset=()=>{state.stage='setup';state.offer=null;state.checks={};state.approvals=[];state.confirm=[]}
  const validate=async()=>{for(const t of investors)check(await valid17(t.uid)&&await one("SELECT 1 FROM people WHERE uid=? AND kind!='رائد أعمال'",t.uid),409,'تحقق من عضوية المستثمرين · Check investor eligibility')}
  const cash=x=>{check(typeof x==='number'&&x>=0&&x<1e10&&Math.abs(Math.round(x*scale)/scale-x)<1e-7);return Math.round(x*scale)}
  const phase=(...stages)=>check(stages.includes(stage),409,'المرحلة لا تسمح بهذا الإجراء · Wrong stage')
  const approve=list=>{check(!list.includes(self.key),409);list.push(self.key);return people.every(x=>list.includes(x.key))}
  let detail=''
  if(op==='board'){
   phase('closed');check(joined,403)
   try{state.board=act22(state,people.indexOf(self),b,now)}catch(err){check(false,400,err.message)}
   detail=b.action
  }else if(op==='invite'){
   phase('setup');check(own&&people.length<owners.length+8,403)
   const user=await one("SELECT member FROM invites JOIN people ON uid=member WHERE code=? AND kind!='رائد أعمال'",clean(b.code,120))
   check(user&&!people.some(x=>x.uid===user.member)&&await valid17(user.member),409,'تحقق من الرمز والعضوية · Check investor code')
   check(!await one("SELECT 1 FROM jobs20 WHERE project=? AND worker=? UNION SELECT 1 FROM votes20 WHERE project=? AND worker=?",key,user.member,key,user.member),403,'لا يمكن دعوة مراجع أو عضو لجنة المشروع')
   const t=await who(user.member,'investor');t.status='invited';people.push(t)
  }else if(op==='join'||op==='decline'){
   phase('setup');check(investor&&!joined,403)
   if(op==='join'){check(profile.kind!=='رائد أعمال',403);self.status='joined';self.after=state.history.length;self.since=revision+1}
   else people.splice(people.indexOf(self),1)
  }else if(op==='remove'||op==='leave'){
   phase('setup','negotiation','diligence','confirm')
   const t=people.find(x=>x.key===b.person)
   check(t?.role==='investor'&&(op==='remove'?own:t===self),403)
   people.splice(people.indexOf(t),1);reset()
  }else if(op==='ownership'){
   phase('setup');check(own,403)
   const a=b.before
   check(Array.isArray(a)&&a.length===owners.length&&a.every(x=>Number.isInteger(x)&&x>0)&&a.reduce((n,x)=>n+x,0)===10000,400,'يجب أن تساوي الحصص 100% · Total must equal 100%')
   state.before=a
  }else if(op==='offer'){
   phase('setup','negotiation','diligence','confirm')
   check(joined&&(own||investor),403)
   check(state.before&&investors.length>0&&people.every(t=>t.status==='joined'),409)
   await validate()
   check(Array.isArray(b.amounts)&&b.amounts.length===investors.length)
   const amounts=b.amounts.map(cash)
   const table=capital21(state.before,amounts,b.stake)
   check(table&&table.after.slice(owners.length).every(n=>n>0)&&table.total<=v.goal*scale&&amounts.every(a=>a>=v.minimum*scale),400,'راجع النسبة والحد الأدنى وهدف الجولة · Check stake, minimum and goal')
   const o={version:state.history.length+1,at:now,by:self.name,terms:clean(b.terms,900,5),table,names:people.map(x=>x.name)}
   check(state.history.length<60,409,'بلغت الغرفة حد 60 عرضًا · 60-offer limit reached')
   state.history.push(o);state.offer=o;state.stage='negotiation';state.approvals=[self.key];state.checks={};state.confirm=[]
  }else if(op==='withdraw'){
   phase('negotiation','diligence','confirm');check(joined,403);detail=clean(b.reason,250,3);reset()
  }else if(op==='accept'){
   phase('negotiation');check(joined,403);await validate()
   if(approve(state.approvals))state.stage='diligence'
  }else if(op==='check'){
   phase('diligence','confirm');check(investor&&joined,403)
   check(['finance','legal','product','team'].includes(b.topic)&&['pass','issue'].includes(b.result))
   state.checks[b.topic]={result:b.result,note:clean(b.note,500,5),name:self.name,at:now}
   state.confirm=[]
   state.stage=Object.values(state.checks).filter(t=>t.result==='pass').length===4?'confirm':'diligence'
   detail=b.topic+' / '+b.result
  }else if(op==='confirm'){
   phase('confirm');check(joined,403);await validate()
   if(approve(state.confirm)){state.stage='closed';state.closed=now}
  }else if(op==='month'){
   phase('closed');check(own,403)
   const month=clean(b.month,7)
   check(/^\d{4}-(0[1-9]|1[0-2])$/.test(month)&&month>=new Date(state.closed).toISOString().slice(0,7)&&!state.months.some(x=>x.month===month)&&state.months.length<60,409,'اختر شهرًا جديدًا من تاريخ المحاكاة · Choose an unused month after closing')
   state.months.push({month,sales:cash(b.sales),cost:cash(b.cost),cash:cash(b.cash),note:clean(b.note,400,3)})
   state.months.sort((a,b)=>a.month.localeCompare(b.month));detail=month
  }else check(false)
  state.timeline.push({op,by:self.name,at:now,rev:revision+1,version:state.offer?.version||0,detail})
  state.timeline=state.timeline.slice(-120)
  check(new TextEncoder().encode(JSON.stringify(state)).length<1600000,413,'بلغت الغرفة حد التخزين · Room storage limit')
  const recipients=people.filter(x=>x.uid!==uid&&(op==='invite'?x===people.at(-1):x.status==='joined')).map(x=>x.uid)
  const [updated]=await db.batch([
   sql('UPDATE deals21 SET rev=rev+1,body=?,updated=? WHERE project=? AND rev=?',JSON.stringify(state),now,key,revision),
   sql("INSERT INTO inbox20 SELECT lower(hex(randomblob(16))),value,?,?,0 FROM json_each(?) WHERE changes()=1",'deal:'+op,now,JSON.stringify(recipients))
  ])
  check(updated.meta.changes,409,'حدّث الغرفة · Refresh the room')
  return json({ok:true,stage:state.stage})
 }
