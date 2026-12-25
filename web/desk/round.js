let desk7=null
const team7=[['ليان منصور','founder'],['عمر النجار','i1'],['هالة سالم','i2'],['فيصل العتيبي','i3'],['رنا من الجمهور','watch'],['سامر من الجمهور','watch'],['مشرف الجلسة','host']].map(([alias,seat],i)=>({alias,seat,handle:'a'+i}))
const pitch7=[
 ['01 / المشكلة','نحو 60 مزارعًا في طولكرم يبيعون الزيت بالجملة. نريد تعبئة المحصول محليًا وربط كل عبوة بالمزرعة التي أنتجتها.'],
 ['02 / المبيعات','بعنا 12 ألف عبوة خلال عام بمتوسط 60 شيكلًا، وبلغت المبيعات 720 ألف شيكل. تكلفة العبوة المباشرة 39 شيكلًا.'],
 ['03 / طلب التمويل','نطلب 360 ألف شيكل مقابل 16٪. نخصّص 240 ألفًا لخط التعبئة و80 ألفًا للمخزون و40 ألفًا لتجربة التوزيع.']]
const lines7={
 2:[[1,'ما هامش الربح الإجمالي للعبوة؟','نبيعها بـ60 شيكلًا وتكلفتها 39. يبقى 21 شيكلًا قبل مصاريف التشغيل، أي 35٪.'],[2,'كيف تتعاملون مع تراجع محصول الزيتون؟','نتعاقد مع مزارع في مناطق متعددة، ولا نلتزم بتوريد كميات تتجاوز المتاح.'],[3,'كم متجرًا يشتري منكم بانتظام؟','لدينا 24 متجرًا، أعاد 18 منها الطلب خلال آخر ثلاثة أشهر.']],
 3:[[4,'هل أستطيع معرفة مصدر العبوة؟','نعم، يربط رمز الدفعة كل عبوة بالمزرعة وتاريخ العصر.'],[5,'هل لديكم خطة للبيع خارج فلسطين؟','نبدأ بالسوق المحلي. أي توسّع خارجي مشروط بقدرتنا على التوريد والتوزيع.']],
 4:[[1,'بشرط تشغيل خط التعبئة خلال ستة أشهر.',360000,25],[2,'أقترح تمويلًا جزئيًا مع فتح قنوات توزيع.',240000,15],[3,'أرغب في مراجعة عقود المتاجر قبل المتابعة.',360000,20]],
 5:[[4,'مشاركة صغيرة في جولة مشتركة.',30000,2],[5,'أقترح تمويل جزء من المخزون.',90000,6]]
}
const cash7=(r,n)=>money(n,r.currency)
const action7=(code,label,cls='')=>'<button type="button" class="rbtn '+cls+'" data-round="'+code+'">'+label+'</button>'
const list7=r=>r.items.filter(x=>x.status==='public')
const offers7=r=>list7(r).filter(x=>x.amount&&!x.next)
const remaining7=d=>Math.ceil((d.r.paused||Math.max(0,d.r.end-Date.now()-d.offset))/1000)
const panelRole7=m=>m.seat==='host'?'المضيف':seats6[m.seat]
function destroy7(){
 desk7?.rec10?.abort();stop8(desk7);desk7?.ac8?.close();clearInterval(desk7?.tick);desk7=null;document.body.classList.remove('rehearsal7','managed7')
}
function rehearsal7(){
 destroy7();document.body.classList.add('rehearsal7')
 const r=new7({title:'زيتونة طولكرم',currency:'ILS',amount:360000,share:16})
 const d=desk7={demo:true,r,people:team7,me:team7[6],offset:0,slide:0,replies:{}}
 apply7(r,d.me,d.people,{action:'phase',phase:1},Date.now())
 body('<div class="top7"><a href="#live">'+I('arrow-right')+' الاستوديو</a><span>بروفة خاصة · شخصيات وأرقام افتراضية</span>'+action7('reset','إعادة البدء')+'</div><div id="rhead"></div><div class="sim7"><div><div class="photos7">'+team7.slice(0,4).map((x,i)=>'<div id="shot'+i+'" class="shot7" style="background-image:url(/desk/actor'+i+'.webp)"><span>'+x.alias+'<small>'+(i?'عضو اللجنة':'مؤسِّسة المشروع')+'</small></span></div>').join('')+'</div><div id="onair7"></div><div class="notice">صوت اللجنة مولّد، وحركة الفم تقريبية. تبقى التسجيلات التي ترفقها على جهازك. لا يوجد بث للآخرين أو تحويل أموال. تُمسح البروفة عند مغادرة الصفحة.</div></div><div id="console7"></div></div>')
 apply7(r,d.me,d.people,{action:"pause"},Date.now());cast8(d);draw7(d);d.tick=setInterval(()=>tick7(d),400)
}
function seed7(d){
 const r=d.r
 for(const [i,text,a,b] of lines7[r.phase]||[]){
  if(r.items.some(x=>x.phase===r.phase&&x.sender===team7[i].handle))continue
  apply7(r,team7[i],team7,{action:'submit',phase:r.phase,text,amount:a,share:b},Date.now())
  if(r.phase<=3)d.replies[r.items.at(-1).id]=a
 }
}
function setupRound7(s){
 if(!s.handle)return
 const b=document.createElement('div');b.id='rhead'
 $('.broadcast').before(b)
 if(s.host)b.innerHTML='<div class="start7"><div><b>إدارة جولة المشروع</b><small>توقيت المراحل، إدارة المتحدثين ومراجعة المشاركات قبل عرضها</small></div>'+action7('begin','إعداد الجولة','solid7')+'</div>'
 b.onclick=()=>{if(!desk7)ask7('إعداد الجولة',field('اسم المشروع','title','maxlength="90" value="'+esc($('.stageArea h2').textContent)+'"')+selectBox('عملة المحاكاة','currency',['ILS','JOD','SAR','USD'])+inputs7()+notice+'<p>يُغلق الشات العام للمشاهدين عند البدء. تمر المشاركات عبر تبويب الجولة ويمكن للمضيف إعادة فتح الشات.</p>','بدء التحضير',async data=>{
 const out=await cmd6(s,'round7',{action:'init',...data});sync7(s,out.round,out.now)})}
}
function sync7(s,r,now){
 if(!s.handle||!r)return
 let d=desk7
 if(!d){
  d=desk7={s,r,people:s.panel.members,me:own6(s),offset:now-Date.now()}
  document.body.classList.add('managed7')
  const col=$('.chatArea')
  col.insertAdjacentHTML('beforebegin','<div class="rail7"><div class="tab7">'+action7('queue','الجولة','solid7')+action7('chat','الشات')+'</div><div id="console7"></div></div>')
  $('.rail7').append(col);col.hidden=true
  $('.tab7').onclick=e=>{if(!e.target.dataset.round)return;const active=e.target.dataset.round==='queue';col.hidden=active;$('#console7').hidden=!active;for(const b of $('.tab7').children)b.classList.toggle('solid7',b===e.target)}
  const q=$('#send option[value="question"]');if(q){q.disabled=true;$('#send').elements.kind.value='chat'}
  $('#stage6').after(Object.assign(document.createElement('div'),{id:'onair7'}))
  d.tick=setInterval(()=>tick7(d),400)
 }
 if(d.s!==s||r.version<d.r.version)return
 d.offset=now-Date.now();d.r=r;d.people=s.panel.members;d.me=own6(s)
 const key=JSON.stringify([r.version,d.people.map(x=>[x.handle,x.alias,x.seat])])
 if(d.key!==key){d.key=key;draw7(d)}
 tick7(d)
}
function tick7(d){
 if(!d||d!==desk7||!$('#rclock'))return
 const r=d.r,n=remaining7(d)
 $('#rclock').textContent=!r.end?'— : —':String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')
 $('#rclock').classList.toggle('late7',n<=20&&!!r.end)
 $('#rstatus').textContent=r.paused?'الوقت متوقف':r.end&&!n?'انتهى الوقت · بانتظار المشرف':r.end?'المرحلة مفتوحة':''
 if(d.expired!==undefined&&d.expired!==(n===0)){d.expired=n===0;draw7(d);return}
 if(!d.demo){
  const s=d.s,pass=(!r.phase||r.phase===8||d.me.seat==='host'||n>0&&!r.paused&&d.me.handle===r.speaker)
  const track=s.local6?.getAudioTracks()[0]
  if(track&&!pass&&track.enabled){track.enabled=false;myTools6(s)}
  const mic=$('[data-op="mic6"]')
  if(mic){
   mic.disabled=!pass
   mic.textContent=!pass?'بانتظار الكلمة':track?.enabled?'كتم صوتي':'فتح صوتي'
  }
  for(const m of d.people){
   const el=m.seat==='host'?$('#hostTile'):elem6(m.handle)?.parentElement
   el?.classList.toggle('talking7',n>0&&!r.paused&&m.handle===r.speaker)
  }
 }
}
function inputs7(a='',s=''){
 return '<div class="cols">'+field('المبلغ','amount','type="number" min="1" max="1000000000" value="'+a+'"')+field('الحصة ٪','share','type="number" min="0.01" max="100" step="0.01" value="'+s+'"')+'</div>'
}
function ask7(title,fields,ok,cb){
 pop(title,'<form id="rform">'+fields+'<small id="rerr" role="alert"></small>'+btn(ok)+'</form>')
 const el=$('#rform')
 el.onsubmit=async e=>{e.preventDefault();if(el.busy)return;el.busy=true;try{await cb(Object.fromEntries(new FormData(el)));if(el.isConnected)modal.close()}catch(err){$('#rerr').textContent=err.message}finally{el.busy=false}}
}
async function run7(d,b,who=d.me){
 if(d!==desk7)throw Error('انتهت الجلسة')
 if(d.demo){
  apply7(d.r,who,d.people,b,Date.now())
  if(b.action==='phase')seed7(d)
  draw7(d)
  const x=d.r.items.find(v=>v.id===b.id)
  if(b.action==='publish'||b.action==='focus')speakItem8(d,x)
  if(b.action==='answer')say8(d,0,x.reply||'تمت الإجابة','answer'+x.id)
  if(b.action==='phase')$('#sub8').textContent=guide7[d.r.phase]
 }else{
  const out=await cmd6(d.s,'round7',{version:d.r.version,...b})
  if(d===desk7)sync7(d.s,out.round,out.now)
 }
}
function card7(d,x,moderate=false){
 const r=d.r,mod=canRun7(r,d.me),isOpen=x.status==='public',old=r.items.find(a=>a.id===x.parent)
 let tools=''
 if(moderate&&mod)tools=(r.items.find(a=>a.status==='pending')===x?'<small class="first11">التالي</small>':action7('priority:'+x.id,'تقديم للأول'))+action7('publish:'+x.id,'عرض الآن','solid7')+action7('dismiss:'+x.id,'استبعاد')
 else if(!isOpen&&x.sender===d.me.handle)tools=action7('withdraw:'+x.id,'سحب')
 else if(isOpen){
 if(mod&&r.phase!==8)tools+=action7('focus:'+x.id,'إبراز')
 if(mod&&!x.amount&&!x.answered&&r.phase<8)tools+=action7('answer:'+x.id,'تسجيل الإجابة','solid7')
 if(x.amount&&!x.next&&!x.response&&r.phase===6&&!r.items.some(a=>a.parent===x.id&&a.status==='pending')){
 const own=founder7(d.people)===d.me||x.owner===d.me.handle
 if(d.demo||own&&x.sender!==d.me.handle)tools+=action7('counter:'+x.id,d.demo&&x.sender===team7[0].handle?'استلام ردّ المستثمر':'عرض مقابل','solid7')
 if(!d.demo&&x.owner===d.me.handle&&x.sender!==d.me.handle)tools+=action7('interested:'+x.id,'اهتمام مبدئي')+action7('out:'+x.id,'انسحاب')
 }
 if(x.amount&&!x.next&&x.sender===x.owner&&x.response!=='out'&&r.phase===7&&!r.decision&&(d.demo||founder7(d.people)===d.me))tools+=action7('choose:'+x.id,'اختيار للمتابعة','solid7')
 }
 return '<article class="item7 '+(r.focus===x.id?'highlight7':'')+'"><div class="meta7"><b>'+esc(x.name)+'</b><span>'+x.source+' · #'+x.id+'</span></div>'+
 (old?'<small>ردّ على #'+old.id+' · '+cash7(r,old.amount)+' مقابل '+old.share+'%</small>':'')+
 (x.amount?'<strong>'+cash7(r,x.amount)+' مقابل '+x.share+'%</strong><small>تقييم ضمني بعد التمويل · '+cash7(r,Math.round(x.amount*100/x.share))+'</small>':'')+
 (x.response?'<span class="status7">'+(x.response==='out'?'انسحاب':'اهتمام مبدئي')+'</span>':'')+'<p>'+esc(x.text)+'</p>'+(x.answered?'<div class="reply7">تمت الإجابة '+esc(x.reply||'')+'</div>':'')+(x.next?'<small>تحديث في العرض #'+x.next+'</small>':'')+
 (tools?'<div class="bar7">'+tools+'</div>':'')+'</article>'
}
function decision7(r){
 if(r.decision.joint)return '<div class="item7 highlight7"><b>متابعة العرض المشترك</b><p>'+esc(r.decision.reason)+'</p><small>محاكاة غير ملزمة</small></div>'
 const x=r.items.find(x=>x.id===r.decision.id)
 return '<div class="item7 highlight7"><b>'+(x?'متابعة مبدئية مع '+esc(x.author):'دون اتفاق')+'</b>'+(x?'<strong>'+cash7(r,x.amount)+' مقابل '+x.share+'%</strong>':'')+'<p>'+esc(r.decision.reason)+'</p><small>قرار تجريبي غير ملزم</small></div>'
}
function draw7(d){
 if(d!==desk7)return
 const r=d.r,m=d.me,p=r.phase,mod=canRun7(r,m),lead=founder7(d.people),speaker=d.people.find(x=>x.handle===r.speaker)
 const pending=r.items.filter(x=>x.status==='pending'),shown=list7(r),cur=shown.find(x=>x.id===r.focus),active=alive7(r,Date.now()+d.offset)
 d.expired=remaining7(d)===0
 const next=p<8?action7('next',p===7?'إظهار الملخص':'التالي · '+phases7[p+1],'solid7'):''
 $('#rhead').innerHTML='<div class="head7"><div class="row7"><div><small>جولة تدريبية · غير ملزمة</small><h2>'+esc(r.title)+'</h2></div><div><small>طلب المؤسس</small><b>'+cash7(r,r.amount)+' مقابل '+r.share+'%</b></div><div><b id="rclock" dir="ltr"></b><small id="rstatus"></small></div></div><div class="steps7">'+phases7.slice(1).map((x,i)=>'<button '+(!mod||p===8?'disabled':'')+' data-round="jump:'+(i+1)+'" class="'+(i+1===p?'now7':i+1<p?'done7':'')+'">'+(i+1)+' · '+x+'</button>').join('')+'</div></div>'
 let controls=''
 if(mod&&p<8){
 controls='<div class="bar7">'+(p?action7('pause',r.paused?'متابعة':'إيقاف مؤقت')+action7('more','+ دقيقة')+action7('duration','ضبط المدة'):'')+next+'</div>'
 if(!d.demo)controls+='<div class="bar7">'+action7('floor','تحديد المتحدث')+(m.seat==='host'?action7('delegate',r.mod?'تغيير المشرف':'تعيين مشرف'):'')+'</div>'
 }
 const admin=d.people.find(x=>x.handle===r.mod&&x.seat==='watch')||d.people.find(x=>x.seat==='host')
 let rail='<section class="command7"><small>'+(mod?'لوحة المشرف':'المشرف · '+esc(admin?.alias||'المضيف'))+'</small><h3>'+phases7[p]+'</h3><p>'+guide7[p]+'</p>'+controls+'</section>'
 if(p===8)rail+='<div class="item7">الأسئلة المجابة '+shown.filter(x=>x.answered).length+' · العروض '+shown.filter(x=>x.amount&&!x.parent).length+' · الردود '+shown.filter(x=>x.parent).length+'</div>'+action7('download','تنزيل ملخص الجولة','solid7')
 if(!d.demo&&!mod&&active&&((jury7(m)&&[2,4].includes(p))||(['watch','floor'].includes(m.seat)&&[3,5].includes(p))))rail+=action7('submit',p<4?'إرسال سؤال للمراجعة':'اقتراح عرض تجريبي','solid7')
 if(p===7&&!r.decision&&(d.demo||m===lead))rail+=action7('choose:0','إنهاء دون اتفاق')
 if(pending.length)rail+='<h4>'+(mod?'بانتظار المراجعة':'مشاركتك قيد المراجعة')+' · '+pending.length+'</h4>'+pending.map(x=>card7(d,x,true)).join('')
 if(!mod&&r.items.some(x=>x.sender===m.handle&&x.status==='dismissed'))rail+='<small>استبعد المشرف إحدى مشاركاتك.</small>'
 if(r.decision)rail+=decision7(r)
 const latest=offers7(r)
 if(latest.length)rail+='<h4>أحدث العروض · '+latest.length+'</h4>'+latest.map(x=>card7(d,x)).join('')
 const questions=shown.filter(x=>!x.amount)
 if(questions.length)rail+='<h4>الأسئلة المنشورة</h4>'+questions.sort((a,b)=>Number(a.answered)-Number(b.answered)).map(x=>card7(d,x)).join('')
 if(shown.some(x=>x.next))rail+='<details><summary>الإصدارات السابقة</summary>'+shown.filter(x=>x.next).map(x=>card7(d,x)).join('')+'</details>'
 $('#console7').innerHTML=rail
 render11(d,pending,latest);render12(d)
 const mic=speaker?esc(speaker.alias):'المشرف'
 let focus='<div class="cue7"><small>'+phases7[p]+' · الكلمة الآن لـ '+mic+'</small>'
 if(r.decision)focus+=decision7(r)
 else if(cur)focus+='<h3>'+esc(cur.name)+'</h3><p>'+(cur.amount?cash7(r,cur.amount)+' مقابل '+cur.share+'% · ':'')+esc(cur.text)+'</p>'+(mod&&!cur.amount&&!cur.answered?'<div class="bar7">'+action7('reply','الكلمة للمؤسس')+action7('answer:'+cur.id,'تسجيل الإجابة')+'</div>':'')
 else if(d.demo&&p===1)focus+='<h3>'+pitch7[d.slide][0]+'</h3><p>'+pitch7[d.slide][1]+'</p><div class="bar7">'+pitch7.map((x,i)=>action7('slide:'+i,'بطاقة '+(i+1),i===d.slide?'solid7':'')).join('')+'</div>'
 else focus+='<p>'+guide7[p]+'</p>'
 $('#onair7').innerHTML=focus+'</div>';desk10(d)
 const tab=$('.steps7 .now7');if(tab&&tab.parentElement.scrollWidth>tab.parentElement.clientWidth)tab.parentElement.scrollLeft=tab.offsetLeft-tab.parentElement.offsetLeft-tab.parentElement.clientWidth/2+tab.clientWidth/2
 if(d.demo)team7.slice(0,4).forEach((u,i)=>$('#shot'+i).classList.toggle('speaking7',speaker===u))
 for(const k of ['#rhead','#console7','#onair7'])$(k).onclick=e=>{const el=e.target.closest('[data-round]');if(el)dispatch7(d,el.dataset.round).catch(err=>flash(err.message))}
 tick7(d)
}
const limits8=[[0,0],[360000,21],[240000,13],[360000,18],[30000,1.75],[90000,5]]
function simulated7(d,x){
 const thresholds=limits8
 const actor=d.people.find(u=>u.handle===x.owner)
 const [max,min]=thresholds[team7.indexOf(actor)]
 const floor=Math.ceil(min*x.amount/max*4)/4
 const attempts=d.r.items.filter(i=>i.status==='public'&&i.owner===x.owner&&i.sender===actor.handle&&i.parent).length
 let amount=x.amount,share=x.share,note,state
 if(amount<=max&&share>=floor){
 state='interested';note='النسبة مناسبة مبدئيًا. أود مراجعة التكاليف والأرقام مع الفريق قبل أي التزام.'
 }else if(amount>max*1.4||share<floor*.55||attempts>=1){
 state='out';note='لا أستطيع التوفيق بين المبلغ والحصة المطلوبة. أنسحب من هذه الجولة.'
 }else{
 amount=Math.min(max,x.amount);share=Math.ceil(amount/max*min*4)/4
 note='هذا الحد الذي أستطيع مناقشته، بشرط الاطلاع على الإيرادات الفعلية.'
 }
 return run7(d,{action:'submit',phase:6,id:x.id,amount,share,text:note,response:state},actor)
}

