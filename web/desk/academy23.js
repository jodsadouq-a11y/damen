async function academyPage23(n){
 const d=await api('academy23')
 if(n!==serial)return
 const {s,rev,leaders,nickname,verified}=d
 const routes={home:T('البداية','Overview'),investor:T('المستثمر الملائكي','Angel investor'),founder:T('المؤسس','Founder'),sim:T('المحاكي','Simulator'),cup:T('كأس ضامن','Damen Cup'),cert:T('الشهادات','Credentials')}
 const [,route,unit]=page.split('/'),tab=Object.hasOwn(routes,route)?route:'home'
 const link=(x,t)=>link17('#academy/'+x,t),tracks=['investor','founder'],levels=[T('مبتدئ','Beginner'),T('متوسط','Intermediate'),T('متقدم','Advanced')]
 const lesson=[
 T('حصة المستثمر|التقييم قبل الجولة مليون دولار. تدخل الشركة 250 ألفًا مقابل أسهم جديدة. نقسم الاستثمار على القيمة بعد الجولة، أي 1.25 مليون، فتكون الحصة 20%.|إذا كان التقييم قبل الجولة 800 ألف والاستثمار 200 ألف، فما الحصة؟|25%|20%|من يستلم الأموال عند إصدار أسهم جديدة هنا؟|الشركة|المؤسس شخصيًا','Investor ownership|With a $1M pre-money valuation and $250k in new shares, the company receives $250k. Divide that by $1.25M post-money for 20%.|$800k pre-money and $200k invested. What is the stake?|25%|20%|Who receives this primary investment?|The company|The founder personally'),
 T('اختبار الدليل|لا تخلط بين عقد موقّع ومبلغ محصّل. طابق الفواتير مع حركة البنك للفترة نفسها، واطلب توضيح الفجوة وتواريخ السداد.|كيف تختبر ادعاء التحصيل؟|طابق الفواتير بكشوف الحساب|اكتفِ بعرض الشركة|عقود بقيمة 90 ألفًا ومقبوضات 60 ألفًا، ما الذي يحتاج تفسيرًا؟|التقييم كاملًا|فرق 30 ألفًا','Testing evidence|A signed contract may still be unpaid. Match invoices to bank receipts for the same period. Ask about gaps and payment dates.|How do you test a collection claim?|Reconcile invoices with bank statements|Use the pitch alone|$90k contracted, $60k collected. What needs explanation?|The entire valuation|The $30k difference'),
 T('تخفيف الملكية|إذا حصل مستثمر جديد على 25% من أسهم ما بعد الجولة يتبقى 75% للقدامى. حصتك السابقة 20% تصبح 15% عند عدم مشاركتك وغياب الحقوق الخاصة.|إذا ملكت 30% ثم صدرت أسهم تعادل 20% بعد الجولة، فكم يبقى لك؟|10%|24%|هل انخفاض النسبة يعني دائمًا انخفاض قيمة حصتك؟|نعم|يتوقف ذلك على التقييم','Dilution|Issuing 25% post-round leaves 75% for existing holders. Without participation or special rights, 20% becomes 15%.|You have 30%. New shares represent 20% post-round. What remains yours?|10%|24%|Does dilution always reduce stake value?|Yes|It depends on valuation'),
 T('اختبار المشكلة|قبل بناء تطبيق لإدارة المخزون، اسأل عن آخر مرة نفدت فيها سلعة وتكلفة التأخير. جرّب التنبيه في خمسة متاجر وقارن أيام النفاد خلال فترتين متساويتين.|أي سؤال يعطي دليلًا أقوى؟|كم طلبًا خسرت الأسبوع الماضي؟|هل تحب فكرتي؟|ماذا تقيس في التجربة؟|أيام النفاد قبل وبعد|عدد شرائح العرض','Problem discovery|Ask about the last stockout and its cost. Pilot an alert in five shops and compare days out of stock over equal periods.|Which interview question provides stronger evidence?|How many orders did you lose last week?|Do you like my idea?|What do you measure?|Stockout days before and after|Pitch slide count'),
 T('عمر السيولة|رصيد 60 ألفًا مع مدفوعات شهرية 15 ألفًا ومقبوضات 5 آلاف. الاستهلاك الصافي 10 آلاف شهريًا، فيكفي الرصيد ستة أشهر إذا استمرت التدفقات نفسها.|رصيد 40 ألفًا، دفع شهري 12 ألفًا وتحصيل 4 آلاف، كم شهرًا؟|3|5|إذا تساوت المقبوضات والمدفوعات؟|لا استهلاك صافٍ في هذا النموذج|ينفد الرصيد فورًا','Cash runway|With $60k cash, $15k monthly outflow and $5k inflow, net burn is $10k. Runway is six months at this rate.|$40k cash, $12k out and $4k in each month. How many months?|3|5|What if receipts equal payments?|Zero net burn in this model|Cash runs out immediately'),
 T('عرض قابل للفحص|اربط مبلغ التمويل بمدة محددة ومعيار إنجاز وموعد مراجعة. إذا كان الهدف 20 اشتراكًا مدفوعًا، جهّز سجل سداد يمكن مطابقته بعد إخفاء البيانات الشخصية.|أي هدف يمكن مراجعته؟|20 اشتراكًا مدفوعًا خلال شهر|نمو قوي قريبًا|أي دليل يناسب الهدف؟|مشاهدات الإعلان|سجل المدفوعات للفترة','A verifiable pitch|Connect funding to a timeline, milestone and review date. For 20 paid subscriptions, prepare a redacted payment record for reconciliation.|Which target is reviewable?|20 paid subscribers in one month|Strong growth soon|Which evidence fits?|Ad views|Payment records for the period')
 ].map(x=>x.split('|'))
 const usd=x=>'$'+x.toLocaleString('en-US'),sum=p=>p.history.at(-1)?.value??100000
 const preferred=me.profile?.kind==='رائد أعمال'?1:0
 const k=tracks.includes(tab)?tracks.indexOf(tab):preferred,track=tracks[k],done=s.passed[k],next=k*3+done
 const tabs='<div class="nav20">'+Object.entries(routes).map(([x,t])=>`<a href="#academy/${x}" class="${x===tab?'on20':''}">${t}</a>`).join('')+'</div>'
 const coach=(p)=>{
  const total=sum(p),risk=p.shares.findIndex((v,i)=>v*p.prices[i]>total*.6),last=p.history.at(-1)
  let msg=done<3?(s.errors[next]?T('تعثر متكرر؟ أعد المثال بأرقام مختلفة ثم حاول مجددًا. عدد المحاولات غير المكتملة ','Try the example with new numbers. Unsuccessful attempts ')+s.errors[next]+' · ':T('خطوتك التالية في المسار هي ','Next lesson · '))+lesson[next][0]:s.trained?T('أكملت شروط الشهادة. راجع متطلبات المقعد قبل البث.','Certificate earned. Check the live seat requirements.'):T('أنهيت الدروس. أكمل جولات المحاكاة الست مع صفقة واحدة على الأقل.','Lessons passed. Complete all six practice rounds with at least one trade.')
  if(risk>=0)msg+=' '+T('أكثر من 60% من محفظتك في شركة واحدة. احسب أثر هبوطها 10%، وهو نحو ','Over 60% in one company. A 10% drop would cost about ')+usd(Math.round(p.shares[risk]*p.prices[risk]*.1))
  else if(last&&total<100000)msg+=' '+T('احسب الارتفاع اللازم للعودة لرأس المال من القيمة الحالية، وهو ','The gain needed to recover from here is ')+((100000/total-1)*100).toFixed(2)+'%'
  return `<div class="coach23"><b>${T('مدرّبي الشخصي','My coach')}</b><p>${msg}</p><small>${T('إرشاد آلي يعتمد على نتائجك وتوزيع محفظتك','Rule-based feedback from your scores and holdings')}</small></div>`
 }
 let out='',bind=()=>{}
 const save=async(b,to=page)=>{await api('academy23',{...b,rev});go(to)}
 if(tab==='home'){
  out=block('<div class="actions16">'+link17('#world',T('عالم ضامن','Damen World'))+link17('#lab',T('المحاكاة الاحترافية','Five-year lab'))+link17('#lab/coach',T('المدرب والمفاوضات','Coach and negotiations'))+link17('#lab/team',T('دوري الفرق','Team league'))+'</div>')+`<div class="counters">${stat(s.passed[0]+s.passed[1]+' / 6',T('دروس مجتازة','Lessons passed'))+stat(usd(sum(s.practice)),T('قيمة المحفظة التدريبية','Practice equity'))+stat(Object.keys(s.cert).length,T('شهادات إتمام','Certificates'))}</div>`+
  '<div class="grid23">'+[preferred,1-preferred].map(i=>block(`<small>0${i+1} · ${s.passed[i]} / 3</small><h2>${routes[tracks[i]]}</h2><progress value="${s.passed[i]}" max="3"></progress><p>${lesson.slice(i*3,i*3+3).map(a=>a[0]).join(' · ')}</p>${link(tracks[i],T('افتح المسار','Open track'))}`)).join('')+'</div>'+coach(s.practice)+block(`<h2>${T('من التعلّم إلى مقعد البث','From lessons to live seats')}</h2><p>${T('اجتز الاختبارات الثلاثة لمسارك وأكمل ست جولات تدريبية بصفقة واحدة على الأقل. تكفي تجربة واحدة للمسارين. تحتاج بعدها إلى حساب معتمد بالصفة المناسبة، ومشروع مؤهل للمؤسس، وقبول المشرف. لا تشترط المسابقة للمشاركة.','Pass three quizzes and finish six practice rounds with at least one trade. One simulation counts for both tracks. Seats require a verified matching role, an approved venture for founders and moderator approval. Competition is optional.')}</p><div class="actions16">${link('sim',routes.sim)+link17('#path',T('مركز التأهيل','Readiness'))+link17('#learn/'+track,T('الحاسبات','Calculators'))}</div>`)
 }else if(tracks.includes(tab)){
  const l=['0','1','2'].includes(unit)&&+unit<=done?+unit:Math.min(done,2),i=k*3+l,a=lesson[i]
  out='<div class="nav20">'+levels.map((t,j)=>j>done?`<span>○ ${t}</span>`:`<a class="${j===l?'on20':''}" href="#academy/${track}/${j}">${j<done?'✓ ':''}${t}</a>`).join('')+'</div>'
  out+=block(`<div class="grid23"><video controls playsinline preload="metadata" aria-label="${a[0]}" src="/academy/${i}.mp4"></video><div><small>${levels[l]} · ${T('شرح مرئي صامت بالعربية','Silent Arabic video')} · 00:27</small><h2>${a[0]}</h2><p>${a[1]}</p>${link17('#learn/'+track,T('جرّب الحاسبات','Try calculators'))}</div></div>`)
  out+=l<done?block('✓ '+T('اجتزت الاختبار','Quiz passed')+' '+(done===3?s.trained?link('cert',routes.cert):link('sim',routes.sim):link(track+'/'+done,T('الدرس التالي','Next lesson')))):
  block(`<form id="quiz23"><h3>${T('اختبار المستوى · مطلوب إجابتان صحيحتان','Level quiz · Both answers required')}</h3>${[2,5].map((j,q)=>`<fieldset><legend>${a[j]}</legend>${[0,1].map(v=>`<label><input type="radio" name="q${q}" value="${v}" required> ${a[j+1+v]}</label>`).join('')}</fieldset>`).join('')}<p role="status" id="result23"></p>${btn(T('تقييم الإجابات','Check answers'))}</form>`)
  out+=coach(s.practice)
  bind=()=>{if($('#quiz23'))form($('#quiz23'),async v=>{
   const r=await api('academy23',{op:'quiz',rev:d.rev,track,level:l,answers:[+v.q0,+v.q1]})
   if(r.misses.length){d.rev++;$('#result23').textContent=T('راجع المثال وأعد الإجابة عن ','Review the example and retry ')+r.misses.map(j=>a[2+j*3]).join(' · ');return}
   go(l<2?'academy/'+track+'/'+(l+1):s.trained?'academy/cert':'academy/sim')
  })}
 }

 if(tab==='cert'){
  out=tracks.map(t=>{
   const c=s.cert[t]
   return block(`<h2>${routes[t]}</h2>`+(c?`<div class="seal23"><small>DAMEN ACADEMY · 23</small><h2>${T('شهادة إتمام','Certificate of completion')} · ${routes[t]}</h2><h3>${esc(c.name)}</h3><p>${dateText(c.at)}</p><code dir="ltr">${c.code}</code></div>`:link(t,T('متابعة المسار','Continue track'))+(s.trained?'':link('sim',routes.sim))))
  }).join('')+block(`<form id="check23">${field(T('رقم التحقق الداخلي','Internal verification code'),'code','maxlength="60" dir="ltr"')}<p>${T('عند مشاركة الرقم يستطيع عضو المنصة رؤية اسم الشهادة والمسار والتاريخ. الشهادة تعليمية داخلية فقط.','Members with this code can view the issued name, track and date. For internal learning only.')}</p>${btn(T('تحقق','Verify'))}<p role="status" id="found23"></p></form>`)+block(`<p>${T('يتطلب طلب المقعد اعتماد الحساب بالصفة المناسبة وموافقة المشرف، وتأهيل المشروع للمؤسس.','Seat requests require a verified matching role, moderator approval and venture clearance for founders.')}</p>${link17('#path',T('التحقق والتأهيل','Readiness'))+link17('#live',T('جلسات الاستثمار','Live sessions'))}`)
  bind=()=>form($('#check23'),async v=>{
   const {found}=await api('academy23',{op:'verify',code:v.code})
   $('#found23').textContent=found?'✓ '+[found.name,routes[found.track],dateText(found.issued)].join(' · '):T('لا توجد شهادة بهذا الرقم','Unknown certificate')
  })
 }
 if(tab==='sim'||tab==='cup'){
  const cup=tab==='cup',mode=cup?'cup':'practice',p=s[mode],round=p.history.length,total=sum(p)
  const firms=[T('رفّ · تجارة فلسطينية','Raff · Palestinian retail'),T('مدار · نقل أردني','Madar · Jordanian logistics'),T('وميض · طاقة سعودية','Wameed · Saudi energy')]
  const news=T('عقد توريد يرفع مبيعات رفّ|مدار تفتتح مركز توزيع|وميض تفوز بعقد طاقة|ارتفاع تكلفة الائتمان يضغط على السوق|عودة الطلب على التجارة وتراجع دعم الطاقة|ارتفاع طلبات الشحن والطاقة','New supply deal boosts Raff|Madar opens a hub|Wameed wins an energy contract|Higher credit costs weigh on all firms|Retail rebounds as energy subsidies fall|Shipping and power orders rise').split('|')
  const rank=()=>block(`<h2>${T('ترتيب الموسم الأول · أعلى 50','Season one · Top 50')}</h2><p>${T('الترتيب بالقيمة النهائية بعد 6 جولات متطابقة للجميع. القيم المتساوية تتشارك المركز. النشر اختياري برمز عشوائي.','Final value after six common rounds. Equal scores tie. Publishing with a random alias is optional.')}</p>`+(leaders.map((a,j)=>row20((1+leaders.findIndex(x=>x.score===a.score))+' · '+a.nickname+(nickname===a.nickname?' ✓':''),usd(a.score))).join('')||T('لا توجد نتائج منشورة بعد','No published scores yet'))+(round===6&&!me.admin?`<form id="publish23">${btn(nickname?T('إخفاء نتيجتي','Hide my score'):T('نشر نتيجتي','Publish my score'))}</form>`:''))
  if(cup&&(!verified&&!me.admin||!s.trained))out=block(`<h2>${T('موسم الشركات الناشئة','Venture season')}</h2><p>${T('المشاركة بحساب معتمد بعد إتمام التدريب. محاولة واحدة برصيد مستقل.','One attempt with a separate balance after verification and practice.')}</p>${link('sim',routes.sim)+link17('#path',T('التوثيق','Verification'))}`)+rank()
  else{
   out=(cup&&me.admin?block(T('معاينة الإدارة خارج الترتيب','Admin preview excluded from rankings')):'')+block(`<small>${cup?T('الموسم الأول · محاولة واحدة','Season one · One attempt'):T('تدريب حر · قابل للإعادة','Repeatable practice')}</small><h2>${T('الجولات المكتملة','Rounds completed')} ${round} / 6</h2><progress max="6" value="${round}"></progress><p>${T('تبدأ بمبلغ 100,000 دولار افتراضي. أدخل عدد الوحدات للشراء أو رقمًا سالبًا للبيع، واترك الصفر للاحتفاظ. تنفّذ الأوامر بالأسعار المعروضة ثم يتغير السوق. يلزم تنفيذ صفقة واحدة على الأقل.','Start with $100,000 virtual cash. Positive units buy, negative sell, zero holds. Orders execute at shown prices before the next event. Make at least one trade.')}</p>`)+
   `<div class="counters">${stat(usd(total),T('قيمة المحفظة','Equity'))+stat(usd(p.cash),T('النقد','Cash'))+stat(((total-100000)/1000).toFixed(2)+'%',T('العائد التراكمي','Total return'))}</div>`+
   block(`<form id="trade23">${firms.map((f,i)=>{
    const diff=p.prices[i]-(p.history.at(-2)?.prices[i]??100)
    return `<div class="firm23"><div><b>${f}</b><p dir="ltr">${usd(p.prices[i])} (${diff>0?'+':''}${diff}) · ${p.shares[i]} × ${usd(p.prices[i])} = ${usd(p.shares[i]*p.prices[i])}</p></div>${round<6?field(T('تغيير الوحدات','Unit change'),'f'+i,'type="number" dir="ltr" step="1" min="'+(-p.shares[i])+'" max="50000" value="0"'):''}</div>`
   }).join('')}${round<6?`<p id="cash23" role="status"></p>${btn(T('تنفيذ وانتقال للجولة ','Execute round ')+(round+1))}`:`<h2>${T('اكتملت المحاكاة','Simulation complete')}</h2>${cup?'':link('cert',routes.cert)+link('cup',routes.cup)}`}</form>`)+
   (cup?rank():'')+coach(p)+(round?block(`<h3>${T('سجل السوق والمحفظة','Market and portfolio history')}</h3>`+p.history.map((h,j)=>`<div>${row20((j+1)+' · '+news[h.e],usd(h.value))}<small>${firms.map((f,i)=>f.split(' · ')[0]+' '+(h.lots[i]>0?'+':'')+h.lots[i]+' → '+usd(h.prices[i])).join(' / ')}</small></div>`).reverse().join('')):'')+
   (!cup&&round?block(`<form id="reset23"><label><input type="checkbox" required> ${T('مسح سجل التدريب فقط مع حفظ التأهيل والشهادات','Clear practice history only, keeping qualifications and certificates')}</label>${btn(T('إعادة التدريب','Reset practice'))}</form>`):'')
   bind=()=>{
    if($('#publish23'))form($('#publish23'),()=>save({op:'publish',visible:!nickname}))
    if($('#reset23'))form($('#reset23'),()=>save({op:'restart'}))
    if(round===6)return
    const el=$('#trade23'),lots=v=>p.prices.map((_,i)=>Number(v['f'+i]))
    el.oninput=()=>{
     const left=p.cash-lots(Object.fromEntries(new FormData(el))).reduce((a,v,i)=>a+v*p.prices[i],0)
     $('#cash23').textContent=(left<0?T('رصيد غير كافٍ ','Insufficient balance '):T('النقد بعد الأوامر ','Cash after orders '))+usd(left)
     el.querySelector('button').disabled=left<0
    }
    el.oninput()
    form(el,v=>save({op:'round',mode,lots:lots(v)}))
   }
  }
 }
 body(hero(tab==='home'?T('أكاديمية ضامن','Damen Academy'):routes[tab],T('مختبر تعليمي بشركات وأموال افتراضية. لا توجد معاملات مالية حقيقية.','Learn with fictional ventures and virtual money. No real transactions.'))+'<section id="ac23" class="stack">'+tabs+out+'</section>')
 bind()
}
