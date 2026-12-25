// Original layered portraits, with independent gaze, lids, jaw and shoulders.
function portrait8(i){
 const [skin,hair,suit]=[
 ['#e5a476','#3a2528','#12635c','#0a4c52'],['#ce8c62','#28242b','#243147','#223556'],
 ['#d99c71','#553035','#773046','#582e3e'],['#b9784f','#494041','#283c42','#355458']][i]
 const lady=i%2===0
 return `<svg aria-hidden="true" viewBox="0 0 240 190" class="face8">
 <defs><linearGradient id="s${i}" x2="1" y2=".3"><stop stop-color="${skin}"/><stop offset=".56" stop-color="${skin}"/><stop offset="1" stop-color="#925139"/></linearGradient></defs>
 <g class="body8"><path fill="${suit}" d="M23 210Q24 161 50 155L99 137H141L190 155Q216 161 217 210"/>
 <path fill="#f6efe5" d="M94 138H146L131 202H109Z"/>
 <path fill="white" opacity=".15" d="M94 137L68 149L80 160L72 166L110 201ZM146 137L172 149L160 160L168 166L130 201Z"/>
 <path fill="#ae6548" d="M103 104H137V140L120 157L103 140Z"/>
 ${lady?'':'<path fill="#126b68" d="M120 155l8 6-4 7 6 23h-20l6-23-4-7z"/>'}
 <g class="head8">
 ${lady?`<path fill="${hair}" d="M67 150Q80 114 76 68Q73 13 120 12Q166 10 165 66Q164 118 178 154L155 147L148 91H93L90 150Z"/>`:''}
 <g fill="${skin}"><ellipse cx="82" cy="87" rx="7" ry="13"/><ellipse cx="158" cy="87" rx="7" ry="13"/></g>
 <path fill="url(#s${i})" d="M81 70Q80 22 120 23Q160 22 159 70L155 102Q153 120 131 132Q120 138 109 132Q88 120 85 102Z"/>
 <path fill="${hair}" d="${lady?'M80 93Q68 14 118 16Q169 10 159 88Q145 76 134 37Q118 56 91 58Z':'M82 85L76 50Q77 14 115 16Q159 5 164 53L157 86L151 55L144 44Q105 55 94 44L88 57Z'}"/>
 ${i===2?'<path fill="#bc8663" d="M67 154Q79 122 73 69Q69 10 120 9Q165 7 167 63Q165 119 176 155L119 178ZM84 78Q84 132 120 138Q157 129 156 73Q153 50 139 38Q110 57 89 58Z" fill-rule="evenodd"/>':''}
 ${!lady?`<path fill="${hair}" opacity=".89" d="M82 83L93 105L107 101Q120 98 133 101L147 105L158 83Q157 139 120 139Q83 137 82 83M104 113Q120 127 136 113Q120 102 104 113" fill-rule="evenodd"/>`:''}
 ${[-1,1].map(k=>`<g transform="translate(${120+17*k} 78) scale(${k} 1)"><path d="M-10 -9Q0 -14 12 -9" fill="none" stroke="${hair}" stroke-width="${lady?3:5}" stroke-linecap="round"/><g class="eyes8"><path fill="#fff5ec" stroke="#5d372d" d="M-9 1Q0 -8 10 -1Q3 7 -9 1"/><circle r="4.5" fill="#312327"/><circle r="1.4" cy="-2" fill="white"/></g></g>`).join('')}
 ${i===3?'<g stroke="#30292d" fill="none" stroke-width="2"><rect x="87" y="69" width="29" height="20" rx="8"/><rect x="124" y="69" width="29" height="20" rx="8"/><path d="M116 75H124"/></g>':''}
 <path d="M119 81L115 95Q120 99 125 95" fill="none" stroke="#aa6248" stroke-width="2"/>
 <path class="lips8" fill="#501b26" stroke="${lady?'#ac4849':'#7f4238'}" stroke-width="2" d="M107 109Q120 112 133 109Q120 117 107 109"/>
 </g></g></svg>`
}
function stop8(d){
 if(!d?.demo)return
 d.token10=null;if(d.src10){d.src10.onended=null;try{d.src10.stop()}catch{}d.src10.disconnect();d.src10=null}d.gain10?.disconnect();d.gain10=null
 clearTimeout(d.timer8);clearInterval(d.lip8);d.audio8?.pause();d.audio8=null
 if(d.url8)URL.revokeObjectURL(d.url8)
 d.url8=null
 document.querySelectorAll('.talk8').forEach(x=>{x.classList.remove('talk8');x.querySelector('.lips8').setAttribute('d','M107 109Q120 112 133 109Q120 117 107 109')})
}
function mode8(d,auto){
 stop8(d);d.auto8=auto
 $('#play8').textContent=auto?'إيقاف العرض':'▶ '+(d.started8?'متابعة العرض':'تشغيل الشخصيات')
}
function say8(d,i,text,key,next){
 stop8(d)
 camera10(d,i);const sub=$('#sub8'),shot=$('#shot'+i),mouth=shot?.querySelector('.lips8')
 sub.textContent=team7[i].alias+' · '+text
 d.last8=[i,text,key];$('#track8').hidden=$('#again8').hidden=false
 shot?.classList.add('talk8')
 const ms=Math.max(3200,text.split(/\s+/).length*425+900)
 const done=()=>{if(d!==desk7)return;stop8(d);if(d.auto8&&next)d.timer8=setTimeout(next,650)}
 let start=Date.now(),meter,buffer
 function animate(){
 if(!mouth||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const pos=d.audio8?.duration?d.audio8.currentTime/d.audio8.duration:(Date.now()-start)/ms
 const c=text[Math.floor(pos*text.length)]||' '
 let a=/[مب\s،.؟]/.test(c)?0:/[اوهع]/.test(c)?8:3
 if(meter){meter.getByteTimeDomainData(buffer);a=Math.min(10,Math.max(...buffer.map(v=>Math.abs(v-128)))*.22)}
 const w=10+a*.3
 mouth.setAttribute('d','M'+(120-w)+' 110 Q120 '+(111-a*.65)+' '+(120+w)+' 110 Q120 '+(115+a*1.55)+' '+(120-w)+' 110')
 }
 d.lip8=setInterval(animate,85)
 const file=d.files8[key]
 const silent=()=>{d.audio8=null;start=Date.now();d.timer8=setTimeout(done,ms)}
 const clip=clip10(d,i,key)
 if(!file&&clip!==undefined)return play10(d,i,clip,done,silent,(ac,gain)=>{
 meter=ac.createAnalyser();meter.fftSize=512;buffer=new Uint8Array(512)
 gain.connect(meter);meter.connect(ac.destination)
 })
 if(!file)return silent()
 const audio=d.audio8=new Audio(d.url8=URL.createObjectURL(file));audio.muted=!!d.muted10
 try{
 const ac=d.ac8
 if(ac?.state==='running'){
  meter=ac.createAnalyser();meter.fftSize=512;buffer=new Uint8Array(512)
  ac.createMediaElementSource(audio).connect(meter);meter.connect(ac.destination)
 }
 }catch{}
 audio.onended=()=>{if(d.audio8===audio)done()}
 audio.play().catch(()=>{if(d.audio8===audio){flash('تعذّر تشغيل الملف، نتابع بالنص');silent()}})
}
function speakItem8(d,x,next){
 const i=team7.findIndex(t=>t.handle===x.sender)
 say8(d,i,(x.amount&&!x.response?x.amount.toLocaleString('en-US')+' شيكل'+' مقابل '+x.share+'٪. ':'')+x.text,'item'+x.id,next)
}
function auto8(d){
 if(d!==desk7||!d.auto8)return
 const r=d.r,p=r.phase
 if(!alive7(r,Date.now())){mode8(d,false);return}
 const apply=(action,data={})=>{apply7(r,d.me,d.people,{action,...data},Date.now());if(action==='phase')seed7(d);draw7(d)}
 try{
 if(p===1&&d.slide<3){
 const j=d.slide;draw7(d)
 return say8(d,0,pitch7[j][1],'pitch'+j,()=>{if(j<2)d.slide++;else apply('phase',{phase:2});auto8(d)})
 }
 const unanswered=r.items.find(x=>x.phase===p&&x.status==='public'&&!x.amount&&!x.answered)
 if(unanswered){
 const text=d.replies[unanswered.id]
 apply('floor',{target:team7[0].handle})
 return say8(d,0,text,'answer'+unanswered.id,()=>{apply('answer',{id:unanswered.id,text});auto8(d)})
 }
 const item=r.items.find(x=>x.status==='pending')
 if(item){
 apply('publish',{id:item.id})
 return speakItem8(d,item,()=>auto8(d))
 }
 if(p<6){apply('phase',{phase:p+1});return auto8(d)}
 mode8(d,false)
 $('#sub8').textContent=p===6?'دورك الآن. اختر «عرض مقابل» تحت أحد العروض، ثم انشره واطلب ردّ المستثمر.':'اختر القرار من لوحة المشرف.'
 $('#console7').scrollIntoView({block:'nearest'})
 }catch(e){mode8(d,false);flash(e.message)}
}
function cast8(d){
 $('.top7 [data-round=reset]').onclick=()=>dispatch7(d,"reset")
 d.files8={}
 const photos=$('.photos7');photos.classList.add('cast8')
 team7.slice(0,4).forEach((u,i)=>$('#shot'+i).insertAdjacentHTML('afterbegin',portrait8(i)))
 photos.insertAdjacentHTML('beforebegin','<div id="show8"><div class="bar7"><button id="play8">تشغيل الشخصيات</button><button id="manual8">تحكّم يدوي</button><button id="look8">الصور الأصلية</button><button id="again8" hidden>إعادة الجملة</button><button id="track8" hidden>إرفاق صوت للجملة</button><input type="file" accept="audio/*" hidden id="file8"></div><small>العرض التلقائي ينشر مداخلات البروفة بالترتيب ويتوقف عند التفاوض. يمكنك التوقف في أي وقت.</small></div>')
 photos.insertAdjacentHTML('afterend','<div id="sub8" aria-live="polite">اضغط تشغيل الشخصيات لمشاهدة العرض المكتوب أو أدِر المداخلات بنفسك.</div>')
 $('#play8').onclick=()=>{
 if(d.auto8){mode8(d,false);if(alive7(d.r,Date.now()))dispatch7(d,'pause');return}
 if(d.r.phase>=7){flash('انتهى العرض. سجّل القرار أو اضغط إعادة البدء.');return}
 if(window.AudioContext){d.ac8??=new AudioContext();d.ac8.resume().catch(()=>{})}
 if(d.r.paused)apply7(d.r,d.me,d.people,{action:'pause'},Date.now())
 if(!alive7(d.r,Date.now()))apply7(d.r,d.me,d.people,{action:'more'},Date.now())
 d.started8=true;mode8(d,true);draw7(d);auto8(d)
 }
 $('#manual8').onclick=()=>{mode8(d,false);if(d.r.paused)dispatch7(d,'pause');$('#console7').scrollIntoView({block:'nearest'})}
 $('#look8').onclick=e=>{e.target.textContent=photos.classList.toggle('cast8')?'الصور الأصلية':'الرسوم المتحركة'}
 $('#again8').onclick=()=>{mode8(d,false);say8(d,...d.last8)}
 $('#track8').onclick=()=>{mode8(d,false);$('#file8').click()}
 $('#file8').onchange=e=>{const file=e.target.files[0];if(!file)return
 if(window.AudioContext){d.ac8??=new AudioContext();d.ac8.resume().catch(()=>{})}
 if(!file.type.startsWith('audio/')||file.size>8000000)return flash('اختر ملف صوت أقل من 8 ميغابايت')
 d.files8[d.last8[2]]=file;say8(d,...d.last8);e.target.value=''}
 voicePanel10(d);shortcut11(d);chat8(d);coach10(d);dictate10(d)
}
function local8(d,i,q){
 const n=q.replace(/[٠-٩]/g,v=>'٠١٢٣٤٥٦٧٨٩'.indexOf(v)).replace(/[,٬]/g,'').replace(/٫/g,'.')
 if(!i){
 if(/ربح|هامش|تكلف/.test(q))return 'العبوة بـ60 وتكلفتها 39 شيكل. الهامش الإجمالي 35٪ قبل مصاريف التشغيل. ما عندي رقم لصافي الربح.'
 if(/توزيع|متجر|محل|زبون/.test(q))return lines7[2][2][2]
 if(/موسم|خطر|مخاطر|محصول/.test(q))return lines7[2][1][2]
 if(/تمويل|فلوس|حصة|مبلغ|مصاري|نسبة/.test(q))return pitch7[2][1]
 if(/مبيعات|ايراد|إيراد|بعت/.test(q))return pitch7[1][1]
 return pitch7[0][1]+' اسألني عن المبيعات أو التمويل أو المخاطر.'
 }
 const prior=d.lastTerms8[i]||lines7[4][i-1].slice(2)
 const amount=n.match(/(\d+(?:\.\d+)?)\s*(ألف|الف|آلاف|شيكل|k)/i)
 const share=n.match(/(\d+(?:\.\d+)?)\s*(?:%|٪|بالمية|بالمئة|بالمائه)/)
 const value=amount?+amount[1]*(amount[2]==='شيكل'?1:1000):+(n.match(/\d{4,}/)?.[0]||prior[0])
 const pct=share?+share[1]:prior[1]
 if(!share&&!amount&&!/\d{4,}/.test(n))return ['','أركّز على هامش الربح وموعد تشغيل خط التعبئة.','أقدر أساعدك في التوزيع، كيف نرفع إعادة الطلب؟','أريد مراجعة العقود قبل التوسع.'][i]+' نناقش '+prior[0]+' شيكل مقابل '+prior[1]+'٪. شو اقتراحك؟'
 if(value<=0||value>1e9||pct<=0||pct>100)return 'راجع المبلغ والنسبة. مثال ٣٦٠ ألف مقابل ١٩٪.'
 d.lastTerms8[i]=[value,pct]
 const [cap,min]=limits8[i],floor=Math.ceil(min*value/cap*4)/4
 const lead='على '+value+' شيكل مقابل '+pct+'٪، تقييم المشروع بعد التمويل '+Math.round(value*100/pct).toLocaleString('en')+' شيكل. '
 if(value>cap*1.4||pct<floor*.55)return lead+'العرض بعيد عن ميزانيتي أو الحصة التي أحتاجها. سأنسحب بهذا الشرط.'
 if(value<=cap&&pct>=floor)return lead+'مناسب مبدئيًا. '+lines7[4][i-1][1]
 const x=Math.min(cap,value),y=Math.ceil(min*x/cap*4)/4
 return lead+'أقترح '+x+' شيكل مقابل '+y+'٪. '+lines7[4][i-1][1]
}
function chat8(d){
 d.lastTerms8={};const log=[[],[],[],[]]
 $('#sub8').insertAdjacentHTML('afterend','<details open class="chat8"><summary>تدرّب على الحوار مع شخصية</summary><small>تمرين منفصل لا يغيّر العروض. الردود المحلية تتبع قواعد المشروع.</small><form class="bar7"><select aria-label="الشخصية">'+team7.slice(0,4).map((u,i)=>'<option value="'+i+'" '+(i===1?'selected':'')+'>'+u.alias+'</option>').join('')+'</select><input required maxlength="280" placeholder="مثلاً ٣٦٠ ألف مقابل ١٩٪" aria-label="رسالتك"><button>إرسال</button></form><p aria-live="polite"></p></details>')
 const box=$('.chat8'),select=box.querySelector('select'),input=box.querySelector('input'),out=box.querySelector('p')
 function show(){out.textContent=log[+select.value].slice(-3).map(t=>'أنت · '+t.q+'\n'+team7[+select.value].alias+' · '+t.a).join('\n\n')}
 if(me.practice8)box.querySelector('form').insertAdjacentHTML('beforebegin','<label><input type="checkbox" id="ai8"> حوار ذكي · إرسال الرسالة وآخر أربع محادثات مع الشخصية إلى مزوّد المنصة</label>')
 select.onchange=show
 box.querySelector('form').onsubmit=async e=>{
 e.preventDefault();const q=input.value.trim(),i=+select.value;if(!q)return
 mode8(d,false)
 let a
 if($('#ai8')?.checked){
 const btn=box.querySelector('button');if(btn.disabled)return
 select.disabled=input.disabled=btn.disabled=true;out.textContent='بانتظار الرد…'
 try{a=(await api('practice8',{actor:i,history:log[i].slice(-4),q})).answer}
 catch{out.textContent='تعذّر جلب الرد. ألغِ خيار الحوار الذكي للتدريب المحلي.';return}
 finally{select.disabled=input.disabled=btn.disabled=false}
 if(d!==desk7)return
 mode8(d,false)
 }else a=local8(d,i,q)
 log[i].push({q,a});show();input.value='';say8(d,i,a,'chat'+i+'-'+log[i].length)
 }
}
