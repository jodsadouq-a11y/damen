const money24=x=>'$'+x.toLocaleString('en-US')
function record24(d){
 const labels={mix:T('محفظة متنوعة','Diversifier'),exit:T('تخارج كامل','Full exit'),gain:T('نمو رأس المال','Growth'),five:T('خمس سنوات','Five years'),team:T('شريك الفريق','Team player'),investor:T('المستثمر الملائكي','Angel investor'),founder:T('المؤسس','Founder')}
 const level=[T('متدرّب','Trainee'),T('ممارس','Practitioner'),T('محلّل','Analyst'),T('متقدم','Advanced')],index=+(d.xp>=100)+ +(d.xp>=250)+ +(d.xp>=450)
 return block(`<h2>${T('سجل الخبرة التدريبي','Training record')}</h2>${row20(level[index],d.xp+' XP')}<progress value="${Math.min(d.xp,450)}" max="450"></progress><p>${d.badges.map(k=>'◆ '+labels[k]).join(' · ')||T('لم تحصل على شارات بعد','No badges yet')}</p><small>${T('10 نقاط لكل ربع نشط في أكثر دوراتك نشاطًا، و25 لكل درس مجتاز و50 لكل شارة فريدة. المستويات عند 100 و250 و450 نقطة.','10 × most active quarters in one cycle, 25 per passed lesson and 50 per unique badge. Levels at 100, 250 and 450 XP.')}</small>${d.s.records.map(x=>row20(dateText(x.at)+' · '+x.trades+T(' أرباع تداول',' trading quarters'),money24(x.value))).join('')}<p>${link17('#world/cup',T('بطولات العالم','World cups'))+link17('#lab',T('مختبر ضامن','Damen Lab'))}</p>`)
}
async function labPage24(n){
 const d=await api('lab24')
 if(serial!==n)return
 const p=d.s.p,q=p.log.length,value=p.log.at(-1)?.value??100000
 const pages={market:T('السوق','Market'),coach:T('المدرب والمستثمرون','Coach & investors'),team:T('دوري الفرق','Team league'),record:T('سجل الخبرة','Experience')}
 const key=page.split('/')[1],tab=Object.hasOwn(pages,key)?key:'market',money=money24
 const nav='<div class="nav20">'+Object.entries(pages).map(([k,t])=>`<a class="${tab===k?'on20':''}" href="#lab/${k}">${t}</a>`).join('')+link17('#academy',T('الأكاديمية','Academy'))+'</div>'
 const save=async b=>{await api('lab24',{...b,rev:d.rev});if(serial===n)go(page)}
 let content='',bind=()=>{}
 if(tab==='record')content=record24(d)
 if(tab==='market'){
  const companies=T('رفّ · تجارة فلسطينية|مدار · نقل أردني|وميض · طاقة سعودية|غرس · زراعة فلسطينية','Raff · Palestinian retail|Madar · Jordanian logistics|Wameed · Saudi energy|Ghars · Palestinian farming').split('|')
  const series=[100000,...p.log.map(x=>x.value)],min=Math.min(...series)-1000,max=Math.max(...series)+1000,points=series.map((x,i)=>[10+580*i/20,117-107*(x-min)/(max-min)])
  const event=x=>x.changes.map(([k,v,c,r])=>k==='merge'?T('اندمجت مدار في رفّ. مقابل كل وحدة ','Madar merged into Raff. Ratio ')+r.toFixed(3)+' · '+v+T(' وحدات جديدة ونقد ',' new shares plus ')+money(c):k==='bankrupt'?T('أفلست غرس بعد تعثر السداد. شُطبت وحداتك وعددها ','Ghars defaulted. Units written off ')+v:T('استحواذ على وميض بعلاوة 25% مع التقريب. حصيلتك ','Wameed acquired at a rounded 25% premium. Proceeds ')+money(v)).join('')
  const quarter=i=>T('سنة ','Year ')+Math.ceil(i/4)+T(' · الربع ',' · Q')+((i-1)%4+1)
  content=`<div class="coach23"><small>${q===20?T('انتهت السنوات الخمس','Five years complete'):T('القرار المقبل · ','Next decision · ')+quarter(q+1)}</small><h2 dir="ltr">${money(value)} &nbsp; ${((value-100000)/1000).toFixed(2)}%</h2><svg viewBox="0 0 600 130" width="100%" role="img" aria-label="${T('تغيّر قيمة المحفظة','Portfolio value')}">${[10,63,117].map(y=>`<path d="M10 ${y}H590" stroke="#ffffff38"/>`).join('')}<polyline points="${points.join(' ')}" stroke="#7af5c4" fill="none" stroke-width="3"/>${points.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="4" fill="white"><title>${money(series[i])}</title></circle>`).join('')}</svg>${row20(T('النقد المتاح','Available cash'),money(p.cash))}${q?'<p>'+T('مؤشر السوق ','Market index change ')+p.log.at(-1).cycle+'% · '+event(p.log.at(-1))+'</p>':''}</div>`
  content+=block(`<h2>${T('محفظة السنوات الخمس','Five-year portfolio')}</h2><p>${T('تبدأ بـ 100,000 دولار افتراضي. اكتب عدد الوحدات للشراء أو عددًا سالبًا للبيع. الصفر للاحتفاظ. تنفيذ الأوامر يقدّم السوق ربع سنة ويحفظ القرار.','Start with $100,000 virtual cash. Enter positive units to buy, negative to sell or zero to hold. Submitting advances and saves one quarter.')}</p><form id="market24">${companies.map((c,i)=>`<div class="firm23"><div><b>${c}</b><p>${p.prices[i]?`<bdi>${p.units[i]} × ${money(p.prices[i])} = ${money(p.units[i]*p.prices[i])}</bdi>`:T('توقف التداول','Delisted')}</p></div>${q<20&&p.prices[i]?field(T('تغيّر الوحدات','Unit change'),'u'+i,`type="number" step="1" min="${-p.units[i]}" value="0" dir="ltr"`):''}</div>`).join('')}<p id="balance24" role="status"></p>${btn(q===20?T('بدء دورة جديدة وحفظ النتيجة السابقة','New cycle with previous score retained'):T('تنفيذ وتقدّم 3 أشهر','Execute and advance 3 months'))}</form>`)
  if(q)content+=block(`<h3>${T('دفتر القرارات','Decision journal')}</h3>`+p.log.slice().reverse().map(x=>`<details><summary>${quarter(x.q)} · ${money(x.value)} ${x.changes.length?'◆':''}</summary><p>${event(x)}</p>${companies.map((c,i)=>x.before[i]?row20(c,`<bdi>${x.orders[i]} @ ${money(x.before[i])} → ${money(x.prices[i])}</bdi>`):'').join('')}</details>`).join(''))
  bind=()=>{
   const f=$('#market24'),orders=v=>p.units.map((_,i)=>Number(v['u'+i]||0))
   if(q<20){
    f.oninput=()=>{const left=p.cash-orders(Object.fromEntries(new FormData(f))).reduce((a,v,i)=>a+v*p.prices[i],0);$('#balance24').textContent=(left>=0?T('المتبقي ','Remaining '):T('رصيد غير كافٍ ','Insufficient cash '))+money(left);f.querySelector('button').disabled=left<0}
    f.oninput()
   }
   form(f,v=>save(q===20?{op:'reset'}:{op:'advance',orders:orders(v)}))
  }
 }
 if(tab==='team'){
  const a=d.team,fs=T('خفض المصروفات|تحسين المنتج|فتح فروع','Cut costs|Improve product|Open branches').split('|'),is=T('احتياطي|تمويل متوازن|تمويل توسع','Reserve|Balanced funding|Expansion funding').split('|')
  const signals=T('تراجع الطلب|استقرار المبيعات|ارتفاع الطلب','Demand slowing|Stable sales|Demand rising').split('|')
  content=block(`<h2>${T('دوري الثنائيات · الموسم الأول','Pairs league · Season one')}</h2><p>${T('مؤسس ومستثمر بحسابين معتمدين. يختار كل طرف قراره سرًا لخمس سنوات، سنة في كل دور. يبدأ الفريق بـ 100,000 دولار. يُنشر الرصيد النهائي برمز الفريق فقط. مشاركة واحدة لكل حساب.','One verified founder and investor per team. Five annual rounds of blind choices from $100,000. Final value appears under a team code. One entry per account.')}</p><p>${T('النمو الأقصى 12% سنويًا. كل درجة ابتعاد عن حالة الطلب تخصم 6 نقاط مئوية للمؤسس و5 للمستثمر، وكل درجة اختلاف بين القرارين تخصم 3. الخيارات مرتبة من التحفظ إلى التوسع.','Maximum growth is 12%. Each step away from demand costs 6 percentage points for the founder and 5 for the investor. Each step of disagreement costs 3. Choices run from defensive to expansion.')}</p>`)
  content+=block('<h3>'+T('بروفة مع شريك افتراضي','Practice with a virtual partner')+'</h3><small>'+T('تجربة مؤقتة خارج الترتيب دون نقاط أو شارات.','Temporary unranked practice without XP or badges.')+'</small><div id="solo24"></div>')
  if(!a)content+=!d.verified?block(T('يلزم حساب عضو معتمد للمشاركة في الدوري. ','A verified member account is required. ')+link17('#path',T('التوثيق','Verification'))):block((me.profile?.kind!=='مستثمر'?`<form id="create24">${btn(T('إنشاء فريق بصفتي مؤسسًا','Create as founder'))}</form>`:'')+(me.profile?.kind!=='رائد أعمال'?`<form id="join24">${field(T('رمز دعوة المؤسس','Founder invitation'),'code','maxlength="45" dir="ltr"')}${btn(T('انضم كمستثمر','Join as investor'))}</form>`:''))
  else{
   const opts=a.side==='founder'?fs:is,y=a.history.length
   content+=block(`<h2>${a.tag} · ${money(a.value)}</h2>`+(a.waiting?`<p>${T('شارك هذا الرمز مع مستثمر واحد داخل ضامن','Share privately with one investor')}</p><code dir="ltr">${a.code}</code><form id="cancel24">${btn(T('إلغاء الدعوة','Cancel invitation'))}</form>`:y===5?T('اكتمل الموسم','Season complete'):`<h3>${T('السنة ','Year ')}${y+1} · ${signals[[1,2,0,2,1][y]]}</h3>`+(a.mine===null?`<form class="actions16" id="vote24">${opts.map((o,i)=>`<button class="primary" value="${i}">${o}</button>`).join('')}</form>`:T('بانتظار الشريك · اختيارك ','Waiting for partner · Your choice ')+opts[a.mine]))+a.history.map(x=>row20(fs[x.founder]+' + '+is[x.investor],x.delta+'% · '+money(x.value))).join(''))
  }
  content+=block(`<button class="outline" id="refresh24">${T('تحديث الدوري','Refresh league')}</button><h3>${T('أفضل 30 فريقًا','Top 30 teams')}</h3>`+(d.board.map(x=>row20(x.tag,money(x.score))).join('')||T('لا نتائج مكتملة بعد','No completed teams yet')))
  bind=()=>{
   const solo=$('#solo24'),phases=[1,2,0,2,1]
   let year=0,cash=100000,founder=true,last=''
   function draw(){
    solo.innerHTML='<p>'+last+'</p><b>'+money(cash)+'</b> · '+(founder?T('مؤسس','Founder'):T('مستثمر','Investor'))+(year===5?'<p>'+T('انتهت البروفة','Practice complete')+'</p>':'<p>'+T('السنة ','Year ')+(year+1)+' · '+signals[phases[year]]+'</p><div class="actions16">'+(founder?fs:is).map((t,i)=>'<button class="primary" data-v="'+i+'">'+t+'</button>').join('')+'</div>')+'<button class="outline" data-v="3">'+T('تبديل الدور والبدء من جديد','Switch role and restart')+'</button>'
   }
   solo.onclick=e=>{
    if(!e.target.matches('[data-v]'))return
    const v=Number(e.target.dataset.v)
    if(v===3){year=0;cash=100000;founder=!founder;last='';return draw()}
    const phase=phases[year],partner=[1,1,0,2,0][year],x=founder?v:partner,y=founder?partner:v
    const delta=12-6*Math.abs(phase-x)-5*Math.abs(phase-y)-3*Math.abs(x-y)
    last=fs[x]+' + '+is[y]+' · '+delta+'%'
    year++;cash=Math.round(cash*(100+delta)/100);draw()
   }
   draw()
   $('#refresh24').onclick=()=>go(page)
   for(const op of ['create','join','vote','cancel'])if($('#'+op+'24'))form($('#'+op+'24'),(v,c)=>save({op,...v,version:a?.rev,choice:Number(c)}))
  }
 }
 if(tab==='coach'){content=coachView24(d);bind=()=>coachBind24(d,n)}
 body(hero(T('مختبر ضامن','Damen Lab'),T('تدريب افتراضي بالكامل. لا توقيع أو تحويل أموال.','Fictional training only. No signatures or transfers.'))+'<section id="ac23" class="stack">'+nav+content+'</section>')
 bind()
}
function actors24(){return T('ليان · التدريب|عمر · الربحية|هالة · النمو|فيصل · المخاطر','Layan · Coach|Omar · Profit|Hala · Growth|Faisal · Risk').split('|')}
function coachView24(d){
 return block(`<div class="nav20">${actors24().map((a,i)=>`<button type="button" class="outline" data-person="${i}">${a}</button>`).join('')}</div><div class="grid23"><div class="stage24"><div id="portrait24"></div><b id="name24"></b><small id="status24" role="status"></small></div><div><div id="chat24" role="log"></div><form id="ask24">${field(T('رسالتك أو عرضك','Your question or offer'),'q','maxlength="300" autocomplete="off"')}<div class="actions16">${btn(T('إرسال','Send'))}<button class="outline" type="button" id="mic24">${T('تحدث','Speak')}</button><button class="outline" type="button" id="read24">${T('استمع','Listen')}</button></div><label><input type="checkbox" name="voice">${T('نطق الردود تلقائيًا','Speak replies')}</label><label id="model24" hidden><input type="checkbox" name="device">${T('استخدام نموذج الجهاز','Use device AI')}</label>${d.available?`<label><input type="checkbox" name="cloud">${T('إرسال الرسالة وآخر 4 تبادلات وملخص المحفظة لمزود الحوار','Send message, four recent turns and portfolio summary to the model provider')}</label>`:''}</form></div></div><small>${T('تظهر الرسالة الصوتية للمراجعة قبل الإرسال. قد يعالج مزود المتصفح الصوت خارجيًا. لا تذكر بيانات حساسة. المحادثات مؤقتة.','Review dictated text before sending. Your browser may process voice remotely. Avoid sensitive data. Chats are temporary.')}</small>`)
}
function coachBind24(d,n){
 const p=d.s.p,total=p.log.at(-1)?.value??100000,actors=actors24(),lang=T('ar-SA','en-US'),money=money24
 const stories=[[],[],[],[]],f=$('#ask24'),field24=f.elements.q,log=$('#chat24'),status=$('#status24'),synth=window.speechSynthesis,SR=window.SpeechRecognition||window.webkitSpeechRecognition
 const start=T('اسألني عن محفظتك، التقييم، التخارج أو الاندماج.|أعرض 100 ألف مقابل 25%. ما هامش الربح؟|أعرض 100 ألف مقابل 18%. كم عميلًا عاد للشراء؟|أعرض 100 ألف مقابل 30%. ما مدة العقود الموقعة؟','Ask about your portfolio, valuation, exits or a merger.|I offer $100k for 25%. What is your margin?|I offer $100k for 18%. How many repeat buyers?|I offer $100k for 30%. What is the contract term?').split('|')
 let actor=0,rec,model,playing,busy=false
 const active=()=>serial===n
 const note=t=>{if(active())status.textContent=t}
 function stop(){playing=null;synth?.cancel();$('#portrait24')?.classList.remove('speaking24')}
 window.stop24=()=>{stop();rec?.abort();model?.destroy()}
 function read(){
  if(!synth||!window.SpeechSynthesisUtterance)return note(T('النطق غير متاح','Speech unavailable'))
  stop()
  const u=playing=new SpeechSynthesisUtterance(stories[actor].at(-1)?.a||start[actor]);u.lang=lang;u.rate=[.96,.9,1.05,.84][actor];u.pitch=[1.04,.86,1.15,.77][actor]
  const voices=synth.getVoices().filter(v=>v.lang.startsWith(lang.slice(0,2)))
  if(voices.length)u.voice=voices[actor%voices.length]
  u.onstart=()=>{if(active()&&u===playing)$('#portrait24').classList.add('speaking24')}
  u.onend=u.onerror=e=>{if(active()&&u===playing){stop();if(e.error)note(T('تعذّر النطق بهذا الجهاز','Speech unavailable on device'))}}
  synth.speak(u)
 }
 function render(){
  log.innerHTML='<p>'+start[actor]+'</p>'+stories[actor].map(x=>`<b>${esc(x.q)}</b><p>${esc(x.a)}</p>`).join('')
  log.scrollTop=log.scrollHeight
 }
 function select(i){
  if(busy)return
  stop();rec?.abort();actor=i;field24.value=''
  $('#portrait24').innerHTML=portrait8(i)
  $('#name24').textContent=actors[i]
  document.querySelectorAll('[data-person]').forEach(x=>x.setAttribute('aria-pressed',String(Number(x.dataset.person)===i)))
  note(T('تدريب محلي تفاعلي','Interactive local training'));render()
 }
 select(0)
 for(const x of document.querySelectorAll('[data-person]'))x.onclick=()=>select(+x.dataset.person)
 $('#read24').onclick=()=>playing?stop():read()
 if(!SR)$('#mic24').disabled=true
 $('#mic24').onclick=()=>{
  if(rec){rec.stop();return}
  stop()
  const r=rec=new SR();r.lang=lang
  r.onresult=e=>{if(active()&&rec===r)field24.value=e.results[0][0].transcript.slice(0,300)}
  r.onend=()=>{if(rec===r){rec=null;note(T('راجع النص أو اكتب رسالتك','Review text or type'))}}
  r.onerror=()=>{rec=null;note(T('تعذّر الإملاء، يمكنك الكتابة','Dictation unavailable. Type instead.'))}
  try{r.start();note(T('أستمع الآن…','Listening…'))}catch{r.onerror()}
 }
 if(window.LanguageModel?.availability)window.LanguageModel.availability().then(v=>{if(active()&&v==='available')$('#model24').hidden=false}).catch(()=>{})
 function local(q,h){
  const text=q.toLowerCase().replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632))
  if(actor){
   const floor=[0,20,14,24][actor],target=[0,25,18,30][actor],request=T('|أرسل تكلفة الوحدة وسعر البيع لحساب الهامش.|أريد نسبة تكرار الشراء خلال ثلاثة أشهر.|أحتاج مدة العقد وشرط الإلغاء.','|Show unit cost and selling price to check margin.|Show three-month repeat purchase rate.|Show contract term and cancellation clause.').split('|')[actor]
   const nums=text.match(/[0-9]+(?:[.][0-9]+)?/g)?.map(Number)||[]
   if(actor===1&&nums.length===2&&/تكلف|cost/.test(text)&&/سعر|price/.test(text)&&!/%|٪/.test(text)){
    const [cost,price]=text.search(/تكلف|cost/)<text.search(/سعر|price/)?nums:nums.reverse()
    if(price>0)return T('هامش الربح الإجمالي ','Gross margin ')+((price-cost)/price*100).toFixed(1)+'%. '+T('ما مصروفات التشغيل التي يغطيها؟','Which operating expenses must it cover?')
   }
   if(actor===2&&nums.length===2&&/عاد|تكرار|repeat/.test(text)&&nums[1]>=nums[0]&&nums[1]>0)return T('معدل العودة ','Repeat rate ')+(100*nums[0]/nums[1]).toFixed(1)+'%. '+T('ما تكلفة اكتساب العميل الجديد؟','How much does a new customer cost?')
   if(actor===3&&nums.length&&/شهر|أشهر|month/.test(text))return T('أريد مقارنة مدة العقد بعدد أشهر السيولة. هل يمكن للعميل فسخ العقد مبكرًا؟','Compare contract duration with runway. Can the client terminate early?')
   const pct=Number(text.match(/([0-9]+(?:[.][0-9]+)?)\s*(?:%|٪|بالمئة|بالمية|percent)/)?.[1])
   if(pct>0&&pct<100){
    const counter=Math.max(floor,target-Math.min(h.length+1,5))
    return (pct>=counter?T('النسبة مقبولة مبدئيًا في التمرين. ','Provisionally acceptable for this exercise. '):T('عرضي المقابل لنفس مبلغ 100 ألف دولار ','My counter for the same $100k is ')+counter+'%. ')+T('تقييمك بعد الجولة ','Your post-money valuation ')+money(Math.round(10000000/pct))+'. '+request
   }
   return request+' '+T('ما نسبة الملكية المقابلة لـ 100 ألف دولار؟ اكتب مثلًا 18%.','What equity for $100k? Try 18%.')
  }
  if(/merg|دمج|اندماج/.test(text))return T('في المختبر تُحوّل قيمة وحدات الشركة المندمجة إلى وحدات كاملة في المشتري ويُردّ الفرق نقدًا. راجع دفتر القرارات.','In the lab, merged holdings become whole buyer shares plus cash for fractions. Check your journal.')
  if(/exit|بيع|تخارج|استحواذ|buyout/.test(text))return T('للخروج من شركة أدخل عدد وحداتك بالسالب. الاستحواذ النقدي يغلق المركز تلقائيًا.','Enter the negative of your units to exit. A cash acquisition closes the position automatically.')
  if(/تقييم|حص[هة]|valu|equity/.test(text))return T('اقسم الاستثمار على نسبة الملكية ككسر عشري. 100 ألف مقابل 20% تعني 500 ألف بعد الجولة و400 ألف قبلها. جرّب عرضك مع عمر.','Divide investment by fractional ownership. $100k for 20% implies $500k post-money and $400k pre-money. Try negotiating with Omar.')
  if(/إفلاس|افلاس|bankrupt/.test(text))return T('في هذا السيناريو شُطبت قيمة الأسهم بالكامل عند الإفلاس. قارن عدد الوحدات بسعرها قبل التعثر في السجل.','This scenario writes bankrupt shares down to zero. Compare units with prior prices in the journal.')
  const largest=Math.max(...p.units.map((v,i)=>v*p.prices[i]))
  return T('محفظتك ','Your portfolio ')+money(total)+T('، والنقد ',' with cash ')+money(p.cash)+'. '+(largest?T('هبوط أكبر مركز 10% يخفض القيمة بنحو ','A 10% drop in your largest holding costs about ')+money(Math.round(largest/10)):T('لا توجد حصص مفتوحة. قارن أثر شراء 10 وحدات من شركة واحدة بتقسيمها بين شركتين.','No open positions. Compare ten units of one company against splitting across two.'))
 }
 form(f,async v=>{
  if(busy||!v.q.trim())return
  busy=true;stop();rec?.abort()
  const h=stories[actor],history=h.slice(-4),q=v.q.trim()
  let a,source=T('تدريب محلي تفاعلي','Interactive local training')
  note(T('جارٍ تحضير الرد…','Preparing reply…'))
  try{
   if(v.cloud){a=(await api('lab24',{op:'coach',actor,history,q,en:lang==='en-US',consent:true})).answer;source=T('نموذج خارجي','External model')}
   else if(v.device){
    model??=await window.LanguageModel.create()
    if(!active()){model.destroy();return}
    a=(await model.prompt(JSON.stringify({task:'Respond briefly in '+lang+' as a fictional coach or investor. Training only, no real transactions.',persona:actors[actor],opening:start[actor],cash:p.cash,value:total,history,q}))).slice(0,700)
    source=T('نموذج الجهاز','On-device AI')
    model.destroy();model=null
   }
  }catch{source=T('النموذج غير متاح · رد محلي','Model unavailable · local response')}
  finally{busy=false}
  if(!active())return
  h.push({q,a:a||local(q,h)});field24.value='';render();note(source);if(v.voice)read()
 })
}