async function dispatch7(d,cmd){
 const [a,v]=cmd.split(':'),id=+v,r=d.r,x=r.items.find(y=>y.id===id),lead=founder7(d.people)
 const note=(label,value='')=>'<label>'+label+'<textarea name="text" required maxlength="320">'+esc(value)+'</textarea></label>'
 if(d.demo){mode8(d,false);if(!['pause','reset'].includes(a)&&r.paused&&!d.started8)apply7(r,d.me,d.people,{action:'pause'},Date.now());d.started8=true}
 if(a==='priority'||a==='ack')return run7(d,{action:a,id})
 if(a==='cue')return cue11(d)
 if(a==='slide'){d.slide=id;draw7(d);say8(d,0,pitch7[id][1],'pitch'+id);return}
 if(a==='reset'){if(confirm('إعادة البروفة ومسح قراراتها؟'))rehearsal7();return}
 if(a==='begin')return
 if(a==='duration')return ask7('توقيت المرحلة',field('المدة الجديدة بالثواني','seconds','type="number" min="15" max="3600" value="'+length7[r.phase]+'"'),'إعادة تشغيل المؤقّت',data=>run7(d,{action:'duration',seconds:+data.seconds}))
 if(a==='next'||a==='jump'){
 const phase=a==='next'?r.phase+1:id
 if(phase===r.phase)return
 if(a==='jump'&&phase!==r.phase+1&&!confirm('انتقال مباشر إلى '+phases7[phase]+'؟'))return
 return run7(d,{action:'phase',phase})
 }
 if(a==='reply')return run7(d,{action:'floor',target:lead?.handle||''})
 if(['delegate','floor'].includes(a)){
 const delegate=a==='delegate'
 const candidates=d.people.filter(x=>delegate?x.seat==='watch':x.seat!=='watch')
 return ask7(delegate?'إشراف الجولة':'لمن الكلمة؟','<label>حساب حاضر<select name="target"><option value="">المضيف</option>'+candidates.map(u=>'<option value="'+u.handle+'">'+esc(u.alias)+' · '+panelRole7(u)+'</option>').join('')+'</select></label><p>'+(delegate?'يمكن للمشرف إدارة التوقيت ونشر المشاركات. تبقى إدارة المقاعد والتسجيل للمضيف.':'امنح المشاهد مقعد مداخلة أولًا إذا أراد الحديث بالصوت. لا يُفتح أي ميكروفون تلقائيًا.')+'</p>','تأكيد',data=>run7(d,{action:a,target:data.target}))
 }
 if(a==='interested'||a==='out')return ask7(a==='out'?'انسحاب من العرض':'تأكيد الاهتمام المبدئي',note('رسالة للمؤسس')+'<small>يظهر الرد بعد موافقة المشرف ولا يُنشئ أي التزام.</small>','إرسال الرد',data=>run7(d,{action:'submit',id,phase:6,response:a,text:data.text}))
 if(a==='answer')return ask7('توثيق إجابة المؤسس',(x.response?'<span class="status7">'+(x.response==='out'?'انسحاب':'اهتمام مبدئي')+'</span>':'')+'<p>'+esc(x.text)+'</p>'+note('ملخص الإجابة',d.replies?.[id]||''),'حفظ الإجابة',data=>run7(d,{action:'answer',id,text:data.text}))
 if(a==='counter'&&d.demo&&x.sender===team7[0].handle)return simulated7(d,x)
 if(a==='submit'||a==='counter'){
 const role=d.demo?(x.sender===lead.handle?d.people.find(u=>u.handle===x.owner):lead):d.me
 const offer=r.phase>=4,phase=r.phase
 return ask7((offer?'تصوّر غير ملزم':'سؤال')+' · '+esc(role.alias),(x?'<p>رد على '+esc(x.name)+' · '+cash7(r,x.amount)+' مقابل '+x.share+'%</p>':'')+(offer?inputs7(x?.amount||'',x?.share||''):'')+note(offer?'الشروط المقترحة':'السؤال',d.demo?'متابعة مشروطة بمراجعة خطة التوزيع.':'')+(d.quick11&&phase===6?'<small>بروفة خاصة بالشيكل · ينشر المحاكي رد الطرفين فورًا دون تحويل أموال.</small>':'<small>ستظهر المشاركة للجميع بعد مراجعتها. عملة الجولة '+r.currency+'. لا التزام أو تحويل مالي.</small>'),d.quick11&&phase===6?'تجربة العرض وتلقّي الرد':'إرسال للمشرف',data=>quick11(d,{action:'submit',id:id||0,phase,...data},role))
 }
 if(a==='choose')return ask7('قرار المؤسس', '<p>'+(x?'متابعة مع '+esc(x.author)+' · '+cash7(r,x.amount)+' مقابل '+x.share+'%':'إنهاء الجولة دون اتفاق')+'</p>'+note('السبب أو شروط المتابعة',d.demo?(x?'مراجعة العقود وتكلفة التوسع قبل أي اتفاق.':'لم تتوافق الحصص مع خطة الفريق.'):'')+'<small>قرار نهائي لهذه المحاكاة، لا ينشئ التزامًا.</small>','تسجيل القرار',data=>run7(d,{action:'decision',id,text:data.text},lead))
 if(a==='download'){
 const content=['ضامن · ملخص محاكاة غير ملزمة',r.title,r.amount+' '+r.currency+' / '+r.share+'%',...list7(r).map(i=>'#'+i.id+' '+i.name+' · '+i.source+' '+(i.amount?i.amount+' '+r.currency+' / '+i.share+'%':'')+(i.parent?' رد على #'+i.parent:'')+' · '+i.text+(i.reply?' — '+i.reply:'')),r.decision.joint?'متابعة عرض مشترك':r.decision.id?'متابعة العرض #'+r.decision.id:'دون اتفاق',r.decision.reason].join('\n\n')
 const el=document.createElement('a');el.href=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));el.download='Damen-round.txt';el.click();setTimeout(()=>URL.revokeObjectURL(el.href),3500);return
 }
 return run7(d,{action:a,id:id||0})
}
