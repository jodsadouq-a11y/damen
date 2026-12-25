function consentUI6(s){
 const c=s.panel.record,people=s.panel.members,m=own6(s)
 if(s.recording&&(!c||c.state!=='recording'||s.recording.token!==c.token||!people.every(x=>x.approved)))endCapture(s)
 const stamp=JSON.stringify([c,people.length,m.approved,people.filter(x=>x.approved).length,!!s.recording])
 if(s.consentStamp===stamp)return
 s.consentStamp=stamp
 const el=$('#permission6')
 el.className=c?.state==='recording'?'capturing6':''
 if(!c){
  el.innerHTML=s.host?'<div class="guest6"><small>التسجيل متوقف · يتطلّب موافقة الجميع</small>'+aBtn('request','طلب التسجيل')+'</div>':'<small>لا يوجد تسجيل داخل المنصة</small>';return
 }
 let status=c.state==='recording'?'● جارٍ تسجيل المنصّة':'طلب تسجيل الجلسة'
 let buttons=''
 if(c.state==='pending'){
 status+=' · '+people.filter(x=>x.approved).length+' من '+people.length
 if(!m.approved)buttons+=aBtn('yes','أوافق على التسجيل',c.token,'mint6')
 else if(s.host&&people.every(x=>x.approved))buttons+=aBtn('record','بدء التسجيل المحلي',c.token,'mint6')
 else buttons+='<span>وافقت · بانتظار البقية</span>'
 }
 const reject=c.state==='recording'?'سحب الموافقة وإيقاف التسجيل':m.approved?'سحب الموافقة':s.host?'إلغاء الطلب':'أرفض'
 el.innerHTML='<strong>'+status+'</strong><p>يحفظ المضيف على جهازه فيديو المنصّة وأصوات المتحدثين والعرض المشترك والبطاقات. لا تُضمّن الدردشة أو رسائل التفاوض. يمكن لأي حاضر إيقاف التسجيل، وقد يتأخر التوقف بضع ثوانٍ للمزامنة.</p><div class="row wrap">'+buttons+aBtn('no',reject,c.token)+'</div>'
}
function endCapture(s){
 const r=s.recording
 if(!r)return
 s.recording=null
 clearInterval(r.draw);clearTimeout(r.limit)
 if(r.writer&&r.writer.state!=='inactive')r.writer.stop()
 r.media?.getTracks().forEach(t=>t.stop())
 r.context?.close().catch(()=>{})
 if(s.room&&r.token)cmd6(s,'no6',{token:r.token}).catch(()=>{})
}
function showFile6(blob){
 if(!blob.size)return flash('تعذّر إنشاء ملف التسجيل')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(blob)
 a.download='Damen-Arena-'+Date.now()+(blob.type.includes('mp4')?'.mp4':'.webm')
 a.textContent='حفظ التسجيل على جهازك'
 const el=document.createElement('div');el.className='clip6'
 const remove=document.createElement('button');remove.textContent='إغلاق'
 remove.onclick=()=>{if(confirm('احفظ الملف قبل الإغلاق. هل تريد إغلاق رابط الحفظ؟')){URL.revokeObjectURL(a.href);el.remove()}}
 el.append(a,remove);document.body.append(el)
}
async function capture6(s,token){
 if(s.startCapture||s.recording)return
 if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream||!window.AudioContext)throw Error('متصفحك لا يدعم تسجيل المنصّة')
 const type=['video/webm;codecs=vp8,opus','video/webm','video/mp4'].find(t=>MediaRecorder.isTypeSupported(t))
 if(!type)throw Error('لا توجد صيغة تسجيل مدعومة')
 const canvas=document.createElement('canvas');canvas.width=1280;canvas.height=720
 const ctx=canvas.getContext('2d'),context=new AudioContext()
 s.startCapture=true
 let rec
 try{
 await context.resume()
 const people=s.panel.members.filter(x=>x.publishing)
 if(people.some(m=>!m.mine&&!s.incoming.get(m.handle)?.getAudioTracks().some(t=>t.readyState==='live')))throw Error('انتظر اتصال صوت جميع المتحدثين')
 const mix=context.createMediaStreamDestination(),media=canvas.captureStream(20)
 media.addTrack(mix.stream.getAudioTracks()[0])
 const writer=new MediaRecorder(media,{mimeType:type,videoBitsPerSecond:1900000})
 rec={writer,context,media,token,nodes:new Map()}
 const chunks=[]
 writer.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
 writer.onstop=()=>showFile6(new Blob(chunks,{type:writer.mimeType||type}))
 writer.onerror=()=>{endCapture(s);flash('توقّف التسجيل بسبب خطأ في المتصفّح')}
 await cmd6(s,'record6',{token})
 if(session!==s||s.panel.record?.token!==token||Date.now()-s.lastFeed>5200)throw Error('انتهت صلاحية الطلب')
 s.recording=rec
 const draw=()=>{
  if(!s.recording)return
  if(Date.now()-s.lastFeed>5500){endCapture(s);return}
  ctx.fillStyle='#061e29';ctx.fillRect(0,0,1280,720)
  ctx.direction='rtl';ctx.textAlign='right';ctx.fillStyle='#8dedcc';ctx.font='bold 25px sans-serif';ctx.fillText('ضامن   /   Pitch Arena',1244,43)
  const {members,boxes,primary}=frames11(s)
  members.forEach(m=>{
   const track=(m.mine?s.stream:s.incoming.get(m.handle))?.getAudioTracks()[0]
   const node=rec.nodes.get(m.handle)
   if(track&&node?.track!==track){
    node?.src.disconnect();const src=context.createMediaStreamSource(new MediaStream([track]));src.connect(mix);rec.nodes.set(m.handle,{track,src})
   }
   if(!boxes.has(m.handle))return
   const v=m.seat==='host'?$('#screen'):elem6(m.handle)
   const [x,y,w,h]=boxes.get(m.handle)
   ctx.fillStyle='#103d42';ctx.fillRect(x,y,w,h)
   if(v&&v.readyState>=2&&v.videoWidth){
    const z=Math.min(w/v.videoWidth,h/v.videoHeight)
    ctx.drawImage(v,x+(w-z*v.videoWidth)/2,y+(h-z*v.videoHeight)/2,v.videoWidth*z,v.videoHeight*z)
   }
   ctx.fillStyle='#051821ca';ctx.fillRect(x,y+h-32,w,32)
   ctx.fillStyle='#fff';ctx.font='17px sans-serif';ctx.fillText(short6(m)+' · '+seats6[m.seat],x+w-10,y+h-10,w-20)
  })
  if(s.feed?.slide){ctx.fillStyle='#c9f5e8';ctx.font='22px sans-serif';ctx.fillText(s.feed.slide,1248,primary?529:688,1216)}
 }
 draw();rec.draw=setInterval(draw,50);writer.start(1000)
 rec.limit=setTimeout(()=>{endCapture(s);flash('انتهى مقطع التسجيل بعد 30 دقيقة')},1800000)
 mediaStatus(s,'التسجيل المحلي نشط · أقصى مدة للمقطع 30 دقيقة')
 poll(s)
 }catch(e){
 if(s.recording)endCapture(s)
 else{rec?.media.getTracks().forEach(t=>t.stop());context.close().catch(()=>{});cmd6(s,'no6',{token}).catch(()=>{})}
 throw e
 }finally{s.startCapture=false}
}
window.addEventListener('beforeunload',e=>{if(session?.recording||document.querySelector('.clip6')){e.preventDefault();e.returnValue=''}})
