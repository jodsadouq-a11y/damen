const seats6={host:'المضيف',founder:'رائد الأعمال',i1:'المستثمر الأول',i2:'المستثمر الثاني',i3:'المستثمر الثالث',floor:'مداخلة',watch:'مشاهد',investor:'عضو اللجنة'}
const cmd6=(s,kind,extra={})=>signal(s,kind,{handle:s.handle,...extra})
const own6=s=>s.panel?.members.find(x=>x.mine)
const lead6=s=>s.panel?.members.find(x=>x.seat==='founder')||s.panel?.members.find(x=>x.seat==='host')
const find6=(s,h)=>s.panel?.members.find(x=>x.handle===h)
const elem6=h=>document.getElementById('media-'+h)
const short6=(m)=>m.alias==='مشارك'?seats6[m.seat]+' '+m.handle.slice(0,4):m.alias
const title6=m=>esc(short6(m)+(m.venture?' · '+m.venture:''))
const aBtn=(op,label,target='',cls='')=>'<button class="'+cls+'" type="button" data-op="'+op+'" data-person="'+target+'">'+label+'</button>'
function stop6(s){
 if(!s.handle)return
 clearInterval(s.beat6);clearInterval(s.guard6)
 endCapture(s);dropMedia(s)
 for(const p of s.lines.values())p.close()
 s.lines.clear()
 fetch('/api/signal',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json','X-Damen':'1'},body:JSON.stringify({room:s.room,kind:'leave6',handle:s.handle,generation:s.generation})}).catch(()=>{})
 document.body.classList.remove('arenaMode')
}
async function enter6(s){
 const r=await signal(s,'enter6')
 s.handle=r.handle;s.lines=new Map();s.incoming=new Map();s.lastFeed=Date.now()
 if(session!==s){stop6(s);return}
 s.beat6=setInterval(()=>cmd6(s,'beat6').catch(()=>{}),6500)
 s.guard6=setInterval(()=>{if(session!==s)return
 if(Date.now()-s.lastFeed>5500&&(s.recording||s.startCapture)){endCapture(s);flash('توقف التسجيل لتعذّر التحقق من الموافقات')}
 if(Date.now()-s.lastFeed>24000){stopLive();boot()}},750)
}
function mount6(s){
 document.body.classList.add('arenaMode')
 const screen=$('#screen')
 const arena=document.createElement('div');arena.id='pitch'
 arena.innerHTML='<div class="line6"><b dir="ltr">DAMEN <em>Pitch Arena</em></b><span id="role6"></span></div><div id="permission6"></div><div id="stage6"><div id="hostTile" class="tile6 featured"><span class="who6">رائد الأعمال</span></div></div><div class="row wrap tools6" id="myTools"></div><div id="people6"></div><div id="private6"></div>'
 screen.before(arena);$('#hostTile').prepend(screen)
 arena.onclick=e=>{
  const b=e.target.closest('button[data-op]');if(!b)return
  b.disabled=true;handle6(s,b.dataset.op,b.dataset.person).catch(err=>flash(err.message)).finally(()=>b.disabled=false)
 }
}
function dropMedia(s){
 for(const t of s.local6?.getTracks()||[])t.stop()
 s.local6=null
 if(!s.host&&s.screen){s.screen.getTracks().forEach(t=>t.stop());s.screen=null}
 for(const [key,p] of s.lines||[])if(key.startsWith('send:')){p.close();s.lines.delete(key)}
}
async function peer6(s,target,packet=null){
 const sending=!!packet,key=(sending?'send:':'see:')+target
 if(session!==s||!find6(s,target)||sending&&!s.local6)return
 const old=s.lines.get(key)
 if(old){old.onconnectionstatechange=null;old.close()}
 const iceServers=await servers5(s)
 if(session!==s||!find6(s,target)||sending&&!s.local6)return
 const pc=new RTCPeerConnection({iceServers})
 s.lines.set(key,pc)
 const ticket=packet?.ticket||crypto.randomUUID()
 pc.linkTicket=ticket
 pc.onconnectionstatechange=()=>{if(pc.connectionState==='failed'&&s.lines.get(key)===pc){s.lines.delete(key);pc.close()}}
 if(sending){
  const audio=s.local6.getAudioTracks()[0],video=(s.screen||s.local6).getVideoTracks()[0]
  if(audio)pc.addTrack(audio,s.local6);if(video)pc.addTrack(video,s.local6)
  await pc.setRemoteDescription({type:'offer',sdp:packet.sdp})
 }else{
  const stream=new MediaStream()
  s.incoming.set(target,stream)
  pc.ontrack=ev=>{if(s.lines.get(key)!==pc)return;stream.addTrack(ev.track);attach6(s,target,stream)}
  for(const kind of ['audio','video'])pc.addTransceiver(kind,{direction:'recvonly'})
 }
 await pc.setLocalDescription(sending?await pc.createAnswer():await pc.createOffer())
 if(pc.iceGatheringState!=='complete')await new Promise(resolve=>{pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')resolve()};setTimeout(resolve,4500)})
 if(session!==s||s.lines.get(key)!==pc)return
 await cmd6(s,sending?'reply6':'call6',{target,body:JSON.stringify({ticket,sdp:pc.localDescription.sdp})})
}
function attach6(s,h,stream){
 const video=elem6(h)
 if(!video||!stream)return
 if(video.srcObject!==stream){video.muted=h===s.handle;video.srcObject=stream;video.play().catch(()=>{if(session===s)mediaStatus(s,'اضغط تشغيل على فيديو المشارك لسماع الصوت')})}
}
async function track6(s,m,packet){
 if(m.kind==='call6'&&s.local6&&own6(s)?.publishing)await peer6(s,m.peer,packet)
 if(m.kind==='reply6'){
 const p=s.lines.get('see:'+m.peer)
 if(p&&packet.ticket===p.linkTicket&&p.signalingState==='have-local-offer')await p.setRemoteDescription({type:'answer',sdp:packet.sdp})
 }
}
function layout6(s){
 const members=s.panel.members,me6=own6(s),lead=lead6(s)
 const main=$('#stage6'),host=$('#hostTile')
 host.classList.toggle('featured',lead?.seat==='host')
 host.querySelector('span').textContent=lead?.seat==='host'?'رائد الأعمال · المضيف':'المضيف'
 const used=[]
 for(const seat of ['founder','i1','i2','i3','floor']){
  const m=members.find(x=>x.seat===seat)
  if(!m&&(seat==='founder'||seat==='floor'))continue
  used.push(seat)
  let t=document.getElementById('tile-'+seat)
  if(!t){t=document.createElement('div');t.id='tile-'+seat;t.className='tile6 '+(seat==='founder'?'featured':'');main.append(t)}
  const stamp=JSON.stringify([m?.handle,m?.alias,m?.publishing])
  if(t.dataset.stamp===stamp)continue
  t.dataset.stamp=stamp
  t.innerHTML=(m?.publishing?'<video playsinline autoplay controls id="media-'+m.handle+'"></video>':'<div class="absent6">'+I('user')+'<small>'+(m?'الكاميرا مغلقة':'مقعد شاغر')+'</small></div>')+'<span class="who6">'+(m?title6(m)+' · ':'')+seats6[seat]+'</span>'
  if(m?.publishing)attach6(s,m.handle,m.mine?s.screen||s.local6:s.incoming.get(m.handle))
 }
 for(const name of ['founder','floor'])if(!used.includes(name))document.getElementById('tile-'+name)?.remove()
 $('#role6').textContent=seats6[me6.seat]+' · '+members.length+' حاضر'
 const ask=members.filter(m=>m.hand),free=['i1','i2','i3'].find(k=>!members.some(m=>m.seat===k))
 const acc=m=>m.hand==='investor'?free:m.hand
 const list=ask.map(m=>'<div class="guest6"><span>'+title6(m)+' · '+seats6[m.hand]+'</span>'+(acc(m)&&!members.some(x=>x.seat===acc(m))?aBtn('assign:'+acc(m),'قبول',m.handle):'<small>المقعد مشغول</small>')+aBtn('assign:deny','رفض',m.handle)+'</div>').join('')
 const seated=members.filter(m=>!['host','watch'].includes(m.seat))
 $('#people6').innerHTML=s.host?'<div class="queue6"><strong>طلبات المداخلة والانضمام · '+ask.length+'</strong>'+(list||'<small>لا طلبات حاليًا</small>')+seated.map(m=>'<div class="guest6">'+title6(m)+' · '+seats6[m.seat]+aBtn('assign:watch','إعادة للجمهور',m.handle)+'</div>').join('')+'</div>':''
 myTools6(s)
}
function myTools6(s){
 const m=own6(s);if(!m)return
 let text=''
 if(s.host)text='<small>المضيف يقدّم العرض حتى قبول مؤسس آخر. يمكن للحضور طلب مقعد من أجهزتهم.</small>'
 else if(m.seat==='watch')text=m.hand?'الطلب قيد الانتظار '+aBtn('hand:','سحب الطلب'):aBtn('hand:floor','✋ طلب مداخلة','','mint6')+aBtn('hand:investor','الانضمام للجنة')+aBtn('hand:founder','تقديم المشروع')
 else{
 if(!s.local6)text=aBtn('av','تشغيل الكاميرا والميكروفون','','mint6')+aBtn('voice','صوت فقط')
 else{
 text=aBtn('mic6',s.local6.getAudioTracks()[0].enabled?'كتم صوتي':'فتح صوتي')
 if(s.local6.getVideoTracks().length)text+=aBtn('cam6',s.local6.getVideoTracks()[0].enabled?'إيقاف صورتي':'تشغيل صورتي')+(m.seat==='founder'&&navigator.mediaDevices?.getDisplayMedia?aBtn('share6',s.screen?'إنهاء المشاركة':'مشاركة العرض'):'')
 text+=aBtn('stop6','إيقاف الوسائط')
 }
 text+=aBtn('assign:watch','العودة للجمهور',s.handle)
 }
 $('#myTools').innerHTML=text
}
function refresh6(s,f){
 if(!s.handle)return true
 const a=f.arena
 if(!a||!a.members.some(m=>m.handle===s.handle&&m.mine)){stopLive();boot();return false}
 s.lastFeed=Date.now()
 s.panel=a
 if(s.local6&&own6(s).seat==='watch')dropMedia(s)

 for(const [key,p] of s.lines){
 const [type,h]=key.split(':'),target=find6(s,h)
 if(!target||type==='see'&&!target.publishing){p.close();s.lines.delete(key);if(type==='see')s.incoming.delete(h)}
 }
 const stamp=JSON.stringify(a.members)
 if(stamp!==s.peopleStamp){layout6(s);s.peopleStamp=stamp}
 for(const m of a.members){
 if(m.mine||m.seat==='host'||!m.publishing||s.lines.has('see:'+m.handle))continue
 peer6(s,m.handle).catch(()=>{s.lines.get('see:'+m.handle)?.close();s.lines.delete('see:'+m.handle)})
 }
 consentUI6(s);privateUI6(s);return true
}
async function share6(s){
 const track=s.local6?.getVideoTracks()[0];if(!track)return
 if(s.screen){s.screen.getTracks().forEach(t=>t.stop());s.screen=null}
 else{
 const stream=await navigator.mediaDevices.getDisplayMedia({video:true,audio:false})
 if(session!==s||!s.local6){stream.getTracks().forEach(t=>t.stop());return}
 s.screen=stream;stream.getVideoTracks()[0].onended=()=>{if(s.screen===stream)share6(s)}
 }
 hideCues11(s);attach6(s,s.handle,s.screen||s.local6)
 await Promise.all([...s.lines].filter(([k])=>k.startsWith('send:')).map(([,p])=>p.getSenders().find(x=>x.track?.kind==='video')?.replaceTrack(s.screen?.getVideoTracks()[0]||track)))
 myTools6(s)
}
async function handle6(s,op,target){
 const [action,arg]=op.split(':')
 if(action==='hand'&&['investor','founder'].includes(arg)&&!(await api('academy23')).s.cert[arg]){
  flash(T('أكمل مسار الأكاديمية والمحاكاة قبل طلب هذا المقعد','Earn the matching Academy certificate first'))
  return
 }
 if(action==='hand'&&arg==='founder'){
  const options=(await api('path17')).items.filter(r=>r.own&&r.broadcast)
  if(!options.length)throw Error(T('يلزم تأهيل المشروع واعتماد تقريره قبل طلب المقعد','Qualify your venture and get its report approved first'))
  pop(T('اختر المشروع المؤهل','Select a qualified venture'),'<form><select name="project">'+options.map(x=>'<option value="'+x.id+'">'+esc(x.v.title)+'</option>').join('')+'</select><p>'+T('سيظهر اسم المشروع عند منحك المقعد.','The project name is shown when seated.')+'</p>'+btn(T('طلب العرض','Request pitch'))+'</form>',async v=>{try{await cmd6(s,'hand6',{role:arg,project:v.project});modal.close()}catch(e){modal.close();flash(e.message)}})
 }
 else if(action==='hand')await cmd6(s,'hand6',{role:arg})
 else if(action==='assign')await cmd6(s,'seat6',{target,seat:arg})
 else if(['av','voice'].includes(action)){
 if(s.local6||s.opening)return
 s.opening=true
 try{
 const stream=await navigator.mediaDevices.getUserMedia({video:action==='av'?{width:{ideal:640},height:{ideal:360}}:false,audio:{echoCancellation:true,noiseSuppression:true}})
 if(session!==s||own6(s)?.seat==='watch'){stream.getTracks().forEach(t=>t.stop());return}
 if(desk7?.s===s&&desk7.r.phase>0&&desk7.r.phase<8&&desk7.r.speaker!==s.handle)stream.getAudioTracks().forEach(t=>t.enabled=false)
 s.local6=stream
 try{await cmd6(s,'publish6',{on:true})}catch(e){dropMedia(s);throw e}
 }finally{s.opening=false}
 }else if(action==='stop6'){dropMedia(s);await cmd6(s,'publish6',{on:false})}
 else if(action==='mic6'||action==='cam6'){const t=s.local6.getTracks().find(x=>x.kind===(action==='mic6'?'audio':'video'));t.enabled=!t.enabled}
 else if(action==='share6'){if(!s.screen&&s.panel.pairs.length)throw Error('أغلق التفاوض الخاص قبل مشاركة الشاشة');await share6(s)}
 else if(action==='invite')await cmd6(s,'invite6',{target})
 else if(action==='accept'||action==='close'){if(action==='close'&&!confirm('إغلاق المحادثة ومسح رسائل الطرفين؟'))return;await cmd6(s,action+'6',{pair:target})}
 else if(action==='request')await cmd6(s,'request6')
 else if(action==='yes')await cmd6(s,'yes6',{token:target})
 else if(action==='no'){if(s.recording)endCapture(s);else await cmd6(s,'no6',{token:target})}
 else if(action==='record')await capture6(s,target)
 if(session===s){myTools6(s);poll(s)}
}
function privateUI6(s){
 const a=s.panel,m=own6(s),lead=lead6(s)
 const people=m===lead?a.members.filter(x=>/^i[123]$/.test(x.seat)):(/^i[123]$/.test(m.seat)&&lead?[lead]:[])
 const target=$('#private6'),busy=s.screen||s.recording&&s.host
 const options=people.filter(x=>!a.pairs.some(p=>[p.founder,p.investor].includes(x.handle)))
 const stamp=JSON.stringify([a.pairs,options.map(x=>x.handle),!!busy])
 if(s.privateStamp!==stamp){
 s.privateStamp=stamp
 target.innerHTML=!(people.length||a.pairs.length)?'':busy?'<p>واجهة التفاوض مخفية أثناء مشاركة الشاشة أو التسجيل المحلي.</p>':'<div class="deal6"><h3>التفاوض الخاص</h3><small>رسائل نصية للطرفين فقط. الميكروفون يبقى عامًا، اكتمه قبل التفاوض. المناقشات غير ملزمة وتُمسح بإغلاق المحادثة أو مغادرة أحد الطرفين.</small><div class="tools6 row wrap">'+options.map(x=>aBtn('invite','دعوة '+title6(x),x.handle)).join('')+'</div>'+a.pairs.map(p=>{
 const peer=find6(s,p.founder===s.handle?p.investor:p.founder)
 return '<section><div class="guest6"><b>'+esc(peer?.alias||'شريك')+'</b>'+(p.state==='pending'?(p.initiator!==s.handle?aBtn('accept','قبول الدعوة',p.id):'<small>بانتظار الرد</small>'):'')+aBtn('close','إغلاق ومسح',p.id)+'</div>'+(p.state==='open'?'<div class="thread6" id="pair-'+p.id+'"></div><form data-pair="'+p.id+'"><textarea name="msg" maxlength="800" required placeholder="ناقش الحصة والمبلغ والعملة هنا فقط"></textarea><button class="primary">إرسال خاص</button></form>':'')+'</section>'
 }).join('')+'</div>'
 target.querySelectorAll('form').forEach(el=>form(el,async d=>{await cmd6(s,'text6',{pair:el.dataset.pair,text:d.msg});el.reset();poll(s)}))
 }
 for(const pair of a.pairs){
 const box=document.getElementById('pair-'+pair.id);if(!box)continue
 const notes=a.notes.filter(x=>x.pair===pair.id)
 if(box.dataset.seq===String(notes.at(-1)?.seq))continue
 box.dataset.seq=String(notes.at(-1)?.seq)
 box.innerHTML=notes.map(x=>'<p><b>'+(x.sender===s.handle?'أنت':'الطرف الآخر')+'</b> · '+esc(x.body)+'</p>').join('')
 box.scrollTop=box.scrollHeight
 }
}
