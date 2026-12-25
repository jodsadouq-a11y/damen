let me,work,page,timer,serial=0
const names={record_request:'طلب تسجيل',record_stop:'إيقاف طلب أو تسجيل',record_consent:'موافقة على التسجيل',record_start:'بدء التسجيل',cancel:'إلغاء موعد',trial:'اختبار ربط',partner:'إضافة شريك',revoke:'إنهاء المشاركة',score:'تقييم',download:'تنزيل مستند',file:'رفع مستند',removeFile:'إزالة مستند',draft:T('مسودة','Draft'),pending:T('قيد المراجعة','In review'),changes:T('يحتاج تعديلًا','Changes requested'),rejected:T('مرفوض','Declined'),accepted:T('مقبول داخليًا','Accepted internally'),start:'بدء جلسة',end:'إنهاء جلسة',sandbox:'فحص دفع تجريبي'}
Object.assign(names,stages17)
const topics={scope:'تصنيف النشاط وترخيصه',kyc:'الهوية والمستفيد الحقيقي ومكافحة غسل الأموال',escrow:'اتفاق حفظ الأموال وفصلها',contracts:'الاتفاقيات والتوقيع والإفصاح عن المخاطر',privacy:'الخصوصية والشكاوى وحفظ البيانات',settlement:'التسوية والاسترداد واختبارات الصرف'}
const coins={'السعودية':['SAR'],'الأردن':['JOD'],'فلسطين':['ILS','USD','JOD']}
const options=(a,x)=>a.map(v=>'<option value="'+esc(v)+'" '+(v===x?'selected':'')+'>'+esc(L16(v))+'</option>').join('')
const selectBox=(t,k,a,x)=>'<label>'+t+'<select name="'+k+'" required>'+options(a,x)+'</select></label>'
const dateText=t=>new Date(t).toLocaleString(T('ar-EG','en-GB'),{dateStyle:'medium',timeStyle:'short'})
const hero=(title,text,button='')=>'<div class="banner"><small>ضامن &nbsp; / &nbsp; '+T('مساحة العمل الخاصة','Private workspace')+'</small><h1>'+title+'</h1><p>'+text+'</p>'+button+'</div>'
const block=t=>'<div class="panel">'+t+'</div>'
const stat=(n,t)=>block('<b>'+n+'</b>'+t)
function flash(t){clearTimeout(timer);$('#feedback').textContent=t;timer=setTimeout(()=>$('#feedback').textContent='',6000)}
function go(k){if(location.hash==='#'+k)boot();else location.hash=k}
function form(el,fn){el.onsubmit=async e=>{e.preventDefault();const b=e.submitter;if(b)b.disabled=true;try{await fn(Object.fromEntries(new FormData(el)),b?.value)}catch(err){flash(err.message)}finally{if(b)b.disabled=false}}}
async function boot(){
 clearTimeout(window.timer25);window.stop24?.();window.stop24=null;clearInterval(window.watch14);clearInterval(window.mail13);release13();clearInterval(window.talkRefresh); const n=++serial
 if(typeof stopLive==='function')stopLive()
 try{
 const user=await api('me');if(n!==serial)return;if(user.locked)return join15(user)
 const data=await api('work');if(n!==serial)return
 me=user;work=data;page=location.hash.slice(1)||'home'
 let navs=[['home','wallet',T('لوحة العمل','Dashboard')],['community','users',T(T('مجتمع ضامن','Damen community'),'Community')],['rooms','messages-square',T('غرف المشاريع','Project rooms')],['new','plus',T('مشروع جديد','New project')],['live','circle-play',T('البث المباشر','Live sessions')],['rehearsal','users',T('بروفة الجلسة','Rehearsal')],['account','user',T('حسابي','Account')],['rules','shield-check',T('الجاهزية','Readiness')]]
 navs.splice(1,0,['path','shield-check',T('التوثيق والتأهيل','Readiness center')])
 navs.splice(2,0,['privacy','shield-check',T(T('الخصوصية والتنبيهات','Privacy and alerts'),'Privacy and alerts')])
 if(me.role!=='member')navs.splice(1,0,['beta','users',T('إدارة العضويات','Membership')])
 if(me.admin)navs.splice(1,0,['metrics','chart-no-axes-combined',T('المؤشرات','Metrics')],['audit','clock-3',T('سجل الإدارة','Activity log')])
 if(me.admin)navs.splice(1,0,['pilot','users',T('الدفعة التجريبية','Pilot group')])
 navs.splice(1,0,['services','wallet',me.admin?T('الشركاء والإيرادات','Partners & revenue'):T('خدمات ضامن','Damen services')])
 navs.splice(1,0,['insights','chart-no-axes-combined',T('المساعد الاستثماري','Venture assistant')])
 navs.splice(1,0,['ops','sliders-horizontal',me.department==='member'?T('الدعم والشكاوى','Support'):T('غرفة العمليات','Operations')])
 navs.splice(1,0,['deals','file-text',T('غرف الصفقات','Deal rooms')])
 navs.splice(1,0,['company','users',T('مجالس الشركات','Company boards')],['learn','sprout',T('الحاسبات والدروس','Calculators & lessons')])
 navs.splice(1,0,['academy','sprout',T('أكاديمية ضامن','Damen Academy')])
 navs.splice(1,0,['lab','chart-no-axes-combined',T('مختبر ضامن','Damen Lab')])
 navs.splice(1,0,['world','compass',T('عالم ضامن','Damen World')])
 if(me.admin||me.invitedKind==='مستثمر')navs=navs.filter(x=>x[0]!=='new')
 if(!me.admin&&!me.onboarded&&['home','new','join','welcome'].includes(page)){main.innerHTML='<section id="body" class="gate15"></section><span id="feedback" role="status"></span>';return welcome16()}
 main.innerHTML='<aside>'+navs.map(([k,i,t])=>'<a href="#'+k+'" class="'+(page.split('/')[0]===k?'chosen':'')+'">'+I(i)+t+'</a>').join('')+'</aside><section id="body"></section><span id="feedback" role="status"></span>'
 $('.chosen')?.scrollIntoView({block:'nearest',inline:'center'});scrollTo(0,0)
 if(page.split('/')[0]==='world')await worldPage25(n)
 else if(page.split('/')[0]==='lab')await labPage24(n)
 else if(page.split('/')[0]==='academy')await academyPage23(n)
 else if(page.split('/')[0]==='company')await company22(n)
 else if(page.split('/')[0]==='learn')learn22()
 else if(page.split('/')[0]==='deals')await dealPage21(n)
 else if(page.split('/')[0]==='ops')await operations20(n)
 else if(page.split('/')[0]==='insights')await insights19(n)
 else if(page.split('/')[0]==='services')await services18(n)
 else if(page==='path'||page==='welcome'||page==='admin'&&me.admin||page==='new'||page.startsWith('new/')&&!me.verified17)await pathPage17(n)
 else if(page==='pilot'&&me.admin)await pilot16(n)
 else if(page==='privacy'||(page==='beta'&&me.role!=='member'))await betaPage15(n)
 else if(page.split('/')[0]==='community')await network13(n)
 else if(page==='rooms')roomList()
 else if(page.startsWith('rooms/'))await projectRoom(page.split('/')[1])
 else if(page==='metrics'&&me.admin)metrics()
 else if(page==='account')profile()
 else if(page.startsWith('new')&&me.invitedKind!=='مستثمر')editor()

 else if(page==='audit'&&me.admin)audit()
 else if(page==='rehearsal')rehearsal7()
 else if(page==='live')await livePage()
 else if(page.startsWith('live/'))await lobby5(page.split('/')[1])
 else if(page==='rules')rules()
 else await home16(n)
 }catch(e){main.innerHTML='<section class="panel"><h2>'+T('تعذّر تحميل مساحة العمل','Cannot load workspace')+'</h2><p>'+esc(e.message)+'</p><button onclick="boot()" class="primary wide">'+T('إعادة المحاولة','Retry')+'</button><a target="_top" href="/signin-with-chatgpt?return_to=%2Fdesk%2F">'+T('تسجيل الدخول','Sign in')+'</a></section>'}
}
const body=html=>$('#body').innerHTML=html
function profile(next='home'){
 body(hero(T('ملفي الشخصي','My profile'),T('تم '+T('تسجيل الدخول','Sign in')+' بحساب ChatGPT. التحقق المالي من الهوية غير مفعّل.','Signed in with ChatGPT. Financial identity verification is off.'))+'<div class="stack">'+block('<form id="profile">'+field(T('الاسم الظاهر في النقاش والمراجعة','Display name'),'alias','minlength="2" maxlength="45" value="'+esc(me.profile?.alias||'')+'"')+selectBox(T('صفة المشاركة','Role'),'kind',kinds15(),next==='new'?'رائد أعمال':me.profile?.kind)+'<div class="notice">لا تُدخل رقم هوية أو بيانات بنكية. '+T('صفة المشاركة','Role')+' لا تمنح صلاحيات إدارية.</div>'+btn(next==='new'?T('حفظ ومتابعة الطلب','Save and continue'):T('حفظ الحساب','Save account'))+'</form><a class="outline wide" href="/signout-with-chatgpt?return_to=%2F" target="_top">'+T('تسجيل الخروج','Sign out')+'</a>')+'</div>')
 $('#body').insertAdjacentHTML('beforeend', '<div class="panel stack"><h3>'+T('رمز مشاركة الحساب','Account sharing code')+'</h3><p>'+T('إذا اخترت صفة مستثمر، أرسل هذا الرمز لمؤسس المشروع داخل الموقع الخاص ليضيفك إلى غرفته. لا يمنح الرمز دخولًا للموقع أو صلاحية مالية.','Share this code privately with a founder to join their room as an investor. It grants no site or financial access.')+'</p>'+(me.code?'<code dir="ltr">'+esc(me.code)+'</code>':'')+'<button id="invite" class="outline">'+(me.code?T('تغيير الرمز','Change code'):T('إنشاء رمز مشاركة','Create code'))+'</button></div>')
 $('#body').insertAdjacentHTML('beforeend','<a class="try7" href="#community/edit">'+T('ملف المجتمع والاهتمامات وإعدادات الظهور ←','Community profile and visibility →')+'</a>')
 const profileSerial=serial;api('lab24').then(d=>{if(serial===profileSerial)$('#body').insertAdjacentHTML('afterbegin',record24(d))}).catch(e=>flash(e.message))
 $('#invite').onclick=async()=>{try{await api('invite',{});boot()}catch(e){flash(e.message)}}
 form($('#profile'),async d=>{await api('profile',d);go(next)})
}
function editor(){
 if(!me.profile||me.profile.kind==='مستثمر')return profile('new')
 const record=work.mine.find(x=>x.id===page.split('/')[1]&&x.status==='documents'),d=record?JSON.parse(record.body):{}
 if(!record)return go('path')
 const item=(label,k,props='maxlength="100"')=>field(label,k,props+' value="'+esc(d[k]??'')+'"')
 body(hero(record?T('تعديل طلب المشروع','Edit proposal'):T('مشروع جديد','New project'),T('الطلب داخلي ولن يُعرض للجمهور أو يستقبل أموالًا.','Internal only. No public listing or payments.'))+'<div class="stack">'+block((record?.note?'<div class="note">'+esc(record.note)+'</div>':'')+'<form id="proposal"><h3>'+T('بيانات المشروع','Project details')+'</h3><div class="cols">'+item(T('اسم المشروع','Project name'),'title')+item(T('الفريق المؤسس','Founding team'),'team')+selectBox(T('الدولة','Country'),'country',Object.keys(coins),d.country)+item(T('المدينة','City'),'city')+selectBox(T('القطاع','Sector'),'sector',[...new Set(projects.map(p=>p[2])),'أخرى'],d.sector)+selectBox(T('عملة الجولة','Currency'),'currency',coins[d.country||'السعودية'],d.currency)+'</div><h3>'+T('الخطة المالية','Financial plan')+'</h3><div class="cols">'+item(T('الهدف','Target'),'goal','type="number" min="1"')+item(T('الحد الأدنى للمشاركة','Minimum ticket'),'minimum','type="number" min="1"')+item(T('نسبة الملكية المطروحة ٪','Equity offered (%)'),'share','type="number" min=".01" max="100" step=".01"')+item(T('إيرادات آخر 12 شهرًا','Revenue over the past 12 months'),'income','type="number" min="0"')+'</div><label>'+T('المشروع وأوجه استخدام التمويل','Project and use of funds')+'<textarea required maxlength="1600" name="story">'+esc(d.story||'')+'</textarea></label><label>'+T('المخاطر وكيفية التعامل معها','Risks and mitigation')+'<textarea name="risks" required maxlength="1600">'+esc(d.risks||'')+'</textarea></label><p>'+T('تُحفظ البيانات على الخادم. تجنّب المعلومات الشخصية والسرية. سيطّلع المراجع على الطلب بعد إرساله.','Stored on the server. Avoid sensitive data. Reviewers see submitted applications.')+'</p><div class="row"><button class="primary" value="send">'+T('إرسال للمراجعة','Submit for review')+'</button><button class="outline" value="draft">'+T('حفظ '+T('مسودة','Draft'),'Save draft')+'</button></div></form>')+'</div>')
 const f=$('#proposal');f.elements.title.readOnly=true;f.elements.country.onchange=()=>f.elements.currency.innerHTML=options(coins[f.elements.country.value])
 form(f,async(d,v)=>{if(+d.minimum>+d.goal)throw Error(T('الحد الأدنى أكبر من هدف التمويل','Minimum exceeds target'));await api('project',{...d,id:record?.id,revision:record?.revision,submit:v==='send'});go('path')})
}
function card(r,review){
 if(!review&&stages17[r.status])return block('<h3>'+esc(JSON.parse(r.body).title)+'</h3><p>'+names[r.status]+'</p>'+link17('#path',T('متابعة التأهيل','Track readiness')))
 const d=JSON.parse(r.body),fmt=x=>money(x,d.currency)
 return block('<div class="between"><h3>'+esc(d.title)+'</h3><span class="pill '+r.status+'">'+names[r.status]+'</span></div><p>'+esc([d.city,L16(d.country),L16(d.sector)].join(' · '))+' · '+fmt(d.goal)+'</p><small>'+dateText(r.updated)+' · '+T('النسخة ','Version ')+r.revision+'</small><details '+(review?'open':'')+'><summary>'+T('تفاصيل الطلب','Proposal details')+'</summary><p>'+T('الفريق ·','Team ·')+' '+esc(d.team)+'<br>'+T('الإيرادات ·','Revenue ·')+' '+fmt(d.income)+'<br>'+T('الحصة ·','Equity ·')+' '+d.share+'% &nbsp; '+T('الحد الأدنى ·','Minimum ·')+' '+fmt(d.minimum)+'</p><p><b>'+T('الخطة<','Plan<')+'/b><br>'+esc(d.story)+'</p><p><b>'+T('المخاطر<','Risks<')+'/b><br>'+esc(d.risks)+'</p></details><a class="outline wide" href="#rooms/'+r.id+'">'+T('فتح غرفة المشروع','Open project room')+'</a>'+(r.note?'<div class="note">'+T('آخر ملاحظة','Latest note')+' · '+esc(r.note)+'</div>':'')+(review&&r.status==='pending'?(work.mine.some(x=>x.id===r.id)?'<div class="notice">طلبك الشخصي يتطلب مراجعًا مستقلًا.</div>':'<form data-key="'+r.id+'"><label>سبب القرار<textarea required minlength="4" maxlength="800" name="note"></textarea></label><div class="row"><button value="changes" class="outline">طلب تعديل</button><button value="accepted" class="primary">قبول داخلي</button><button value="rejected" class="outline">رفض</button></div></form>'):'')+(!review&&['draft','changes'].includes(r.status)?'<a href="#new/'+r.id+'" class="outline wide">'+T('تعديل الطلب','Edit proposal')+'</a>':''))
}
function adminPage(){
 body(hero(T('مراجعة المشاريع','Project review'),'القبول الداخلي لا يفعّل النشر أو التحصيل.')+'<div class="stack"><div class="counters">'+stat(work.people,'ملفات مكتملة')+stat(work.queue.filter(x=>x.status==='pending').length,'بانتظار قرار')+stat(work.queue.filter(x=>x.status==='accepted').length,T('مقبول داخليًا','Accepted internally'))+'</div><select id="scope" aria-label="حالة المراجعة"><option value="">جميع الطلبات</option>'+['pending','changes','accepted','rejected'].map(k=>'<option value="'+k+'">'+names[k]+'</option>').join('')+'</select><div id="queue" class="stack"></div></div>')
 const renderQueue=()=>{$('#queue').innerHTML=work.queue.filter(x=>!$('#scope').value||x.status===$('#scope').value).map(x=>card(x,true)).join('')||block('لا توجد طلبات في هذه القائمة.')
 document.querySelectorAll('form[data-key]').forEach(f=>form(f,async(d,status)=>{const r=work.queue.find(x=>x.id===f.dataset.key);await api('review',{id:r.id,revision:r.revision,status,note:d.note});boot()}))}
 $('#scope').onchange=renderQueue;renderQueue()
}
function audit(){body(hero(T('سجل الإدارة','Activity log'),'آخر 60 حدثًا من الخادم')+'<div class="stack">'+(work.events.map(e=>block('<b>'+esc(names[e.action]||topics[e.action]||e.action)+'</b> · '+esc(e.alias||'حساب خاص')+'<p>'+esc(e.note)+'</p><small>'+dateText(e.at)+' · '+esc(e.item)+'</small>')).join('')||block('لم تُسجّل أحداث بعد.'))+'</div>')}
const sources=["https://cma.org.sa/en/RulesRegulations/Regulations/Documents/Capital_Market_Institutions_Regulations_EN_2025V1.pdf#page=81","https://www.jsc.gov.jo/page/ar/licensing","https://www.pcma.ps/%D9%87%D9%8A%D8%A6%D8%A9-%D8%B3%D9%88%D9%82-%D8%B1%D8%A7%D8%B3-%D8%A7%D9%84%D9%85%D8%A7%D9%84-%D8%AA%D8%AD%D8%B0%D8%B1-%D9%85%D9%86-%D8%A7%D9%84%D8%AA%D8%B9%D8%A7%D9%85%D9%84-%D9%85%D8%B9-%D9%85%D9%86/"]
function rules(){
 body(hero('الجاهزية قبل الإطلاق','جميع الأسواق مغلقة أمام جمع الأموال أو العروض الملزمة.')+'<div class="stack">'+block('<h3>حدود التشغيل</h3><p>الموقع مساحة خاصة للتطوير. لا نتحقق ماليًا من الهوية ولا نقدّم حساب ضمان أو توصية. تسجيل مرجع للمراجعة لا يساوي اعتمادًا رسميًا ولا يفتح الدفع.</p>')+
 Object.keys(coins).map((market,i)=>block('<div class="between"><h3>'+market+'</h3><span class="lock">التمويل متوقف</span></div><p>'+['حدّد صفة الجهة التي ترتّب الطرح وتحقّق من صلاحيتها للتعامل مع أموال العملاء وفق شروط الهيئة.','اطلب تحديدًا مكتوبًا لنطاق طرح حصص الملكية من هيئة الأوراق المالية. لا تعتمد على تعليمات الإقراض وحدها.','نشرت هيئة سوق رأس المال تحذيرًا بشأن منصات التمويل الجماعي. أوقف الترويج والتحصيل حتى تأكيد المسار النظامي كتابةً.'][i]+'</p><a target="_blank" rel="noopener" href="'+sources[i]+'" class="green">المرجع الرسمي ↗</a>'+(me.admin?'<details><summary>سجل مراجع الجاهزية</summary>'+Object.entries(topics).map(([t,label])=>{let e=work.evidence.find(x=>x.market===market&&x.topic===t);return '<p>'+label+' · '+(e?esc(e.reference)+' (غير معتمد)':'بانتظار التحقق')+'</p>'}).join('')+'<form data-market="'+market+'"><select name="topic" aria-label="الملف">'+Object.entries(topics).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')+'</select>'+field('رقم مرجع داخلي فقط دون مستندات أو أسرار','reference','maxlength="180"')+btn('تسجيل مرجع')+'</form></details>':''))).join('')+
 (me.admin?block('<h3>فحص المطابقة · Tap</h3><p>للاختبار فقط بالريال السعودي. لا ينشئ طلب دفع ولا يضيف رصيدًا.</p>'+(work.tap?'<form id="tap">'+field('معرّف عملية اختبار سابقة','charge')+field('المبلغ المتوقع','amount','type="number" min=".01" step=".01"')+btn('فحص التطابق')+'</form>':'<div class="notice">لم يُضبط مفتاح الاختبار على الخادم.</div>')):'')+'</div>')
 document.querySelectorAll('[data-market]').forEach(f=>form(f,async d=>{await api('evidence',{...d,market:f.dataset.market});boot()}))
 if($('#tap'))form($('#tap'),async d=>{await api('tap',d);flash('عملية الاختبار مطابقة ولم يُنشأ أي رصيد')})
}
window.addEventListener('hashchange',boot)
