let localVideo13
function release13(){if(localVideo13)URL.revokeObjectURL(localVideo13);localVideo13=null}
const action13=(op,t,k='',c='')=>'<button type="button" data-op13="'+op+'" data-id="'+k+'" class="'+c+'">'+t+'</button>'
const link13=(k,t)=>'<a href="#community/'+k+'">'+t+'</a>'
const send13=data=>api('community',data)
const categories13=[...new Set(projects.map(p=>p[2]))]
async function network13(n){
 const [data,cal]=await Promise.all([api('community'),api('calendar')])
 if(n!==serial)return
 const {mine,people,posts,episodes}=data,h=mine?.handle,visible=mine?.visible
 const [,tab='feed',target]=page.split('/')
 const person=id=>people.find(x=>x.handle===id),self=person(h)
 const mutual=u=>u?.following&&u.follows
 const others=people.filter(x=>x.handle!==h)
 const contacts=others.filter(mutual).sort((a,b)=>b.recent-a.recent)
 const unread=contacts.reduce((a,b)=>a+(tab==='mail'&&b.handle===target?0:b.unread),0)
 const agenda=cal.items.filter(s=>s.state!=='ended')
 const own=me.profile||{}
 const profileCard=u=>'<a class="who13" href="#community/member/'+u.handle+'">'+photo14(data,u.handle,'avatar',u.alias)+'<span><b>'+esc(u.alias)+badge14(u)+'</b><small>'+esc(u.kind)+' · '+esc(u.market)+'</small></span></a>'
 const follow=u=>u.handle===h?link13('edit',T('تعديل ملفي','Edit profile')):visible?action13('follow',u.following?'إلغاء المتابعة':u.follows?'متابعة بالمثل':'+ متابعة',u.handle,u.following?'':'solid13'):''
 const intro=u=>'<div class="line13">'+profileCard(u)+follow(u)+'</div>'
 const empty=(a,b='')=>'<div class="empty13"><b>'+a+'</b><p>'+b+'</p></div>'
 const card=s=>'<article class="card13">'+s+'</article>'
 const tabs=[['feed',T('المنشورات','Posts')],['following',T('أتابعهم','Following')],['people',T('الأعضاء','Members')],['companies',T('الشركات','Companies')],['alerts',T('الإشعارات','Notifications')],['verify',T('التوثيق','Verification')],['mail',T('الرسائل','Messages')+(unread?' · '+unread:'')],['picks',T('التوصيات','Picks')],['events',T('البث والحجوزات','Sessions')],['archive',T('الحلقات','Archive')],['edit',T('ملفي','Profile')]]
 const head='<div class="cover13"><a class="bell14" aria-label="الإشعارات" href="#community/alerts"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 17h16l-2-3V9a6 6 0 0 0-12 0v5zM10 20q2 3 4 0M12 1v2"/></svg><b id="count14" aria-live="polite"></b></a><small>DAMEN　/　COMMUNITY</small><h1>'+T('مجتمع ضامن','Damen community')+'</h1><p>'+T('تعرّف على المؤسسين والمستثمرين وتابع جديد مشاريعهم.','Meet founders and investors and follow their progress.')+'</p><div>'+link13('edit',visible?T('تعديل ملفي','Edit profile'):T('إنشاء ملف المجتمع','Set up profile'))+link13('events',T('جدول البث ←','Schedule →'))+'</div></div><div class="tabs13">'+tabs.map(([key,label])=>'<a '+(key===tab?'aria-current="page"':'')+' href="#community/'+key+'">'+label+'</a>').join('')+'</div>'
 const reason=u=>[u.sector===mine?.sector?'نفس القطاع':'',u.market===mine?.market?'نفس السوق':'',u.follows?'يتابعك':''].filter(Boolean)
 const similar=others.filter(u=>!u.following).sort((a,b)=>reason(b).length-reason(a).length)
 const saved=projects.filter(p=>me.saved.includes(p[0]))
 const picks=projects.map((p,i)=>({p,i,why:[p[2]===mine?.sector?'قطاعك':'',p[13]===mine?.market?'سوقك':'',saved.some(q=>p!==q&&p[2]===q[2])?'يشبه محفوظاتك':''].filter(Boolean)})).sort((a,b)=>b.why.length-a.why.length)
 const project=({p,i,why})=>'<a class="project13" href="/'+p[0]+'/"><img loading="lazy" src="/'+i+'.webp" alt=""><span><small>'+esc(p[3])+' · '+esc(p[2])+'</small><b>'+esc(p[1])+'</b><small>'+esc(why.join(' · ')||'استكشف القطاع')+'</small></span></a>'
 const post=x=>card('<div class="line13">'+(data.firms.some(f=>f.id===x.firm)?company14(data,data.firms.find(f=>f.id===x.firm)):profileCard(person(x.sender)))+'<small>'+dateText(x.at)+'</small></div><p class="copy13">'+esc(x.body)+'</p><div class="line13">'+(visible?action13('like',(x.liked?'♥':'♡')+' أعجبني · '+(x.cheers||0),x.id):'')+link13('thread/'+x.id,'تعليقات · '+x.comments)+(x.sender!==h?flag15('post',x.id):'')+(x.sender===h||me.admin?action13('delete','حذف',x.id):'')+'</div>')
 const directory=u=>brand14(data,u.handle,intro(u)+'<p class="copy13">'+esc(u.bio)+'</p><div class="line13"><small>'+esc(u.sector)+' · '+u.fans+' متابع</small>'+(mutual(u)?link13('mail/'+u.handle,'مراسلة'):'')+'</div>')
 const event13=s=>card('<span class="pill">'+(s.state==='live'?T('مباشر الآن','Live now'):s.registered?T('محجوزة لك','Booked'):T('قادمة','Upcoming'))+'</span><h3>'+esc(s.title)+'</h3>'+sponsor18(s)+'<p>'+labelDate(s.planned)+' · '+mode5(s)+'</p><div class="line13"><a href="#live/'+s.id+'">'+(s.state==='live'?T('دخول البث','Join'):T('تفاصيل الموعد','Details'))+'</a>'+(s.state==='scheduled'&&(s.registered||s.mine)?action13('ics',T('إضافة للتقويم','Add to calendar'),s.id):'')+(s.state==='scheduled'&&!s.mine?action13('book',s.registered?T('إلغاء الحجز','Cancel booking'):T('حجز مقعد','Reserve seat'),s.id,'solid13'):'')+'</div>')
 const side=()=>'<div class="rail13">'+(self?brand14(data,h,profileCard(self)+'<p>'+self.fans+' متابع · أتابع '+others.filter(x=>x.following).length+'</p>'+link13('member/'+h,'عرض ملفي')):'')+(agenda[0]?event13(agenda[0]):'')+(similar.length?card('<h3>أعضاء قد يهمّونك</h3>'+similar.slice(0,3).map(intro).join('')):'')+card('<div class="line13"><h3>مشاريع تجريبية</h3>'+link13('picks','المزيد')+'</div>'+picks.slice(0,3).map(project).join(''))+'</div>'
 let content='',wide=false
 const join=visible?'':card('<b>'+T('ملفك غير ظاهر للأعضاء','Your profile is private')+'</b><p>'+T('فعّل ظهورك للنشر والمتابعة، واختر السوق والقطاع لتخصيص اقتراحاتك.','Enable visibility to post and follow members. Choose your market and sector for tailored recommendations.')+'</p>'+link13('edit',T('إعداد الملف ←','Profile settings →')))
 if(tab==='edit'){
 content=(mine?brand14(data,h,profileCard({...own,handle:h,verified:self?.verified,market:mine.market})+link13('verify',T('مراجعة توثيق الحساب ←','Account verification →')),true):card(T('احفظ ملفك أولًا لإضافة صورتك والغلاف.','Save your profile to add photos.')))+card('<h2>'+T('ملفي في المجتمع','Community profile')+'</h2><form id="edit13">'+field(T('الاسم الظاهر في المنصة','Display name'),'alias','minlength="2" maxlength="45" value="'+esc(own.alias||'')+'"')+selectBox(T('الصفة','Role'),'kind',kinds15(),own.kind)+selectBox(T('السوق','Market'),'market',Object.keys(coins),mine?.market||'فلسطين')+selectBox(T('القطاع المفضل','Preferred sector'),'sector',categories13,mine?.sector)+'<label>'+T('نبذة عنك','Bio')+'<textarea name="bio" required maxlength="280" placeholder="'+T('عرّف بمشروعك أو خبرتك وما تبحث عنه','Introduce your work and interests')+'">'+esc(mine?.bio||'')+'</textarea></label><label class="opt13"><input name="visible" type="checkbox" '+(visible?'checked':'')+'>'+T('إظهار ملفي ومنشوراتي لأعضاء الموقع','Show my profile and posts to members')+'</label><small>'+T('الاسم والصفة مشتركان مع حسابك. إخفاء الملف يلغي المتابعات في الاتجاهين ويوقف المراسلة. تعود المحادثات السابقة عند تجديد المتابعة المتبادلة.','Name and role are shared with your account. Hiding your profile removes follows in both directions and pauses chat. Mutual follows restore old conversations.')+'</small>'+btn(T('حفظ الملف','Save profile'))+'</form>')
 }else if(tab==='alerts'){
 content='<h2>'+T('الإشعارات','Notifications')+'</h2><small>تتحدّث تلقائيًا أثناء فتح المجتمع.</small><div id="alerts14"></div>'
 }else if(tab==='verify'){
 content=card(link17('#path',T('اعتماد العضوية والمشاريع','Member and venture approval'))+'<p>'+T('الشارة المجتمعية أدناه منفصلة عن اعتماد العضوية.','The social badge below is separate from membership approval.')+'</p>')+review14(data,h,card)
 }else if(tab==='thread'){
 let thread
 try{thread=await api('community?thread='+encodeURIComponent(target))}catch{}
 if(n!==serial)return
 const x=thread?.row
 content=x&&person(x.sender)?post({...x,...posts.find(p=>p.id===x.id),comments:thread.comments.length})+'<h2>التعليقات · '+thread.comments.length+'</h2>'+(visible?card('<form id="reply14" data-post="'+x.id+'"><textarea name="body" required maxlength="800" placeholder="اكتب تعليقك"></textarea>'+btn('نشر التعليق')+'</form>'):join)+thread.comments.filter(c=>person(c.author)).map(c=>card('<div class="line13">'+profileCard(person(c.author))+'<small>'+dateText(c.at)+'</small></div><p class="copy13">'+esc(c.body)+'</p>'+(c.author!==h?flag15('comment',c.id):'')+(c.author===h||x.sender===h||me.admin?action13('uncomment','حذف التعليق',c.id):''))).join(''):empty('المنشور غير متاح',link13('feed','العودة إلى المجتمع'))
 }else if(tab==='companies'){
 wide=true
 content=join+'<div class="line13"><h2>دليل الشركات</h2>'+(visible?action13('firm','+ إنشاء صفحة شركة','','solid13'):'')+'</div><div class="grid13">'+(data.firms.map(f=>brand14(data,f.id,company14(data,f)+'<p class="copy13">'+esc(f.bio.slice(0,130))+'</p>'+link13('company/'+f.id,'زيارة الصفحة ←'))).join('')||empty('لا توجد صفحات شركات بعد','تظهر هنا الشركات التي ينشئها أعضاء المجتمع.'))+'</div>'
 }else if(tab==='company'){
 const f=data.firms.find(x=>x.id===target)
 content=!f?empty('صفحة الشركة غير متاحة'):brand14(data,f.id,company14(data,f)+'<p class="copy13">'+esc(f.bio)+'</p><div class="line13">'+link13('member/'+f.owner,'مدير الصفحة · '+esc(person(f.owner)?.alias||''))+(f.website?'<a href="'+esc(f.website)+'" target="_blank" rel="noopener noreferrer">الموقع الرسمي ↗</a>':'')+(f.owner===h?action13('firm','تعديل الصفحة',f.id):flag15('firm',f.id))+'</div>',f.owner===h)+(f.owner===h?card('<form id="post13" data-firm="'+f.id+'"><textarea name="body" maxlength="1200" required placeholder="اكتب تحديثًا باسم الشركة"></textarea>'+btn('نشر باسم الشركة')+'</form>'):'')+'<h2>تحديثات الشركة</h2>'+(posts.filter(x=>x.firm===f.id).map(post).join('')||empty('لم تُنشر تحديثات بعد'))
 }else if(tab==='people'){
 wide=true;content=join+'<input type="search" id="find13" aria-label="بحث الأعضاء" placeholder="ابحث بالاسم أو البلد أو القطاع"><div class="grid13" id="people13"></div>'
 }else if(tab==='member'){
 const u=person(target);content=u?brand14(data,u.handle,intro(u)+'<p class="copy13">'+esc(u.bio)+'</p><div class="line13"><span>'+esc(u.sector)+' · '+u.fans+' متابع</span>'+(mutual(u)?link13('mail/'+u.handle,'رسالة خاصة'):'')+(u.handle!==h?flag15('member',u.handle)+(h?b15('block','حظر',u.handle):''):'')+'</div>'+data.firms.filter(f=>f.owner===u.handle).map(f=>company14(data,f)).join(''),u.handle===h)+'<h2>'+T('المنشورات','Posts')+'</h2>'+(posts.filter(x=>x.sender===target).map(post).join('')||empty('لا توجد منشورات')):empty('الملف غير متاح')
 }else if(tab==='mail'){
 wide=true;const u=contacts.find(x=>x.handle===target)
 content=join+'<div class="mail13">'+card('<h3>المحادثات</h3><small>بين المتابعين المتبادلين فقط</small>'+contacts.map(v=>'<div class="line13">'+link13('mail/'+v.handle,esc(v.alias))+'<b>'+ (v.unread||'')+'</b></div>').join(''))+card(u?profileCard(u)+'<div id="letters13" aria-live="polite"></div><form id="send13"><textarea required name="body" maxlength="1200" placeholder="رسالة خاصة"></textarea>'+btn('إرسال')+'</form>':empty('اختر عضوًا بينكما متابعة متبادلة',link13('people','تصفّح الأعضاء')))+'</div>'
 }else if(tab==='events'){
 wide=true;content='<div class="line13"><h2>'+T('مواعيد البث','Session schedule')+'</h2><a href="#live">'+T('استوديو البث ←','Studio →')+'</a></div><p>بتوقيت '+esc(tz5)+' · '+agenda.filter(s=>s.registered).length+' من حجوزاتك</p><div class="grid13">'+(agenda.map(event13).join('')||empty(T('لا توجد جلسات حاليًا','No sessions available'),link13('archive',T('تصفّح الحلقات السابقة','Browse past sessions'))))+'</div>'
 }else if(tab==='archive'){
 wide=true;content='<div class="line13"><h2>أرشيف الحلقات</h2>'+action13('video','فتح تسجيل من جهازي')+'</div><p>ملخصات يختار المضيف مشاركتها. الفيديو يظل على جهازك ولا يُرفع إلى المنصة.</p><input type="file" hidden accept="video/*" id="file13"><video controls playsinline hidden id="video13"></video><div class="grid13">'+(episodes.map(s=>card('<small>'+dateText(s.started)+' · '+mode5(s)+'</small><h3>'+esc(s.title)+'</h3><p class="copy13">'+esc(s.summary||'خاص بك · لم تنشر ملخصًا بعد')+'</p>'+(s.mine?'<div class="line13">'+action13('episode',s.summary?'تعديل الملخص':'نشر ملخص',s.id)+(s.summary?action13('remove','إلغاء النشر',s.id):'')+'</div>':''))).join('')||empty('لا توجد حلقات منشورة بعد'))+'</div>'
 }else if(tab==='picks'){
 wide=true;content='<h2>اقتراحات لك</h2><p>حسب السوق والقطاع ومحفوظاتك. المشاريع أمثلة تدريبية.</p><div class="grid13">'+similar.filter(x=>reason(x).length).slice(0,6).map(u=>card(intro(u)+'<small>'+reason(u).join(' · ')+'</small>')).join('')+picks.map(x=>card(project(x))).join('')+'</div>'
 }else{
 const following=tab==='following',list=posts.filter(x=>!following||person(x.sender)?.following)
 content=join+(!following&&visible?card(profileCard(self)+'<form id="post13"><textarea maxlength="1200" name="body" required placeholder="'+T('شارك تقدّم مشروعك أو اطرح سؤالًا على المجتمع','Share progress or ask the community')+'"></textarea><div class="line13"><small>'+T('مرئي لأعضاء الموقع','Visible to members')+'</small>'+btn(T('نشر','Post'))+'</div></form>'):'')+'<div class="line13"><h2>'+(following?T('من أتابعهم','Following'):T('آخر المنشورات','Recent posts'))+'</h2>'+action13('refresh',T('تحديث','Refresh'))+'</div>'+(list.map(post).join('')||empty(T('لا توجد منشورات هنا بعد','No posts yet'),link13('people',T('اكتشف أعضاء المجتمع','Discover members'))))
 }
 body('<div id="community13">'+head+'<div class="'+(wide?'':'layout13')+'"><div class="col13">'+content+'</div>'+(wide?'':side())+'</div></div>')
 $('.tabs13 [aria-current]')?.scrollIntoView({block:'nearest',inline:'center'})
 const reload=async data=>{await send13(data);if(n===serial)boot()}
 if($('#edit13'))form($('#edit13'),async v=>{
 if(visible&&!v.visible&&!confirm('إخفاء الملف وإلغاء جميع المتابعات؟'))return
 await send13({...v,op:'profile',visible:!!v.visible});go('community/edit')
 })
 if($('#post13'))form($('#post13'),v=>reload({op:'post',body:v.body,firm:$('#post13').dataset.firm}))
 if($('#find13')){
 const find=$('#find13')
 find.oninput=()=>$('#people13').innerHTML=people.filter(x=>[x.alias,x.bio,x.market,x.sector,x.kind].join(' ').toLowerCase().includes(find.value.trim().toLowerCase())).map(directory).join('')||empty('لا توجد ملفات مطابقة')
 find.oninput()
 }
 $('#community13').onclick=async e=>{
 const el=e.target.closest('[data-op13]');if(!el)return
 const op=el.dataset.op13,id=el.dataset.id
 el.disabled=true
 try{
 if(op==='refresh')boot()
 if(op==='follow')await reload({op,target:id,value:!person(id).following})
 if(op==='like')await reload({op,post:+id,value:!posts.find(x=>x.id===+id).liked})
 if(op==='delete'&&confirm('حذف المنشور نهائيًا؟'))await reload({op,post:+id})
 if(op==='ics')ics5(agenda.find(s=>s.id===id))
 if(op==='book'){await api('booking',{room:id,reserve:!agenda.find(s=>s.id===id).registered});boot()}
 if(op==='episode')ask7('ملخص الحلقة','<label>يظهر لأعضاء الموقع فقط<textarea required maxlength="1500" name="summary">'+esc(episodes.find(x=>x.id===id).summary||'')+'</textarea></label>','نشر الملخص',v=>reload({op,room:id,summary:v.summary}))
 if(op==='remove'&&confirm('إزالة الملخص من المجتمع؟'))await reload({op:'episode',room:id,remove:true})
 if(op==='video')$('#file13').click()
 }catch(err){flash(err.message)}finally{el.disabled=false}
 }
 if($('#file13')&&episodes.length){
 const grid=$('#community13 .grid13')
 grid.insertAdjacentHTML('beforebegin','<input type="search" id="archiveFind13" placeholder="بحث بعنوان الحلقة أو ملخصها" aria-label="بحث الحلقات">')
 $('#archiveFind13').oninput=e=>Array.from(grid.children).forEach((el,i)=>{el.hidden=!(episodes[i].title+' '+(episodes[i].summary||'')).toLowerCase().includes(e.target.value.trim().toLowerCase())})
 }
 if($('#file13'))$('#file13').onchange=e=>{const f=e.target.files[0];if(!f)return;release13();const v=$('#video13');v.src=localVideo13=URL.createObjectURL(f);v.hidden=false}
 social15($('#community13'));wire14(n,data,tab,reload)
 if($('#send13'))mailbox13(n,target,h)
}
function mailbox13(n,target,h){
 const list=$('#letters13'),compose=$('#send13')
 let busy=false,latest=0,oldest=0
 const bubble=x=>'<div class="bubble13 '+(x.sender===h?'mine13':'')+'">'+esc(x.body)+'<small>'+dateText(x.at)+'</small></div>'
 async function sync(older=false){
 if(busy||serial!==n||document.hidden)return
 busy=true
 try{
 const {rows}=await api('community?peer='+encodeURIComponent(target)+(older?'&before='+oldest:''))
 if(n!==serial)return
 const before=list.scrollHeight
 if(!latest||older){
 oldest=rows[0]?.id||oldest
 list.querySelector('button')?.remove()
 list.insertAdjacentHTML('afterbegin',(rows.length===60?'<button type="button">رسائل أقدم</button>':'')+rows.map(bubble).join(''))
 const prev=list.querySelector('button');if(prev)prev.onclick=()=>sync(true)
 if(older){list.scrollTop+=list.scrollHeight-before;return}
 }else list.insertAdjacentHTML('beforeend',rows.filter(x=>x.id>latest).map(bubble).join(''))
 if(rows.length&&latest!==rows.at(-1).id){
 latest=rows.at(-1).id;list.scrollTop=list.scrollHeight
 await send13({op:'seen',target,last:latest})
 }
 }catch(e){if(serial===n){list.textContent=e.message;compose.hidden=true;clearInterval(window.mail13)}}finally{busy=false}
 }
 form(compose,async v=>{await send13({op:'send',target,body:v.body});compose.reset();await sync()})
 window.mail13=setInterval(sync,4500);sync()
}
