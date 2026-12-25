const phases7=['التحضير','تقديم المشروع','أسئلة اللجنة','أسئلة الجمهور','عروض اللجنة','عروض الجمهور','العروض المقابلة','القرار','الملخص']
const length7=[0,180,240,120,180,90,180,90,0]
const guide7=['حدّد طلب المؤسس ثم افتح التقديم.','يعرض المؤسس المشكلة والمنتج والمبيعات واستخدام التمويل.','راجع أسئلة المستثمرين وامنح الكلمة للسائل ثم للمؤسس.','اعرض سؤالًا من الجمهور ليجيب عنه المؤسس.','استقبل تصوّرات المستثمرين واعرضها تباعًا.','راجع مشاركات الجمهور قبل إظهارها.','يردّ المؤسس أو صاحب العرض على آخر صيغة منشورة.','يختار المؤسس مسار متابعة أو ينهي الجولة دون اتفاق.','انتهت الجولة. يمكنك حفظ ملخصها قبل إنهاء البث.']
const founder7=members=>members.find(x=>x.seat==='founder')||members.find(x=>x.seat==='host')
const jury7=x=>/^i[123]$/.test(x.seat)
const canRun7=(r,m)=>m&&(m.seat==='host'||m.handle===r.mod&&m.seat==='watch')
const alive7=(r,now)=>!r.paused&&r.end>now
const required7=(ok,msg)=>{if(!ok)throw Error(msg||'هذا الإجراء غير متاح في المرحلة الحالية')}
const string7=(v,max=320)=>{required7(typeof v==='string'&&v.trim()&&v.length<=max,'اكتب نصًا صالحًا');return v.trim()}
function terms7(b){
 const amount=Number(b.amount),share=Number(b.share)
 required7(Number.isSafeInteger(amount)&&amount>0&&amount<=1e9&&Number.isFinite(share)&&share>=.01&&share<=100&&Math.abs(share*100-Math.round(share*100))<1e-6,'راجع المبلغ ونسبة الملكية')
 return {amount,share}
}
function new7(b){
 required7(['SAR','JOD','USD','ILS'].includes(b.currency))
 return {title:string7(b.title,90),currency:b.currency,...terms7(b),phase:0,end:0,paused:0,speaker:'',mod:'',focus:0,items:[],decision:null,version:1}
}
function apply7(r,who,people,b,now){
 const host=who.seat==='host',mod=canRun7(r,who),lead=founder7(people),founder=who===lead,live=alive7(r,now),phase=r.phase
 const item=r.items.find(i=>i.id===b.id),person=people.find(x=>x.handle===b.target)
 const pending=()=>r.items.some(i=>i.status==='pending')
 const admin=()=>required7(mod,'هذا الإجراء للمشرف فقط')
 const clear=()=>{r.speaker='';r.focus=0}
 const published=x=>x&&x.status==='public'
 const action=b.action
 if(typeof action==='string'&&action.startsWith('joint'))joint12(r,who,people,b,now)
 else if(action==='priority'){
  admin();required7(item?.status==='pending'&&item.phase===phase)
  const first=r.items.findIndex(x=>x.status==='pending')
  r.items.splice(r.items.indexOf(item),1);r.items.splice(first,0,item)
 }else if(action==='cue'){
  admin();required7(phase<8&&person&&person!==who&&person.seat!=='watch','اختر أحد المتحدثين الحاضرين')
  const text=string7(b.text,160)
  r.cues=[...(r.cues||[]).filter(x=>x.to!==person.handle).slice(-9),{id:r.version,from:who.handle,to:person.handle,name:person.alias,text,ack:false}]
 }else if(action==='ack'){
  const cue=(r.cues||[]).find(x=>x.id===b.id)
  required7(cue&&cue.to===who.handle&&!cue.ack);cue.ack=true
 }else if(action==='scene'){
  admin();required7(['auto','wide','founder','jury','i1','i2','i3'].includes(b.scene));r.scene=b.scene
 }else if(action==='delegate'){
  required7(host&&(!b.target||person?.seat==='watch'),'اختر مشاهدًا للإشراف')
  r.mod=person?.handle||''
 }else if(action==='phase'){
  admin()
  const next=b.phase
  required7(Number.isInteger(next)&&next>0&&next<=8&&phase!==8&&(!r.decision||phase===7&&next===8))
  required7(!pending()||next===phase,'راجع المشاركات المعلّقة قبل تغيير المرحلة')
  required7(next!==8||phase===7&&r.decision,'ينبغي تسجيل قرار المؤسس أولًا')
  const duration=Number(b.seconds||length7[next])
  required7(next===8||Number.isInteger(duration)&&duration>=15&&duration<=3600,'المدة من 15 ثانية إلى 60 دقيقة')
  r.cues=[];r.phase=next;r.end=next===8?0:now+duration*1000;r.paused=0;clear()
  if([1,7].includes(next))r.speaker=lead?.handle||''
 }else if(action==='duration'){
  admin();required7(phase>0&&phase<8&&Number.isInteger(b.seconds)&&b.seconds>=15&&b.seconds<=3600)
  r.paused=0;r.end=now+b.seconds*1000
 }else if(action==='pause'||action==='more'){
  admin();required7(phase>0&&phase<8)
  if(action==='more'){
   if(r.paused)r.paused+=60000;else r.end=Math.max(r.end,now)+60000
  }else if(r.paused){r.end=now+r.paused;r.paused=0}
  else{required7(live,'انتهى الوقت. أضف دقيقة أولًا');r.paused=r.end-now}
 }else if(action==='floor'){
  admin();required7(!b.target||live&&person&&person.seat!=='watch')
  r.speaker=b.target||''
 }else if(action==='submit'){
  required7(live&&b.phase===phase&&phase>=2&&phase<=6,'باب المشاركة مغلق أو تغيّرت المرحلة')
  required7(r.items.length<120&&!r.items.some(i=>i.sender===who.handle&&i.status==='pending'),'انتظر مراجعة مشاركتك السابقة أو اكتمال الجولة')
  let row={id:r.items.length+1,sender:who.handle,name:who.alias,phase,text:string7(b.text),status:'pending',created:now}
  if(phase===6){
   required7(published(item)&&item.amount&&!item.next&&!item.response&&!r.items.some(i=>i.parent===item.id&&i.status==='pending'),'اختر أحدث عرض مطروح')
   required7((founder||item.owner===who.handle)&&item.sender!==who.handle,'الدور الآن للطرف الآخر')
   if(b.response){
    required7(!founder&&who.handle===item.owner&&['out','interested'].includes(b.response))
    row.response=b.response
   }
   Object.assign(row,{parent:item.id,owner:item.owner,source:item.source,author:item.author},row.response?{amount:item.amount,share:item.share}:terms7(b))
  }else{
   const committee=phase===2||phase===4
   required7(!mod&&!founder&&(committee?jury7(who):['watch','floor'].includes(who.seat)),'هذه المشاركة مخصّصة لفئة أخرى')
   row.source=committee?'اللجنة':'الجمهور'
   if(phase>=4)Object.assign(row,{owner:who.handle,author:who.alias},terms7(b))
  }
  r.items.push(row)
 }else if(['publish','dismiss','withdraw'].includes(action)){
  required7(item&&item.status==='pending')
  if(action==='withdraw')required7(item.sender===who.handle);else admin()
  if(action==='publish'){
   required7(live&&item.phase===phase,'مدّد الوقت قبل النشر')
   item.status='public';r.focus=item.id
   if(item.parent)r.items.find(i=>i.id===item.parent).next=item.id
   const sender=people.find(x=>x.handle===item.sender)
   r.speaker=sender&&sender.seat!=='watch'?sender.handle:lead?.handle||''
  }else item.status=action==='withdraw'?'withdrawn':'dismissed'
 }else if(action==='focus'||action==='answer'){
  admin();required7(published(item)&&phase>0&&phase<8&&live)
  if(action==='focus')r.focus=item.id
  else{required7(!item.amount);item.answered=true;item.reply=typeof b.text==='string'?b.text.trim().slice(0,450):'';clear()}
 }else if(action==='decision'){
  required7(founder&&phase===7&&live&&!r.decision,'القرار لصاحب المشروع في مرحلة القرار فقط')
  required7(b.id===0||published(item)&&item.amount&&!item.next&&item.sender===item.owner&&item.response!=='out')
  r.decision={id:b.id,reason:string7(b.text),name:who.alias};clear()
 }else required7(false)
 r.version++
 return r
}
function view7(r,m){return {...r,group:party12(r.group,m?.handle)?r.group:undefined,cues:(r.cues||[]).filter(c=>m&&(m.handle===c.from||m.handle===c.to)),items:r.items.filter(i=>i.status==='public'||m&&(canRun7(r,m)||i.sender===m.handle))}}

