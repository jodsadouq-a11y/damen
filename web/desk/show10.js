const scenes10={auto:'المتحدث',wide:'الجميع',founder:'المؤسّس',jury:'اللجنة',i1:'مستثمر ١',i2:'مستثمر ٢',i3:'مستثمر ٣'}
function camera10(d,idx){
 const mode=d.r.scene||'auto', demo=d.demo,root=$(demo?'.photos7':'#stage6')
 if(!root)return
 const member=d.people.find(x=>x.handle===d.r.speaker)
 let seat=mode==='auto'?(idx!==undefined?team7[idx]?.seat:member?.seat):mode
 if(seat==='founder'&&!demo)seat=founder7(d.people)?.seat
 const tile=demo?$('#shot'+team7.findIndex(u=>u.seat===seat)):$(seat==='host'?'#hostTile':'#tile-'+seat)
 root.classList.toggle('jury10',mode==='jury')
 root.classList.toggle('wide10',mode==='wide'||!tile)
 for(const t of root.children)t.classList.toggle('hero10',t===tile&&!['jury','wide'].includes(mode))
}
function desk10(d){
 const parent=$('#console7'),mode=d.r.scene||'auto'
 if(canRun7(d.r,d.me)){
 parent.insertAdjacentHTML('afterbegin','<section class="studio10"><small dir="ltr">DAMEN　/　CONTROL ROOM</small><h3>إخراج المشهد</h3><div>'+Object.entries(scenes10).map(([k,v])=>'<button data-scene="'+k+'" aria-pressed="'+(k===mode)+'">'+v+'</button>').join('')+'</div><small>'+(d.demo?'بدّل زاوية العرض أثناء الحوار':'يتغير توزيع الكاميرات للجميع دون تغيير صلاحية الكلام')+'</small></section>')
 $('.studio10').onclick=e=>{
 const scene=e.target.dataset.scene;if(!scene)return
 run7(d,{action:'scene',scene}).catch(err=>flash(err.message))
 }
 }
 camera10(d,d.auto8?d.last8?.[0]:undefined)
 const x=d.r.items.find(x=>x.id===d.r.focus&&x.status==='public'&&x.amount&&!x.response)
 if(x)$('#onair7').insertAdjacentHTML('afterbegin','<div class="valuation10">التقييم الضمني بعد التمويل <b>'+cash7(d.r,Math.round(x.amount*100/x.share))+'</b></div>')
}
async function ping10(el){
 el.disabled=true
 try{
 const sample=[]
 for(let i=0;i<3;i++){
 const start=performance.now()
 await api('ping10')
 sample.push(Math.round(performance.now()-start))
 }
 $('#latency10').textContent='وسيط زمن الاستجابة '+sample.sort((a,b)=>a-b)[1]+' مللي ثانية · لا يقيس جودة اتصال الفيديو بين الأطراف'
 }catch{if($('#latency10'))$('#latency10').textContent='تعذّر الاتصال بالخادم'}
 finally{el.disabled=false}
}
function openSound10(d){
 try{if(window.AudioContext){d.ac8??=new AudioContext();d.ac8.resume().catch(()=>{})}}catch{}
}
function voicePanel10(d){
 $('#show8').insertAdjacentHTML('beforeend','<div class="bar7 sound10"><b>اسمع اللجنة</b>'+team7.slice(1,4).map((m,i)=>'<button data-voice="'+(i+1)+'">▶ '+m.alias.split(' ')[0]+'</button>').join('')+'<button id="mute10">كتم الصوت</button></div><small>تقديم ليان ومداخلات الجمهور مكتوبة. لتسمع الأسئلة فورًا اختر اسم المستثمر.</small>')
 $('.sound10').onclick=e=>{
 const i=+e.target.dataset.voice
 if(i){
 mode8(d,false);openSound10(d);d.muted10=false
 say8(d,i,lines7[2][i-1][1],'sample'+i)
 }else if(e.target.id==='mute10'){
 d.muted10=!d.muted10
 if(d.gain10)d.gain10.gain.value=d.muted10?0:1
 if(d.audio8)d.audio8.muted=d.muted10
 }
 $('#mute10').textContent=d.muted10?'تشغيل الصوت':'كتم الصوت'
 }
}
function clip10(d,i,key){
 if(i<1||i>3)return
 if(key.startsWith('sample'))return 0
 const x=d.r.items.find(v=>'item'+v.id===key)
 if(!x)return
 if(x.phase===2)return 0
 if(x.phase===4)return 1
 if(x.phase===6)return x.response==='interested'?2:x.response==='out'?4:3
}
async function play10(d,i,j,done,fallback,connect){
 const token=d.token10={},path='/desk/voice/'+i+'-'+j+'.mp3'
 try{
 const ac=d.ac8
 if(!ac||ac.state!=='running'){
 const audio=d.audio8=new Audio(path);audio.muted=!!d.muted10
 audio.onended=()=>{if(token===d.token10)done()}
 await audio.play();return
 }
 const res=await fetch(path)
 if(!res.ok)throw Error()
 const buffer=await ac.decodeAudioData(await res.arrayBuffer())
 if(token!==d.token10)return
 const src=d.src10=ac.createBufferSource(),gain=d.gain10=ac.createGain()
 src.buffer=buffer;gain.gain.value=d.muted10?0:1
 src.connect(gain);connect(ac,gain)
 src.onended=()=>{if(token===d.token10)done()}
 src.start()
 }catch{if(token===d.token10){flash('تعذّر تشغيل الصوت. اضغط إعادة الجملة للاستماع.');fallback()}}
}
function coach10(d){
 const box=$('.chat8')
 box.insertAdjacentHTML('beforeend','<details class="coach10"><summary>اختبر إجاباتك أمام اللجنة</summary><p></p><form class="bar7"><input required maxlength="380" aria-label="إجابتك" placeholder="اكتب إجابتك عن مشروع زيتونة"><button>تقييم الإجابة</button></form><output></output></details>')
 const area=$('.coach10'),form=area.querySelector('form'),out=area.querySelector('output')
 const prompts=[['كم يتبقى من سعر العبوة قبل المصاريف؟ وما نسبة الهامش؟',/\b21\b/,/\b35\b/,'اطرح تكلفة العبوة من سعر البيع ثم اقسم الفرق على السعر.'],['كيف تقلّلون أثر تراجع المحصول؟',/مزارع|مورد|منطق|مناطق/,/متاح|كمي|توريد|التزام/,'اذكر تنويع المورّدين وحدود التزامك بالتوريد.'],['كم متجرًا لديكم وكم منها كرّر الطلب؟',/\b24\b/,/\b18\b/,'فرّق بين مجموع المتاجر ومن أعادت الطلب خلال ثلاثة أشهر.']]
 let index=0,score=0
 const ask=()=>{area.querySelector('p').textContent=team7[index+1].alias+' · '+prompts[index][0]}
 ask()
 form.onsubmit=e=>{
 e.preventDefault()
 const answer=form.querySelector('input').value.replace(/[٠-٩]/g,v=>'٠١٢٣٤٥٦٧٨٩'.indexOf(v))
 const [,a,b,hint]=prompts[index],n=Number(a.test(answer))+Number(b.test(answer))
 score+=n
 out.textContent=(n===2?'ذكرت النقطتين المطلوبتين. ':hint+' ')+ 'تغطية النقاط بالأرقام والكلمات المفتاحية '+score+' من 6.'
 form.reset()
 if(++index===3){area.querySelector('p').textContent='اكتمل التدريب · تقييم آلي مبسّط خاص بمثال زيتونة';form.remove()}else ask()
 }
}
function dictate10(d){
 const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition
 if(!Recognition)return
 const f=$('.chat8 form'),input=f.querySelector('input')
 f.insertAdjacentHTML('afterend','<button type="button" id="speak10">إملاء صوتي بالعربية</button><small> قد يرسل المتصفح الصوت لخدمة التعرف على الكلام. راجع النص قبل الإرسال.</small>')
 const btn=$('#speak10')
 btn.onclick=()=>{
 if(d.rec10){d.rec10.stop();return}
 try{
 const rec=d.rec10=new Recognition()
 rec.lang='ar-PS';rec.interimResults=false
 rec.onresult=e=>{input.value=e.results[0][0].transcript.slice(0,280)}
 rec.onend=()=>{d.rec10=null;btn.textContent='إملاء صوتي بالعربية'}
 rec.onerror=()=>{if(d===desk7)flash('تعذّر الإملاء، يمكنك كتابة رسالتك')}
 mode8(d,false);rec.start();btn.textContent='إنهاء الإملاء'
 }catch{d.rec10=null;flash('الإملاء غير متاح على جهازك')}
 }
}
