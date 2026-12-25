const roles15={member:'عضو',moderator:'مشرف البلاغات',reviewer:'مراجع التوثيق',analyst:'محلل النشاط',owner:'المالك'}
const op15=(op,data={})=>api('beta',{...data,op})
const kinds15=()=>me.invitedKind&&me.invitedKind!=='كلاهما'?[me.invitedKind]:['رائد أعمال','مستثمر','كلاهما']
function join15(user){
 const token=location.hash.startsWith('#join/')?location.hash.slice(6):sessionStorage.pending16||''
 if(token){sessionStorage.pending16=token;history.replaceState(null,'','#join')}
 main.innerHTML='<div class="gate15">'+hero(T('عضوية ضامن التجريبية','Join the Damen beta'),user.suspended?T('عُلّقت عضويتك. تواصل مع إدارة ضامن.','Membership suspended. Contact Damen.'):T('استخدم حساب البريد الذي وُجّهت إليه الدعوة.','Sign in with the email that received your invitation.'))+block((user.suspended?'':'<form id="join15">'+field(T('رمز الدعوة أو رابطها','Invitation code or link'),'token','dir="ltr" maxlength="500" value="'+esc(token)+'"')+btn(T('تفعيل العضوية','Activate membership'))+'</form>')+'<a class="green" href="/signout-with-chatgpt?return_to=%2F" target="_top">'+T('تبديل الحساب','Switch account')+'</a>')+'</div><span id="feedback" role="status"></span>'
 if($('#join15'))form($('#join15'),async v=>{await api('redeem',{token:v.token.trim().split('#join/').pop()});sessionStorage.removeItem('pending16');go('welcome')})
}
const b15=(op,label,id='')=>'<button type="button" class="outline" data-beta="'+op+'" data-key="'+id+'">'+label+'</button>'
const flag15=(type,target)=>b15('flag','إبلاغ',type+':'+target)
function social15(root){
 root.addEventListener('click',async e=>{
 const el=e.target.closest('[data-beta]');if(!el)return
 const {beta,key}=el.dataset
 if(beta==='flag'){
 const [kind,target]=key.split(':')
 ask7('إبلاغ عن مخالفة','<label>ما المشكلة؟<textarea name="reason" required minlength="3" maxlength="500"></textarea></label><small>ستراجع الإدارة نسخة من المحتوى وسبب البلاغ. لا تكتب معلومات حساسة.</small>','إرسال البلاغ',async v=>{await op15('flag',{kind,target,...v});flash('وصل البلاغ للمراجعة')})
 }
 if(beta==='block'&&confirm('إخفاء الحساب ومحتواه عنك وإخفاء ملفك عنه وإلغاء المتابعة والمراسلة بينكما داخل المجتمع؟')){
 try{await op15('block',{target:key});go('privacy')}catch(e){flash(e.message)}
 }
 })
}
async function betaPage15(n){
 const d=await api('beta');if(n!==serial)return
 const admin=me.admin,privacy=page==='privacy'
 let panel=hero(privacy?T('الخصوصية والتنبيهات','Privacy and alerts'):'إدارة الإطلاق التجريبي',privacy?T('تحكم بمن يستطيع التواصل معك وبما يصلك على هذا الجهاز.','Manage communication and alerts on this device.'):'صلاحيتك · '+roles15[me.role])+'<div class="beta15">'
 if(privacy){
 panel+=block('<h3>'+T('التواصل في المجتمع','Community options')+'</h3><form id="prefs15">'+[['messages',T('تبادل الرسائل الخاصة مع المتابعين المتبادلين','Allow direct messages between mutual followers')],['comments',T('السماح للأعضاء بالتعليق على منشوراتي','Allow comments on my posts')]].map(([k,t])=>'<label class="opt13"><input type="checkbox" name="'+k+'" '+(d.prefs?.[k]===0?'':'checked')+'>'+t+'</label>').join('')+btn(T('حفظ الإعدادات','Save settings'))+'</form><a class="green" href="#community/edit">'+T('ضبط ظهور الملف الشخصي ←','Profile visibility →')+'</a>')+
 block('<h3>'+T('إشعارات خارج الموقع','Browser notifications')+'</h3><p>'+T('لأحداث المجتمع على هذا المتصفح. يظهر تنبيه عام دون نص الرسالة. فعّلها على جهازك الشخصي فقط.','Generic community alerts hide message content. Enable on personal devices only.')+'</p><div class="row wrap">'+b15('enable',T('تفعيل التنبيهات','Enable alerts'))+b15('testPush',T('اختبار تنبيه لأجهزتي','Test my devices'))+b15('disable',T('إيقافها على هذا الجهاز','Disable on this device'))+'</div><small id="pushState" role="status"></small>')+
 block('<h3>'+T('الحسابات المحظورة','Blocked accounts')+'</h3><p>'+T('يخص الحظر مجتمع ضامن. لا يمنع اللقاء في بث أو غرفة مشروع مشتركة. رفع الحظر لا يعيد المتابعة.','Blocking applies to the community. Shared rooms and streams may overlap. Unblocking does not restore follows.')+'</p>'+ (d.blocks.map(x=>'<div class="entry15"><b>'+esc(x.alias)+'</b>'+b15('unblock',T('رفع الحظر','Unblock'),x.dst)+'</div>').join('')||T('لا توجد حسابات محظورة.','No blocked accounts.')))
 }else{
 if(d.stats){
 const counts={members:'أعضاء نشطون',waiting:'دعوات سارية',published:'ملفات ظاهرة',firms:'شركات',reports:'بلاغات مفتوحة',episodes:'جلسات منتهية',bookings:'حجوزات'}
 const max=Math.max(1,...d.days.map(x=>x.total))
 panel+='<div class="metrics15">'+Object.entries(counts).map(([k,t])=>'<div><strong>'+d.stats[k]+'</strong>'+t+'</div>').join('')+'</div>'+block('<h3>النشاط خلال آخر 7 أيام</h3><p>المنشورات والتعليقات المتبقية وعدد المشاركين خلال فترات متتالية، كل منها 24 ساعة.</p>'+Array.from({length:7},(_,day)=>{
 const x=d.days.find(y=>y.day===day)||{total:0,participants:0}
 return '<div class="bar15"><small>'+(day?'قبل '+day+' يوم':'آخر 24 س')+'</small><progress aria-label="نشاط" max="'+max+'" value="'+x.total+'"></progress><span>'+x.total+' تفاعل · '+x.participants+' مشارك</span></div>'
 }).join(''))
 }
 if(admin)panel+=block('<h2>دعوة عضو</h2><p>امنح البريد نفسه صلاحية مشاهدة الموقع من إعدادات مشاركة الاستضافة أولًا. ثم أنشئ رابطًا وأرسله للمدعو بنفسك. لا يرسل ضامن بريدًا تلقائيًا.</p><form id="issue15">'+field('بريد حساب المدعو','email','type="email" maxlength="200" dir="ltr"')+selectBox('نوع العضوية','kind',['مستثمر','رائد أعمال'])+btn('إنشاء دعوة لمدة 7 أيام')+'</form><small>إنشاء دعوة جديدة للبريد نفسه يلغي السابقة غير المستخدمة.</small>')+
 block('<h2>الدعوات والصلاحيات</h2><p>المشرف يراجع البلاغات ويحذف المنشورات والتعليقات المخالفة. المراجع يدير شارات الحسابات. المحلل يرى الأرقام الإجمالية فقط. تظل إدارة العضوية للمالك.</p>'+ (d.members.map(m=>{
 const state=m.state==='pending'&&m.expires<=Date.now()?'expired':m.state
 return '<div class="entry15"><div><b>'+esc(m.alias||m.hint)+'</b><small>'+m.kind+' · '+({active:'فعّال',suspended:'معلّق',pending:'بانتظار القبول',cancelled:'ملغاة',expired:'منتهية'})[state]+' · '+m.id.slice(0,6)+' · '+dateText(m.joined||m.expires)+'</small></div>'+(state==='active'?'<select aria-label="صلاحية العضو" data-role15="'+m.id+'">'+Object.entries(roles15).filter(([k])=>k!=='owner').map(([k,t])=>'<option value="'+k+'" '+(m.role===k?'selected':'')+'>'+t+'</option>').join('')+'</select>'+b15('suspend','تعليق',m.id):state==='pending'?b15('cancel','إلغاء الدعوة',m.id):state==='suspended'?b15('resume','إعادة التفعيل',m.id):'')+'</div>'
 }).join('')||'<small>لم تُنشأ دعوات بعد.</small>'))
 if(me.role==='reviewer'||admin)panel+=block('<a href="#community/verify" class="green">مراجعة طلبات التوثيق ←</a>')
 if(d.flags)panel+=block('<h2>بلاغات المجتمع</h2>'+(d.flags.map(f=>{
 const account=['member','firm'].includes(f.kind)
 return '<article><small>'+dateText(f.at)+' · '+({member:'حساب',post:'منشور',comment:'تعليق',firm:'شركة'})[f.kind]+'</small><p>'+esc(f.snapshot)+'</p><b>سبب البلاغ</b><p>'+esc(f.reason)+'</p>'+(f.state==='open'?'<div class="row wrap">'+b15('close','إغلاق بلا إجراء',f.id)+(!account||admin?b15('remove',f.kind==='member'?'تعليق العضو':f.kind==='firm'?'حذف الشركة ومنشوراتها':'حذف المحتوى',f.id):'<small>الإجراء للمالك</small>')+'</div>':f.state==='closed'?'مغلق':'تم اتخاذ إجراء')+'</article>'
 }).join('')||'<p>لا توجد بلاغات حاليًا.</p>'))
 }
 body(panel+'</div>')
 if($('#prefs15'))form($('#prefs15'),async v=>{await op15('prefs',{messages:!!v.messages,comments:!!v.comments});flash('حُفظت إعدادات التواصل')})
 if($('#issue15'))form($('#issue15'),async v=>{
 const r=await op15('issue',v),link=location.origin+'/desk/#join/'+r.token
 pop('الدعوة جاهزة','<p>تظهر مرة واحدة. احتفظ بالرابط قبل الإغلاق. ينتهي في '+dateText(r.expires)+'</p><textarea dir="ltr" readonly id="link15">'+esc(link)+'</textarea>'+b15('copy','نسخ الرابط'))
 $('#link15').select()
 modal.querySelector('[data-beta=copy]').onclick=async e=>{try{await navigator.clipboard.writeText(link);e.target.textContent='تم النسخ'}catch{$('#link15').select()}}
 modal.addEventListener('close',()=>{if(n===serial)boot()},{once:true})
 })
 for(const s of document.querySelectorAll('[data-role15]'))s.onchange=async()=>{try{await op15('role',{id:s.dataset.role15,role:s.value});flash('حُدّثت الصلاحية')}catch(e){flash(e.message);s.value=d.members.find(m=>m.id===s.dataset.role15).role}}
 $('.beta15').onclick=async e=>{
 const el=e.target.closest('[data-beta]');if(!el)return
 const {beta:k,key:id}=el.dataset;el.disabled=true
 try{
 if(k==='testPush'){await op15('testPush');return flash('قبلت خدمة الإشعارات طلب الاختبار. تحقق من جهازك.')}
 if(k==='enable'||k==='disable')return await device15(k==='enable')
 if(!confirm('تأكيد إجراء «'+el.textContent+'»؟'))return
 if(k==='unblock')await op15(k,{target:id})
 else if(['remove','close'].includes(k))await op15('resolve',{id,remove:k==='remove'})
 else await op15(k,{id})
 boot()
 }catch(err){flash(err.message)}finally{el.disabled=false}
 }
}
async function device15(enable){
 const state=$('#pushState')
 if(!('serviceWorker' in navigator)||!window.PushManager||!window.Notification)throw Error('افتح الموقع في متصفح يدعم إشعارات الويب.')
 if(enable&&await Notification.requestPermission()!=='granted')throw Error('لم يُمنح إذن الإشعارات')
 state.textContent='جارٍ تحديث الجهاز…'
 try{
 await navigator.serviceWorker.register('/desk/push15.js')
 const worker=await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(()=>reject(Error('تعذّر تجهيز الجهاز')),10000))])
 let sub=await worker.pushManager.getSubscription()
 if(enable){
 if(!sub){
 const {key}=await op15('key')
 const raw=atob(key.replaceAll('-','+').replaceAll('_','/')+'='.repeat((4-key.length%4)%4))
 sub=await worker.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:Uint8Array.from(raw,c=>c.charCodeAt(0))})
 }
 await op15('subscribe',{endpoint:sub.endpoint})
 }else if(sub){await sub.unsubscribe();await op15('unsubscribe',{endpoint:sub.endpoint})}
 state.textContent=enable?'تم تسجيل هذا الجهاز.':'تم إيقاف التنبيهات لهذا الجهاز.'
 }catch(e){state.textContent='تعذّر إتمام تحديث الجهاز.';throw e}
}
