const departments20={off:T('إزالة التكليف','Off duty'),review:T('مراجعة المشاريع','Venture review'),committee:T('لجنة القبول','Admissions'),support:T('الدعم والنزاعات','Resolution'),production:T('إنتاج البث','Production'),analyst:T('التقارير','Analytics')}
const labels20={...departments20,owner:T('المالك','Owner'),member:T('عضو','Member'),new:T('جديدة','New'),read:T('قيد التنفيذ','Started'),done:T('منجزة','Done'),open:T('مفتوحة','Open'),working:T('قيد المعالجة','In progress'),closed:T('مغلقة','Closed'),complaint:T('شكوى','Complaint'),dispute:T('نزاع','Dispute'),accepted:T('قبول','Accept'),rejected:T('رفض','Decline'),advance:T('متابعة','Advance'),revise:T('طلب تعديل','Revise'),decline:T('عدم الاستمرار','Decline'),scheduled:T('مجدولة','Scheduled'),live:T('مباشرة','Live'),ended:T('منتهية','Ended')}
const f20=(op,r,fields,t)=>'<form data-ops="'+op+'" data-key="'+(r.id||'')+'" data-rev="'+(r.revision||0)+'" data-report="'+(r.report||0)+'">'+fields+btn(t)+'</form>'
const opts20=keys=>keys.map(k=>[k,labels20[k]])
const empty20=t=>'<p class="quiet20">'+t+'</p>'
const row20=(l,v)=>'<div class="line20"><span>'+l+'</span><strong>'+v+'</strong></div>'
function overview20(d){
 const m=d.metrics,days=Array.from({length:14},(_,i)=>d.growth.find(x=>x.day===13-i)?.n||0)
 const week=days.slice(7).reduce((a,b)=>a+b,0),prev=days.slice(0,7).reduce((a,b)=>a+b,0)
 const tiles=[[m.members,T('أعضاء نشطون','Active members'),'users'],[m.qualified+' / '+m.total,T('مشاريع مؤهلة','Qualified ventures'),'shield-check'],[m.waiting,T('قضايا مفتوحة','Open cases'),'messages-square'],[m.overdue,T('مهام متأخرة','Overdue tasks'),'clock-3']]
 return (me.admin&&!d.people.length?block('<h3>'+T('تجهيز فريق التشغيل','Set up operations')+'</h3><p>'+T('ادعُ الأعضاء واعتمد حساباتهم. عيّن مراجعًا وثلاثة أعضاء مستقلين للجنة القبول.','Invite and verify members. Assign a reviewer and three independent committee members.')+'</p><div class="actions16">'+link17('#beta',T('الدعوات','Invitations'))+link17('#path',T('التوثيق','Verification'))+link17('#ops/team',T('الفريق','Team'))+'</div>'):'')+'<div class="tiles20">'+tiles.map(([v,l,i])=>block(I(i)+'<bdi>'+v+'</bdi><small>'+l+'</small>')).join('')+'</div><div class="duo20">'+
 block('<h3>'+T('تفعيل العضويات خلال 14 يومًا','Activations over 14 days')+'</h3>'+row20(T('آخر 7 أيام','Last 7 days'),week)+row20(T('الأيام السبعة السابقة','Previous 7 days'),prev)+'<div class="bars20">'+days.map((v,i)=>'<div><small>'+v+'</small><i style="height:'+Math.max(2,v/Math.max(...days,1)*82)+'px"></i></div>').join('')+'</div><small>'+T('من الأقدم إلى الأحدث · فترات من 24 ساعة','Oldest first · rolling 24h periods')+'</small>')+
 block('<h3>'+T('أداء الفريق','Team output')+'</h3>'+row20(T('حلقات مكتملة','Completed episodes'),m.episodes)+row20(T('توصيات المراجعين','Reviewer recommendations'),d.performance.reduce((n,r)=>n+r.reviews,0))+d.performance.map(r=>row20(esc(r.alias),r.reviews)).join(''))+'</div>'+
 block('<h3>'+T('قيمة الخدمات وحصة ضامن','Service value and platform share')+'</h3><p>'+T('عروض مقبولة ونشطة أو مكتملة فقط. جميع المبالغ تقديرية وغير محصّلة.','Active and completed trial offers. Estimates only, no collections.')+'</p>'+(['JOD','ILS','SAR','USD'].map(c=>{
 const rows=d.revenue.filter(r=>r.currency===c)
 if(!rows.length)return ''
 return '<details open><summary>'+c+' · '+T('الحصة','Share')+' '+amount18(rows.reduce((n,r)=>n+r.fee,0),c)+'</summary>'+rows.map(r=>row20(menu18[r.kind][1]+' × '+r.n,amount18(r.value,c)+' / '+amount18(r.fee,c))).join('')+'</details>'
 }).join('')||empty20(T('لا عروض مقبولة بعد.','No accepted quotes.')))+(me.admin?link17('#services/report',T('تفاصيل الخدمات','Service details')):''))
}
function reviews20(d){
 const lead=me.admin
 const explain=T('يُسند الطلب للمراجع الأقل انشغالًا. اللجنة ثلاثة مستقلين، ويحتاج القرار صوتين متوافقين على التقرير الحالي.','Least-loaded reviewer assignment. Two matching votes from three independent members on the current report are required.')
 return block('<p>'+explain+'</p>'+(lead?f20('distribute',{},'',T('إعادة توزيع الطلبات غير المسندة','Assign waiting projects')):''))+
 (d.jobs.map(r=>{
 const v=r.body,last=r.status==='final'
 let h='<div class="between"><h3>'+esc(v.title)+'</h3><span class="pill">'+stages17[r.status]+'</span></div><p>'+esc(v.story)+'</p><small>'+esc(L16(v.country))+' · '+esc(L16(v.sector))+' · '+T('نسخة ','Version ')+r.revision+'</small>'
 if(v.team)h+=row20(T('الفريق','Team'),esc(v.team))+row20(T('الهدف والحصة','Target and stake'),money(v.goal,v.currency)+' · '+v.share+'%')+row20(T('إيراد السنة','Annual sales'),money(v.income,v.currency))+'<p>'+esc(v.risks)+'</p>'
 h+=r.files.map(f=>link17('/api/download?id='+f.id,esc(f.title))).join('')
 if(!last)h+=row20(T('المراجع','Reviewer'),esc(r.reviewer||T('بانتظار مراجع متاح','Awaiting reviewer')))+(r.opinion?'<p>'+labels20[r.opinion]+' · '+esc(r.note)+'</p>':'')
 if(last){
 h+=row20(T('الجاهزية','Readiness'),r.score==null?'—':r.score+' / 100')
 if(r.amounts)h+=row20(labels19.cost,money(r.amounts.cost,v.currency))+row20(labels19.post,money(r.amounts.post,v.currency))+'<p class="note">'+esc(r.findings)+'</p>'
 if(r.approval!=='approved')h+=empty20(T('اعتماد تقرير المشروع مطلوب أولًا.','Approve the project report first.'))
 h+=r.votes.map(t=>row20(esc(t.alias),t.vote?labels20[t.vote]+' · '+esc(t.note):T('بانتظار التصويت','Pending'))).join('')
 if(lead&&r.approval==='approved'&&r.votes.length<3){
 h+=r.pool.length<3?empty20(T('عيّن ثلاثة أعضاء لجنة مستقلين من قسم الفريق.','Assign three independent admissions staff first.')):
 f20('panel',r,'<p>'+T('اختر ثلاثة أسماء مختلفة مع إبقاء الأعضاء الحاليين.','Select three different members, retaining existing seats.')+'</p>'+[1,2,3].map(i=>select18(T('عضو ','Seat ')+i,'seat'+i,r.pool.map(z=>[z.id,z.alias]))).join(''),T('تشكيل اللجنة','Appoint committee'))
 }
 }
 if(lead)h+='<div class="actions16">'+link17('#insights/'+r.id,T('التقرير','Report'))+link17('#path',T('قرار التأهيل','Qualification'))+'</div>'
 else if(last?!r.votes[0]?.vote:!r.opinion){
 h+=f20(last?'vote':'recommend',r,select18(T('القرار','Decision'),'choice',opts20(last?['accepted','rejected']:['advance','revise','decline']))+area17(T('الأسباب','Reasons'),'note',6,700)+'<label class="check16"><input type="checkbox" required name="clear">'+T('أقرّ بعدم وجود تعارض مصالح','I declare no conflict of interest')+'</label>',last?T('تثبيت صوتي النهائي','Cast final vote'):T('تسليم التوصية','Submit recommendation'))+
 '<details><summary>'+T('لديّ تعارض مصالح','Declare a conflict')+'</summary>'+f20('recuse',r,area17(T('سبب التنحي','Reason'),'reason',4,500),T('التنحي عن الملف','Recuse myself'))+'</details>'
 }
 return block('<div class="stack">'+h+'</div>')
 }).join('')||block(T('لا توجد مراجعات مطلوبة حاليًا.','No reviews assigned.')))+
 (lead?block('<h3>'+T('محاضر التصويت','Voting record')+'</h3>'+d.minutes.map(t=>row20(esc(t.title)+' · '+esc(t.alias)+' · '+t.revision+'/'+t.report+'<br><small>'+dateText(t.stamp)+'</small>',(t.withdrawn?T('مستبعد · ','Withdrawn · '):'')+labels20[t.vote]+' · '+esc(t.note))).join('')):'')
}
function inbox20(d){
 const staff=(d.people||[]).filter(p=>p.active)
 let h=''
 if(me.admin)h+=staff.length?block(f20('task',{},select18(T('المكلّف','Assignee'),'person',staff.map(p=>[p.id,p.alias+' · '+labels20[p.dept]]))+area17(T('المهمة','Task'),'body',4,400)+field(T('موعد التسليم · ','Due · ')+esc(tz5),'when','type="datetime-local"'),T('إسناد المهمة','Assign task'))):link17('#ops/team',T('تعيين موظفين أولًا','Assign staff first'))
 const pending=(d.jobs||[]).filter(j=>j.status==='final'?!j.votes[0]?.vote:!j.opinion)
 if(pending.length)h+=link17('#ops/reviews',T('ملفات تحتاج متابعة · ','Review queue · ')+pending.length)
 h+=block('<h3>'+T('الإشعارات','Notifications')+'</h3>'+(d.inbox.map(x=>{
 const [type,what]=x.subject.split(':')
 if(type==='deal')return row20('<a class="green" href="#deals">'+T('غرف الصفقات','Deal rooms')+' · '+actions21[what]+'</a><small>'+dateText(x.stamp)+'</small>',x.seen?'✓':f20('seen',x,'',T('تم الاطلاع','Mark read')))
 return row20((type==='ticket'?T('القضية','Case'):type==='project'?T('تكليف بمشروع','Project assigned'):T('القسم','Department'))+' · '+labels20[what]+'<br><small>'+dateText(x.stamp)+'</small>',x.seen?'✓':f20('seen',x,'',T('تم الاطلاع','Mark read')))
 }).join('')||T('لا إشعارات.','No notifications.')))
 return h+(d.tasks||[]).map(t=>block('<h3>'+esc(t.body)+'</h3>'+row20(esc(t.alias),labels20[t.stage])+'<p class="'+(t.due<d.now&&t.stage!=='done'?'late20':'')+'">'+dateText(t.due)+'</p>'+(t.mine&&t.stage!=='done'?f20(t.stage==='new'?'read':'complete',t,'',t.stage==='new'?T('بدء العمل','Start'):T('إكمال','Complete')):''))).join('')
}
function issues20(d){
 return block(f20('ticket',{},select18(T('نوع القضية','Case type'),'category',opts20(['complaint','dispute']))+area17(T('اشرح المشكلة دون بيانات حساسة','Describe the issue without sensitive data'),'details',10,1200),T('فتح قضية','Open case')))+
 d.tickets.map(t=>block('<div class="between"><h3>'+labels20[t.category]+' · '+esc(t.alias||'')+'</h3><span class="pill">'+labels20[t.stage]+'</span></div><small>'+dateText(t.stamp)+' · '+t.id.slice(0,8)+'</small><p>'+esc(t.details)+'</p>'+(t.reply?'<p class="note">'+esc(t.reply)+'</p>':'')+(!t.mine&&t.stage!=='closed'?f20('respond',t,'<input type="hidden" name="next" value="'+(t.stage==='open'?'working':'closed')+'">'+area17(T('الرد لصاحب القضية','Reply to member'),'reply',5,700),t.stage==='open'?T('بدء المعالجة','Start review'):T('تسجيل الحل والإغلاق','Resolve and close')):''))).join('')
}
function production20(d){
 return block(f20('season',{},field(T('اسم الموسم الجديد','New season'),'title','minlength="3" maxlength="90"'),T('إضافة موسم','Add season'))+'<div class="actions16">'+link17('#live',T('جدول البث','Schedule'))+(me.admin?link17('#services/orders',T('إدارة الرعايات','Sponsorships')):'')+'</div>')+
 d.shows.map(r=>block('<h3>'+esc(r.title)+'</h3><small>'+dateText(r.planned)+' · '+esc(labels20[r.state]||r.state)+'</small>'+row20(T('الراعي','Sponsor'),esc(r.sponsor||'—'))+row20(T('الموسم','Season'),esc(d.seasons.find(x=>x.id===r.season)?.title||'—'))+(d.seasons.length?f20('episode',r,select18(T('ربط بموسم','Link season'),'season',d.seasons.map(t=>[t.id,t.title])),T('حفظ','Save')):''))).join('')
}
function monitor20(d){
 return block('<h3>'+T('تنبيهات للمراجعة','Signals for review')+'</h3><p>'+T('هذه مؤشرات تحتاج فحصًا بشريًا. لا تؤدي إلى عقوبة تلقائية.','Review signals manually. No automatic penalties.')+'</p>'+
 row20(T('بلاغان مفتوحان أو أكثر من حسابات مختلفة','Multiple open reports by distinct users'),d.alerts.length)+d.alerts.map(x=>row20(esc(x.kind)+' · '+esc(x.target),x.n)).join('')+
 row20(T('ثلاثة إلغاءات أو أكثر خلال أسبوع','Three or more cancellations in a week'),d.frequent.length)+d.frequent.map(x=>row20(esc(x.alias),x.n)).join('')+
 row20(T('تقارير فيها فروقات مالية','Reports with mismatches'),d.mismatches.length)+d.mismatches.map(x=>link17('#insights/'+x.id,esc(x.title))).join('')+link17('#beta',T('مراجعة البلاغات','Moderate reports')))+
 block('<h3>'+T('إفصاحات تعارض المصالح','Conflict disclosures')+'</h3>'+d.conflicts.map(x=>row20(esc(x.alias)+' · '+esc(x.title),esc(x.reason))).join(''))+
 block('<h3>'+T('آخر إجراءات العمليات','Recent actions')+'</h3>'+d.audit.map(x=>row20(dateText(x.at)+' · '+esc(x.alias||'—'),esc(x.note))).join(''))
}
async function operations20(n){
 const d=await api('ops20');if(n!==serial)return
 const tabs={}
 if(d.metrics)tabs.overview=T('نظرة عامة','Overview')
 if(d.people)tabs.team=T('الفريق','Team')
 if(d.jobs)tabs.reviews=T('المراجعات واللجان','Reviews')
 tabs.inbox=T('مهامي وتنبيهاتي','Inbox')+' · '+(d.inbox.filter(i=>!i.seen).length+(d.tasks||[]).filter(t=>t.mine&&t.stage!=='done').length)
 tabs.cases=T('الشكاوى والنزاعات','Cases')+' · '+d.tickets.filter(t=>t.stage!=='closed').length
 if(d.shows)tabs.production=T('المواسم','Seasons')
 if(d.alerts)tabs.monitor=T('الرقابة','Monitoring')
 let tab=page.split('/')[1]
 if(!Object.hasOwn(tabs,tab))tab=d.dept==='member'?'cases':Object.keys(tabs)[0]
 let content=''
 if(tab==='overview')content=overview20(d)
 if(tab==='team')content=block('<h3>'+T('صلاحيات التشغيل','Operational permissions')+'</h3><p>'+T('تظهر الحسابات النشطة المعتمدة فقط. يختص كل موظف بقسم واحد. صلاحيات العضوية السابقة مستقلة.','Active verified accounts only. One department per person. Membership roles are separate.')+'</p>'+link17('#path',T('طلبات التوثيق','Verification'))+link17('#beta',T('دعوة موظف','Invite staff')))+d.people.map(p=>block(row20(esc(p.alias)+' · '+L16(p.kind),labels20[p.dept])+f20('staff',p,select18(T('تغيير القسم','Change department'),'dept',Object.entries(departments20)),T('حفظ الصلاحية','Save role')))).join('')
 if(tab==='reviews')content=reviews20(d)
 if(tab==='inbox')content=inbox20(d)
 if(tab==='cases')content=issues20(d)
 if(tab==='production')content=production20(d)
 if(tab==='monitor')content=monitor20(d)
 body(hero(d.dept==='member'?T('الدعم والشكاوى','Support'):T('غرفة العمليات','Operations center'),labels20[d.dept]+' · '+dateText(d.now))+'<div class="stack" id="ops20"><div class="nav20">'+Object.entries(tabs).map(([k,t])=>'<a class="'+(k===tab?'on20':'')+'" href="#ops/'+k+'">'+t+'</a>').join('')+'<button onclick="boot()">'+T('تحديث','Refresh')+'</button></div>'+content+'</div>')
 document.querySelectorAll('[data-ops]').forEach(f=>form(f,async v=>{
 const {ops:op,key,rev,report}=f.dataset
 await api('ops20',{...v,op,id:key,rev:+rev,report:+report,clear:!!v.clear,due:Date.parse(v.when),people:[v.seat1,v.seat2,v.seat3]})
 await boot();flash(T('تم حفظ الإجراء','Saved'))
 }))
}
