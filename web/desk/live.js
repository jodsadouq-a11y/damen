let session,previewStream
const signal=(s,kind,extra={})=>api('signal',{room:s.room,generation:s.generation,kind,...extra})
function endPreview(){previewStream?.getTracks().forEach(t=>t.stop());previewStream=null}
function stopLive(){
 destroy7()
 clearStudio();if(modal.open)modal.close()
 endPreview()
 const s=session;if(!s)return;session=null
 stop6(s)
 for(const key of ['measure','poll','ping','clock','presence','retry'])clearTimeout(s[key])
 for(const stream of [s.stream,s.screen])stream?.getTracks().forEach(t=>t.stop())
 s.peers.forEach(p=>p.close())
}
window.addEventListener('pagehide',stopLive)
window.addEventListener('pageshow',e=>{if(e.persisted)boot()})
window.addEventListener('online',()=>{if(session){if(session.host)signal(session,'ping').catch(()=>{});else if($('#screen'))retry(session);poll(session)}})
const camera=(quality=540,facing='user')=>navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:{width:{ideal:Math.round(quality*16/9)},height:{ideal:+quality},facingMode:{ideal:facing},frameRate:{ideal:24}}})
const controls=(id,t,i)=>'<button type="button" id="'+id+'" class="tool">'+I(i)+t+'</button>'
function mediaStatus(s,t){if(session===s&&$('#health'))$('#health').textContent=t}
function retry(s){
 if(s.retry||s.host||session!==s)return
 s.retry=setTimeout(()=>{s.retry=null;if(session===s)connect(s,'host').catch(()=>mediaStatus(s,'تعذّر الاتصال. أعد المحاولة'))},3500)
}
async function connect(s,peer,offer){
 if(session!==s)return
 const old=s.peers.get(peer);if(old){old.onconnectionstatechange=null;old.close()}
 const iceServers=await servers5(s)
 if(session!==s)return
 const p=new RTCPeerConnection({iceServers})
 s.peers.set(peer,p)
 p.onconnectionstatechange=()=>{if(session!==s)return
  if(s.host){mediaStatus(s,'اتصالات الفيديو · '+[...s.peers.values()].filter(x=>x.connectionState==='connected').length);if(p.connectionState==='failed'){p.close();s.peers.delete(peer)}}
  else{mediaStatus(s,p.connectionState==='connected'?'الصوت والصورة متصلان':'جارٍ ربط الفيديو…');if(p.connectionState==='failed'||p.connectionState==='disconnected')retry(s);else if(p.connectionState==='connected'){clearTimeout(s.retry);s.retry=null}}
 }
 if(s.host){
  s.stream.getAudioTracks().forEach(t=>p.addTrack(t,s.stream))
  p.addTrack((s.screen||s.stream).getVideoTracks()[0],s.stream)
  await p.setRemoteDescription({type:'offer',sdp:offer.sdp})
 }else{
  p.ontrack=e=>{if(session===s){$('#screen').srcObject=e.streams[0];$('#screen').play().catch(()=>mediaStatus(s,'اضغط زر التشغيل لسماع الصوت'))}}
  for(const t of ['audio','video'])p.addTransceiver(t,{direction:'recvonly'})
 }
 const ticket=s.host?offer.ticket:crypto.randomUUID();if(!s.host)s.ticket=ticket
 await p.setLocalDescription(s.host?await p.createAnswer():await p.createOffer())
 if(p.iceGatheringState!=='complete')await new Promise(done=>{p.onicegatheringstatechange=()=>{if(p.iceGatheringState==='complete')done()};setTimeout(done,4500)})
 if(session===s&&s.peers.get(peer)===p)await signal(s,s.host?'answerPeer':'offerPeer',{peer,body:JSON.stringify({ticket,sdp:p.localDescription.sdp})})
}
function timeLeft(s){
 if(session!==s||!s.finish)return
 const t=Math.max(0,Math.ceil((s.paused||s.finish-Date.now())/1000))
 $('#timer').textContent=t?String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0'):'وقت الأسئلة'
}
function paintChat(s){
 const f=s.feed;if(!f)return
 const chat=$('#chat'),near=chat.scrollHeight-chat.clientHeight-chat.scrollTop<65,old=chat.scrollTop
 const pin=f.chat.find(x=>x.seq===f.stage.pinned)
 $('#pinned').textContent=pin?'مثبّت · '+pin.body:''
 const rows=f.chat.filter(m=>!s.questions||m.kind==='question')
 $('#questions').textContent='الأسئلة · '+f.chat.filter(m=>m.kind==='question'&&!m.action).length
 $('#chat').innerHTML=rows.map(m=>{
 const action=(k,label)=>'<button type="button" data-seq="'+m.seq+'" data-action="'+k+'">'+label+'</button>'
 return '<article class="bubble '+(m.mine?'mine':'')+'"><div class="between"><b>'+esc(m.alias||'مشارك')+(m.host?' · المضيف':'')+'</b><small>'+new Date(m.at).toLocaleTimeString('ar',{hour:'2-digit',minute:'2-digit'})+'</small></div>'+(m.kind==='question'?'<small class="green">'+(m.action?'تمت الإجابة':'سؤال')+'</small>':'')+'<div>'+esc(m.body)+'</div>'+(s.host?'<div class="mod">'+action('pin',m.seq===f.stage.pinned?'إلغاء التثبيت':'تثبيت')+(m.kind==='question'&&!m.action?action('answer','تمت الإجابة'):'')+action('hide','حذف')+(!m.mine?action('mute',m.muted?'إتاحة الكتابة':'كتم الكاتب'):'')+'</div>':'')+'</article>'
 }).join('')||'<p class="quiet">'+(s.questions?'لا توجد أسئلة بعد.':'ابدأ النقاش برسالة أو سؤال.')+'</p>'
 chat.scrollTop=near?chat.scrollHeight:old
 const blocked=!s.host&&(f.stage.locked||f.muted)
 for(const el of document.querySelectorAll('#send input,#send button,#send select,.react'))el.disabled=!!blocked
 $('#writeState').textContent=blocked?'الكتابة متوقفة حاليًا':''
 if(s.host)$('#lock').textContent=f.stage.locked?'فتح الكتابة':'إيقاف الكتابة'
}
async function sendAction(s,k,d={}){
 try{await signal(s,k,d);if(session===s)poll(s);return true}catch(e){flash(e.message);return false}
}
async function poll(s){
 if(session!==s||s.busy)return
 clearTimeout(s.poll);s.busy=true
 try{
 const f=await api('feed?room='+encodeURIComponent(s.room)+'&after='+s.after)
 if(session!==s)return
 if(f.closed){stopLive();await boot();flash('انتهت الجلسة');return}
 if(!update5(s,f)||!refresh6(s,f))return
 sync7(s,f.round,f.now)
 s.finish=Date.now()+f.stage.finish-f.now;timeLeft(s)
 const card=$('#slideCard')
 card.hidden=!f.slide;card.textContent=f.slide
 const canPresent=s.host||own6(s)?.seat==='founder'
 if(!canPresent)$('#slideTools').hidden=true
 if(canPresent&&f.count&&(f.position!==s.feed?.position||$('#slideTools').hidden)){
 const bar=$('#slideTools');bar.hidden=false
 bar.innerHTML='<button id="prevCard" '+(f.position===0?'disabled':'')+'>السابق</button><span>'+f.position+' / '+f.count+'</span><button id="nextCard">'+(!f.position?'عرض البطاقات':f.position===f.count?'إخفاء':'التالي')+'</button>'
 $('#prevCard').onclick=()=>sendAction(s,'slide',{position:f.position-1})
 $('#nextCard').onclick=()=>sendAction(s,'slide',{position:f.position===f.count?0:f.position+1})
 }
 $('#audience').textContent=f.audience+' مشاهد'
 $('#online').textContent=f.away?'بانتظار اتصال المضيف':s.paused?'المؤقّت متوقف':'مباشر'
 const stamp=JSON.stringify([f.chat,f.stage,f.muted]);s.feed=f
 if(stamp!==s.stamp){paintChat(s);s.stamp=stamp}
 for(const m of f.messages){
 s.after=m.seq
 try{const packet=JSON.parse(m.body)
 if(m.kind==='call6'||m.kind==='reply6')track6(s,m,packet).catch(()=>mediaStatus(s,'تعذّر ربط مقعد. أعد تشغيل الوسائط'))
 if(m.kind==='offerPeer'&&s.host&&s.stream)connect(s,m.peer,packet).catch(()=>mediaStatus(s,'تعذّر ربط أحد المشاهدين'))
 if(m.kind==='answerPeer'&&!s.host&&s.ticket===packet.ticket){const p=s.peers.get('host');if(p?.signalingState==='have-local-offer')await p.setRemoteDescription({type:'answer',sdp:packet.sdp})}
 }catch{mediaStatus(s,'تعذّر ربط الفيديو. أعد الاتصال')}
 }
 }catch{if(session===s)$('#online').textContent='إعادة الاتصال…'}
 finally{s.busy=false;if(session===s)s.poll=setTimeout(()=>poll(s),1800)}
}
async function share(s){
 try{
 if(s.screen){s.screen.getTracks().forEach(t=>t.stop());s.screen=null}
 else{const stream=await navigator.mediaDevices.getDisplayMedia({video:true,audio:false})
 if(session!==s){stream.getTracks().forEach(t=>t.stop());return}
 s.screen=stream;stream.getVideoTracks()[0].onended=()=>{if(session===s&&s.screen===stream)share(s)}}
 const video=(s.screen||s.stream).getVideoTracks()[0]
 hideCues11(s);$('#screen').srcObject=s.screen||s.stream
 $('#share').textContent=s.screen?'إنهاء المشاركة':'مشاركة الشاشة'
 await Promise.all([...s.peers.values()].map(p=>p.getSenders().find(x=>x.track?.kind==='video')?.replaceTrack(video)))
 }catch{flash('تعذّرت مشاركة الشاشة أو أُلغيت')}
}
async function join(room,title,d={}){
 const preview=previewStream;previewStream=null;stopLive()
 const s=session={host:!room,room,peers:new Map(),after:0,stream:preview}
 try{
 if(s.host){
 if(d.mode==='camera'&&!s.stream)s.stream=await camera(d.quality,d.facing)
 if(session!==s){s.stream?.getTracks().forEach(t=>t.stop());return}
 const launched=d.resume?await api('resume',{room:d.resume}):await api('start',d)
 s.room=launched.room;s.generation=launched.generation
 if(session!==s)return
 s.ping=setInterval(()=>signal(s,'ping').catch(()=>mediaStatus(s,'تعذّر تحديث الجلسة')),16000)
 }else{
 const f=await api('feed?room='+room);if(f.closed)throw Error('انتهت الجلسة')
 d.mode=f.stage.mode;s.after=f.latest;s.generation=f.info?.generation||1

 }
 if(session!==s)return
 const video=d.mode==='camera'
 if(video){await enter6(s);if(session!==s)return}
 if(!s.host){signal(s,'presence').catch(()=>{});s.presence=setInterval(()=>signal(s,'presence').catch(()=>{}),15000)}
 body('<div class="broadcast"><div class="stageArea"><div class="between"><span class="onair" id="online">مباشر</span><span id="audience"></span><b id="timer" dir="ltr"></b></div><h2>'+esc(title)+'</h2>'+(video?'<video id="screen" playsinline autoplay controls '+(s.host?'muted':'')+'></video>':'<div class="textStage">'+I('messages-square')+'<h3>جلسة نقاش نصية</h3><p>اكتب سؤالًا لعرضه على المضيف.</p></div>')+'<div id="slideCard" hidden></div><div id="slideTools" class="row" hidden></div><p id="health">'+(video?'جارٍ تجهيز الفيديو':'النقاش مفتوح للمشاركين')+'</p><div class="stageTools">'+(s.host?(video?controls('mic','كتم الصوت','users')+controls('cam','إيقاف الكاميرا','circle-play')+(navigator.mediaDevices?.getDisplayMedia?controls('share','مشاركة الشاشة','file-text'):''):'')+controls('extend','دقيقة إضافية','clock-3')+controls('lock','إيقاف الكتابة','shield-check'):video?controls('reconnect','إعادة الاتصال','circle-play'):'')+'<button id="exit">'+(s.host?'إنهاء الجلسة':'مغادرة')+'</button></div></div><div class="chatArea"><div class="row"><button class="pill" id="allmsgs">المحادثة</button><button id="questions">الأسئلة</button></div><div id="pinned"></div><div id="chat" aria-live="polite"></div><div id="writeState"></div><form id="send"><div class="row"><select name="kind" aria-label="نوع الرسالة"><option value="chat">رسالة</option><option value="question">سؤال</option></select>'+['👏','👍','❤️'].map(e=>'<button type="button" class="react">'+e+'</button>').join('')+'</div><div class="compose"><input name="body" required maxlength="500" placeholder="اكتب هنا…" aria-label="الرسالة"><button class="primary">إرسال</button></div></form></div></div>')
 enhanced5(s,video);if(video){mount6(s);setupRound7(s)}
 $('#exit').onclick=async()=>{if(s.host&&!confirm('إنهاء البث ومسح محادثة الجلسة للجميع؟'))return
 if(s.host){try{endCapture(s);await signal(s,'end')}catch(e){flash(e.message);return}
 const target='live/'+s.room;stopLive();go(target)}else{stopLive();go('live')}}
 $('#chat').onclick=e=>{const a=e.target.dataset;if(a.action)sendAction(s,a.action,{seq:Number(a.seq)})}
 for(const id of ['questions','allmsgs'])$('#'+id).onclick=()=>{s.questions=id==='questions';$('#questions').classList.toggle('pill',s.questions);$('#allmsgs').classList.toggle('pill',!s.questions);paintChat(s)}
 document.querySelectorAll('.react').forEach(b=>b.onclick=()=>sendAction(s,'reaction',{body:b.textContent}))
 form($('#send'),async data=>{if(await sendAction(s,data.kind,{body:data.body})){if($('#send')){$('#send').elements.body.value='';$('#send').elements.body.focus()}}})
 if(s.host){
 for(const k of ['extend','lock'])$('#'+k).onclick=()=>sendAction(s,k)
 if(video){
 $('#screen').srcObject=s.stream
 for(const [id,t,start,stop] of [['mic',s.stream.getAudioTracks()[0],'تشغيل الصوت','كتم الصوت'],['cam',s.stream.getVideoTracks()[0],'تشغيل الكاميرا','إيقاف الكاميرا']])$('#'+id).onclick=()=>{t.enabled=!t.enabled;$('#'+id).textContent=t.enabled?stop:start}
 if($('#share'))$('#share').onclick=()=>{if(!s.screen&&s.panel?.pairs.length)return flash('أغلق التفاوض الخاص قبل مشاركة الشاشة');share(s)}
 mediaStatus(s,'الكاميرا تعمل · بانتظار المشاهدين')
 }
 }else if(video){$('#reconnect').onclick=()=>connect(s,'host').catch(()=>mediaStatus(s,'الفيديو غير متاح'));$('#reconnect').click()}
 s.clock=setInterval(()=>timeLeft(s),1000);poll(s)
 }catch(e){if(session===s){stopLive();livePage();flash(e.name==='NotAllowedError'?'لم يُمنح إذن الكاميرا أو الميكروفون':e.message)}}
}
boot()