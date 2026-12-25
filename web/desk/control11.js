// One active direction per recipient. Only the sender and recipient receive it.
function cue11(d){
 const choices=d.people.filter(x=>x.handle!==d.me.handle&&x.seat!=='watch')
 if(!choices.length)return flash('انتظر انضمام متحدث إلى المنصة')
 if(d.s?.screen)return flash('أوقف مشاركة الشاشة أولًا')
 ask7('توجيه خاص','<label>المتحدث<select name="target">'+choices.map(x=>'<option value="'+esc(x.handle)+'">'+esc(x.alias)+' · '+seats6[x.seat]+'</option>').join('')+'</select></label><label>التوجيه<textarea name="text" required maxlength="160" placeholder="مثلاً، بقيت دقيقة. انتقل إلى طلب التمويل."></textarea></label><small>يستبدل التوجيه السابق لهذا المتحدث، وينتهي مع المرحلة. '+(d.demo?'في البروفة سترى معاينة فقط.':'لا يظهر في ملخص الجولة.')+'</small>','إرسال التوجيه',data=>run7(d,{action:'cue',...data}))
}
function hideCues11(s){
 if(desk7&&desk7.s===s){if(s.screen&&modal.open)modal.close();draw7(desk7)}
}
function render11(d,pending,offers){
 const {r,me:m}=d,mod=canRun7(r,m),panel=$('#console7')
 if(r.phase<8){
 let html=''
 if(mod&&pending.length)html+='<div class="next11"><div><small>التالي من '+pending.length+' · بانتظار موافقتك</small><b>'+esc(pending[0].name)+'</b></div>'+action7('publish:'+pending[0].id,'عرض التالي','solid7')+'</div>'
 if(!d.s?.screen){
 if(mod)html+=action7('cue',d.demo?'محاكاة توجيه خاص':'توجيه خاص للمتحدث')
 for(const c of r.cues||[]){
 const mine=c.to===m.handle
 html+='<div class="cue11" role="status"><b>'+(mine?'توجيه خاص لك':(d.demo?'معاينة · ':'إلى ')+esc(c.name))+'</b><p>'+esc(c.text)+'</p>'+(c.ack?'تم تأكيد الاستلام':mine?action7('ack:'+c.id,'استلمت'):(d.demo?'تجريبي · لم يُرسل لأحد':'بانتظار تأكيد الاستلام'))+'</div>'
 }
 }else html='<small>التوجيهات الخاصة مخفية أثناء مشاركة الشاشة.</small>'
 if(html)panel.querySelector('.command7').insertAdjacentHTML('beforeend','<div class="control11">'+html+'</div>')
 }
 if(d.demo)$('#skip11').hidden=r.phase!==1||r.items.length>0
 const holder=$('#onair7')
 let board=$('#board11')
 if(!board){board=document.createElement('section');board.id='board11';holder.after(board)}
 board.hidden=!offers.length
 if(!offers.length)return
 const live=offers.filter(x=>x.response!=='out'&&x.owner===x.sender)
 const ref=r.amount*100/r.share
 const list=[...live].sort((a,b)=>d.rank11==='amount'?b.amount-a.amount:d.rank11==='share'?a.share-b.share:b.amount/b.share-a.amount/a.share)
 const excluded=offers.filter(x=>!live.includes(x))
 const cash=n=>cash7(r,Math.round(n))
 board.innerHTML='<div class="row7"><h3>مقارنة العروض · '+live.length+'</h3><select aria-label="ترتيب العروض"><option value="value">أعلى تقييم</option><option value="amount">أكبر تمويل</option><option value="share">أقل حصة</option></select></div><p>تقييم المؤسس بعد التمويل <b>'+cash(ref)+'</b> · الهدف '+cash(r.amount)+'</p><div class="offers11">'+list.map(x=>{
 const val=x.amount*100/x.share,delta=(val/ref-1)*100
 const source=x.response?r.items.find(a=>a.id===x.parent):x
 return '<article><div class="row7"><b>'+esc(x.author)+'</b><small>'+x.source+' · #'+x.id+'</small></div><strong>'+cash(x.amount)+' مقابل '+x.share+'٪</strong><progress max="'+r.amount+'" value="'+Math.min(x.amount,r.amount)+'"></progress><small>'+(x.amount===r.amount?'يغطي الهدف':x.amount<r.amount?'متبقٍ '+cash(r.amount-x.amount):'فوق الهدف بـ '+cash(x.amount-r.amount))+'</small><div>قبل التمويل <b>'+cash(val-x.amount)+'</b></div><div>بعد التمويل <b>'+cash(val)+'</b></div><small>فرق التقييم عن طلب المؤسس <bdi>'+(delta>0?'+':'')+delta.toLocaleString('en',{maximumFractionDigits:1})+'%</bdi></small><p>'+esc(source?.text||x.text)+'</p>'+(x.response?'<p>'+esc(x.text)+'</p>':'')+((d.demo||founder7(d.people)===m)&&!r.decision&&alive7(r,Date.now()+d.offset)?r.phase===7?action7('choose:'+x.id,'اختيار للمتابعة','solid7'):r.phase===6&&!x.response&&!pending.some(p=>p.parent===x.id)?action7('counter:'+x.id,'عرض مقابل','solid7'):'':'')+'</article>'
 }).join('')+'</div>'+excluded.map(x=>'<div class="excluded11">'+esc(x.author)+' · '+(x.response==='out'?'انسحاب':'بانتظار ردّ المستثمر')+'</div>').join('')+'<small>كل عرض مستقل. الأرقام تقريبية ولا تعني التزامًا ماليًا.</small>'
 const sort=board.querySelector('select');sort.value=d.rank11||'value'
 sort.onchange=()=>{d.rank11=sort.value;draw7(d)}
 board.onclick=e=>{const op=e.target.closest('[data-round]');if(op)dispatch7(d,op.dataset.round).catch(err=>flash(err.message))}
}
function shortcut11(d){
 $('#show8 .bar7').insertAdjacentHTML('beforeend','<button id="skip11">جرّب التفاوض مباشرة</button><button id="skip12">جرّب عرضًا مشتركًا</button>')
 $('#skip12').onclick=()=>{
  $('#skip11').click()
  if(d.quick11&&d.r.phase===6&&!d.r.group){
   $('#joint12').scrollIntoView({block:'start'})
   edit12(d)
  }
 }
 $('#skip11').onclick=()=>{
 if(d.r.items.length||d.r.phase!==1)return flash('استخدم إعادة البدء لتجربة الاختصار من البداية')
 mode8(d,false);d.started8=true;d.quick11=true
 for(const phase of [4,5,6]){
 apply7(d.r,d.me,d.people,{action:'phase',phase},Date.now());seed7(d)
 for(const item of d.r.items.filter(x=>x.status==='pending'))apply7(d.r,d.me,d.people,{action:'publish',id:item.id},Date.now())
 }
 draw7(d);$('#sub8').textContent='اختر عرضًا من المقارنة ثم قدّم عرضًا مقابلًا. ستظهر النتيجة تلقائيًا في هذه البروفة.'
 $('#board11').scrollIntoView({block:'start'})
 }
}
// Coordinates for the consent-gated local compositor. Audio is mixed independently.
function frames11(s){
 const members=s.panel.members.filter(m=>m.seat!=='watch')
 const r=desk7?.s===s?desk7.r:null
 const scene=r?.scene||'auto'
 let list=scene==='jury'?members.filter(jury7):members
 let primary=scene==='auto'?list.find(m=>m.handle===r?.speaker):list.find(m=>m.seat===scene)
 if(!primary&&!['wide','jury'].includes(scene))primary=lead6(s)
 const boxes=new Map()
 if(primary){
 boxes.set(primary.handle,[32,64,1216,432])
 list=list.filter(m=>m!==primary)
 list.forEach((m,i)=>boxes.set(m.handle,[1016-i*246,550,232,126]))
 }else{
 const cols=list.length>4||scene==='jury'?3:2
 const rows=Math.ceil(list.length/cols)||1
 const width=Math.floor(1216/cols),height=Math.floor(580/rows)
 list.forEach((m,i)=>boxes.set(m.handle,[32+(i%cols)*width,64+Math.floor(i/cols)*height,width-8,height-8]))
 }
 return {boxes,members,primary}
}
async function quick11(d,cmd,role){
 if(!d.demo||!d.quick11||cmd.phase!==6)return run7(d,cmd,role)
 openSound10(d)
 const r=d.r
 if(r.items.length>118)throw Error('بلغت حدّ التفاوض. انتقل إلى القرار.')
 await run7(d,cmd,role)
 const proposal=r.items.at(-1)
 apply7(r,d.me,d.people,{action:'publish',id:proposal.id},Date.now())
 await simulated7(d,proposal)
 const reply=r.items.at(-1)
 await run7(d,{action:'publish',id:reply.id})
 $('#sub8').scrollIntoView({block:'center'})
}
