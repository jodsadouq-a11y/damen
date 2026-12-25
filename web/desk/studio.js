let calendar=[],listTick,countTick,serverOffset=0,levelHandle,ctx5,studioToken=0,tab5='scheduled'
const tz5=Intl.DateTimeFormat().resolvedOptions().timeZone
const mins5=n=>n===1?'دقيقة واحدة':n===2?'دقيقتان':n+' '+(n>=3&&n<=10?'دقائق':'دقيقة')
const labelDate=t=>new Intl.DateTimeFormat(T('ar','en-GB'),{weekday:'long',day:'numeric',month:'long',hour:'numeric',minute:'2-digit'}).format(t)
const clock5=t=>[Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(v=>String(v).padStart(2,'0')).join(':')
const mode5=x=>x.mode==='camera'?T('فيديو وصوت','Video and audio'):T('نقاش نصي','Text chat')
const link5=id=>location.origin+'/desk/#live/'+id
const button5=(id,t,style='outline')=>'<button type="button" class="'+style+'" id="'+id+'">'+t+'</button>'
const act5=(id,fn)=>{const b=$('#'+id);if(b)b.onclick=async()=>{b.disabled=true;try{await fn()}catch(e){flash(e.message)}finally{b.disabled=false}}}
function clearStudio(){
 clearInterval(listTick);clearInterval(countTick);stopLevel();studioToken++
}
function stopLevel(){cancelAnimationFrame(levelHandle);if(ctx5){ctx5.close().catch(()=>{});ctx5=null}}
async function calendarData(){
 const r=await api('calendar')
 serverOffset=r.now-Date.now()
 calendar=r.items
 return r.items
}
function scheduleEntry(r){
 return '<button class="entry5" data-session="'+r.id+'"><span class="date5">'+(r.state==='live'?I('circle-play'):new Date(r.planned).getDate()+'<small>'+new Intl.DateTimeFormat(T('ar','en-GB'),{month:'short'}).format(r.planned)+'</small>')+'</span><span class="entryInfo"><strong>'+esc(r.title)+'</strong>'+sponsor18(r)+'<small>'+labelDate(r.planned)+' · '+mode5(r)+' · '+mins5(r.minutes)+'</small></span><span class="pill">'+(r.state==='live'?T('مباشر الآن','Live now'):r.state==='ended'?'الملخص':r.registered?'مسجّل':r.mine?r.booked+' مسجل':'الانتظار')+'</span>'+I('arrow-left')+'</button>'
}
async function livePage(){
 clearStudio();endPreview();const own=studioToken
 body('<div class="studioTop"><small>ضامن &nbsp; / &nbsp; البث المباشر</small><h1>Damen Pitch Arena</h1><p>اعرض مشروعك على لجنة المستثمرين، ونظّم المداخلات والتفاوض الخاص.</p>'+(me.admin?'<div class="row wrap">'+button5('instant',I('circle-play')+'بث الآن','light')+button5('schedule',I('clock-3')+'جدولة جلسة','ghost')+'</div>':'')+'</div><a class="try7" href="#rehearsal"><span><b>شغّل الشخصيات الافتراضية</b><small>بروفة فردية مع مؤسّسة وثلاثة مستثمرين وجمهور افتراضي</small></span><strong>ابدأ البروفة ←</strong></a><details class="how6"><summary>كيف أنضم إلى المنصّة أو أقدّم عرضي؟</summary><p>ادخل جلسة الفيديو بحساب مخوّل، ثم اختر تقديم المشروع أو الانضمام للجنة أو طلب مداخلة. بعد قبول طلبك، شغّل الصوت أو الكاميرا بنفسك. يستطيع المؤسس مشاركة نافذة العرض والتحكم ببطاقات المضيف.</p><p>لا تُظهر بيانات حساسة عند مشاركة الشاشة. للتفاوض استخدم الرسائل الخاصة بعد قبول الدعوة، واكتم الميكروفون العام. لا تتيح هذه الجلسة دفع الأموال أو إبرام صفقات ملزمة.</p></details><div id="up5"></div><div class="studioTabs"><button id="coming">المواعيد</button>'+(me.admin?'<button id="history">الجلسات السابقة</button>':'')+'<button id="refresh5">'+T('تحديث','Refresh')+'</button></div><p class="quiet">التوقيت المحلي لجهازك · <bdi>'+esc(tz5)+'</bdi></p><div id="sessionList" class="stack">جارٍ تحميل الجلسات…</div>')
 $('#body').insertAdjacentHTML('beforeend','<a class="try7" href="#community/archive">أرشيف حلقات المجتمع وملخصاتها ←</a>')
 const paint=()=>{
 if(own!==studioToken||session)return
 const list=calendar.filter(r=>r.state===tab5).sort((a,b)=>tab5==='ended'?b.ended-a.ended:a.planned-b.planned)
 $('#up5').innerHTML=calendar.filter(r=>r.state==='live').map(scheduleEntry).join('')
 $('#sessionList').innerHTML=list.map(scheduleEntry).join('')||'<div class="empty5">'+I('clock-3')+'<div><b>'+(tab5==='scheduled'?'لا توجد جلسات مجدولة':'لا توجد جلسات سابقة')+'</b><p>'+(tab5==='scheduled'?'ستظهر هنا مواعيد العروض وروابط غرف الانتظار.':'تظهر ملخصات آخر 90 يومًا بعد انتهاء الجلسات.')+'</p></div></div>'
 $('#coming').classList.toggle('current',tab5==='scheduled');$('#history')?.classList.toggle('current',tab5==='ended')
 document.querySelectorAll('[data-session]').forEach(b=>b.onclick=()=>go('live/'+b.dataset.session))
 }
 const refresh=async()=>{try{await calendarData();paint()}catch(e){if(own===studioToken)flash(e.message)}}
 act5('instant',()=>setup5(false));act5('schedule',()=>setup5(true))
 act5('coming',()=>{tab5='scheduled';paint()});act5('history',()=>{tab5='ended';paint()})
 act5('refresh5',refresh);listTick=setInterval(refresh,15000);await refresh()
}
async function copy5(id){
 const url=link5(id)
 try{await navigator.clipboard.writeText(url);flash('نُسخ الرابط. الدخول للمخوّلين فقط')}catch{pop('رابط الجلسة','<input class="wide" readonly dir="ltr" value="'+esc(url)+'" onclick="this.select()">')}
}
function ics5(r){
 const date=t=>new Date(t).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'')
 const text=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Damen//Studio//AR','BEGIN:VEVENT','UID:'+r.id+'@damen','DTSTAMP:'+date(Date.now()),'DTSTART:'+date(r.planned),'DTEND:'+date(r.planned+r.minutes*60000),'SUMMARY:'+r.title.replace(/[\r\n,;\\]/g,' '),'URL:'+link5(r.id),'DESCRIPTION:'+link5(r.id),'BEGIN:VALARM','TRIGGER:-PT10M','ACTION:DISPLAY','DESCRIPTION:Damen','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/calendar;charset=utf-8'}));a.download='Damen-'+r.id.slice(0,6)+'.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
}
const back5='<a class="back green" href="#live">'+I('arrow-right')+'جميع الجلسات</a>'
async function lobby5(id){
 clearStudio();const own=studioToken
 let prev=''
 const update=async()=>{
 const r=(await calendarData()).find(x=>x.id===id)
 if(studioToken!==own||session)return
 if(!r){clearStudio();body(back5+block('الجلسة انتهت أو لم تعد متاحة.'));return}
 const key=JSON.stringify(r);if(prev===key)return;prev=key
 const live=r.state==='live',ended=r.state==='ended'
 body(back5+'<div class="studioTop"><small>'+(live?T('مباشر الآن','Live now'):ended?'ملخص الجلسة':'غرفة الانتظار')+'</small><h1>'+esc(r.title)+'</h1><p>'+mode5(r)+' · '+mins5(r.minutes)+'</p>'+(ended?'':'<b id="count5" dir="ltr"></b>')+'</div>'+
 (ended?'<div class="stack">'+block('<h3>'+labelDate(r.started)+'</h3><p>المدة التقريبية · '+mins5(Math.ceil((r.ended-r.started)/60000))+'</p><div class="counters">'+stat(r.viewers,'حسابات حضرت')+stat(r.messages,'رسائل')+stat(r.answered+' من '+r.questions,'الأسئلة المجابة')+'</div><p>يبقى الملخص العددي على المنصّة. تُحفظ التسجيلات المأذونة على جهاز المضيف فقط.</p>')+'</div>':
 '<div class="stack">'+block('<div class="between"><h3>'+labelDate(r.planned)+'</h3><span class="pill">'+r.booked+' مسجل</span></div><p>'+esc(tz5)+' · الوصول لمستخدمي الموقع المخوّلين فقط.</p><p>'+(live?(r.mine?'استئناف البث ينقل التحكم إلى هذه النافذة.':'لا يتطلب الدخول تشغيل كاميرتك.'):'يبدأ البث عندما يفتحه المضيف. تتحدّث هذه الصفحة تلقائيًا.')+'</p><div class="row wrap stack">'+(r.mine?button5('open5',live?'استئناف الجلسة':'تجهيز البث','primary'):live?button5('open5','دخول الجلسة','primary'):button5('reserve',r.registered?'إلغاء تسجيلي':'تسجيل الحضور','primary'))+button5('copy5','نسخ الرابط')+(!live?button5('cal5',T('إضافة للتقويم','Add to calendar')):'')+'</div>')+(r.mine&&!live?'<div class="row wrap">'+button5('edit5','تعديل الموعد')+button5('cancel5','إلغاء الجلسة')+'</div>':'')+
 '<div class="notice">لا يرسل حجز المكان إشعارات خارجية. قد يكشف الفيديو عنوان الشبكة للمشاركين ويستخدم Google STUN أو Cloudflare TURN عند تفعيلها. يحتاج التسجيل المحلي إلى موافقة جميع الحاضرين.</div></div>'))
 clearInterval(countTick)
 if(ended){clearInterval(listTick);return}
 function tick(){const t=Math.max(0,Math.ceil((r.planned-Date.now()-serverOffset)/1000));$('#count5').textContent=live?'':t?clock5(t):'بانتظار المضيف'}
 tick();countTick=setInterval(tick,1000)
 act5('open5',()=>r.mine?setup5(false,r):join(r.id,r.title))
 act5('edit5',()=>setup5(true,r))
 act5('reserve',async()=>{await api('booking',{room:id,reserve:!r.registered});await update()})
 act5('copy5',()=>copy5(id));act5('cal5',()=>ics5(r))
 act5('cancel5',async()=>{if(confirm('إلغاء الموعد لجميع المسجّلين؟')){await api('cancel',{room:id});go('live')}})
 }
 listTick=setInterval(()=>update().catch(()=>{}),6000);await update()
}
function soundMeter(stream){
 stopLevel()
 try{
 const ac=ctx5=new AudioContext(),a=ac.createAnalyser();a.fftSize=256
 ac.createMediaStreamSource(stream).connect(a);const data=new Uint8Array(a.fftSize)
 const frame=()=>{if(!$('#volume5')||ac!==ctx5)return;a.getByteTimeDomainData(data);const peak=Math.max(...data.map(x=>Math.abs(x-128)));$('#volume5').value=Math.min(100,peak*3);levelHandle=requestAnimationFrame(frame)}
 frame()
 }catch{$('#volumeLabel').textContent='مقياس الصوت غير متاح في هذا المتصفح'}
}
const facing5=()=>$('#facing5')?.value||'user'
function setup5(schedule,r=null){
 clearStudio();endPreview()
 const resume=r?.state==='live',start=new Date(r?.planned||Date.now()+3600000)
 const defaultTime=new Date(start.getTime()-start.getTimezoneOffset()*60000).toISOString().slice(0,16)
 body(back5+'<div class="stack">'+block('<h2>'+(resume?'العودة إلى البث':schedule?'جدولة جلسة':'تجهيز البث')+'</h2><form id="start">'+field('عنوان الجلسة','title','maxlength="90" minlength="3" placeholder="مثال، عرض خطة توسّع المشروع" value="'+esc(r?.title||'')+'" '+(resume?'readonly':''))+(schedule?field('موعد الجلسة · '+esc(tz5),'date','type="datetime-local" value="'+defaultTime+'"'):'')+
 '<div class="cols"><label>نوع الجلسة<select name="mode" '+(resume?'disabled':'')+'><option value="camera">منصّة العرض · فيديو وصوت</option><option value="text">'+T('نقاش نصي','Text chat')+'</option></select></label><label>مدة العرض<select name="duration" '+(resume?'disabled':'')+'>'+[3,5,10,15,30,45,60].map(x=>'<option value="'+x+'" '+(x===(r?.minutes||5)?'selected':'')+'>'+mins5(x)+'</option>').join('')+'</select></label></div>'+
 (!resume?'<details><summary>بطاقات العرض</summary><p>اكتب كل بطاقة في سطر منفصل. حتى 6 بطاقات.</p><textarea name="cards" class="wide" placeholder="المشكلة والحل&#10;الإيرادات&#10;خطة النمو">'+esc(JSON.parse(r?.deck||'[]').join('\n'))+'</textarea></details>':'')+
 (!schedule?'<div id="check5" class="check5"><div class="between"><h3>فحص الصوت والصورة</h3>'+button5('tryCam','بدء المعاينة')+'</div><div class="cols"><label>الكاميرا<select id="facing5"><option value="user">الأمامية أو الافتراضية</option><option value="environment">الخلفية</option></select></label><label>جودة الإرسال<select name="quality"><option value="540">متوازنة · 540p</option><option value="360">اتصال ضعيف · 360p</option><option value="720">عالية · 720p</option></select></label></div><video autoplay playsinline muted hidden id="preview"></video><label hidden id="volumeLabel">تحدث لمعاينة مستوى الميكروفون<meter id="volume5" max="100" value="0"></meter></label><p id="tech5">المعاينة محلية، ولن تُبث قبل الضغط على زر البدء.</p></div>':'')+
 '<div class="notice">لإدارة المراحل اختر «إعداد الجولة» داخل جلسة الفيديو. ابدأ كمضيف ثم اقبل طلب المؤسس وأعضاء اللجنة من قائمة المداخلات. الدخول خاص بالمخوّلين. التسجيل المحلي يتطلب موافقة الجميع. الاتصال المباشر يستخدم Google STUN أو Cloudflare TURN عند تفعيلها وقد يكشف عنوان الشبكة. لا تشارك بيانات حساسة.</div>'+btn(schedule?'حفظ الموعد':resume?'استئناف البث':'بدء البث')+'</form>'))
 const f=$('#start');f.elements.mode.value=r?.mode||'camera'
 if(!schedule){
 $('#check5').insertAdjacentHTML('beforeend','<div class="bar7"><button id="ping10" type="button">اختبار الاتصال</button><span id="latency10" role="status"></span></div>')
 $('#ping10').onclick=e=>ping10(e.currentTarget)
 const reset=()=>{endPreview();stopLevel();$('#check5').hidden=f.elements.mode.value==='text';$('#preview').hidden=true;$('#preview').srcObject=null;$('#volumeLabel').hidden=true;$('#tryCam').textContent='بدء المعاينة';$('#tech5').textContent='المعاينة محلية قبل بدء البث.'}
 f.elements.mode.onchange=reset;$('#facing5').onchange=reset;f.elements.quality.onchange=reset;reset()
 act5('tryCam',async()=>{
 if(previewStream){reset();return}
 const key=facing5()+f.elements.quality.value
 try{const stream=await camera(f.elements.quality.value,facing5());if(!f.isConnected||key!==facing5()+f.elements.quality.value||f.elements.mode.value==='text'||session){stream.getTracks().forEach(t=>t.stop());return}
 previewStream=stream;$('#preview').srcObject=stream;$('#preview').hidden=false;$('#volumeLabel').hidden=false;soundMeter(stream)
 const v=stream.getVideoTracks()[0].getSettings();$('#tech5').textContent='المعاينة تعمل · '+(v.width||'')+' × '+(v.height||'');$('#tryCam').textContent='إيقاف المعاينة'
 }catch{$('#tech5').textContent='تعذّر الوصول للكاميرا أو الميكروفون. راجع الأذونات أو اختر جلسة نصية.'}})
 }
 form(f,async d=>{
 d.mode=f.elements.mode.value;d.facing=facing5();d.deck=(d.cards||'').split('\n').map(x=>x.trim()).filter(Boolean);delete d.cards
 if(d.deck.length>6||d.deck.some(x=>x.length>400))throw Error('الحد 6 بطاقات و400 حرف لكل بطاقة')
 if(r)d.booking=r.id
 if(schedule){d.planned=new Date(d.date).getTime();const saved=await api('schedule',d);tab5='scheduled';if(r)boot();else go('live/'+saved.room)}
 else {if(resume)d.resume=r.id;await join(null,d.title,d)}
 })
}
function enhanced5(s,video){
 if(video){
 $('#health').insertAdjacentHTML('afterend','<div id="quality5" style="font-size:12px;color:#b0e5d4"></div>')
 s.lastStats=new WeakMap();s.measure=setInterval(()=>measure5(s),3000)
 }
 $('.stageArea').insertAdjacentHTML('beforeend','<div class="row wrap extra5">'+button5('invite5','نسخ رابط الجلسة','tool')+(s.host?button5('pause5','إيقاف المؤقّت','tool')+button5('poll5','تصويت جديد','tool'):'')+(video?button5('full5','ملء الشاشة','tool'):'')+'</div><div id="ballot5" hidden></div><div id="return5">'+(s.host?'إذا غادرت دون إنهاء الجلسة، عُد من الاستوديو خلال دقيقتين من آخر اتصال.':'')+'</div>')
 act5('invite5',()=>copy5(s.room));act5('pause5',()=>sendAction(s,'pause'))
 act5('full5',async()=>{const v=document.querySelector('.featured video')||$('#screen');if(v.requestFullscreen)await v.requestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();else flash('استخدم زر التكبير في الفيديو')})
 act5('poll5',()=>{
 pop('تصويت مباشر','<form id="ballotForm">'+field('السؤال','question','maxlength="180"')+field('الخيار الأول','a','maxlength="70"')+field('الخيار الثاني','b','maxlength="70"')+'<label>الخيار الثالث، اختياري<input name="c" maxlength="70"></label><label>الخيار الرابع، اختياري<input name="d" maxlength="70"></label><small>صوت واحد لكل حساب مشاهد. تظهر النتائج للجميع. بدء تصويت جديد يستبدل النتائج السابقة.</small><div id="pollError"></div>'+btn('نشر التصويت')+'</form>')
 form($('#ballotForm'),async d=>{
 try{await signal(s,'newPoll',{question:d.question,options:[d.a,d.b,d.c,d.d].map(x=>x.trim()).filter(Boolean)});modal.close();poll(s)}catch(e){$('#pollError').textContent=e.message}})
 })
}
function update5(s,f){
 const info=f.info||{paused:0,generation:1}
 if(s.host&&s.generation!==info.generation){stopLive();boot();return false}
 if(!s.host&&s.generation!==info.generation){
  s.generation=info.generation
  if(f.stage.mode==='camera')connect(s,'host').catch(()=>retry(s))
 }
 s.paused=info.paused
 if(s.host)$('#pause5').textContent=s.paused?'متابعة المؤقّت':'إيقاف المؤقّت'
 const b=f.ballot,area=$('#ballot5')
 if(!b){area.hidden=true;return true}
 const stamp=JSON.stringify(b)
 if(s.pollStamp===stamp)return true
 s.pollStamp=stamp;area.hidden=false
 const total=b.totals.reduce((a,x)=>a+x.n,0),voted=b.totals.some(x=>x.mine)
 const closed=b.closed||voted||s.host
 area.innerHTML='<div class="between"><small>'+(b.closed?'انتهى التصويت':'تصويت مباشر')+' · '+total+' صوت</small>'+(s.host&&!b.closed?button5('close5','إغلاق التصويت','tool'):'')+'</div><h3>'+esc(b.question)+'</h3>'+b.options.map((t,i)=>{
 const row=b.totals.find(x=>x.choice===i),pct=total?Math.round(100*(row?.n||0)/total):0
 return '<button class="choice5" data-choice="'+i+'" style="--pct:'+pct+'%" '+(closed?'disabled':'')+'><span>'+(row?.mine?'✓ ':'')+esc(t)+'</span><b>'+pct+'%</b></button>'
 }).join('')
 act5('close5',()=>sendAction(s,'closePoll'))
 if(s.host)$('#poll5').disabled=!b.closed
 area.querySelectorAll('[data-choice]').forEach(el=>el.onclick=()=>sendAction(s,'vote',{choice:+el.dataset.choice,token:b.token}))
 return true
}
async function servers5(s){
 if(!s.ice||Date.now()-s.iceAt>6000000){
 s.iceAt=Date.now()
 s.ice=api('ice',{room:s.room}).then(d=>d.iceServers).catch(()=>[]).then(list=>list?.length?list:[{urls:'stun:stun.l.google.com:19302'}])
 }
 return await s.ice
}
async function measure5(s){
 if(session!==s||!$('#quality5'))return
 try{
 let rate=0,delay=0,active=0,relay=false
 for(const p of s.peers.values()){
 if(p.connectionState!=='connected')continue
 active++
 const stats=await p.getStats()
 stats.forEach(x=>{
 if(x.type==='candidate-pair'&&x.nominated&&x.state==='succeeded'){
 delay=Math.max(delay,Math.round((x.currentRoundTripTime||0)*1000))
 relay ||= [x.localCandidateId,x.remoteCandidateId].some(k=>stats.get(k)?.candidateType==='relay')
 }
 if(x.type===(s.host?'outbound-rtp':'inbound-rtp')&&x.kind==='video'){
 const bytes=s.host?x.bytesSent:x.bytesReceived
 const prev=s.lastStats.get(p)
 if(prev&&x.timestamp>prev.t&&bytes>=prev.bytes)rate+=Math.round((bytes-prev.bytes)*8/(x.timestamp-prev.t))
 s.lastStats.set(p,{t:x.timestamp,bytes})
 }
 })
 }
 if(session!==s)return
 $('#quality5').textContent=active?[relay?'عبر مرحّل':'مباشر بين الأجهزة',delay?'زمن الاستجابة '+delay+' ms':'',rate?(s.host?'إرسال ':'استقبال ')+rate+' kb/s':''].filter(Boolean).join(' · '):s.host?'بانتظار اتصال مشاهد':'في انتظار إشارة الفيديو'
 }catch{}
}
