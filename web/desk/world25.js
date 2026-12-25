async function worldPage25(n){
 const d=await api('world25')
 if(n!==serial)return
 const {s,turn,day,tag,firms,news,history}=d,f=s.firm,usd=money24
 const tabs={market:T('السوق','Market'),news:T('النشرة','News'),business:T('شركتي','Company'),agents:T('المستثمرون','Investors'),wallet:T('محفظتي','Portfolio'),cup:T('البطولة','Cup')}
 const [,key,arg]=page.split('/'),tab=Object.hasOwn(tabs,key)?key:'market'
 const sector=T('التجارة|الطاقة|الصحة|الزراعة|التقنية|النقل|التعليم|الصناعة','Retail|Energy|Health|Agriculture|Technology|Logistics|Education|Industry').split('|')
 const countries=T('فلسطين|الأردن|السعودية','Palestine|Jordan|Saudi Arabia').split('|')
 const roots=T('سند|نواة|أفق|منارة|غصن|روافد|نماء|جسر|مزن|مدى|مرسى|قمة|أثر|واحة|طيف|وصلة|بذرة|قمرة|نبض|سراج|مدار|ريادة|بيان|سحابة|خطوة|ركن|ريشة|وعد|فلك|بوصلة','Sanad|Nawa|Ufuq|Manara|Ghusn|Rawafid|Namaa|Jisr|Muzn|Mada|Marsa|Qimma|Athar|Waha|Tayf|Wasla|Bithra|Qamra|Nabd|Siraj|Madar|Riyada|Bayan|Sahaba|Khatwa|Rukn|Risha|Waad|Falak|Bousla').split('|')
 const name=i=>roots[(Math.floor(i/8)+day+3*(i%8))%30]+' '+sector[i%8]
 const sign=x=>(x>0?'+':'')+x+'%',round=t=>T('جولة ','Round ')+(t+1),season=y=>new Date(y*86400000).toISOString().slice(0,10)
 const link=(k,t)=>link17('#world/'+k,t)
 const go25=async b=>{await api('world25',{...b,turn,day,rev:d.rev});if(n===serial)go(page)}
 const nav='<div class="nav20">'+Object.entries(tabs).map(([k,t])=>`<a href="#world/${k}" class="${tab===k?'on20':''}">${t}</a>`).join('')+'</div>'
 const options25=items=>items.map((x,i)=>`<option value="${i}">${x}</option>`).join('')
 const line=(x,y)=>row20(x,`<bdi>${y}</bdi>`)
 const chart=(a,col='#148772')=>{
  const lo=Math.min(...a),hi=Math.max(...a)
  const pts=a.map((v,i)=>[4+152*i/Math.max(1,a.length-1),38-32*(v-lo)/Math.max(1,hi-lo)])
  return `<svg viewBox="0 0 160 44" width="100%" aria-hidden="true"><polyline points="${pts.join(' ')}" stroke="${col}" stroke-width="2.5" fill="none" stroke-linejoin="round"/><circle cx="${pts.at(-1)[0]}" cy="${pts.at(-1)[1]}" r="3" fill="${col}"/></svg>`
 }
 const headline=x=>x.crisis?T('أزمة ائتمان تضغط على جميع القطاعات','Credit squeeze hits every sector'):[T('ارتفاع الطلب على ','Demand jumps in '),T('عقود تصدير تدعم ','Export contracts boost '),T('موجة تمويل في ','Funding surge in ')][x.kind]+sector[x.hot]
 const brief=x=>`<div class="brief25"><small>${round(x.t)}</small><h3>${headline(x)}</h3><p>${sector[x.hot]} <bdi>${x.crisis?'+1%':'+7%'}</bdi> · ${sector[x.cold]} <bdi>${x.crisis?'−11%':'−5%'}</bdi> · ${T('باقي القطاعات','Others')} <bdi>${x.crisis?'−6%':'0%'}</bdi></p></div>`
 const stats=`<div class="counters">${stat(usd(d.total),T('صافي الثروة','Net worth'))+stat(usd(s.cash),T('نقد المحفظة','Portfolio cash'))+stat(usd(d.value-s.cash),T('الأسهم','Stocks'))}</div>`
 const stamp=season(day)+' · '+round(turn)+' / 48'
 let out='',bind=()=>{}
 if(tab==='market'){
  const shown=Number(arg)
  const selected=firms[shown]
  if(selected){
   const x=selected,i=x.i,u=s.holds[i]||0
   out=block(`<div class="grid23"><div><small>${countries[x.c]} · D${i+1}</small><h2>${name(i)}</h2><h3 dir="ltr">${usd(x.current)} · ${sign(x.change)}</h3>${chart(x.trend)}<p>${T('آخر الأسعار','Recent prices')} <bdi>${x.trend.join(' · ')}</bdi></p></div><form id="order25">${line(T('وحداتي','Units held'),u)}${field(T('شراء بالموجب أو بيع بالسالب','Buy positive, sell negative'),'units',`type="number" min="${-u}" max="${Math.floor(s.cash/x.current)}" step="1" value="${s.cash>=x.current?1:u?-1:0}"`)}<p id="cost25"></p>${btn(T('تثبيت الأمر الافتراضي','Execute simulated trade'))}</form></div>`)+link('market',T('جميع الشركات','All companies'))+link('wallet',tabs.wallet)
   bind=()=>{
    const form25=$('#order25')
    form25.oninput=()=>{const v=+form25.elements.units.value;$('#cost25').textContent=T('النقد بعد الصفقة ','Cash after trade ')+usd(s.cash-v*x.current);form25.querySelector('button').disabled=!v||v< -u||s.cash<v*x.current}
    form25.oninput();form(form25,v=>go25({op:'trade',i,u:+v.units}))
   }
  }else{
   out=brief(news[0])+block(`<div class="filters25"><input type="search" id="search25" placeholder="${T('ابحث في 240 شركة','Search 240 companies')}"><select id="sector25"><option value="">${T('كل القطاعات','All sectors')}</option>${options25(sector)}</select><select id="country25"><option value="">${T('كل الأسواق','All markets')}</option>${options25(countries)}</select><select id="sort25">${options25([T('الأعلى نموًا','Top gainers'),T('الأكثر تراجعًا','Top losers'),T('الأقل سعرًا','Lowest price'),T('ممتلكاتي','Owned')])}</select></div><p id="count25"></p><div id="list25"></div><div class="actions16" id="pagination25"></div>`)
   bind=()=>{
    let offset=0
    const list=()=>{
     const needle=$('#search25').value.trim().toLowerCase(),k=$('#sector25').value,c=$('#country25').value,sort=+$('#sort25').value
     const rows=firms.filter(x=>(name(x.i)+' D'+(x.i+1)).toLowerCase().includes(needle)&&(!k||+k===x.k)&&(!c||+c===x.c)&&(sort!==3||s.holds[x.i])).sort((a,b)=>sort===2?a.current-b.current:sort===1?a.change-b.change:b.change-a.change)
     $('#count25').textContent=rows.length?`${offset+1} – ${Math.min(rows.length,offset+12)} / ${rows.length}`:T('لا توجد شركات مطابقة','No matches')
     $('#list25').innerHTML=rows.slice(offset,offset+12).map(x=>`<a class="stock25" href="#world/market/${x.i}"><span><b>${name(x.i)}</b><small>${countries[x.c]} · D${x.i+1} ${s.holds[x.i]?'◆':''}</small></span>${chart(x.trend,x.change<0?'#ac4b3e':'#128771')}<strong dir="ltr">${usd(x.current)}<small class="${x.change<0?'loss25':'gain25'}">${sign(x.change)}</small></strong></a>`).join('')
     $('#pagination25').innerHTML=`<button class="outline" ${offset?'':'disabled'}>${T('السابق','Previous')}</button><button class="outline" ${offset+12<rows.length?'':'disabled'}>${T('التالي','Next')}</button>`
     $('#pagination25').firstChild.onclick=()=>{offset-=12;list()};$('#pagination25').lastChild.onclick=()=>{offset+=12;list()}
    }
    document.querySelectorAll('.filters25>*').forEach(x=>x.oninput=()=>{offset=0;list()});list()
   }
  }
 }
 if(tab==='news')out=block(`<h2>${T('مؤثرات السوق الافتراضية','Simulated market drivers')}</h2><p>${T('تعرض النشرة أثر الحدث على القطاع قبل إضافة اختلافات أداء الشركات والتقريب. يتأثر طلب شركتك بالخبر نفسه.','Sector impacts precede individual performance and rounding. Your company demand responds to the same news.')}</p>`)+news.map(brief).join('')
 if(tab==='business'){
  if(!f){
   out=block(`<h2>${T('أسّس شركتك','Start your company')}</h2><p>${T('يُنقل 20,000 دولار من المحفظة للشركة. تبدأ بموظفين وسعر 60 دولارًا وإعلان بـ100 دولار في كل جولة. شركة واحدة لكل موسم.','Transfer $20,000 from your wallet. Begin with two employees, a $60 price and $100 ads per round. One venture per season.')}</p><form id="found25">${field(T('اسم الشركة','Company name'),'name','minlength="2" maxlength="40"')}<label>${T('القطاع','Sector')}<select name="k">${options25(sector)}</select></label>${s.cash>=20000?btn(T('تأسيس الشركة','Launch company')):T('حرّر سيولة ببيع بعض الأسهم','Sell holdings to free cash')}</form>`)
   bind=()=>form($('#found25'),v=>go25({op:'found',name:v.name,k:+v.k}))
  }else{
   const last=f.history.at(-1),rivals=firms.filter(x=>x.k===f.k).sort((a,b)=>b.change-a.change)
   out=block(`<h2>${esc(f.name)} · ${sector[f.k]}</h2>${line(T('نقد الشركة','Company cash'),usd(f.cash))}${line(T('حصتك','Your equity'),(100-f.given)+'%')}${line(T('صافي الجولة الأخيرة','Last net result'),last?usd(last.net):'—')}<p>${T('الطاقة الإنتاجية 12 وحدة للموظف. تكلفة الوحدة 24 دولارًا والراتب 195 والمصاريف الثابتة 120 لكل جولة. يرفع التسويق الطلب ويتراجع مع ارتفاع السعر وضغط المنافسة. عند نفاد النقد تتوقف الشركة.','Each employee can fulfill 12 orders. Unit cost $24, salary $195 and overhead $120 per round. Ads lift demand, while higher prices and competition reduce it. Zero cash stops operations.')}</p>`+
   (f.cash?`<form id="manage25">${[['staff',T('الموظفون','Staff'),1,15],['ads',T('ميزانية التسويق','Marketing budget'),0,3000],['price',T('سعر البيع','Sale price'),30,100]].map(([k,l,a,b])=>field(l,k,`type="number" value="${f[k]}" min="${a}" max="${b}"`)).join('')}<p id="forecast25"></p>${btn(T('حفظ خطة التشغيل','Save operating plan'))}</form>`:T('توقفت الشركة','Operations halted')))+
   block(`<h3>${T('أقوى المنافسين في القطاع','Sector leaders')}</h3>`+line(T('ضغط المنافسة الحالي','Current rivalry'),d.competition+'/4')+rivals.slice(0,3).map(x=>line(name(x.i),sign(x.change))).join('')+link('agents',tabs.agents))+
   block(`<h3>${T('نتائج التشغيل','Operating results')}</h3>`+(f.history.length?f.history.slice().reverse().map(x=>`<details><summary>${round(x.t)} · ${usd(x.net)}</summary>${line(T('الوحدات المباعة','Sales'),x.sales)+line(T('الإيراد','Revenue'),usd(x.income))+line(T('المصروفات','Costs'),usd(x.cost))+line(T('ضغط المنافسة','Competitive pressure'),x.pressure+'/4')}</details>`).join(''):T('تظهر النتائج عند الجولة التالية','Results appear next round')))
   bind=()=>{
    const el=$('#manage25');if(!el)return
    el.oninput=()=>{const a=el.elements,units=Math.ceil((195*a.staff.value+120+Number(a.ads.value))/(a.price.value-24));$('#forecast25').textContent=T('وحدات التعادل مقابل الطاقة ','Break-even units vs capacity ')+units+' / '+a.staff.value*12}
    el.oninput();form(el,v=>go25({op:'manage',staff:+v.staff,ads:+v.ads,price:+v.price}))
   }
  }
 }

 const deal=x=>line(round(x.t)+' · '+name(x.i),`${x.u>0?'+':''}${x.u} × ${usd(x.price)}`)
 if(tab==='agents'){
  const personas=T('عمر · يبحث عن الجودة وسعر مناسب، ويفضّل شركة تحقق ربحًا.|هالة · تلاحق نمو السوق وتطلب 30 عملية بيع في الجولة.|فيصل · يتداول بحذر ويفضّل احتياطيًا لا يقل عن 15 ألفًا.','Omar · Seeks value and favors operating profit.|Hala · Follows momentum and seeks 30 sales in a round.|Faisal · Favors stability and $15k cash reserves.').split('|')
  out=block(T('مستثمرون آليون يتذكرون عروضك طوال الموسم. كل واحد يموّل مرة واحدة بـ5,000 دولار مقابل الحصة التي تعرضها إذا وافق عليها. لكل مستثمر خمس محاولات، وإجمالي الحصص المطروحة لا يتجاوز 49%.','Simulated investors remember offers for this season. An accepted offer immediately exchanges $5,000 for your proposed stake. One deal and five attempts per investor, 49% total cap.'))
  out+=s.agents.map((a,i)=>{
   const prev=a.talk.at(-1)
   return block(`<div class="agent25"><div>${portrait8(i+1)}</div><div><h3>${personas[i]}</h3><small>${T('سيولة المستثمر','Investor cash')} ${usd(a.cash)} · ${a.trades.length} ${T('عمليات سوق','trades')}</small></div></div>`+
    (!f?link('business',T('أسّس شركتك للتفاوض','Start a company to pitch')):a.stake?line(T('حصة المستثمر في شركتك','Stake in your company'),a.stake+'%'):a.talk.length===5||!f.cash||f.given===49?T('التفاوض مغلق','Negotiations closed'):`<p>${prev?T('آخر طلب من المستثمر ','Last counter ')+prev.target+'%':T('اعرض حصّة مقابل التمويل','Offer equity for funding')}</p><form data-pitch="${i}">${field(T('نسبة عرضك الملزم في المحاكاة فقط','Offer % · auto-executes in simulation'),'share',`type="number" min="1" max="${Math.min(40,49-f.given)}"`)}${btn(T('تقديم العرض','Pitch offer'))}</form>`)+
    `<details><summary>${T('ذاكرة التفاوض وسجل الصفقات','Negotiations and trades')}</summary>`+a.talk.map(x=>line(round(x.t)+' · '+x.ask+'%',x.ok?T('تم التمويل','Funded'):T('طلب ','Counter ')+x.target+'%')).join('')+a.trades.slice().reverse().map(deal).join('')+'</details>')
  }).join('')
  bind=()=>document.querySelectorAll('[data-pitch]').forEach(el=>form(el,v=>go25({op:'pitch',k:+el.dataset.pitch,share:+v.share})))
 }
 if(tab==='wallet'){
  out=block(`<h2>${T('تفاصيل الثروة','Net worth breakdown')}</h2>`+line(T('النقد والأسهم','Cash and holdings'),usd(d.value))+line(T('حصتك من نقد الشركة','Share of venture cash'),usd(d.total-d.value))+(s.stats.length>1?chart(s.stats):'')+`<small>${T('الرسم للنقد والأسهم عند إقفال الجولات','Cash and holdings at round closes')}</small>`)+block(`<h3>${T('الأسهم المملوكة','Holdings')}</h3>`+(Object.entries(s.holds).map(([i,u])=>line(link('market/'+i,name(+i)),`${u} × ${usd(firms[i].current)}`)).join('')||link('market',tabs.market)))+block(`<h3>${T('آخر 80 أمرًا','Last 80 orders')}</h3>`+s.deals.map(deal).join(''))
 }
 if(tab==='cup'){
  const prize=x=>x.entered?(x.place<=3?T('كأس المركز ','Cup place ')+x.place:'')+(x.certificate?T(' · شهادة تفوّق',' · Merit certificate'):''):''
  out=block(`<h2>${T('بطولة الثروة اليومية','Daily wealth cup')}</h2><p>${T('تبدأ كل يوم بتوقيت UTC برصيد جديد 100,000 دولار، وتنتهي الشركة والمراكز بإغلاق الموسم. الترتيب بالنقد والأسهم وحصتك من نقد الشركة. أول ثلاثة مراكز تحصل على كؤوس رقمية. بلوغ 105,000 عند الإغلاق يمنح شهادة داخلية. لا جوائز نقدية.','Each UTC day starts with $100,000. Companies and positions expire at close. Rank by cash, stocks and your share of company cash. Top three places earn digital cups. Close at $105,000 or higher to earn internal certification. No cash prizes.')}</p><p>${T('يظهر رمزك والنتيجة النهائية فقط عند الاشتراك.','Entry displays only the code and final score.')} ${tag}</p>`+(d.entered?`<form id="league25">${btn(T('الانسحاب من البطولة','Withdraw'))}</form>`:me.admin?T('حساب الإدارة للتجربة خارج الترتيب','Admin practice is unranked'):!d.verified?link17('#path',T('وثّق الحساب أولًا','Verify account first')):!f&&!s.deals.length?link('market',T('نفّذ أمرًا أو أسّس شركة أولًا','Trade or launch a company first')):`<form id="league25">${btn(T('الاشتراك في الموسم','Join season'))}</form>`))+
  block(`<h3>${T('نتائج أمس','Yesterday')} · ${season(day-1)}</h3>`+(d.board.map(x=>line((1+d.board.findIndex(y=>x.score===y.score))+' · '+x.tag,usd(x.score))).join('')||T('لا توجد نتائج منشورة بعد','No results yet')))+
  block(`<h3>${T('آخر 12 موسمًا شاركت فيها','Last 12 active seasons')}</h3>`+(history.map(x=>`<div class="award25">${line(season(x.day)+' · '+x.tag,usd(x.score))}<b>${prize(x)}</b>${x.certificate?`<h3>DAMEN · ${T('شهادة التفوّق في بطولة الثروة','Wealth Cup Certificate of Merit')}</h3><p>${T('تُمنح للمتدرّب','Awarded to')} ${x.tag} · ${season(x.day)} · ${usd(x.score)}</p><small>${T('رقم التحقق الداخلي','Internal verification ID')}</small><p dir="ltr">${x.certificate}</p>`:''}</div>`).join('')||T('تظهر النتيجة بعد إغلاق اليوم','Results available after close')))+
  block(`<form id="verify25">${field(T('رمز شهادة التفوق','Merit code'),'code','maxlength="60"')}${btn(T('تحقق','Verify'))}<p id="valid25" role="status"></p></form>`)
  bind=()=>{
   if($('#league25'))form($('#league25'),()=>go25({op:d.entered?'leave':'enter'}))
   form($('#verify25'),async v=>{const r=await api('world25',{op:'verify',code:v.code});$('#valid25').textContent=r.result?'✓ '+season(r.result.day)+' · '+r.result.tag+' · '+usd(r.result.score):T('لم يُعثر على شهادة','Certificate not found')})
  }
 }
 body(hero(T('عالم ضامن','Damen World'),T('محاكاة تعليمية بأموال وأخبار وشركات خيالية. يبدأ موسم جديد كل يوم عند منتصف الليل بتوقيت UTC.','Fictional companies, money and news. A new season starts daily at 00:00 UTC.'))+`<section id="ac23" class="stack">${nav}<div class="clock25"><b>${stamp}</b><span>${T('تتغير الأسعار كل 30 دقيقة · التحديث التالي ','Prices change every 30 min · Next ')}${dateText(d.next)}</span><button class="outline" id="refresh25">${T('تحديث','Refresh')}</button></div>${d.missed?`<small>${T('جولات محتسبة منذ آخر قرار ','Rounds since last decision ')}${d.missed}</small>`:''}${stats}${out}</section>`)
 $('#refresh25').onclick=()=>go(page)
 bind()
 let edited=false
 $('#ac23').addEventListener('input',()=>edited=true)
 window.timer25=setTimeout(()=>{if(serial!==n)return;if(!edited)go(page);else flash(T('تغيّر السوق. حدّث البيانات قبل المتابعة','Market moved. Refresh before continuing.'))},d.next-d.now+1200)
}
