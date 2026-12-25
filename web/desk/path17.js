const stages17={idea:T('فرز الفكرة','Screening'),documents:T('استكمال الملف','Documents'),pending:T('تدقيق الأرقام','Due diligence'),incubator:T('حاضنة أعمال','Incubator'),accelerator:T('مسرّعة أعمال','Accelerator'),exam:T('اختبار الجاهزية','Assessment'),training:T('دورة استدراكية','Remedial course'),final:T('قرار اللجنة','Final review'),accepted:T('مؤهل للعرض','Qualified'),rejected:T('لم يتأهل','Declined'),approved:T('معتمد','Approved'),revoked:T('سُحب الاعتماد','Revoked')}
const link17=(href,t)=>'<a class="outline" href="'+href+'">'+t+'</a>'
const choice17=(value,t)=>'<button class="outline" value="'+value+'">'+t+'</button>'
const area17=(label,k,min=4,max=600)=>'<label>'+label+'<textarea required minlength="'+min+'" maxlength="'+max+'" name="'+k+'"></textarea></label>'
const wrap17=(op,item,html)=>'<form data-op="'+op+'" data-key="'+(item.id||item.ref||'')+'" data-rev="'+(item.rev||0)+'">'+html+'</form>'
function quiz17(r){
 const train=r.status==='training'
 const qs=train?[
 [T('السعر 80 والتكلفة المتغيرة 50، كم يتبقى لتغطية الثابت؟','Price 80, variable cost 50. Contribution?'),'130','50','30'],
 [T('كيف تدعم ادعاء المبيعات؟','How do you support sales figures?'),T('مطابقة الفواتير بالتحصيل','Reconcile invoices with receipts'),T('عدد المتابعين','Follower count'),T('رأي الفريق','Team opinion')]
 ]:[
 [T('بيع 100 وحدة بسعر 40 وتكلفة متغيرة 25 للوحدة. ما إجمالي هامش المساهمة؟','100 units sold at 40, variable cost 25 each. Total contribution?'),'4,000','1,500','2,500'],
 [T('رصيد 60 ألفًا وصافي استهلاك 10 آلاف شهريًا. كم شهرًا يكفي؟','Cash 60k, monthly net burn 10k. Months of runway?'),'3','10','6'],
 [T('أي دليل أقوى على الطلب؟','Strongest demand evidence?'),T('عملاء يدفعون مجددًا','Repeat purchases'),T('الإعجابات','Likes'),T('التوقعات','Forecasts')],
 [T('مقابل 20% ضخ المستثمر 100 ألف. ما التقييم بعد التمويل؟','100k buys 20%. Post-money valuation?'),'400,000','500,000','120,000']
 ]
 return wrap17(train?'course':'test',r,(train?'<h3>'+T('درس ١ · اقتصاديات المشروع','Lesson 1 · Unit economics')+'</h3><p>'+T('اطرح التكلفة المتغيرة من سعر الوحدة واضرب الناتج بعدد الوحدات. اقسم الرصيد المتاح على الاستهلاك الشهري الصافي لمعرفة مدة التشغيل.','Contribution equals price less variable cost, multiplied by units. Runway equals cash divided by monthly net burn.')+'</p><h3>'+T('درس ٢ · إثبات الطلب والتقييم','Lesson 2 · Traction and valuation')+'</h3><p>'+T('طابق الفواتير مع المقبوضات وتتبّع إعادة الشراء. تقييم ما بعد التمويل يساوي مبلغ الاستثمار مقسومًا على نسبة الملكية ككسر عشري. اجتز السؤالين لإعادة المحاولة.','Reconcile invoices with receipts and track repeat sales. Divide investment by equity as a decimal for post-money valuation. Pass both checks to retry.')+'</p>':'<p>'+T('النجاح من ٣ إجابات صحيحة من ٤.','Pass with 3 out of 4.')+'</p>')+qs.map(([q,...a],i)=>'<label>'+q+'<select required name="a'+i+'"><option value="">—</option>'+a.map((x,j)=>'<option value="'+j+'">'+x+'</option>').join('')+'</select></label>').join('')+btn(T('تسليم الإجابات','Submit answers')))
}
function case17(r){
 const {d,v,status:s,id}=r
 const opts={idea:['documents','incubator','accelerator','rejected'],pending:['exam','documents','incubator','accelerator','rejected'],final:['accepted','training','documents','rejected'],incubator:['documents'],accelerator:['documents'],accepted:['documents']}[s]
 const order=['idea','documents','pending','exam','final','accepted']
 const step=order.indexOf(s==='training'?'exam':s)
 let out='<div class="between"><h2>'+esc(v.title)+'</h2><span class="pill">'+stages17[s]+'</span></div><small>'+esc(r.alias)+' · '+esc(L16(v.country))+' · '+esc(L16(v.sector))+'</small><div class="rail17">'+order.map((x,i)=>'<span class="'+(i<=step?'passed17':'')+'">'+stages17[x]+'</span>').join('')+'</div><p>'+esc(d.summary)+'</p>'
 out+=link17('#insights/'+id,r.broadcast?T('تقرير معتمد للبث','Report approved for broadcast'):T('تحليل المشروع · اعتماد التقرير مطلوب للبث','Analysis · report approval required before broadcast'))
 if(!r.own&&s==='final')out+=link17('#ops/reviews',T('مراجعة تصويت اللجنة قبل القرار','Check committee votes before deciding'))
 if(r.own&&r.broadcast)out+=link17('#deals',T('غرفة التفاوض بعد الحلقة','Deal room after the show'))
 if(r.team.length)out+='<p>'+r.team.map(x=>esc(x.alias)+(x.consent?' ✓':' …')).join(' · ')+'</p>'
 if(!r.ready)out+='<div class="notice">'+T('بانتظار اعتماد الفريق وموافقة الشركاء. العرض معلّق.','Waiting for team verification and consent. Display paused.')+'</div>'
 if(r.note)out+='<div class="note">'+esc(r.note)+'</div>'
 if(d.program)out+='<p>'+stages17[d.program.track]+' · '+esc(d.program.sponsor)+' — '+esc(d.program.goal)+'</p>'
 if(d.program?.report)out+='<p>'+T('تقرير الإنجاز','Progress report')+' · '+esc(d.program.report)+'</p>'
 if(r.own&&['incubator','accelerator'].includes(s))out+=wrap17('progress',r,'<p>'+T('هذه إحالة داخلية. لا تُشارك بياناتك مع الراعي تلقائيًا.','Internal referral only. Nothing is sent to a sponsor automatically.')+'</p>'+area17(T('ما الذي أنجزته؟ أضف مؤشرات قابلة للمراجعة.','Describe results with evidence or metrics.'),'report',20)+btn(T('إرسال تقرير للجنة','Send report for review')))
 if(v.team)out+='<details><summary>'+T('ملف المشروع والأرقام','Proposal and figures')+'</summary><p>'+esc(v.team)+' · '+esc(v.city)+'</p><p>'+T('الإيراد السنوي','Annual revenue')+' '+money(v.income,v.currency)+' · '+T('الهدف','Target')+' '+money(v.goal,v.currency)+' · '+v.share+'%</p><p>'+esc(v.story)+'</p><p>'+esc(v.risks)+'</p></details>'
 out+=r.documents.map(f=>link17('/api/download?id='+f.id,esc(f.title))).join('')
 if(d.audit)out+='<p>'+T('نتيجة التدقيق','Audit findings')+' · '+esc(d.audit.findings)+'</p>'
 if(d.score!=null)out+='<p>'+T('آخر اختبار','Last score')+' · '+d.score+'/4 · '+T('المحاولات','Attempts')+' '+d.attempts+(d.course!=null?' · '+T('التدريب','Course')+' '+d.course+'/2':'')+'</p>'
 if(r.own&&s==='documents')out+='<p>'+T('ارفع ملف تعريف المشروع ومستندًا يدعم الأرقام، ثم أكمل الطلب. استخدم ملفات تجريبية منزوعة البيانات الحساسة.','Upload a project brief and financial evidence, then complete your application. Use redacted test files.')+'</p><div class="actions16">'+link17('#rooms/'+id,T('رفع المستندات','Upload documents'))+link17('#new/'+id,T('البيانات المالية','Financial details'))+'</div>'
 if(r.own&&['exam','training'].includes(s))out+=quiz17(r)
 if(r.own&&s==='accepted'&&r.ready)out+=wrap17('list',r,'<small>'+T('الملخص الأول فقط مع اسمك والقطاع والسوق داخل المنصة. المستندات تبقى خاصة.','Only the original summary, name, sector and market are shared with verified members.')+'</small>'+choice17(d.listed?'no':'yes',d.listed?T('إخفاء الملخص','Hide summary'):T('نشر الملخص للأعضاء المعتمدين','Show to verified members')))+link17('#rooms/'+id,T('دعوة مستثمر للغرفة','Invite an investor'))
 if(!r.own&&opts&&(!['incubator','accelerator'].includes(s)||d.program?.report))out+=link17('#rooms/'+id,T('غرفة التقييم','Review room'))+wrap17('decision',r,'<label>'+T('القرار','Decision')+'<select required name="next"><option value="">—</option>'+opts.map(x=>'<option value="'+x+'">'+(x==='documents'?T('طلب المستندات أو التعديلات','Request documents or changes'):stages17[x])+'</option>').join('')+'</select></label><label hidden data-sponsor>'+T('البرنامج أو الراعي المتفق معه','Confirmed program or sponsor')+'<input name="sponsor" maxlength="100"></label>'+area17(T('المبررات والمطلوب من المؤسس أو هدف البرنامج','Reasons, evidence requested or program goal'),'note')+(s==='pending'?'<label class="check16"><input type="checkbox" name="checked">'+T('راجعت مستندات المشروع وطابقت الأرقام قبل الإحالة للاختبار','I checked project documents and reconciled figures before assessment')+'</label>':'')+btn(T('تسجيل القرار','Record decision')))
 return block('<div class="stack">'+out+'</div>')
}
async function pathPage17(n){
 const data=await api('path17');if(n!==serial)return
 const {verified,identity,requests,items,joins,offers}=data
 const title=T('مركز التوثيق والتأهيل','Verification and readiness')
 let html=hero(title,T('من الفكرة إلى منصة العرض · التقييم داخلي ولا يضمن التمويل.','From idea to pitch · Internal review does not guarantee funding.'))+'<div class="stack" id="path17">'
 if(!me.admin){
  html+=block('<h3>'+T('اعتماد حسابك','Your account')+' · '+(verified?'✓ '+stages17.approved:identity?.state==='pending'?T('قيد المراجعة','Pending review'):T('مطلوب','Required'))+'</h3><p>'+T('مراجعة بشرية لصفّتك المهنية وليست تحققًا حكوميًا. لا ترسل هوية أو بيانات بنكية.','Manual professional review, not government ID verification. Do not submit ID or bank data.')+'</p>'+(identity?.note?'<p>'+esc(identity.note)+'</p>':'')+(!verified&&identity?.state!=='pending'?wrap17('identity',{},field(T('رابط مهني عام يؤكد اسمك وصفتك','Public professional profile confirming name and role'),'proof','type="url" placeholder="https://" maxlength="400" dir="ltr"')+btn(T('طلب الاعتماد','Request review'))):'')+link17('#account',T('حسابي ورمز الشراكة','Account and partner code')))
 }
 if(me.admin||me.role==='reviewer')html+='<h2>'+T('مراجعة الأشخاص','Account reviews')+'</h2>'+(requests.map(r=>block('<h3>'+esc(r.alias)+' · '+L16(r.kind)+'</h3><p dir="ltr">'+esc(r.proof)+'</p>'+wrap17('decide',r,area17(T('وثّق نتيجة المطابقة ومصدرها','Record findings and source'),'note',4,400)+'<div class="actions16">'+(r.state==='pending'?choice17('approved',T('اعتماد','Approve'))+choice17('rejected',T('إعادة للتصحيح','Return')):choice17('revoked',T('سحب الاعتماد','Revoke')))+'</div>'))).join('')||block(T('لا توجد طلبات.','No requests.')))
 if(verified){
  html+=joins.map(j=>block('<h3>'+esc(j.title)+' · '+esc(j.alias)+'</h3>'+wrap17('consent',j,choice17(j.consent?'no':'yes',j.consent?T('سحب موافقة الشراكة','Withdraw consent'):T('تأكيد عضويتي في الفريق','Confirm team membership'))))).join('')
  if(me.profile.kind!=='مستثمر')html+='<details class="panel" '+(page==='new'||!items.length?'open':'')+'><summary>'+T('تقديم فكرة جديدة','Submit an idea')+'</summary>'+wrap17('idea',{},field(T('اسم المشروع','Project name'),'title','minlength="3" maxlength="100"')+selectBox(T('الدولة','Market'),'country',Object.keys(coins))+selectBox(T('القطاع','Sector'),'sector',[...categories13,'أخرى'])+area17(T('المشكلة والحل والعميل المستهدف · ملخص قابل للنشر لاحقًا بموافقتك','Problem, solution and customer · May be shared later with your consent'),'story',20,1000)+'<label>'+T('رموز حسابات جميع الشركاء مفصولة بفواصل، اتركها فارغة للمؤسس المنفرد','All partner account codes, comma separated. Leave blank if solo.')+'<input name="codes" dir="ltr"></label>'+btn(T('إرسال للفرز الأولي','Submit for screening')))+'</details>'
 }
 if(me.admin||items.length)html+='<h2>'+T('طلبات المشاريع','Project pipeline')+'</h2>'+(items.map(case17).join('')||block(T('لا توجد طلبات بعد.','No submissions yet.')))
 if(verified)html+='<h2>'+T('المشاريع المؤهلة للعرض','Qualified ventures')+'</h2>'+(offers.map(x=>block('<h3>'+esc(x.title)+'</h3><small>'+esc(x.alias)+' · '+esc(L16(x.country))+'</small><p>'+esc(x.story)+'</p>')).join('')||block(T('لم ينشر أي مؤسس ملخّصًا مؤهلًا بعد.','No qualified summaries yet.')))
 body(html+'</div>')
 document.querySelectorAll('#path17 form').forEach(f=>{
  const {op,key,rev}=f.dataset
  if(f.elements.next)f.elements.next.onchange=()=>{const show=['incubator','accelerator'].includes(f.elements.next.value);f.querySelector('[data-sponsor]').hidden=!show;f.elements.sponsor.required=show}
  form(f,async(v,button)=>{
   await api('path17',{...v,op,id:key,ref:key,rev:+rev,state:button,yes:button==='yes',checked:!!v.checked,answers:Object.values(v).map(Number)})
   go('path')
  })
 })
}
