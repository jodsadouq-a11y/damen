const vote12={yes:'موافق مبدئيًا',no:'طلب تعديل',waiting:'بانتظار الرد'}
const btn12=(key,label)=>'<button type="button" data-joint="'+key+'">'+label+'</button>'
const actor12=d=>d.demo?team7[0]:d.me
const send12=(d,action,data={},actor=actor12(d))=>run7(d,{action,rev:d.r.group?.rev||0,...data},actor)
function recap12(r,g){
 return '<div class="stats12"><span>إجمالي التمويل<b>'+cash7(r,g.amount)+'</b></span><span>حصة المستثمرين<b>'+g.share+'٪</b></span><span>للمالكين الحاليين<b>'+g.retained+'٪</b></span><span>التقييم بعد التمويل<b>'+cash7(r,g.post)+'</b></span></div>'
}
function draft12(d){
 const r=d.r,g=r.group
 const lines=['ضامن | مسودة تفاهم تدريبية غير ملزمة',r.title,'النسخة '+g.rev+' · '+(r.decision?.joint?'اختيرت للمتابعة المبدئية':'قيد النقاش ولم تُعتمد للمتابعة'),'المؤسس · '+g.name,'العملة · '+r.currency,'',...g.parts.map(p=>p.name+' — '+p.amount+' مقابل '+p.share+'٪ — '+vote12[p.vote]),'','مجموع التمويل '+g.amount+' مقابل '+g.share+'٪','حصة المالكين الحاليين بعد الجولة '+g.retained+'٪','التقييم التقريبي قبل التمويل '+(g.post-g.amount)+' وبعده '+g.post,'يفترض الحساب إصدار حصص جديدة وإضافة التمويل للشركة.','','الشروط المقترحة',g.text,'','نقاط للمراجعة قبل أي اتفاق مستقل','التحقق من البيانات المالية وهوية الأطراف، حقوق التصويت والتوزيع، مراحل التمويل وآلية الانسحاب.','هذه محاكاة فقط. لا توقيع أو إيداع أو نقل ملكية.']
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['\ufeff'+lines.join('\n')],{type:'text/plain;charset=utf-8'}))
 a.download='Damen-Terms-v'+g.rev+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function edit12(d){
 const r=d.r,g=r.group,rev=g?.rev||0
 const rows=g?.parts||sources12(r).filter(x=>d.people.some(u=>u.handle===x.owner&&!canRun7(r,u)&&u!==founder7(d.people))).map(x=>({handle:x.owner,name:x.author,amount:x.amount,share:x.share}))
 const body=rows.map((x,i)=>{
 const seed=d.quick11&&!g&&i<2
 return '<fieldset class="part12"><label><input type="checkbox" '+(g?'checked disabled':i<2?'checked':'')+'> '+esc(x.name)+'</label><div class="cols"><label>المبلغ · '+r.currency+'<input type="number" min="1" max="1000000000" required value="'+(seed?180000:x.amount)+'"></label><label>الحصة ٪<input type="number" min="0.01" max="100" required step="0.01" value="'+(seed?[11,10][i]:x.share)+'"></label></div></fieldset>'
 }).join('')
 let chosen
 ask7(g?'تعديل شروط المجموعة':'تكوين عرض مشترك','<p>اختر من مستثمرين إلى خمسة. يطّلع المشاركون على جميع الحصص. كل تعديل يلغي الموافقات السابقة.</p>'+body+'<div id="calc12" aria-live="polite"></div><label>شروط المتابعة<textarea maxlength="420" required name="terms">'+esc(g?.text||'مراجعة المبيعات وتكلفة التشغيل قبل أي التزام.')+'</textarea></label>',g?'طرح نسخة جديدة':'فتح غرفة خاصة',async data=>{
 await send12(d,'jointEdit',{parts:chosen,text:data.terms,rev});$('#joint12').scrollIntoView({block:'start'})
 })
 const form=$('#rform')
 form.oninput=()=>{
 chosen=[]
 form.querySelectorAll('.part12').forEach((el,i)=>{
 const [check,a,b]=el.querySelectorAll('input')
 a.disabled=b.disabled=!check.checked
 if(check.checked)chosen.push({handle:rows[i].handle,amount:+a.value,share:+b.value})
 })
 try{
 required7(chosen.length>=2&&chosen.length<=5,'اختر من مستثمرين إلى خمسة')
 chosen.forEach(terms7)
 $('#calc12').innerHTML=recap12(r,totals12(chosen))
 }catch(e){$('#calc12').textContent=e.message}
 }
 form.oninput()
}
function render12(d){
 const {r,people}=d,g=r.group,actor=actor12(d),lead=founder7(people)
 let root=$('#joint12')
 if(!root){root=document.createElement('section');root.id='joint12';$('#onair7').after(root)}
 const enable=alive7(r,Date.now()+d.offset)&&!r.decision&&[6,7].includes(r.phase)
 const canOpen=actor===lead&&r.phase===6&&!r.decision&&sources12(r).length>=2
 root.hidden=!!d.s?.screen||(!g&&!canOpen)
 if(root.hidden){root.replaceChildren();return}
 const mine=g?.parts.find(p=>p.handle===actor.handle)
 const admin=g?.founder===actor.handle
 const all=g?.parts.every(p=>p.vote==='yes')
 const buttons=[]
 let html='<div class="row7"><h3>'+(g?'غرفة التفاوض الخاصة':'عرض مشترك')+'</h3><small>'+(d.demo?'بروفة فردية':'للأطراف فقط')+'</small></div>'
 if(!g){
 html+='<p>وزّع التمويل والحصص بين عدة مستثمرين من أصحاب العروض المنشورة.</p>'
 if(enable)buttons.push(btn12('edit','تكوين عرض مشترك'))
 }else{
 html+='<small>نسخة '+g.rev+' · اقترحها '+esc(g.by)+'</small>'+recap12(r,g)+'<div class="stack12">'+g.parts.map((p,i)=>'<span style="width:'+p.share+'%;background:var(--p'+i+')"></span>').join('')+'</div>'+g.parts.map((p,i)=>'<div class="line12" style="border-right-color:var(--p'+i+')"><b>'+esc(p.name)+'</b><span>'+cash7(r,p.amount)+' · '+p.share+'٪</span><small>'+vote12[p.vote]+'</small></div>').join('')+'<p>'+esc(g.text)+'</p>'
 if(d.demo)html+='<small>ردود المستثمرين محاكاة حسب المبلغ والحصة.</small>'
 if(enable){
 if(d.demo&&g.parts.some(p=>p.vote==='waiting'))buttons.push(btn12('simulate','محاكاة ردود المستثمرين'))
 if(mine)buttons.push(btn12('yes','أوافق على هذه النسخة'),btn12('no','أطلب تعديلًا'))
 if(r.phase===6)buttons.push(btn12('edit','تعديل الشروط'))
 if(admin)buttons.push(btn12('cancel','إغلاق الغرفة'))
 if(all&&admin)buttons.push(btn12('pick',r.phase===6?'الانتقال للقرار':'اختيار العرض المشترك'))
 if(all&&admin&&r.phase===6&&!canRun7(r,d.me))buttons.pop()
 if(all&&r.phase===6)html+='<p>اكتملت الموافقات. يفتح المشرف مرحلة القرار ليختار المؤسس.</p>'
 }
 buttons.push(btn12('draft','تنزيل مسودة التفاهم'))
 if(g.chat.length)html+='<div class="history12">'+g.chat.map(t=>'<p><b>'+esc(t.name)+' · '+t.rev+'</b> '+esc(t.text)+'</p>').join('')+'</div>'
 if(enable)buttons.push(btn12('chat','رسالة خاصة للمجموعة'))
 if(r.decision)html+='<p>'+(r.decision.joint?'اختير العرض للمتابعة المبدئية':'لم يُختَر العرض المشترك')+'</p>'
 }
 root.innerHTML=html+'<div class="bar7">'+buttons.join('')+'</div><small>محاكاة غير ملزمة · تُحذف الغرفة عند إنهاء البث.</small>'
 const log=root.querySelector('.history12');if(log)log.scrollTop=log.scrollHeight
 root.onclick=async e=>{
 const k=e.target.dataset.joint;if(!k)return
 try{
 if(k==='draft')return draft12(d)
 if(k==='edit')return edit12(d)
 if(k==='cancel'&&confirm('مسح الغرفة ومحادثتها وموافقاتها؟'))await send12(d,'jointCancel')
 if(k==='chat')ask7('رسالة لأعضاء العرض فقط','<textarea required maxlength="280" name="text"></textarea><small>تظهر آخر 30 رسالة للأطراف.</small>','إرسال',v=>send12(d,'jointChat',{text:v.text,rev:g.rev}))
 if(['yes','no'].includes(k))await send12(d,'jointVote',{vote:k,rev:g.rev})
 if(k==='simulate'&&d.demo){
 for(const p of g.parts){
 const u=people.find(x=>x.handle===p.handle),[max,min]=limits8[team7.indexOf(u)]
 const floor=Math.ceil(min*p.amount/max*4)/4
 const vote=p.amount<=max&&p.share>=floor?'yes':'no'
 await send12(d,'jointVote',{vote},u)
 const text=vote==='yes'?'أوافق مبدئيًا على مساهمتي مقابل '+p.share+'٪، بانتظار المراجعة.':p.amount>max?'سقف مشاركتي '+max.toLocaleString('en')+' شيكل.':'أطلب حصة لا تقل عن '+floor+'٪ مقابل هذا المبلغ.'
 await send12(d,'jointChat',{text},u)
 }
 }
 if(k==='pick'){
 if(r.phase===6)await run7(d,{action:'phase',phase:7})
 else if(confirm('اختيار هذه النسخة للمتابعة المبدئية؟ سينتهي التفاوض.'))await send12(d,'jointPick',{rev:g.rev})
 }
 }catch(err){flash(err.message)}
 }
}