function party12(group,handle){
 return !!group&&(group.founder===handle||group.parts.some(p=>p.handle===handle))
}
function sources12(r){
 const ids=new Set()
 return r.items.filter(x=>{
  if(x.status!=='public'||!x.amount||x.next||x.response==='out'||x.sender!==x.owner||ids.has(x.owner))return false
  ids.add(x.owner);return true
 })
}
function totals12(parts){
 const amount=parts.reduce((sum,p)=>sum+p.amount,0)
 const points=parts.reduce((sum,p)=>sum+Math.round(100*p.share),0)
 required7(points>0&&points<=10000&&amount<=1e9,'راجع إجمالي المبلغ ومجموع الحصص، الحد الأقصى 100٪')
 return {amount,share:points/100,retained:(10000-points)/100,post:Math.round(amount*10000/points)}
}
function joint12(r,who,people,b,now){
 const g=r.group, h=who.handle, lead=founder7(people), owner=lead===who
 const member=party12(g,h),investor=g?.parts.find(p=>p.handle===h)
 required7(!r.decision&&[6,7].includes(r.phase)&&alive7(r,now),'افتح مرحلة التفاوض أو القرار أولًا')
 required7(b.rev===(g?.rev||0),'تغيّرت الشروط، راجع النسخة الحالية')
 if(b.action==='jointEdit'){
  required7(r.phase===6&&(g?member:owner)&&(!g||g.founder===lead?.handle))
  required7(Array.isArray(b.parts)&&b.parts.length>=2&&b.parts.length<=5,'اختر من مستثمرين إلى خمسة')
  const parts=b.parts.map(p=>{
   const u=people.find(x=>x.handle===p?.handle)
   required7(u&&u!==lead&&!canRun7(r,u)&&sources12(r).some(x=>x.owner===u.handle),'اختر مستثمرًا حاضرًا له عرض منشور')
   required7(!g||g.parts.some(x=>x.handle===u.handle),'لتغيير المشاركين، أغلق الغرفة أولًا')
   return {handle:u.handle,name:u.alias,...terms7(p),vote:'waiting'}
  })
  required7(new Set(parts.map(p=>p.handle)).size===parts.length&&(!g||g.parts.length===parts.length),'لا تكرر المستثمر أو تغيّر أعضاء الغرفة')
  const totals=totals12(parts)
  r.group={founder:lead.handle,name:lead.alias,rev:r.version,by:who.alias,parts,...totals,text:string7(b.text,420),chat:g?.chat||[]}
  return
 }
 required7(member)
 if(b.action==='jointCancel'){
  required7(h===g.founder);delete r.group;return
 }
 if(b.action==='jointVote'){
  required7(investor&&['yes','no'].includes(b.vote))
  investor.vote=b.vote;return
 }
 if(b.action==='jointChat'){
  g.chat=[...g.chat.slice(-29),{name:who.alias,text:string7(b.text,280),rev:g.rev}];return
 }
 required7(b.action==='jointPick'&&owner&&h===g.founder&&r.phase===7)
 required7(g.parts.every(p=>p.vote==='yes'&&people.some(u=>u.handle===p.handle)),'يجب حضور جميع المستثمرين وموافقتهم على آخر نسخة')
 r.decision={joint:true,id:0,name:g.name,reason:'متابعة عرض مشترك مبدئيًا. تفاصيله خاصة بالأطراف.'}
 r.speaker='';r.focus=0
}
