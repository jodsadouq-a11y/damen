function welcome16(){
 const f=me.invitedKind==='رائد أعمال'
 body(hero(T('لنجهّز حسابك','Set up your account'),T('✓ تفعيل الدعوة   /   ٢. ملفك   /   ٣. التوثيق','✓ Invitation   /   2. Profile   /   3. Verification'))+
 block('<form id="welcome16"><h2>'+T('ملفك في ضامن','Your Damen profile')+'</h2><div class="cols">'+
 field(T('الاسم الظاهر','Display name'),'alias','minlength="2" maxlength="45" autocomplete="nickname" value="'+esc(me.profile?.alias||'')+'"')+
 selectBox(T('نوع العضوية','Membership'),'kind',kinds15(),me.profile?.kind)+
 selectBox(T('السوق','Market'),'market',Object.keys(coins))+
 selectBox(T('القطاع','Sector'),'sector',categories13)+'</div><label>'+T('نبذة قصيرة','Short bio')+'<textarea required maxlength="280" name="bio" placeholder="'+(f?T('ما المشكلة التي تحلّها؟','What problem are you solving?'):T('ما نوع المشاريع التي تهمك؟','Which ventures interest you?'))+'"></textarea></label><label class="check16"><input type="checkbox" name="visible">'+T('أظهر ملفي في مجتمع ضامن','Show my profile in the Damen community')+'</label><p>'+T('اترك الخيار فارغًا لملف خاص. تجنّب البيانات المالية والشخصية. يرى المالك تقدّم التجربة وتقييمك.','Leave unchecked for a private profile. Avoid sensitive data. The owner can see your trial progress and feedback.')+'</p>'+btn(T('حفظ وفتح لوحتي','Save and open dashboard'))+'</form>'))
 form($('#welcome16'),async v=>{await send13({...v,op:'profile',visible:!!v.visible});go('path')})
}
async function home16(n){
 const inv=me.invitedKind==='مستثمر'||(!me.invitedKind||me.invitedKind==='كلاهما')&&(page==='home/investor'||page!=='home/founder'&&me.profile?.kind==='مستثمر')
 const list=projects.filter(p=>me.saved.includes(p[0])),done=inv?list.length:work.mine.length
 const title=inv?T('لوحة المستثمر','Investor dashboard'):T('لوحة رائد الأعمال','Founder dashboard')
 const action=me.admin?T('مركز التأهيل','Review center'):inv?T('استكشف المشاريع','Explore projects'):T('جهّز مشروعك','Start a proposal')
 const link=me.admin?'#path':inv?'/':'#new'
 const task=inv?T('افتح صفحة المشاريع واضغط علامة الحفظ على مشروع يهمك، ثم عُد إلى لوحتك.','Bookmark a project that interests you, then return here.'):T('أرسل ملخصًا للفكرة، ثم تابع طلبات اللجنة من مركز التأهيل.','Submit an idea and track review requests in the readiness center.')
 const feed=me.feedback
 body(hero(title+(me.profile?' · '+esc(me.profile.alias):''),T('تجربة خاصة بالدعوة. التمويل غير مفعّل.','Private beta. Funding is disabled.'),'<div class="actions16"><a class="light" href="'+link+'">'+action+'</a>'+(me.admin||me.invitedKind==='كلاهما'?'<a href="#home/'+(inv?'founder':'investor')+'">'+(inv?T('لوحة المؤسس','Founder view'):T('لوحة المستثمر','Investor view'))+'</a>':'')+'</div>')+
 '<div class="stack">'+(me.admin?'<a class="try7" href="#pilot">'+T('متابعة الدفعة التجريبية ←','View pilot progress →')+'</a>':'')+
 '<div class="counters">'+(inv?stat(list.length,T('محفوظاتي','Bookmarks'))+stat(work.shared.length,T('مشاريع مشتركة','Shared projects')):stat(done,T('مشاريعي','Projects'))+stat(work.mine.filter(x=>x.status==='pending').length,T('قيد المراجعة','In review')))+stat(work.rooms.length,T('جلسات مباشرة','Live sessions'))+'</div>'+
 (!me.admin&&!me.verified17?block('<h3>'+T('وثّق حسابك للمتابعة','Verify your account to continue')+'</h3>'+link17('#path',T('إكمال التوثيق','Request review'))):me.admin?'':!done?block('<h3>'+T('أول مهمة لك','Your first task')+'</h3><p>'+task+'</p><a class="green" href="'+link+'">'+action+' →</a>'):'<div class="green">✓ '+T('أكملت مهمتك الأولى','First task complete')+'</div>')+
 (inv?list.map(p=>block('<a class="item16" href="/'+p[0]+'/"><img alt="" src="/'+p[12]+'.webp"><span><b>'+esc(en16?examples16[p[0]][0]:p[1])+'</b><br>'+L16(p[13])+' · '+L16(p[2])+'</span></a>')).join('')+work.shared.map(r=>block('<a href="#rooms/'+r.id+'">'+esc(JSON.parse(r.body).title)+'</a>')).join(''):work.mine.map(p=>card(p,false)).join(''))+
 block('<div class="between"><h3>'+T('جلساتي','My sessions')+'</h3><a class="green" href="#community/events">'+T('جدول البث','Schedule')+'</a></div><div id="sessions16">…</div>')+
 (!me.admin&&me.onboarded?block('<form id="rate16"><h3>'+T('كيف كانت تجربتك؟','How was your experience?')+'</h3>'+selectBox(T('السهولة من ١ (صعب) إلى ٥ (سهل)','Ease from 1 (hard) to 5 (easy)'),'rating',['','1','2','3','4','5'],String(feed?.rating))+'<label>'+T('ما الذي أعاقك؟ (اختياري)','What slowed you down? (optional)')+'<textarea name="note" maxlength="500">'+esc(feed?.note||'')+'</textarea></label><small>'+T('تُرسل الملاحظات باسم حسابك إلى المالك فقط.','Only the owner sees this feedback with your name.')+'</small>'+btn(feed?T('تحديث التقييم','Update feedback'):T('إرسال التقييم','Send feedback'))+'</form>'):'')+'</div>')
 if($('#rate16'))form($('#rate16'),async v=>{await op15('feedback',{...v,rating:+v.rating,lang:en16?'en':'ar'});flash(T('شكرًا، تم حفظ تقييمك','Thank you. Feedback saved.'));$('#rate16 button').textContent=T('تحديث التقييم','Update feedback')})
 const cal=await api('calendar').catch(()=>null)
 if(serial!==n)return
 $('#sessions16').innerHTML=!cal?T('تعذّر تحميل الجلسات','Sessions unavailable'):cal.items.filter(s=>s.state==='live'||s.registered&&s.state==='scheduled').sort((a,b)=>a.planned-b.planned).map(s=>'<a class="item16" href="#live/'+s.id+'">'+esc(s.title)+' · '+(s.state==='live'?T('الآن','Live'):dateText(s.planned))+'</a>').join('')||T('لا توجد جلسات مباشرة أو حجوزات قادمة.','No live sessions or upcoming bookings.')
}
async function pilot16(n){
 const {members}=await api('beta')
 if(n!==serial)return
 const rows=members.filter(r=>r.state==='active'||r.state==='pending'&&r.expires>Date.now())
 const active=rows.filter(r=>r.state==='active')
 body(hero(T('الدفعة التجريبية','Pilot group'),T('آخر ٣٠٠ دعوة، باستثناء الملغاة والمعلّقة والمنتهية. المؤشرات تعكس الحالة الحالية.','Latest 300 invitations, excluding expired, suspended and cancelled entries. Current status only.'),'<a class="light" href="#beta">'+T('إدارة الدعوات','Manage invitations')+'</a>')+
 '<div class="stack"><div class="counters">'+stat(active.length+' / '+rows.length,T('التفعيل','Activated'))+stat(active.filter(r=>r.ready).length,T('ملفات مكتملة','Profiles'))+stat(active.filter(r=>r.task).length,T('نفّذوا المهمة','Tasks completed'))+'</div><p>'+T('المستثمر يحفظ مشروعًا، والمؤسس ينشئ طلبًا ولو كمسودة. التقييم من ٥.','Investors bookmark a project. Founders create a proposal or draft. Ratings are out of 5.')+'</p>'+
 (rows.map(r=>block('<h3>'+esc(r.alias||r.hint)+' · '+L16(r.kind)+'</h3><p>'+(r.state==='pending'?T('بانتظار التفعيل','Awaiting activation'):!r.ready?T('بانتظار الملف','Awaiting profile'):r.task?T('✓ اكتملت المهمة','✓ Task complete'):T('بانتظار المهمة','Awaiting task'))+'</p>'+(r.rating?'<b>'+r.rating+' / 5 · '+r.lang+'</b><p dir="auto">'+esc(r.note)+'</p>':''))).join('')||block(T('لا توجد دعوات نشطة حتى الآن.','No active invitations yet.')))+'</div>')
}
