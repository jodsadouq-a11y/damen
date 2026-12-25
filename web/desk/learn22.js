const lessons22=[
 [T('تقييم الجولة','Round valuation'),T('عند إصدار حصص جديدة، اقسم التمويل على الحصة ككسر عشري للحصول على التقييم بعد الجولة، ثم اطرح التمويل لمعرفة التقييم قبلها.','For a primary issue, divide funding by the new equity fraction for post-money value. Subtract funding for pre-money value.'),
 [[T('التمويل','Funding'),100000],[T('الحصة %','Equity %'),20,'pct']],
 (m,s)=>[[T('قبل الجولة','Pre-money'),m*100/s-m],[T('بعد الجولة','Post-money'),m*100/s]],
 T('استثمار 40 ألفًا مقابل 20%، كم التقييم قبل الجولة؟','40k for 20%. Pre-money value?'),['160,000','200,000','240,000'],0,'40,000 ÷ 0.20 − 40,000 = 160,000'],
 [T('تخفيف الملكية','Dilution'),T('تُضرب حصتك السابقة في النسبة المتبقية للمالكين السابقين. يفترض المثال أنك لا تستثمر في الجولة الجديدة ولا توجد أدوات قابلة للتحويل.','Multiply your original stake by the portion retained by old owners. Assumes no participation in the new round and no convertibles.'),
 [[T('حصتك الحالية %','Current stake %'),70,'pct'],[T('الحصة المصدرة %','New issue %'),20,'pct']],
 (p,s)=>[[T('حصتك الجديدة','New stake'),p*(1-s/100),'%'],[T('الانخفاض بالنقاط','Point decrease'),p*s/100,'pp']],
 T('حصة 60% بعد إصدار 25% لمستثمر جديد؟','60% diluted by a 25% new issue?'),['35%','45%','50%'],1,'60% × 0.75 = 45%'],
 [T('مدة السيولة','Cash runway'),T('اطرح المقبوضات الشهرية من المدفوعات. إذا كان الناتج موجبًا، اقسم النقد المتاح عليه لتقدير عدد الأشهر عند ثبات التدفقات.','Subtract monthly receipts from payments. When positive, divide cash by this burn to estimate months at constant flows.'),
 [[T('النقد','Cash'),45000],[T('المقبوضات الشهرية','Monthly receipts'),12000],[T('المدفوعات الشهرية','Monthly payments'),17000]],
 (c,r,p)=>[[T('صافي الاستهلاك','Net burn'),p-r],[T('المدة','Runway'),p>r?c/(p-r):T('لا يوجد استنزاف صافٍ','No net burn'),T('شهر','months')]],
 T('رصيد 30 ألفًا وعجز شهري 5 آلاف، كم شهرًا؟','30k cash and 5k monthly deficit. Months?'),['3','5','6'],2,'30,000 ÷ 5,000 = 6'],
 [T('نقطة التعادل','Break-even'),T('اقسم التكلفة الثابتة على الفرق بين سعر الوحدة وتكلفتها المتغيرة، ثم قرّب إلى الوحدة الصحيحة الأعلى.','Divide fixed costs by unit price less variable cost. Round up to a whole unit.'),
 [[T('التكاليف الثابتة','Fixed costs'),3000],[T('سعر البيع','Unit price'),50],[T('تكلفة الوحدة المتغيرة','Variable unit cost'),32]],
 (f,p,v)=>[[T('هامش مساهمة الوحدة','Unit contribution'),p-v],[T('وحدات التعادل','Break-even units'),f===0?0:p>v?Math.ceil(f/(p-v)-1e-9):T('غير ممكن بهذه الأسعار','Not reached at this price'),'']],
 T('تكلفة ثابتة 900 وهامش الوحدة 15، كم وحدة للتعادل؟','Fixed costs 900 and unit contribution 15. Units?'),['60','75','90'],0,'900 ÷ 15 = 60'],
 [T('توزيعات الأرباح','Dividends'),T('اضرب الفائض في نسبة التوزيع، ثم اضرب المبلغ الموزع في حصتك. يُفترض تساوي حقوق الحصص وتوفر النقد.','Multiply surplus by payout rate and then by your stake. Assumes equal distribution rights and sufficient cash.'),
 [[T('الفائض','Surplus'),25000],[T('نسبة التوزيع %','Payout %'),40,'pct'],[T('حصتك %','Your stake %'),12,'pct']],
 (p,r,s)=>[[T('المبلغ الموزع','Distributed'),p*r/100],[T('حصتك من التوزيع','Your payout'),p*r*s/10000],[T('المحتجز','Retained'),p*(1-r/100)]],
 T('مبلغ موزع 10 آلاف وحصتك 15%، كم نصيبك؟','10k payout pool and a 15% stake. Your payout?'),['1,000','1,500','2,000'],1,'10,000 × 0.15 = 1,500'],
 [T('العائد عند التخارج','Exit return'),T('اجمع حصيلة البيع والتوزيعات واطرح تكلفة استثمارك والرسوم. اقسم الناتج على الاستثمار للحصول على عائد إجمالي غير سنوي قبل الضرائب.','Add sale proceeds and distributions, subtract invested capital and fees, then divide by invested capital. Total pre-tax return, not annualized.'),
 [[T('الاستثمار الأصلي','Investment'),40000,'positive'],[T('قيمة بيع الحصة','Sale proceeds'),56000],[T('التوزيعات المستلمة','Distributions'),2000],[T('الرسوم','Fees'),1000]],
 (m,p,d,f)=>[[T('الربح أو الخسارة','Gain or loss'),p+d-f-m],[T('العائد الإجمالي','Total return'),100*(p+d-f-m)/m,'%']],
 T('استثمار 100 وبيع بـ80 دون رسوم أو أرباح أخرى. العائد؟','Invest 100 and sell for 80 without other cash flows. Return?'),['20%','0%','−20%'],2,'(80 − 100) ÷ 100 = −20%']
]
function learn22(){
 const investor=page.split('/')[1]==='investor',ids=investor?[0,1,4,5]:[0,1,2,3],base='#learn/'+(investor?'investor':'founder')+'/'
 const k=ids.includes(+page.split('/')[2])?+page.split('/')[2]:ids[0]
 const [title,lesson,inputs,calc,question,answers,correct,explain]=lessons22[k]
 const saved=i=>{try{return localStorage['damen22-'+i]==='yes'}catch{return false}}
 const path=inv=>'<a class="'+(inv===investor?'primary':'outline')+'" href="#learn/'+(inv?'investor':'founder')+'">'+(inv?T('مسار المستثمر','Investor path'):T('مسار المؤسس','Founder path'))+'</a>'
 body(hero(T('حاسبات ودروس الاستثمار','Investment learning lab'),T('غيّر الأرقام ثم اختبر فهمك. أمثلة تعليمية لا تتنبأ بالعوائد.','Explore a scenario and test your understanding. Educational examples only.'))+'<div class="stack" id="learn22"><div class="actions16">'+path(false)+path(true)+'</div><div class="nav20">'+ids.map(i=>'<a class="'+(k===i?'on20':'')+'" href="'+base+i+'">'+(saved(i)?'✓ ':'')+lessons22[i][0]+'</a>').join('')+'</div>'+
 block('<small>'+T('درس ','Lesson ')+(ids.indexOf(k)+1)+' / 4</small><h2>'+title+'</h2><p>'+lesson+'</p><form id="calc22"><div class="cols">'+inputs.map(([t,v,type],i)=>num21(t,'v'+i,v,'.001',type==='positive'||type==='pct'?.001:0,type==='pct'?100:999999999)).join('')+selectBox(T('العملة دون تحويل','Currency · no conversion'),'currency',['ILS','JOD','SAR','USD'])+'</div><div id="results22" aria-live="polite"></div><button type="reset" class="outline">'+T('القيم الأصلية','Reset')+'</button></form>')+
 block('<form id="quiz22"><h3>'+question+'</h3><div class="actions16">'+answers.map((a,i)=>'<button class="outline" value="'+i+'"><bdi>'+a+'</bdi></button>').join('')+'</div><output role="status"></output></form><small>'+T('تُحفظ علامات الدروس المكتملة على هذا الجهاز.','Lesson completion is stored on this device.')+'</small>')+link17('#company/example',T('طبّق في المجلس التجريبي','Try the example board'))+'</div>')
 const f=$('#calc22')
 const draw=()=>{
 $('#results22').innerHTML=!f.checkValidity()?T('راجع القيم والنسب.','Check inputs and percentages.'):calc(...inputs.map((_,i)=>Number(f.elements['v'+i].value))).map(([label,v,unit])=>row20(label,typeof v==='string'?v:unit==null?money(v,f.elements.currency.value):'<bdi>'+Number(v.toFixed(3))+' '+unit+'</bdi>')).join('')
 }
 f.oninput=draw;f.onsubmit=e=>e.preventDefault();f.onreset=()=>setTimeout(draw,0);draw()
 $('#quiz22').onsubmit=e=>{
 e.preventDefault()
 const ok=Number(e.submitter?.value)===correct
 if(ok){try{localStorage['damen22-'+k]='yes'}catch{};$('#learn22 .on20').textContent='✓ '+title}
 $('#quiz22 output').innerHTML=ok?'<p class="green">'+T('صحيح','Correct')+' · <bdi>'+explain+'</bdi></p>'+link17(ids.at(-1)===k?'#company/example':base+ids[ids.indexOf(k)+1],T('متابعة','Continue')):T('حاول مجددًا باستخدام طريقة الحساب في الدرس.','Try again with the lesson formula.')
 }
}
