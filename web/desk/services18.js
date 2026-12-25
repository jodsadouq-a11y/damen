const menu18={
 academy:['file-text',T('أكاديمية ضامن','Damen Academy'),T('دورة قراءة أرقام الجولة واختبار لشهادة إتمام داخلية.','Round economics and internal certificate.')],
 incubator:['sprout',T('حاضنات الأعمال','Incubators'),T('إحالة لمراجعة الفكرة وتجربة السوق.','Request a market validation referral.')],
 accelerator:['chart-no-axes-combined',T('مسرّعات الأعمال','Accelerators'),T('اشتراك مؤسسي لمدة 30 يومًا لدعم نمو مشروع.','30-day institutional growth program.')],
 sponsor:['circle-play',T('رعاية الحلقات','Episode sponsorship'),T('ظهور اسم الراعي في جدول حلقة قادمة.','Sponsor a scheduled episode listing.')],
 expert:['messages-square',T('استشارة خبير','Expert advice'),T('حدّد التخصص ووقتك المفضل لجلسة 30 دقيقة.','Request a specialist and preferred 30-minute slot.')],
 premium:['bookmark',T('عضوية المستثمر Premium','Investor Premium'),T('قارن المشاريع المحفوظة لمدة 30 يومًا.','Compare saved ventures for 30 days.')],
 audit:['shield-check',T('فحص المشاريع','Project review'),T('تقرير متخصص مستقل عن قرار التأهيل.','Request a report separate from qualification.')]
}
const sponsor18=r=>(r.season?'<small>'+esc(r.season)+'</small>':'')+(r.sponsor?'<small class="green">'+T('رعاية تجريبية · ','Trial sponsor · ')+esc(r.sponsor)+'</small>':'')
const state18={requested:T('طلب جديد','Requested'),quoted:T('بانتظار الموافقة','Quoted'),active:T('نشط','Active'),done:T('مكتمل','Complete'),cancelled:T('ملغى','Cancelled')}
const amount18=(n,c)=>money(n/(c==='JOD'?1000:100),c)
const select18=(label,k,arr)=>'<label>'+label+'<select required name="'+k+'"><option value="">—</option>'+arr.map(([key,t])=>'<option value="'+esc(key)+'">'+esc(t)+'</option>').join('')+'</select></label>'
const form18=(op,r,fields,t)=>'<form data-service="'+op+'" data-id="'+(r.id||'')+'" data-rev="'+(r.rev||0)+'">'+fields+btn(t)+'</form>'
function report18(orders){
 const rows=orders.filter(r=>['active','done'].includes(r.stage))
 return '<div class="counters">'+stat(orders.filter(x=>x.stage==='requested').length,T('طلبات تحتاج عرضًا','Awaiting quote'))+stat(rows.length,T('عروض مقبولة','Accepted quotes'))+stat(0,T('دفعات محصّلة','Payments received'))+'</div>'+block('<h2>'+T('حصة ضامن التقديرية','Estimated Damen share')+'</h2><p>'+T('من العروض المقبولة فقط، دون تحويل العملات أو احتساب الطلبات الملغاة.','Accepted offers only. No currency conversion or cancelled orders.')+'</p>'+(['ILS','JOD','USD','SAR'].map(c=>{
 const group=rows.filter(r=>r.currency===c)
 if(!group.length)return ''
 const sum=(key,items=group)=>amount18(items.reduce((n,r)=>n+r[key],0),c)
 return '<details open class="sum18"><summary>'+c+' · '+sum('fee')+'</summary><p>'+T('قيمة الخدمات','Service value')+' '+sum('price')+'</p>'+Object.keys(menu18).map(k=>{const a=group.filter(r=>r.kind===k);return a.length?'<div class="between">'+menu18[k][1]+' · '+a.length+'<b>'+sum('fee',a)+'</b></div>':''}).join('')+'</details>'
 }).join('')||T('لم تُقبل عروض بعد.','No accepted offers yet.')))+catalog18(true)
}
function course18(r){
 const q=[[T('50 ألفًا مقابل 10%، ما التقييم بعد التمويل؟','50k for 10% implies what post-money value?'),'50k','500k','5M'],[T('ما الذي يدعم الإيراد المحقق؟','What supports realized sales?'),T('سجلات التحصيل والفواتير','Receipts and invoices'),T('التوقعات','Forecasts'),T('المتابعون','Followers')],[T('رصيد 90 ألفًا واستهلاك صافٍ 15 ألفًا شهريًا، كم شهرًا يكفي؟','90k cash and 15k monthly burn. Runway in months?'),'3','9','6']]
 return form18('exam',r,'<h3>'+T('قراءة أرقام الجولة','Reading a round')+'</h3><p>'+T('اقسم الاستثمار على نسبة الملكية كعدد عشري لحساب تقييم ما بعد الجولة. افصل التوقعات عن المبيعات المثبتة بالفواتير والتحصيل. اقسم الرصيد المتاح على صافي الإنفاق الشهري لتقدير مدة التشغيل. أجب عن الأسئلة الثلاثة بدقة.','Divide investment by the equity fraction for post-money valuation. Separate projections from invoiced and collected sales. Divide available cash by monthly net burn for runway. Answer all three correctly.')+'</p>'+q.map(([t,...a],i)=>select18(t,'q'+i,a.map((v,j)=>[j,v]))).join(''),T('اختبار الإتمام','Check answers'))
}
function order18(r,d){
 const a=me.admin,k=r.kind,open=['requested','quoted'].includes(r.stage),active=r.stage==='active'
 let h='<div class="between"><h3>'+menu18[k][1]+'</h3><span class="pill">'+state18[r.stage]+'</span></div><small>'+esc(r.alias)+' · '+dateText(r.updated)+'</small><b>'+esc(r.venture||r.episode||'')+'</b><p>'+esc(r.brief)+'</p>'
 if(r.name)h+='<div class="note"><b>'+esc(r.name)+' · '+amount18(r.price,r.currency)+'</b><p>'+esc(r.terms)+'</p>'+T('حصة ضامن من السعر','Damen share included')+' '+r.share+'% · '+amount18(r.fee,r.currency)+(r.slot?'<p>'+dateText(r.slot)+' · '+esc(tz5)+'</p>':'')+(r.expires?'<p>'+T('ينتهي في ','Ends ')+dateText(r.expires)+'</p>':'')+'</div>'
 if(a&&open){
 const sellers=d.providers.filter(p=>p.kind===k&&p.enabled)
 h+=sellers.length?'<details '+(r.stage==='requested'?'open':'')+'><summary>'+T('تسعير الخدمة','Prepare quote')+'</summary>'+form18('quote',r,select18(T('الشريك أو الجهة المنفذة','Provider'),'provider',sellers.map(p=>[p.id,p.name]))+'<div class="cols">'+field(T('السعر الإجمالي','Total'),'price','type="number" min=".001" max="9999999" step=".001"')+selectBox(T('العملة','Currency'),'currency',['ILS','JOD','SAR','USD'])+'</div>'+field(T('حصة ضامن من السعر %','Damen share %'),'share','type="number" min="0" max="100" step="1"')+(k==='expert'?field(T('بداية الموعد · ','Start · ')+esc(tz5),'time','type="datetime-local" step="1800"'):'')+area17(T('النطاق والشروط وآلية التنفيذ','Scope, terms and delivery'),'terms',8,700),T('إرسال عرض تجريبي','Issue trial quote'))+'</details>':link17('#services/providers',T('أضف جهة لهذه الخدمة','Add a provider'))
 }
 if(!a&&r.stage==='quoted')h+=form18('accept',r,'<small>'+T('قبول تجريبي دون دفع أو توقيع ملزم.','Simulation only. No payment or binding signature.')+'</small>',T('قبول العرض التجريبي','Accept trial offer'))
 if(!a&&active&&k==='academy')h+=course18(r)
 if(active&&k==='premium'&&!a){
 const list=projects.filter(p=>me.saved.includes(p[0]))
 h+='<h3>'+T('مقارنة المحفوظات · نماذج تجريبية','Compare saved examples')+'</h3>'+list.map(p=>'<a class="sum18" href="/'+p[0]+'/">'+esc(en16?examples16[p[0]][0]:p[1])+' · '+T('الهدف','Goal')+' '+money(p[5],p[14])+' · '+T('الحصة','Equity')+' '+p[7]+'% · '+T('الحد الأدنى','Minimum')+' '+money(p[8],p[14])+'</a>').join('')+link17('/',T('حفظ مشاريع للمقارنة','Save projects'))
 }
 if(active&&k==='accelerator')h+=link17('#path',T('متابعة التأهيل','Project center'))
 if(a&&active&&!['academy','premium','accelerator'].includes(k))h+=form18('deliver',r,area17(T('ملخص التنفيذ أو تقرير الفحص','Delivery summary or findings'),'result',8,1000),T('تسجيل الإنجاز','Complete'))
 if(r.cert)h+='<div class="cert18"><small>DAMEN / ACADEMY</small><h2>'+T('شهادة إتمام تجريبية','Trial certificate')+'</h2><b>'+esc(r.result)+'</b><p>'+T('قراءة أرقام الجولة · شهادة داخلية','Reading a round · Internal only')+'</p><small>'+dateText(r.updated)+' · '+esc(r.cert)+'</small><button class="outline" data-print18>'+T('طباعة','Print')+'</button></div>'
 else if(r.result)h+='<p class="note">'+esc(r.result)+'</p>'
 if(active||open)h+='<details><summary>'+T('إلغاء الطلب','Cancel order')+'</summary>'+form18('cancel',r,area17(T('السبب','Reason'),'result',3,300),T('تأكيد الإلغاء','Confirm cancellation'))+'</details>'
 return block('<div class="stack">'+h+'</div>')
}
function catalog18(owner,d,cal){
 return '<div class="tiles18">'+Object.entries(menu18).map(([k,[icon,t,desc]])=>{
 let extra='',link=''
 if(['audit','accelerator','incubator'].includes(k)){
 if(work.mine.length)extra=select18(T('مشروعك','Your venture'),'project',work.mine.map(p=>[p.id,JSON.parse(p.body).title]))
 else link=link17('#path',T('يتطلب مشروعًا','Venture required'))
 }
 if(!owner&&k==='sponsor'){
 const slots=cal.items.filter(s=>s.state==='scheduled'&&s.planned>d.now&&!s.sponsor)
 if(slots.length)extra=select18(T('الحلقة','Episode'),'session',slots.map(s=>[s.id,s.title+' · '+dateText(s.planned)]))
 else link=link17('#live',T('لا حلقات متاحة حاليًا','No episodes available'))
 }
 if(k==='premium'&&me.profile?.kind==='رائد أعمال')link=T('للمستثمرين فقط','Investors only')
 return block('<div class="sign18">'+I(icon)+'</div><h3>'+t+'</h3><p>'+desc+'</p>'+(owner?link17('#services/providers/'+k,T('إضافة جهة','Add partner')):!d.verified?'':link||'<details><summary>'+T('طلب عرض سعر','Request quote')+'</summary>'+form18('request',{},'<input type="hidden" name="kind" value="'+k+'">'+extra+area17(T('اكتب احتياجك دون بيانات حساسة','Describe your needs without sensitive data'),'brief',5,500),T('إرسال للإدارة','Send request'))+'</details>'))
 }).join('')+'</div>'
}
async function services18(n){
 const [d,cal]=await Promise.all([api('services18'),api('calendar')])
 if(n!==serial)return
 const a=me.admin,tab=page.split('/')[1]||(a?'report':'catalog'),tabs=a?{report:T('الإيرادات','Revenue'),orders:T('الطلبات','Orders'),providers:T('الشركاء','Providers')}:{catalog:T('الخدمات','Services'),orders:T('طلباتي وشهاداتي','My orders & certificates')}
 let h=hero(a?T('الشركاء والإيرادات','Partners and revenue'):T('خدمات ضامن','Damen services'),T('نسخة تجريبية · لا تحصيل مالي أو تعاقد ملزم.','Pilot only · No payment or binding agreements.'))+'<div id="service18" class="stack"><div class="actions16">'+Object.entries(tabs).map(([key,t])=>'<a class="'+(tab===key?'primary':'outline')+'" href="#services/'+key+'">'+t+'</a>').join('')+'</div>'
 if(!d.verified)h+=link17('#path',T('وثّق حسابك لطلب الخدمات','Verify to request services'))
 if(a&&tab==='report')h+=report18(d.orders)
 else if(a&&tab==='providers')h+=block(form18('provider',{},select18(T('مجال الاتفاق','Service'),'kind',Object.entries(menu18).map(([k,x])=>[k,x[1]]))+field(T('اسم مقدم الخدمة أو الراعي الظاهر','Display name of provider or sponsor'),'name','minlength="2" maxlength="90"')+field(T('مرجع الاتفاق الداخلي دون بيانات حساسة','Internal agreement reference without sensitive data'),'agreement','minlength="3" maxlength="150"'),T('إضافة جهة','Add partner')))+d.providers.map(p=>block('<b>'+esc(p.name)+' · '+menu18[p.kind][1]+'</b><p>'+esc(p.agreement)+'</p>'+form18('toggle',p,'<input type="hidden" name="enabled" value="'+(p.enabled?0:1)+'">',p.enabled?T('إيقاف العروض الجديدة','Pause offers'):T('إعادة التفعيل','Resume')))).join('')
 else if(tab==='orders')h+=d.orders.map(x=>order18(x,d)).join('')||block(T('لا توجد طلبات حتى الآن.','No orders yet.'))
 else h+=catalog18(a,d,cal)
 body(h+'</div>')
 const pick=page.split('/')[2];if(tab==='catalog'&&pick){const f=[...document.querySelectorAll('#service18 input[name=kind]')].find(e=>e.value===pick)?.closest('details');if(f){f.open=true;f.scrollIntoView({block:'center'})}}
 if($('#service18 select[name=kind]'))$('#service18 select[name=kind]').value=page.split('/')[2]||''
 document.querySelectorAll('[data-print18]').forEach(b=>b.onclick=()=>{const x=b.parentElement.cloneNode(true);x.classList.add('print18');document.body.append(x);window.print();x.remove()})
 document.querySelectorAll('#service18 form').forEach(f=>form(f,async v=>{
 const {service:op,id,rev}=f.dataset
 await api('services18',{...v,op,id,rev:+rev,enabled:v.enabled==='1',share:v.share===''?null:+v.share,slot:Date.parse(v.time),answers:[+v.q0,+v.q1,+v.q2]})
 go('services/'+(['provider','toggle'].includes(op)?'providers':'orders'))
 }))
}
