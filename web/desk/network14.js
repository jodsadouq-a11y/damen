const badge14=u=>u?.verified?'<span class="badge14" aria-label="ملف مراجع من إدارة المجتمع" title="مراجعة مجتمع ضامن فقط">✓</span>':''
const photo14=(data,id,slot,alt='')=>data.photos.some(x=>x.subject===id&&x.slot===slot)?'<img alt="" loading="lazy" class="'+slot+'14" src="/api/community?photo='+id+'&amp;slot='+slot+'">':slot==='avatar'?'<i>'+esc(alt.slice(0,1))+'</i>':'<div class="cover14 art14"></div>'
const company14=(data,f)=>'<a class="who13 logo14" href="#community/company/'+f.id+'">'+photo14(data,f.id,'avatar',f.title)+'<span><b>'+esc(f.title)+'</b><small>'+esc(f.sector)+' · '+esc(f.market)+'</small></span></a>'
const pictures14=(data,id)=>'<div class="pictures14">'+['avatar','cover'].map(s=>'<label>'+(s==='avatar'?'الصورة أو الشعار':'صورة الغلاف')+'<input aria-label="'+s+'" type="file" accept="image/jpeg,image/png,image/webp" data-img="'+s+'" data-sub="'+id+'"></label>'+(data.photos.some(x=>x.subject===id&&x.slot===s)?action13('erase',s==='avatar'?'حذف الصورة':'حذف الغلاف',id+':'+s):'')).join('')+'</div>'
const brand14=(data,id,info,controls=false)=>'<section class="identity14">'+photo14(data,id,'cover')+'<div class="bio14">'+info+(controls?pictures14(data,id):'')+'</div></section>'
async function image14(el){
 const f=el.files[0];if(!f)return
 if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>10*1024*1024)throw Error('اختر صورة JPG أو PNG أو WebP حتى 10 ميغابايت')
 const slot=el.dataset.img,avatar=slot==='avatar'
 const src=await createImageBitmap(f)
 try{
 const c=document.createElement('canvas'),ctx=c.getContext('2d')
 c.width=avatar?432:1440;c.height=avatar?432:480
 const scale=Math.max(c.width/src.width,c.height/src.height),w=src.width*scale,h=src.height*scale
 ctx.fillStyle='#f2f6f5';ctx.fillRect(0,0,c.width,c.height)
 ctx.drawImage(src,(c.width-w)/2,(c.height-h)/2,w,h)
 let data
 for(const quality of [.87,.73,.55,.35]){
 data=c.toDataURL('image/jpeg',quality).split(',')[1]
 if(data.length<=320000)break
 }
 if(data.length>320000)throw Error('اختر صورة أصغر')
 pop('معاينة الصورة','<img class="preview14" src="data:image/jpeg;base64,'+data+'"><p>تظهر الصورة مع ملفك لأعضاء الموقع. سيتم استبدال الصورة السابقة.</p>'+action13('confirmPhoto','حفظ الصورة','','solid13'))
 const save=modal.querySelector('[data-op13]')
 save.onclick=async()=>{save.disabled=true;try{await send13({op:'photo',subject:el.dataset.sub,slot,data});modal.close();boot()}catch(e){flash(e.message);save.disabled=false}}
 }finally{src.close();el.value=''}
}
function firmForm14(f={}){
 ask7(f.id?'تعديل الشركة':'صفحة شركة جديدة',field('اسم الشركة','title','maxlength="80" value="'+esc(f.title||'')+'"')+selectBox('السوق','market',Object.keys(coins),f.market||'فلسطين')+selectBox('القطاع','sector',categories13,f.sector)+'<label>عن الشركة<textarea name="bio" required maxlength="700">'+esc(f.bio||'')+'</textarea></label><label>الموقع الإلكتروني · اختياري<input type="url" name="website" placeholder="https://" dir="ltr" value="'+esc(f.website||'')+'"></label><small>تظهر لأعضاء المنصة مع اسم مدير الصفحة. أضف الشعار والغلاف من صفحة الشركة.</small>','حفظ الصفحة',async v=>{
 const res=await send13({...v,id:f.id,op:'firm'});go('community/company/'+res.firm)
 })
}
function review14(data,h,card){
 const r=data.review,state={approved:'ملف مراجع ✓',pending:'الطلب قيد المراجعة',rejected:'لم يُقبل الطلب',revoked:'سُحبت الشارة'}
 const site=u=>'<a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">زيارة المرجع ↗</a>'
 let out=card('<h2>توثيق حساب المجتمع</h2><p>تشير الشارة إلى مراجعة الإدارة لمرجع مهني علني. لا تثبت الهوية القانونية أو الملاءة المالية أو ترخيص الشركة.</p><p>تؤدي تغييرات الاسم أو الصفة أو النبذة أو السوق أو القطاع إلى إعادة تقديم الطلب.</p>'+(r?'<b>'+state[r.state]+'</b><p>'+esc(r.note)+'</p>'+site(r.evidence):'')+(!data.mine?.visible?link13('edit','فعّل ظهور ملفك أولًا'):me.admin?'<small>لا يمكنك اعتماد حسابك بنفسك. يلزم مراجع مستقل قبل توثيق حساب المالك.</small>':!['pending','approved'].includes(r?.state)?'<form id="verify14"><label>رابط مهني عام يذكر اسمك وصفتك<input name="url" required type="url" maxlength="400" dir="ltr" placeholder="https://"></label><small>لا ترسل وثائق هوية أو روابط خاصة.</small>'+btn('إرسال للمراجعة')+'</form>':''))
 if(me.admin||me.role==="reviewer")out+='<h2>مراجعات الإدارة</h2>'+(data.requests.map(x=>card(link13('member/'+x.handle,esc(data.people.find(u=>u.handle===x.handle)?.alias||'الملف'))+site(x.evidence)+'<p>'+state[x.state]+'</p>'+(x.handle===h?'مراجعة ذاتية غير متاحة':x.state==='pending'?'<div class="line13">'+action13('approved','اعتماد الملف',x.handle,'solid13')+action13('rejected','رفض مع السبب',x.handle)+'</div>':action13('revoked','سحب الشارة',x.handle)))).join('')||card('لا توجد طلبات نشطة.'))
 return out
}
function alerts14(rows){
 return (rows.some(x=>!x.seen)?action13('read','تحديد الكل كمقروء',rows[0].id):'')+(rows.map(x=>{
 const path={follow:'member/'+x.subject,mail:'mail/'+x.subject,review:'verify'}[x.kind]||'thread/'+x.subject
 const text={like:'أعجب بمنشورك',comment:'علّق على منشورك',follow:'بدأ بمتابعتك',post:'نشر تحديثًا',mail:'أرسل لك رسالة خاصة',review:'تغيّرت حالة التوثيق'}[x.kind]
 return '<a class="notice14 '+(x.seen?'':'new14')+'" href="#community/'+path+'"><span>'+esc(x.alias||'إدارة ضامن')+' · '+text+'</span><small>'+dateText(x.at)+'</small></a>'
 }).join('')||'<div class="empty13">لا توجد إشعارات بعد</div>')
}
function wire14(n,data,tab,reload){
 const root=$('#community13')
 root.querySelectorAll('[data-img]').forEach(el=>el.onchange=()=>image14(el).catch(e=>flash(e.message)))
 if($('#verify14'))form($('#verify14'),v=>reload({op:'verify',url:v.url}))
 if($('#reply14'))form($('#reply14'),v=>reload({op:'comment',post:+$('#reply14').dataset.post,body:v.body}))
 const counter=$('#count14')
 function paint(rows){
 data.alerts=rows
 const count=rows.filter(x=>!x.seen).length
 counter.textContent=count||'';counter.hidden=!count
 if($('#alerts14'))$('#alerts14').innerHTML=alerts14(rows)
 }
 paint(data.alerts)
 let pending=false
 if(data.mine)window.watch14=setInterval(async()=>{
 if(document.hidden||n!==serial||pending)return
 pending=true
 try{
 const {alerts}=await api('community?alerts=1')
 if(n!==serial)return
 if(alerts[0]?.id>(data.alerts[0]?.id||0)&&tab!=='alerts'){
 const labels={comment:'تعليق جديد',follow:'متابع جديد',mail:'رسالة خاصة جديدة',post:'منشور جديد',like:'إعجاب جديد',review:'تحديث حالة التوثيق'}
 flash(labels[alerts[0].kind]||'لديك إشعار جديد')
 }
 paint(alerts)
 }catch{}finally{pending=false}
 },3000)
 root.addEventListener('click',async e=>{
 const el=e.target.closest('[data-op13]');if(!el)return
 const op=el.dataset.op13,key=el.dataset.id
 try{
 if(op==='firm')firmForm14(data.firms.find(f=>f.id===key))
 if(op==='erase'&&confirm('حذف الصورة؟')){const [subject,slot]=key.split(':');await reload({op:'photo',subject,slot,remove:true})}
 if(op==='read')await reload({op,last:+key})
 if(op==='uncomment'&&confirm('حذف هذا التعليق؟'))await reload({op,id:+key})
 if(['approved','rejected','revoked'].includes(op)){
 const rev=data.requests.find(x=>x.handle===key)?.revision
 ask7('تأكيد قرار المراجعة','<label>سبب القرار الظاهر لصاحب الحساب<textarea name="note" maxlength="300" required></textarea></label>',el.textContent,v=>reload({op:'moderate',state:op,target:key,rev,note:v.note}))
 }
 }catch(err){flash(err.message)}
 })
}
