const labels19={
 customer:T('تحديد العملاء','Target customers'),need:T('المشكلة','Problem'),spend:T('استخدام التمويل','Use of funds'),risks:T('وصف المخاطر','Risk narrative'),team:T('الفريق','Team'),finance:T('بيانات السنة','Annual figures'),cash:T('السيولة والتدفق','Cash flow'),round:T('شروط الجولة','Round terms'),evidence:T('اتساق المرجعين','Evidence consistency'),checked:T('تدقيق الملفات','Document review'),exam:T('اختبار التأهيل','Qualification test'),
 sales:T('إيرادات 12 شهرًا','12-month sales'),cost:T('مصروفات 12 شهرًا','12-month expenses'),net:T('الفارق السنوي','Annual difference'),margin:T('هامش الفارق','Difference margin'),pre:T('التقييم قبل الجولة','Pre-money'),post:T('التقييم بعد الجولة','Post-money'),burn:T('الاستهلاك الشهري الصافي','Net monthly burn'),run:T('مدة التشغيل بالأشهر','Runway in months')
}
const states19={new:T('تحليل أولي','Preview'),stale:T('تغيّر الملف · أعد الإرسال','Source changed · resubmit'),pending:T('بانتظار المراجعة','Awaiting review'),return:T('يحتاج تعديلًا','Changes requested'),approved:T('اعتمد المراجع التقرير','Report approved')}
const num19=(t,name,value,min=0)=>'<label>'+t+'<input type="number" step="any" min="'+min+'" name="'+name+'" value="'+(value??'')+'"></label>'
function match19(data){
 const i=data.interests||{},matches=data.offers.map(x=>({...x,why:[i.market===x.country?T('السوق','Market'):'',i.sector===x.sector?T('القطاع','Sector'):''].filter(Boolean)})).sort((a,b)=>b.why.length-a.why.length)
 return block('<h2>'+T('مطابقة الاهتمامات','Interest matches')+'</h2><p>'+T('حسب السوق والقطاع في ملفك. تقتصر النتائج على الملخصات التي أتاحها المؤسسون.','Uses the market and sector in your profile. Only founder-released summaries appear.')+'</p>'+link17('#community/edit',T('تعديل اهتماماتي','Update interests')))+
 (matches.map(m=>block('<small class="green">'+(m.why.join(' + ')||T('خارج اهتماماتك','Other markets and sectors'))+'</small><h3>'+esc(m.title)+'</h3><p>'+esc(L16(m.country))+' · '+esc(L16(m.sector))+' · '+esc(m.alias)+'</p><p>'+esc(m.story)+'</p>')).join('')||block(T('لا توجد ملخصات متاحة الآن.','No released summaries yet.')))
}
function summary19(r){
 const {flags:f,weights:w,amounts:a,differences,score}=r.report
 const fmt=(k,n)=>n==null?'—':k==='margin'||k==='run'?'<bdi>'+n.toFixed(1)+(k==='margin'?'%':'')+'</bdi>':money(n,r.v.currency)
 const issues=differences.map(e=>'<div class="notice">'+esc(r.docs.find(x=>x.id===e.id)?.title)+' · '+labels19[e.k]+'<br>'+T('الملف','File')+' '+fmt(e.k,e.found)+' / '+T('الطلب','Proposal')+' '+fmt(e.k,e.expected)+'</div>').join('')
 const next=[]
 if(!f.customer||!f.need)next.push([T('حدّد العميل والمشكلة واختبر الطلب مع حاضنة.','Define the customer and validate demand with an incubator.'),'incubator'])
 if(!f.finance||!f.cash||a.run<6&&a.run!=null)next.push([T('راجع مصروفاتك وخطة السيولة في دورة قراءة الأرقام.','Review expenses and liquidity in the round economics course.'),'academy'])
 if(!f.evidence||differences.length)next.push([T('طابق الفترة والعملة وأرفق دليلين مختلفين. يمكنك طلب فحص متخصص.','Check period, currency and two separate sources. Specialist review is available.'),'audit'])
 if(!f.spend||!f.risks)next.push([T('حدّد ميزانية كل مرحلة وخطة التعامل مع المخاطر مع خبير.','Plan milestones, budgets and risk controls with an expert.'),'expert'])
 if(!next.length)next.push([T('جهّز مؤشرات التوسع لمسرّعة أعمال.','Prepare scaling metrics for an accelerator.'),'accelerator'])
 return '<div class="score19"><div class="dial19" style="--score:'+score+'%"><b>'+score+'<small> / 100</small></b></div><div><h2>'+T('جاهزية ملف العرض','Pitch file readiness')+'</h2><p>'+states19[r.state]+'</p><small>'+T('تقدير لاكتمال الملف واتساقه. رصد بنود الخطة يعتمد على كلمات مفتاحية وطول النص. لا يقدّر النجاح أو العائد.','Measures completeness and consistency. Plan checks use keywords and text length. No success or return forecast.')+'</small></div></div>'+
 block('<h3>'+T('كيف احتُسبت الدرجة؟','Score breakdown')+'</h3><div class="grid19">'+Object.keys(f).map(k=>'<div class="between"><span>'+(f[k]?'✓ ':'○ ')+labels19[k]+'</span><bdi>'+(f[k]?w[k]:0)+' / '+w[k]+'</bdi></div>').join('')+'</div><details><summary>'+T('الفكرة والخطة والمخاطر','Idea, plan and risks')+'</summary><p>'+[r.summary,r.v.story,r.v.risks].filter(Boolean).map(esc).join('<br>')+'</p></details>')+
 block('<h3>'+T('قراءة الأرقام','Financial snapshot')+'</h3><div class="grid19">'+Object.entries(a).map(([k,n])=>'<div class="between">'+labels19[k]+'<b>'+fmt(k,n)+'</b></div>').join('')+'</div><p>'+T('الفارق = الإيرادات − المصروفات المدخلة. التقييم بعد الجولة = التمويل ÷ نسبة الحصة. التشغيل = النقد ÷ صافي الاستهلاك الشهري عند ثباته.','Difference = sales less entered costs. Post-money = funding divided by equity fraction. Runway = cash divided by constant positive monthly burn.')+'</p>'+
 (a.burn!=null&&a.burn<=0?T('لا يوجد استنزاف نقدي صافٍ حسب المدخلات.','No net cash burn in these inputs.'):a.run!=null&&a.run<6?'<div class="notice">'+T('السيولة تغطي أقل من ستة أشهر وفق المدخلات.','Less than six months of cash at this rate.')+'</div>':'')+issues+
 (!f.evidence&&!issues?'<p>'+T('لا تكفي الأرقام المؤكدة للمطابقة بعد.','Insufficient confirmed evidence for reconciliation.')+'</p>':'')+
 (r.inputs.sources.map(x=>'<p>'+esc(r.docs.find(z=>z.id===x.id)?.title)+' · '+T('صفحة ','Page ')+x.page+'<br>'+['sales','cost','post'].filter(k=>x[k]!=null).map(k=>labels19[k]+' '+fmt(k,x[k])).join(' · ')+'</p>').join(''))+
 '<p>'+T('النقد المتاح / المقبوضات الشهرية / المدفوعات الشهرية','Available cash / monthly receipts / monthly payments')+'<br>'+['cash','inflow','outflow'].map(k=>fmt(k,r.inputs[k])).join(' · ')+'</p>')+
 block('<h3>'+T('خطوات مقترحة','Suggested next steps')+'</h3>'+next.map(([t,k])=>'<p>'+t+'</p>'+(r.own?link17('#services/catalog/'+k,menu18[k][1]):'')).join(''))
}
function input19(r){
 const x=r.inputs
 return block('<form id="numbers19"><h2>'+T('استكمال التحليل','Complete inputs')+'</h2><p>'+T('استخدم عملة الجولة والفترة نفسها. اترك المجهول فارغًا. راجع كل اقتراح قبل الإرسال.','Use the same period and round currency. Leave unknowns blank. Confirm each suggestion before sending.')+' · '+esc(r.v.currency)+'</p><div class="cols">'+num19(labels19.cost,'expenses',x.expenses)+num19(T('النقد المتاح','Available cash'),'cash',x.cash)+num19(T('مقبوضات شهرية','Monthly receipts'),'inflow',x.inflow)+num19(T('مدفوعات شهرية','Monthly payments'),'outflow',x.outflow)+'</div><small>'+T('الفحص المحلي يقرأ أول 20 صفحة نصية للأرقام المعنونة. أدخل أرقام الصور يدويًا. اختر صفحة واحدة لكل ملف.','Local scan checks labelled numbers on the first 20 text pages. Enter scans manually. Use one page per file.')+'</small>'+
 r.docs.map((doc,i)=>{const z=x.sources.find(t=>t.id===doc.id)||{}
 return '<fieldset><legend>'+esc(doc.title)+'</legend><button class="outline" data-scan="'+i+'" type="button">'+T('قراءة PDF','Scan PDF')+'</button><div role="status"></div><div class="cols">'+num19(T('رقم الصفحة','Page'),'page'+i,z.page,1)+['sales','cost','post'].map(k=>num19(labels19[k],k+i,z[k])).join('')+'</div></fieldset>'}).join('')+btn(T('حساب وإرسال للمراجع','Calculate and submit'))+'</form>')
}
function extract19(s){
 const str=s.replace(/[٠-٩]/g,x=>x.charCodeAt(0)-1632).replace(/٫/g,'.').replace(/[٬,](?=\d{3}(?:\D|$))/g,'')
 const found={}
 for(const [k,re] of Object.entries({sales:/(?:الإيرادات|الايرادات|المبيعات|revenue|sales)/i,cost:/(?:المصروفات|النفقات|expenses|costs)/i,post:/(?:التقييم بعد التمويل|post[- ]money(?: valuation)?)/i})){
 const m=str.match(new RegExp(re.source+'[ :：=]*([0-9]+(?:[.][0-9]+)?)(?![0-9.,%])','i'))
 if(m)found[k]=Number(m[1])
 }
 return found
}
async function scan19(b,doc){
 const result=b.nextElementSibling,i=b.dataset.scan
 b.disabled=true;result.textContent=T('جارٍ الفحص…','Scanning…')
 let task
 try{
 const lib=await import('/pdf19/pdf.min.mjs')
 lib.GlobalWorkerOptions.workerSrc='/pdf19/pdf.worker.min.mjs'
 const response=await fetch('/api/download?id='+doc.id)
 if(!response.ok)throw Error()
 task=lib.getDocument({data:new Uint8Array(await response.arrayBuffer()),isEvalSupported:false,useWorkerFetch:false,disableFontFace:true,disableAutoFetch:true})
 const pdf=await task.promise
 result.textContent=''
 for(let j=1;j<=Math.min(20,pdf.numPages);j++){
 const page=await pdf.getPage(j),txt=(await page.getTextContent()).items.map(x=>x.str).join(' ')
 const found=extract19(txt)
 if(!Object.keys(found).length)continue
 const use=document.createElement('button');use.type='button';use.className='outline'
 use.textContent=T('استخدام اقتراح الصفحة ','Use page ')+j+' · '+Object.entries(found).map(([k,v])=>labels19[k]+' '+v).join(' / ')
 use.onclick=()=>{for(const k of ['sales','cost','post'])b.form.elements[k+i].value=found[k]??'';b.form.elements['page'+i].value=j}
 result.append(use)
 }
 if(!result.children.length)result.textContent=T('لم نجد أرقامًا واضحة. أدخلها يدويًا.','No clear labels. Enter manually.')
 }catch{result.textContent=T('تعذّرت القراءة. استخدم الإدخال اليدوي.','Cannot parse PDF. Enter manually.')}finally{b.disabled=false;await task?.destroy()}
}
function panel19(r){
 const {amounts:a,flags:f,differences}=r.report
 const v=r.v,qs=[
 [T('المستثمر المالي','Finance'),a.post!=null?T('كيف تبرّر تقييمًا بعد الجولة بقيمة ','How do you justify a post-money valuation of ')+money(a.post,v.currency)+T('؟ ما الدليل الذي قد يغيّر هذا الرقم؟','? What evidence would change it?'):T('كم تطلب، وما الحصة، وكيف حسبت التقييم؟','What amount and stake are you proposing, and why?')],
 [T('خبير السوق','Market'),f.customer?T('إذا فقدت أكبر عميل، كم ستخسر وما تكلفة تعويضه؟','If the largest buyer leaves, how much do you lose and what does replacement cost?'):T('من أول عميل سيدفع؟ ما نتيجة اختبار الطلب؟','Who will pay first? What did your demand test show?')],
 [T('خبير التشغيل','Operations'),a.run!=null?T('لديك نحو ','You have about ')+a.run.toFixed(1)+T(' شهرًا. ماذا ستوقف لو تأخر التمويل ثلاثة أشهر؟',' months. What gets cut if funding is three months late?'):T('كم تدفع كل شهر، وما أول تكلفة يمكن خفضها دون خسارة العملاء؟','What is your monthly spend and what can you cut without losing customers?')],
 [T('المراجع','Reviewer'),differences.length?T('لماذا تختلف الأرقام في ','Why do the figures differ for ')+labels19[differences[0].k]+T('؟ حدّد الفترة والمصدر الصحيح.','? Identify the period and source.'):T('ما أقوى افتراض في خطتك؟ ما المؤشر الذي يثبت خطأه؟','Which core assumption could fail and what metric would disprove it?')]]
 let i=0,answers=[]
 const draw=()=>{
 const area=$('#panel19')
 area.innerHTML=i===qs.length?'<h3>'+T('ملخص البروفة','Rehearsal summary')+'</h3>'+answers.map((x,j)=>'<b>'+qs[j][1]+'</b><p>'+esc(x)+'</p>').join('')+'<button class="outline" id="again19">'+T('إعادة البروفة','Try again')+'</button>':'<form><small>'+qs[i][0]+' · '+(i+1)+' / '+qs.length+'</small>'+area17(qs[i][1],'answer',12,900)+btn(T('مراجعة إجابتي','Review answer'))+'</form>'
 if(i===qs.length){$('#again19').onclick=()=>{i=0;answers=[];draw()};return}
 const el=area.querySelector('form')
 form(el,async v=>{
 const numbers=/[0-9٠-٩]/.test(v.answer),source=/فاتور|تقرير|سجل|عقد|استبيان|مصدر|تجربة|invoice|report|survey|contract|test|record/i.test(v.answer)
 const feedback=!numbers?T('أضف رقمًا وفترة محددة لدعم الإجابة.','Add a figure and a period.'):!source?T('ذكرت رقمًا. ما مصدره وكيف تحقّقت منه؟','You gave a number. What record supports it?'):T('ذكرت رقمًا ومصدرًا. كيف ستتصرف إن تغيّر الافتراض؟','A figure and source are mentioned. What if the assumption changes?')
 area.querySelector('.hint19')?.remove()
 el.insertAdjacentHTML('afterend','<div class="note hint19"><p>'+feedback+'</p><button class="outline">'+T('اعتماد الإجابة والمتابعة','Keep answer and continue')+'</button></div>')
 area.querySelector('.hint19 button').onclick=()=>{answers.push(el.elements.answer.value);i++;draw()}
 })
 }
 draw()
}
async function insights19(n){
 const key=page.split('/')[1]
 const title=T('مساعد ضامن الاستثماري','Damen venture assistant')
 if(!key){
 const data=await api('path17');if(n!==serial)return
 const own=data.items.map(r=>block('<div class="between"><h3>'+esc(r.v.title)+'</h3><span class="pill">'+stages17[r.status]+'</span></div><p>'+esc(r.alias)+' · '+esc(L16(r.v.sector))+'</p>'+link17('#insights/'+r.id,T('التحليل والتقرير','Analysis and report')))).join('')
 body(hero(title,T('تحليل محلي بقواعد معلنة · بيانات التدقيق خاصة بالمؤسس والإدارة.','Local rule-based checks · Evidence stays with the founder and admin.'))+'<div class="stack">'+link17('#insights/example',T('جرّب تحليل مشروع افتراضي','Explore a sample report'))+own+(!me.admin&&!data.verified?link17('#path',T('اعتماد الحساب','Verify account')):me.admin&&!own?block(T('لا توجد مشاريع للمراجعة حتى الآن.','No projects to review yet.')):data.verified&&me.profile?.kind!=='رائد أعمال'?match19(data):!own?link17('#new',T('تقديم فكرة','Submit idea')):'')+'</div>')
 return
 }
 const r=await api('insights19?id='+encodeURIComponent(key));if(n!==serial)return
 const submit=async x=>{await api('insights19',{...x,id:key,source:r.source,rev:r.rev});boot()}
 const review=!r.own&&me.admin&&['pending','approved'].includes(r.state)
 body(hero(esc(r.v.title),title+' · '+esc(L16(r.v.country))+(r.example?T(' · مثال افتراضي',' · Sample data'):''))+'<div id="insights19" class="stack"><div class="actions16">'+link17('#insights',T('المشاريع','Projects'))+link17('#path',T('التأهيل','Readiness'))+ (r.example?'':link17('#rooms/'+key,T('غرفة الملفات','Documents')))+'<button class="outline" id="print19">'+T('طباعة التقرير','Print report')+'</button></div><div id="report19" class="stack"><h2>'+(r.example?T('مثال افتراضي · ','Sample · '):'')+esc(r.v.title)+' · '+T('تقرير المراجعة','Review report')+'</h2><small>'+T('النسخة ','Version ')+r.rev+' · '+dateText(r.updated||Date.now())+'</small>'+summary19(r)+(r.feedback?block('<b>'+T('ملاحظة المراجع','Reviewer feedback')+'</b><p>'+esc(r.feedback)+'</p>'):'')+'</div>'+
 (r.own&&r.state!=='approved'?input19(r):'')+
 (review?block('<form id="review19"><h3>'+T('قرار المراجع المستقل','Independent review')+'</h3>'+area17(T('المبررات ونتيجة فحص المصادر','Reason and source checks'),'feedback',8,750)+'<label class="check16"><input type="checkbox" name="checked">'+T('راجعت الملفات الأصلية والفترة والعملة والأرقام','I checked the original files, periods, currency and amounts')+'</label><div class="actions16">'+choice17('return',T('إرجاع للتعديل','Return for changes'))+(r.state==='pending'&&['final','accepted'].includes(r.stage)?choice17('approved',T('اعتماد التقرير','Approve report')):'')+'</div><small>'+T('الاعتماد يتاح عند مرحلة القرار النهائي بعد مطابقة الملفين. التأهيل قرار مستقل.','Approval requires final review and reconciled evidence. Qualification is separate.')+'</small></form>'):'')+
 block('<h2>'+T('بروفة لجنة المستثمرين','Investor panel rehearsal')+'</h2><p>'+T('أسئلة حسب ملفك وتعليقات على وجود الأرقام والمصادر. لا تُحفظ الإجابات بعد المغادرة.','Questions based on this file. Feedback checks for numbers and source references. Answers are temporary.')+'</p><div id="panel19"></div>')+'</div>')
 $('#report19').insertAdjacentHTML('afterend',block('<form id="ask19"><h3>'+T('اسأل عن أرقام الملف','Ask about the file')+'</h3><div class="actions16"></div>'+field(T('سؤال ضمن هذه المحاور','Question on these topics'),'question','maxlength="250"')+btn(T('عرض الإجابة','Show answer'))+'<output aria-live="polite"></output></form>'))
 ask19(r)
 panel19(r)
 $('#print19').onclick=()=>{const x=$('#report19').cloneNode(true);x.classList.add('print18');x.removeAttribute('id');x.querySelectorAll('a').forEach(y=>y.remove());x.querySelectorAll('details').forEach(y=>y.open=true);document.body.append(x);window.print();x.remove()}
 document.querySelectorAll('[data-scan]').forEach(b=>b.onclick=()=>scan19(b,r.docs[+b.dataset.scan]))
 if($('#numbers19'))form($('#numbers19'),async v=>{
 const val=k=>v[k]===''?null:Number(v[k])
 const sources=r.docs.map((doc,i)=>({id:doc.id,page:val('page'+i),sales:val('sales'+i),cost:val('cost'+i),post:val('post'+i)})).filter(z=>[z.sales,z.cost,z.post].some(Number.isFinite))
 if(sources.some(z=>!Number.isInteger(z.page)))throw Error(T('حدّد صفحة كل رقم مستند.','Enter a page for each source.'))
 await submit({op:'save',expenses:val('expenses'),cash:val('cash'),inflow:val('inflow'),outflow:val('outflow'),sources})
 })
 if($('#review19'))form($('#review19'),async(v,op)=>submit({op,feedback:v.feedback,checked:!!v.checked}))
}
function ask19(r){
 const {amounts:a,flags:f,differences,score}=r.report
 const text=(n)=>n==null?T('غير متاح','Missing'):money(n,r.v.currency)
 const topics=[
 [T('كيف حُسب التقييم؟','How is valuation calculated?'),/تقييم|قيم[ةه]|حص[ةه]|valuation|equity|stake/i,()=>a.post==null?T('أكمل هدف الجولة ونسبة الملكية أولًا.','Enter funding target and equity first.'):text(r.v.goal)+' ÷ '+r.v.share+'% = '+text(a.post)+' · '+labels19.pre+' '+text(a.pre)],
 [T('كم تكفي السيولة؟','How long will cash last?'),/سيول|تشغيل|استهلاك|نقد|شهر|runway|cash|burn/i,()=>a.burn==null||r.inputs.cash==null?T('أدخل النقد المتاح والمقبوضات والمدفوعات الشهرية.','Enter cash, monthly receipts and payments.'):a.burn<=0?T('المقبوضات تغطي المدفوعات حسب الشهر المدخل.','Entered monthly receipts cover payments.'):text(r.inputs.cash)+' ÷ '+text(a.burn)+' = '+a.run.toFixed(1)+T(' شهرًا',' months')],
 [T('أين التعارض؟','Any discrepancies?'),/تعارض|تناقض|اختلاف|مستند|وثائق|evidence|discrep|mismatch|document/i,()=>differences.length?differences.map(z=>esc(r.docs.find(t=>t.id===z.id).title)+' · '+labels19[z.k]+' '+text(z.found)+' / '+text(z.expected)).join('<br>'):f.evidence?T('تطابقت الحقول المقارنة، وهذا لا يؤكد صحة المستندات.','Compared entries match. Document authenticity is unverified.'):T('البيانات غير كافية للمقارنة. أضف مراجع الإيرادات والمصروفات.','Add sales and expense evidence before comparing.')],
 [T('ما الفارق السنوي؟','Annual difference?'),/فارق|ربح|هامش|مص[ار]|إيراد|ايراد|دخل|profit|cost|sales|difference|revenue/i,()=>text(a.sales)+' − '+text(a.cost)+' = '+text(a.net)],
 [T('كيف أرفع الجاهزية؟','How can I improve readiness?'),/جاهز|درجة|درجتي|تحسين|أرفع|نقص|ضعف|readiness|score|improve/i,()=>score+' / 100 · '+(Object.keys(f).filter(k=>!f[k]).sort((x,y)=>r.report.weights[y]-r.report.weights[x]).map(k=>labels19[k]+' ('+r.report.weights[k]+')').join(' · ')||T('جميع البنود مكتملة','All checks complete'))]]
 const form=$('#ask19')
 form.querySelector('div').innerHTML=topics.map(([q],i)=>'<button type="button" class="outline" data-topic="'+i+'">'+q+'</button>').join('')
 const reply=t=>{form.querySelector('output').innerHTML=t?t[2]():T('أستطيع الإجابة عن المحاور الخمسة أعلاه من بيانات الملف. اختر سؤالًا قريبًا.','Choose one of the five supported topics above.')}
 form.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>{const t=topics[b.dataset.topic];form.elements.question.value=t[0];reply(t)})
 form.onsubmit=e=>{e.preventDefault();reply(topics.find(t=>t[1].test(form.elements.question.value)))}
}
