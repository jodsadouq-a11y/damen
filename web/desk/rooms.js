const axes=['وضوح النموذج المالي','قدرة الفريق على التنفيذ','خطة استخدام الأموال','معالجة المخاطر']
const checks4={identity:'التحقق من الهوية',custody:'الحفظ',settle:'التسوية',signature:'التوقيع'}
const result4={unconfigured:'لم يُربط مزوّد الاختبار',test_ok:'نجح الاختبار الاصطناعي',test_failed:'فشل اختبار المزوّد'}
function roomList(){
 const entries=[...new Map([...work.mine,...work.shared,...(work.queue||[])].map(r=>[r.id,r])).values()]
 body(hero('غرف المشاريع','المستندات ومراجعة المخاطر والمحادثات الخاصة في مكان واحد.')+'<div class="stack">'+(entries.map(r=>{
 const d=JSON.parse(r.body)
 return block('<div class="between"><h3>'+esc(d.title)+'</h3><span class="pill">'+names[r.status]+'</span></div><p>'+esc(d.city+'، '+d.country)+' · '+money(d.goal,d.currency)+'</p><a class="outline wide" href="#rooms/'+r.id+'">فتح الغرفة '+I('arrow-left')+'</a>')
 }).join('')||block('<h3>لا توجد غرف بعد</h3><p>تُنشأ غرفة لكل مشروع تحفظه، وتظهر هنا أيضًا المشاريع التي شاركها معك مؤسسها.</p><a href="#new" class="primary wide">إنشاء مشروع</a>'))+'<a href="#account" class="green">رمز مشاركتي كمستثمر</a></div>')
}
function metrics(){
 const q=work.queue,accepted=q.filter(r=>r.status==='accepted').length
 body(hero('مؤشرات ضامن','بيانات المراجعة من الخادم. مؤشرات التمويل تنتظر مصادر مالية معتمدة.')+
 '<div class="stack"><div class="counters">'+stat(q.length,'طلبات المراجعة')+stat(accepted,'قبول داخلي')+stat(q.filter(r=>r.status==='pending').length,'قيد المراجعة')+'</div>'+
 block('<h3>أهداف أول 90 يومًا</h3>'+[['إيداعات الضمان','500,000 ر.س'],['إغلاق الجولات','60%'],['إعادة الاستثمار','25%']].map(([k,v])=>'<div class="metric"><b>'+k+'</b><span>'+v+'</span><small>لا توجد بيانات فعلية</small></div>').join(''))+
 block('<h3>محاكاة المؤشرات</h3><p>حساب محلي لأرقام افتراضية بالريال السعودي، لا يُحفظ أو يُضاف إلى سجل العمليات.</p><form id="calc"><div class="cols">'+['الإيداعات المؤكدة','الجولات المعتمدة','الجولات المكتملة','المستثمرون النشطون','مستثمرون في أكثر من مشروع'].map((t,i)=>field(t,'m'+i,'type="number" min="0" max="9999999999" value="'+[300000,10,4,100,12][i]+'"')).join('')+'</div>'+btn('احسب التقدّم')+'</form><div id="scenario" class="stack"></div>')+'</div>')
 const calc=d=>{
 const [a,b,c,e,f]=[0,1,2,3,4].map(i=>+d['m'+i])
 if(c>b||f>e){$('#scenario').textContent='يجب ألا يتجاوز الجزء الإجمالي';return}
 $('#scenario').innerHTML=[['GMV',a,500000],['الإغلاق',b?100*c/b:null,60],['إعادة الاستثمار',e?100*f/e:null,25]].map(([t,v,target],i)=>'<div><div class="between"><b>'+t+'</b>'+(v===null?'غير متاح':i?v.toFixed(1)+'%':money(v))+'</div><div class="bar"><div style="width:'+Math.min(100,100*v/target)+'%"></div></div></div>').join('')}
 form($('#calc'),calc);calc(Object.fromEntries(new FormData($('#calc'))))
}
function talksHTML(r){
 return r.talks.map(m=>{
 let text=esc(m.text)
 if(m.kind==='terms'){let t=JSON.parse(m.text);text='<strong>تصوّر غير ملزم · '+money(t.amount,t.currency)+' مقابل '+t.share+'%</strong><p>'+esc(t.text)+'</p><button class="outline" data-print="'+m.seq+'">عرض مسودة التفاهم</button>'}
 return '<article class="bubble '+(m.mine?'mine':'')+'"><div class="between"><b>'+esc(m.alias)+'</b><small>'+dateText(m.created)+'</small></div>'+text+'</article>'
 }).join('')||'<p>لا توجد رسائل بعد.</p>'
}
function draft(r,m){
 const t=JSON.parse(m.text),d=r.project
 pop('مسودة تفاهم للمناقشة','<div class="stack"><div class="notice">غير ملزمة · لا توقيع أو أمر دفع · مسودة رقم '+m.seq+'</div><h3>'+esc(d.title)+'</h3><p>'+esc(d.team)+' · '+esc(d.country)+' · '+dateText(m.created)+'</p><b>تصوّر المشاركة</b>'+money(t.amount,t.currency)+' مقابل '+t.share+'%<p>'+esc(t.text)+'</p><b>الغرض</b>'+esc(d.story)+'<b>المخاطر</b>'+esc(d.risks)+'<p>يظل هذا التصوّر خاضعًا للفحص القانوني والمالي وتحديد الأطراف والتقييم وشروط الإغلاق والصرف وحقوق الملكية والانسحاب وتسوية النزاعات. لا ينشئ التزامًا أو ملكية أو ضمانًا لأي عائد.</p><button class="primary" onclick="print()">طباعة المسودة</button></div>')
}
async function projectRoom(key){
 const r=await api('room?id='+encodeURIComponent(key))
 if(page!=='rooms/'+key)return
 const d=r.project,report=r.rating?JSON.parse(r.rating.report):null
 const act=async (path,extra)=>{try{await api(path,{project:key,...extra});boot()}catch(e){flash(e.message)}}
 body(hero(esc(d.title),esc(d.city+' · '+d.country+' · '+names[r.status]))+
 '<div class="stack"><a href="#rooms" class="green">كل الغرف</a><a class="green" href="#path">متابعة التأهيل ←</a>'+
 block('<h3>المستندات الخاصة</h3><p>ملفات التدقيق خاصة بالمؤسس والإدارة. الملفات المرفوعة بعد التأهل متاحة للمستثمر المضاف. استخدم ملفات تجريبية خالية من بيانات الهوية والحسابات. لم تُضف خدمة لفحص الملفات الضارة.</p>'+
 (r.files.map(f=>'<div class="between doc"><a href="/api/download?id='+f.id+'">'+I('file-text')+esc(f.title)+' · '+Math.ceil(f.bytes/1024)+' KB</a>'+(r.owner&&(!f.confidential||r.status==='documents')?'<button data-file="'+f.id+'">إزالة</button>':'')+'</div>').join('')||'<small>لا توجد ملفات حاليًا</small>')+
 (r.owner&&['documents','accepted'].includes(r.status)?'<form id="upload"><label>ملف PDF حتى 5 ميغابايت · 12 ملفًا بحد أقصى<input type="file" required accept="application/pdf,.pdf"></label>'+btn('رفع مستند')+'</form>':''))+
 block('<h3>تقييم المراجعة</h3><p>تقدير بشري من 1 إلى 5 لكل محور. الدرجة الأعلى تعني توثيقًا أفضل. لا يقيس احتمال الربح أو الخسارة.</p>'+
 (report?axes.map((a,i)=>'<div class="metric"><span>'+a+'</span><b>'+report.scores[i]+' / 5</b></div>').join('')+'<div class="note">'+esc(report.note)+' · نسخة '+report.revision+'</div>':'<small>بانتظار تقييم مستقل</small>')+
 (r.staff&&!r.owner?'<form id="rating"><div class="cols">'+axes.map((a,i)=>selectBox(a,'s'+i,['1','2','3','4','5'],String(report?.scores[i]||3))).join('')+'</div>'+field('مبررات التقييم','note','minlength="4" maxlength="750"')+btn('حفظ المراجعة')+'</form>':''))+
 block('<h3>التفاوض الخاص</h3>'+(r.status!=='accepted'?'<p>يُتاح بعد القبول الداخلي لمشروع يقدّمه حساب آخر.</p>':!r.member?'<p>الرسائل متاحة لطرفي الغرفة فقط.</p>':!r.guest?'<p>اختر مستثمرًا واحدًا عبر رمز مشاركته من صفحة حسابه. سيتمكن من الاطلاع على المشروع والتقييم وجميع المستندات.</p><form id="partner">'+field('رمز مشاركة المستثمر','code')+btn('منح الوصول للغرفة')+'</form>':
 '<div class="between"><p>المستثمر · '+esc(r.guest)+'</p>'+(r.owner?'<button id="revoke">إلغاء المشاركة</button>':'')+'</div><div class="notice">مناقشة داخلية فقط. لا يُقبل توقيع أو تحويل. تُعرض آخر 200 رسالة.</div><div id="talks">'+talksHTML(r)+'</div><form id="talk"><select name="kind" aria-label="نوع المشاركة"><option value="note">رسالة خاصة</option><option value="terms">تصوّر شروط غير ملزم</option></select><div class="cols" id="limits" hidden>'+field('المبلغ · '+d.currency,'amount','disabled type="number" min="'+d.minimum+'" max="'+d.goal+'"')+field('الحصة ٪','share','disabled type="number" step=".01" min=".01" max="100"')+'</div><textarea name="text" required placeholder="رسالة أو شروط للمناقشة" maxlength="1000"></textarea>'+btn('إرسال إلى الغرفة')+'</form>'))+
 (r.staff?block('<h3>اختبارات الربط</h3><p>فحوص اصطناعية لا ترسل بيانات المشروع أو تنفّذ معاملات. تتطلب خدمة اختبار خارجية مهيأة.</p><form id="trial"><select name="purpose">'+Object.entries(checks4).map(([k,t])=>'<option value="'+k+'">'+t+'</option>').join('')+'</select>'+btn('فحص الربط')+'</form>'+r.trials.map(t=>'<p>'+checks4[t.purpose]+' · '+result4[t.state]+' · '+dateText(t.created)+'</p>').join('')):'')+'</div>')
 if($('#upload'))form($('#upload'),async()=>{
 const file=$('#upload input').files[0];if(file.size>5242880)throw Error('الملف أكبر من الحد المتاح')
 const res=await fetch('/api/file?id='+key+'&name='+encodeURIComponent(file.name),{method:'POST',headers:{'X-Damen':'1','Content-Type':'application/pdf'},body:file})
 if(!res.ok)throw Error((await res.json()).error);boot()})
 document.querySelectorAll('[data-file]').forEach(b=>b.onclick=()=>{if(confirm('إزالة المستند نهائيًا؟'))act('removeFile',{file:b.dataset.file})})
 if($('#rating'))form($('#rating'),x=>act('score',{scores:axes.map((_,i)=>+x['s'+i]),note:x.note}))
 if($('#partner'))form($('#partner'),x=>{if(confirm('منح هذا المستثمر حق قراءة المستندات ومناقشة الشروط؟'))return act('partner',x)})
 if($('#revoke'))$('#revoke').onclick=()=>{if(confirm('سيُلغى الوصول وتُحذف المحادثة السابقة نهائيًا. متابعة؟'))act('partner',{code:''})}
 if($('#trial'))form($('#trial'),x=>act('trial',x))
 if($('#talk')){
 const f=$('#talk'),box=$('#talks');box.scrollTop=box.scrollHeight
 f.elements.kind.onchange=()=>{const note=f.elements.kind.value==='note';$('#limits').hidden=note;$('#limits').querySelectorAll('input').forEach(i=>i.disabled=note)}
 box.onclick=e=>{if(e.target.dataset.print)draft(r,r.talks.find(m=>m.seq===+e.target.dataset.print))}
 const refresh=async()=>{if(!box.isConnected)return
 try{const data=await api('room?id='+key)
 if(!box.isConnected)return
 if(data.guest!==r.guest){boot();return}
 if(r.talks.at(-1)?.seq!==data.talks.at(-1)?.seq){r.talks=data.talks;box.innerHTML=talksHTML(r);box.scrollTop=box.scrollHeight}
 }catch{clearInterval(window.talkRefresh);if(box.isConnected)boot()}}
 window.talkRefresh=setInterval(refresh,4500)
 form(f,async x=>{await api('talk',{project:key,...x});f.reset();f.elements.kind.onchange();await refresh()})
 }
}
