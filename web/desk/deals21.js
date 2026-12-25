const phases21={open:T('فتح الغرفة','Open room'),invited:T('دعوة خاصة','Invitation'),setup:T('الفريق والملكية','Ownership'),negotiation:T('التفاوض','Negotiation'),diligence:T('الفحص النافي للجهالة','Due diligence'),confirm:T('مراجعة نهائية','Final review'),closed:T('أداء الشركة','Performance')}
const roles21={founder:T('المؤسس','Founder'),partner:T('شريك','Partner'),investor:T('مستثمر','Investor')}
const topics21={finance:T('البيانات المالية والتدفقات','Financials and cash flow'),legal:T('الكيان والعقود وحقوق الملكية','Entity, contracts and ownership'),product:T('المنتج والسوق والعملاء','Product, market and customers'),team:T('الفريق والمخاطر التشغيلية','Team and operating risks')}
const actions21={board:T('تحديث مجلس الشركة','Board update'),invite:T('دعوة مستثمر','Invite investor'),join:T('انضمام','Join'),decline:T('اعتذار','Decline'),remove:T('إزالة مستثمر','Remove investor'),leave:T('مغادرة','Leave'),ownership:T('تحديد الملكية','Set ownership'),offer:T('عرض شروط','Propose terms'),withdraw:T('وقف التفاوض','Stop negotiation'),accept:T('موافقة مبدئية','Preliminary approval'),check:T('تحديث الفحص','Review update'),confirm:T('تأكيد المحاكاة','Confirm simulation'),month:T('تقرير شهري','Monthly report')}
const pct21=n=>(n/100).toFixed(2)+'%'
const scale21=c=>c==='JOD'?1000:100
const cash21=(n,c)=>money(Math.round(n)/scale21(c),c)
const num21=(t,k,val,step='.01',min=0,max=9999999999)=>field(t,k,'type="number" step="'+step+'" min="'+min+'" max="'+max+'" value="'+(val??'')+'" dir="ltr"')
const stake21=(t,k,val)=>num21(t,k,val,'.01',.01,100)
const do21=(op,content='',label=actions21[op])=>'<form data-deal="'+op+'">'+content+btn(label)+'</form>'
const hint21=T('محاكاة فقط · لا تحويل أموال أو توقيع ملزم أو تغيير فعلي للملكية.','Simulation only · No funds, signatures or actual ownership changes.')
const colors21=['#075c57','#27a78b','#df9650','#4775ae','#923d7d','#958330','#456155','#7b5cca','#388ba3']
function table21(t,names,c){
 if(!t)return '<p class="notice">'+T('راجع المبالغ والنسب. يجب أن تساوي ملكية الفريق 100%.','Check amounts and stakes. Existing stakes must total 100%.')+'</p>'
 const n=t.before.length,rows=[...t.before,...t.amounts.map(()=>0)]
 const chart=values=>'<div class="strip21">'+values.map((v,i)=>'<i style="width:'+v/100+'%;background:'+colors21[i%9]+'"></i>').join('')+'</div>'
 return '<div class="counters">'+stat(cash21(t.total,c),T('الجولة','Round'))+stat(cash21(t.pre,c),T('قبل التمويل','Pre-money'))+stat(cash21(t.post,c),T('بعد التمويل','Post-money'))+'</div><h3>'+T('جدول الملكية','Cap table')+'</h3><small>'+T('قبل الجولة','Before')+'</small>'+chart(rows)+'<small>'+T('بعد الجولة','After')+'</small>'+chart(t.after)+
 '<div class="scroll21"><table><thead><tr>'+[T('الطرف','Party'),T('المساهمة','Contribution'),T('قبل','Before'),T('بعد','After'),T('فرق بالنقاط','Δ points')].map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+names.map((name,i)=>'<tr><td><i class="dot21" style="background:'+colors21[i%9]+'"></i>'+esc(name)+'</td><td>'+(i>=n?cash21(t.amounts[i-n],c):'—')+'</td><td>'+pct21(rows[i])+'</td><td><b>'+pct21(t.after[i])+'</b></td><td dir="ltr">'+((t.after[i]-rows[i])/100).toFixed(2)+'</td></tr>').join('')+'</tbody></table></div><p>'+T('إصدار حصص جديدة. تنخفض حصص المالكين نسبيًا، ويتقاسم المستثمرون الحصة بحسب مساهماتهم. الأرقام مقربة إلى منزلتين للنسب.','New equity dilutes existing owners proportionally. Investors split the stake by contribution. Percentages rounded to two decimals.')+'</p>'
}
function sheet21(d,o){
 return '<section class="sheet21"><small>DAMEN　/　TERM SHEET　·　'+o.version+'</small><h2>'+T('مسودة شروط استثمار','Draft investment terms')+' · '+esc(d.title)+'</h2><p>'+hint21+'</p>'+row20(T('صاحب العرض','Proposed by'),esc(o.by))+row20(T('تاريخ العرض','Proposal date'),dateText(o.at))+row20(T('الحصة المطروحة','Offered stake'),pct21(o.table.stake))+row20(T('الحلقة','Episode'),esc(d.episode))+'<p class="note">'+esc(o.terms)+'</p>'+table21(o.table,o.names,d.currency)+'<button type="button" class="outline" data-sheet21>'+T('طباعة المسودة أو حفظها PDF','Print or save as PDF')+'</button></section>'
}
function monthly21(d,own){
 const months=d.months,c=d.currency,m=months.at(-1)
 return block('<h2>'+T('أداء الشركة بعد الإغلاق الافتراضي','Post-close performance')+'</h2><small>'+dateText(d.closed)+'</small>'+(m?'<div class="counters">'+stat(cash21(m.sales,c),T('إيرادات','Revenue'))+stat(cash21(m.sales-m.cost,c),T('الفارق','Difference'))+stat(cash21(m.cash,c),T('النقد','Cash'))+'</div><p>'+T('الإيرادات والمصروفات حسب الشهر','Monthly revenue and expenses')+'</p>'+months.map(x=>{
 const max=Math.max(1,...months.flatMap(y=>[y.sales,y.cost]))
 return '<div class="month21">'+row20(x.month,cash21(x.sales,c)+' / '+cash21(x.cost,c))+'<i style="width:'+100*x.sales/max+'%"></i><i style="width:'+100*x.cost/max+'%"></i><small>'+T('النقد','Cash')+' '+cash21(x.cash,c)+' · '+esc(x.note)+'</small></div>'
 }).join(''):'<p>'+T('بانتظار أول تقرير شهري.','Awaiting the first monthly report.')+'</p>')+
 (own?do21('month','<div class="cols">'+field(T('شهر المحاكاة','Simulation month'),'month','type="month" min="'+new Date(d.closed).toISOString().slice(0,7)+'"')+['sales','cost','cash'].map((k,i)=>num21([T('الإيرادات','Revenue'),T('المصروفات','Costs'),T('النقد المتاح','Available cash')][i],k,'',1/scale21(c))).join('')+'</div>'+area17(T('الإنجازات والتحديات','Highlights and risks'),'note',3,400),T('إضافة شهر','Add month')):''))
}
function review21(d,investor){
 return block('<h2>'+phases21.diligence+'</h2><p>'+T('يسجل المستثمرون الملاحظات ومراجع الأدلة فقط. أي تعديل يلغي التأكيدات النهائية. لا تضع معلومات حساسة.','Investors record checks and evidence references only. Updates reset final confirmations. Avoid sensitive data.')+'</p>'+Object.entries(topics21).map(([k,t])=>{
 const x=d.checks[k]
 return '<details '+(!x||x.result==='issue'?'open':'')+'><summary>'+(x?.result==='pass'?'✓ ':x?'⚠ ':'○ ')+t+'</summary>'+(x?'<p>'+esc(x.name)+' · '+esc(x.note)+'</p>':'')+(investor&&d.stage!=='closed'?do21('check','<input name="topic" type="hidden" value="'+k+'">'+select18(T('نتيجة الفحص','Finding'),'result',[['pass',T('مكتمل','Clear')],['issue',T('ملاحظة مانعة','Blocker')]])+area17(T('المرجع والملاحظة','Reference and note'),'note',5,500)):'')+'</details>'
 }).join(''))
}
function room21(d){
 if(d.stage==='open')return block('<h2>'+esc(d.episode)+'</h2><p>'+T('يشارك المؤسس وشركاؤه الموثّقون، وينضم المستثمرون بدعوة خاصة.','The founder and verified partners participate. Investors join by invitation.')+'</p>'+do21('open','',phases21.open))
 if(d.stage==='invited')return block('<h3>'+esc(d.by)+'</h3><p>'+T('سيظهر اسمك ومبلغ مساهمتك المقترح لأعضاء الغرفة.','Your name and hypothetical contribution will be visible to the group.')+'</p><div class="actions16">'+do21('join')+do21('decline')+'</div>')
 const me21=d.people.find(x=>x.mine),own=me21.role==='founder',inv=me21.role==='investor',setup=d.stage==='setup',closed=d.stage==='closed',owners=d.people.filter(x=>x.role!=='investor'),group=d.people.filter(x=>x.role==='investor'&&x.status==='joined'),c=d.currency,stage=d.stage,o=d.offer,phase=Object.keys(phases21).slice(2)
 let h='<div class="flow21">'+phase.map((k,i)=>'<span class="'+(i<=phase.indexOf(stage)?'ok21':'')+'">'+(i+1)+' · '+phases21[k]+'</span>').join('')+'</div>'
 if(closed)h+=link17('#company/'+d.id,T('مجلس الشركة والتصويت','Company board and votes'))+monthly21(d,own)
 h+=block('<h3>'+T('أطراف الصفقة','Participants')+'</h3>'+d.people.map(x=>row20(esc(x.name)+(x.mine?' •':''),roles21[x.role]+(x.status==='invited'?T(' · مدعو',' · Invited'):'')+((stage==='negotiation'?d.approvals:d.confirm||[]).includes(x.key)?' ✓':'')+(own&&!closed&&x.role==='investor'?do21('remove','<input name="person" type="hidden" value="'+x.key+'">',T('إزالة','Remove')):''))).join('')+
 (own&&setup?do21('invite',field(T('رمز مشاركة حساب المستثمر','Investor account code'),'code','maxlength="120" dir="ltr"')):'')+(inv&&!closed?do21('leave','<input name="person" type="hidden" value="'+me21.key+'">'):''))
 if(setup&&own)h+=block('<h3>'+T('ملكية الفريق قبل الجولة','Existing equity')+'</h3>'+do21('ownership','<div class="cols">'+owners.map((x,i)=>stake21(esc(x.name)+' %','before'+i,d.before?d.before[i]/100:owners.length===1?100:'')).join('')+'</div>'))
 if(o)h+=block(sheet21(d,o))
 if(stage==='negotiation')h+=block(row20(T('موافقات مبدئية','Preliminary approvals'),d.approvals.length+' / '+d.people.length)+(!d.approvals.includes(me21.key)?do21('accept'):''))
 if(['diligence','confirm','closed'].includes(stage))h+=review21(d,inv)
 if(stage==='confirm')h+=block(row20(T('تأكيد الإغلاق التجريبي','Simulated closing'),d.confirm.length+' / '+d.people.length)+(!d.confirm.includes(me21.key)?do21('confirm','<p>'+hint21+'</p>'):''))
 if(!closed&&d.before&&group.length&&d.people.every(x=>x.status==='joined')&&(own||inv)){
 h+=block('<details '+(setup?'open':'')+'><summary>'+T('عرض جديد أو مقابل','Offer or counteroffer')+'</summary>'+do21('offer','<p>'+T('يُعاد الفحص والتصويت عند تغيير العرض. الحد الأدنى للفرد','New offers reset approvals and checks. Minimum per investor')+' '+money(d.minimum,c)+' · '+T('السقف','Cap')+' '+money(d.goal,c)+'</p><div class="cols">'+group.map((x,i)=>num21(esc(x.name)+' · '+c,'amount'+i,o?o.table.amounts[i]/scale21(c):'',1/scale21(c),d.minimum,d.goal)).join('')+stake21(T('حصة التحالف %','Combined stake %'),'stake',o?o.table.stake/100:d.share)+'</div>'+area17(T('الأهداف واستخدام الأموال والشروط المقترحة','Milestones, intended use and proposed terms'),'terms',5,900)+'<div id="preview21"></div>',T('إرسال للمناقشة','Propose for discussion'))+'</details>')
 }else if(setup)h+=block(T('انتظر تحديد ملكية الفريق وانضمام مستثمر واحد على الأقل والرد على جميع الدعوات.','Set current stakes, include at least one investor and resolve all invitations.'))
 if(!closed&&o)h+=block('<details><summary>'+T('إيقاف العرض والعودة للإعداد','Withdraw and return to setup')+'</summary>'+do21('withdraw',area17(T('السبب','Reason'),'reason',3,250))+'</details>')
 h+=block('<h3>'+T('سجل العروض والإجراءات','Offer and activity history')+'</h3>'+d.history.filter(x=>x.version!==o?.version).reverse().map(x=>'<details><summary>'+esc(x.by)+' · #'+x.version+' · '+cash21(x.table.total,c)+'</summary>'+sheet21(d,x)+'</details>').join('')+d.timeline.slice().reverse().map(e=>row20(esc(e.by)+' · '+actions21[e.op]+(e.version?' #'+e.version:'')+(e.detail?' · '+esc(e.detail):''),dateText(e.at))).join(''))
 return h
}
function printing21(){
 document.querySelectorAll('[data-sheet21]').forEach(b=>b.onclick=()=>{
 const x=b.parentElement.cloneNode(true);x.classList.add('print18');x.querySelector('button').remove();document.body.append(x);window.print();x.remove()
 })
}
function demo21(){
 const names=[T('سارة · المؤسسة','Sara · founder'),T('عمر · الشريك','Omar · partner'),T('ريم · مستثمرة','Reem · investor'),T('كريم · مستثمر','Karim · investor')]
 const d={title:T('مثال افتراضي · بستان','Bustan · Example'),episode:T('حلقة تدريبية','Trial episode'),currency:'JOD'}
 body(hero(d.title,hint21)+'<div id="deals21" class="stack">'+link17('#deals',T('غرف الصفقات','Deal rooms'))+
 block('<h2>'+T('جرّب عرضًا مقابلًا','Try a counteroffer')+'</h2><p>'+T('تتغير ملكية الشريك تلقائيًا لتبقى النسب متوازنة. هذه التجربة محلية وتُمسح عند مغادرة الصفحة.','Partner ownership balances automatically. This example resets when you leave.')+'</p><form id="lab21"><div class="cols">'+stake21(names[0]+' %','founder',70)+stake21(T('حصة التحالف %','Syndicate %'),'stake',20)+num21(names[2]+' JOD','a',60000,'.001',1)+num21(names[3]+' JOD','b',40000,'.001',1)+'</div><div class="actions16">'+btn(T('حفظ السيناريو للمقارنة','Keep scenario for comparison'))+'<button type="reset" class="outline">'+T('إعادة القيم','Reset inputs')+'</button></div></form><div id="versions21"></div>')+
 '<div class="panel" id="simulation21"></div>'+monthly21({...d,closed:Date.now(),months:[{month:T('شهر 1','Month 1'),sales:15000000,cost:18000000,cash:97000000,note:T('إطلاق تجريبي','Pilot')},{month:T('شهر 2','Month 2'),sales:23500000,cost:20000000,cash:100500000,note:T('نمو الطلب','Demand growth')}]},false)+'</div>')
 const f=$('#lab21'),history=[]
 const draw=()=>{
 const v=Object.fromEntries(new FormData(f)),x=Math.round(+v.founder*100),t=f.checkValidity()?capital21([x,10000-x],[Math.round(+v.a*1000),Math.round(+v.b*1000)],Math.round(+v.stake*100)):null
 const offer={table:t,names,at:Date.now(),by:T('فريق تجريبي','Demo group'),version:history.length+1,terms:T('زيادة رأس مال افتراضية لتوسيع الإنتاج والتوزيع.','Simulated primary round for production and distribution.')}
 $('#simulation21').innerHTML=t?sheet21(d,offer):table21(null)
 $('#versions21').innerHTML=history.map(o=>'<details><summary>#'+o.version+' · '+cash21(o.table.total,d.currency)+' · '+pct21(o.table.stake)+'</summary>'+sheet21(d,o)+'</details>').join('')
 printing21();return offer
 }
 f.oninput=draw;f.onreset=()=>setTimeout(draw,0);f.onsubmit=e=>{e.preventDefault();const o=draw();if(o.table){history.push(o);draw()}};draw()
}
async function dealPage21(n){
 const key=page.split('/')[1],title=T('غرف الصفقات','Deal rooms')
 if(key==='example')return demo21()
 const d=await api('deals21'+(key?'?id='+encodeURIComponent(key):''));if(n!==serial)return
 if(!key){
 body(hero(title,hint21,'<a class="light" href="#deals/example">'+T('تجربة محاكي الملكية','Try equity simulator')+'</a>')+'<div id="deals21" class="stack">'+block('<h3>'+T('من العرض إلى الإغلاق الافتراضي','From pitch to simulated close')+'</h3><p>'+T('تفتح الغرفة للمؤسس بعد انتهاء جلسة ظهر فيها بمقعد المؤسس ومشروع معتمد. يشارك الشركاء المسجلون تلقائيًا. للانضمام كمستثمر، شارك رمز حسابك مع المؤسس.','A qualified founder can open a room after an episode in the founder seat. Registered partners are included. Investors share their account code with the founder.')+'</p><div class="actions16">'+link17('#account',T('رمز حسابي','My code'))+link17('#live',T('البث','Live'))+link17('#path',T('التأهيل','Readiness'))+'</div>')+
 (d.rooms.map(r=>block('<div class="between"><h3>'+esc(r.title)+'</h3><span class="pill">'+(r.episode?phases21[r.membership==='invited'?'invited':r.stage||'open']:T('بانتظار العرض','Awaiting pitch'))+'</span></div>'+(r.episode?'<p>'+esc(r.episode)+'</p>'+link17('#deals/'+r.id,T('تفاصيل الصفقة','Deal details')):''))).join('')||empty20(T('لا توجد غرف لك حاليًا. الغرف الخاصة متاحة للأطراف فقط.','No rooms yet. Private rooms are visible only to participants.')))+'</div>')
 return
 }
 body(hero(esc(d.title),hint21)+'<div class="stack" id="deals21"><div class="actions16">'+link17('#deals',title)+'<button class="outline" onclick="boot()">'+T('تحديث','Refresh')+'</button><small>'+esc(d.episode)+' · '+d.currency+'</small></div>'+room21(d)+'</div>')
 printing21()
 const offers=$('[data-deal=offer]'),group=d.people?.filter(x=>x.role==='investor'&&x.status==='joined')||[]
 if(offers){
 const refresh=()=>{
 const data=Object.fromEntries(new FormData(offers))
 const amounts=group.map((_,i)=>Math.round(+data['amount'+i]*scale21(d.currency)))
 $('#preview21').innerHTML=table21(capital21(d.before,amounts,Math.round(+data.stake*100)),d.people.map(x=>x.name),d.currency)
 }
 offers.oninput=refresh;refresh()
 }
 document.querySelectorAll('[data-deal]').forEach(f=>form(f,async v=>{
 const op=f.dataset.deal,b={id:key,op,rev:d.rev,...v}
 if(['leave','remove','withdraw'].includes(op)&&!confirm(T('سيُلغى العرض الحالي وموافقاته. متابعة؟','Reset the current offer and approvals?')))return
 if(op==='ownership')b.before=d.people.filter(x=>x.role!=='investor').map((_,i)=>Math.round(+v['before'+i]*100))
 if(op==='offer'){b.amounts=group.map((_,i)=>Number(v['amount'+i]));b.stake=Math.round(+v.stake*100)}
 if(op==='month')for(const k of ['sales','cost','cash'])b[k]=+v[k]
 await api('deals21',b)
 if(['leave','decline'].includes(op))go('deals')
 else{await boot();flash(T('تم تحديث المحاكاة','Simulation updated'))}
 }))
}
