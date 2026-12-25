const names22={overview:T('الأداء','Performance'),votes:T('التصويت','Voting'),capital:T('الملكية','Equity'),funds:T('دفعات التمويل','Tranches'),meet:T('الاجتماعات','Meetings'),history:T('المحاضر','Records'),release:T('إفراج مرحلي','Release funds'),dividend:T('توزيع فائض','Distribution'),round:T('جولة إضافية','New round'),sale:T('بيع حصة أو تخارج','Share sale or exit'),budget:T('ميزانية شهرية','Monthly budget'),motion:T('قرار عام','Motion'),passed:T('أُقرّ','Passed'),rejected:T('رُفض','Rejected'),withdrawn:T('سُحب','Withdrawn')}
const reason22={loss:T('الفارق التراكمي بعد التوزيعات سالب','Negative cumulative balance after distributions'),cash:T('النقد المبلّغ عنه يغطي أقل من ثلاثة أشهر عند استمرار العجز الأخير','Reported cash covers under three months at current deficit'),over:T('تجاوز المصروفات للسقف','Expenses over budget'),below:T('المبيعات دون الهدف','Sales below target'),late:T('تأخر الإنجاز','Missed milestone')}
const form22=(action,fields,label,kind='')=>'<form data-act22="'+action+'" data-kind="'+kind+'">'+fields+btn(label)+'</form>'
let trial22,seat22=0
function sample22(){
 const now=new Date(),mo=n=>new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth()+n,1)).toISOString().slice(0,7)
 const d={stage:'closed',title:T('بستان · شركة افتراضية','Bustan · Sample company'),id:'example',currency:'JOD',closed:Date.parse(mo(-1)+'-01'),people:[T('سارة','Sara'),T('عمر','Omar'),T('ريم','Reem'),T('كريم','Karim')].map((name,i)=>({name,role:['founder','partner','investor','investor'][i]})),offer:{table:{total:100000000,after:[5600,2400,1200,800]}},months:[{month:mo(-1),cash:29000000,sales:24000000,cost:17000000,note:T('إطلاق المنتج','Product launch')},{month:mo(0),cash:33000000,sales:28000000,cost:24000000,note:T('التوسع في التوزيع','Distribution expansion')}]}
 d.board=init22(d)
 d.board.plans.push({month:mo(0),target:30000000,limit:22000000})
 d.board.goals.push({title:T('تشغيل خط الإنتاج','Launch production line'),amount:30000000,month:mo(0)})
 return d
}
async function company22(n){
 const [,key,view='overview']=page.split('/'),demo=key==='example',top=T('مجالس الشركات','Company boards')
 if(!key){
 const {rooms}=await api('deals21');if(n!==serial)return
 body(hero(top,T('تابع ما بعد الإغلاق الافتراضي مع شركاء الشركة.','Governance after a simulated close.'),'<a class="light" href="#company/example">'+T('جرّب مجلس بستان','Explore sample board')+'</a>')+'<div class="stack">'+(rooms.filter(r=>r.stage==='closed').map(r=>block('<h3>'+esc(r.title)+'</h3>'+link17('#company/'+r.id,T('فتح المجلس','Open board')))).join('')||block(T('تظهر هنا الشركات بعد تأكيد جميع الأطراف للإغلاق التجريبي.','Companies appear once all participants confirm simulated closing.')))+link17('#deals',T('غرف الصفقات','Deal rooms'))+link17('#learn',T('الحاسبات والدروس','Calculators and lessons'))+'</div>')
 return
 }
 const d=demo?(trial22??=sample22()):await api('deals21?id='+encodeURIComponent(key));if(n!==serial)return
 if(d.stage!=='closed')return go('deals/'+key)
 const s=d.board||init22(d),a=demo?seat22:d.people.findIndex(x=>x.mine),manager=a===0,base='#company/'+key+'/',c=d.currency,fmt=x=>cash21(x,c),person=i=>esc(d.people[i].name),p=s.pending,st=status22(d,s)
 const input=(t,k)=>num21(t+' · '+c,k,'',1/scale21(c))
 const month=field(T('الشهر','Month'),'month','type="month" min="'+new Date(d.closed).toISOString().slice(0,7)+'"')
 const participants=d.people.flatMap((x,i)=>s.shares[i]?[[i,x.name+' · '+pct21(s.shares[i])]]:[])
 const tally=(r,k)=>r[k].reduce((v,i)=>v+r.weights[i],0)
 const tabs=['overview','votes','funds','capital','meet','history']
 const note=area17(T('التفاصيل والمبررات','Details and reasons'),'note',3,400)
 const proposal=(kind,fields)=>'<details><summary>'+names22[kind]+'</summary>'+form22('propose',fields+note,T('طرح للتصويت','Submit for vote'),kind)+'</details>'
 const show=r=>'<h3>'+names22[r.kind]+' · '+person(r.actor)+'</h3><small>'+dateText(r.started)+'</small><p>'+esc(r.note)+'</p>'+(r.title?'<p>'+esc(r.title)+'</p>':'')+(r.amount?row20(T('القيمة','Amount'),fmt(r.amount)):'')+(r.month?row20(r.month,fmt(r.target)+' / '+fmt(r.limit)):'')+(r.to!=null?row20(T('المشتري أو المموّل','Buyer or subscriber'),person(r.to)+' · '+pct21(r.stake)):'')+(r.parts||r.after?d.people.map((x,i)=>row20(person(i),r.parts?fmt(r.parts[i]):pct21(r.weights[i])+' → '+pct21(r.after[i]))).join(''):'')+row20(T('مع / ضد','Yes / No'),pct21(tally(r,'yes'))+' / '+pct21(tally(r,'no')))+'<small>'+r.yes.map(i=>'✓ '+person(i)).concat(r.no.map(i=>'× '+person(i))).join(' · ')+'</small>'
 let h=hero(esc(d.title),hint21)+'<div class="stack" id="company22">'
 if(demo)h+=block('<div class="between"><label>'+T('تبديل الدور في المثال المحلي','Switch sample role')+'<select id="seat22">'+d.people.map((x,i)=>'<option value="'+i+'" '+(i===a?'selected':'')+'>'+person(i)+' · '+pct21(s.shares[i])+'</option>').join('')+'</select></label><button class="outline" id="reset22">'+T('إعادة المثال','Reset example')+'</button></div>')
 h+='<div class="nav20">'+tabs.map(k=>'<a href="'+base+k+'" class="'+(view===k?'on20':'')+'">'+names22[k]+(k==='votes'&&p?' •':'')+'</a>').join('')+'<button onclick="boot()">'+T('تحديث','Refresh')+'</button></div>'
 if(p&&view!=='votes')h+=link17(base+'votes',T('تصويت مفتوح · ','Open ballot · ')+names22[p.kind])
 if(view==='overview'){
 const latest=d.months.at(-1),today=new Date().toISOString().slice(0,7)
 s.goals.filter(g=>!g.done&&g.month<today).forEach(g=>st.alerts.push(['late',g.title]))
 h+='<div class="counters">'+stat(fmt(s.held),T('تمويل محجوز','Held funds'))+stat(fmt(s.released),T('أُفرج عنه','Released'))+stat(fmt(st.available),T('فائض متاح','Available surplus'))+'</div>'
 if(st.alerts.length)h+=block('<h3>'+T('تنبيهات الأداء','Performance alerts')+'</h3>'+st.alerts.map(([k,t])=>'<p class="notice">'+reason22[k]+' · '+esc(t)+'</p>').join(''))
 h+=block('<h3>'+T('الميزانية مقابل الفعلي','Budget vs actual')+'</h3>'+s.plans.map(t=>{
 const x=d.months.find(z=>z.month===t.month)
 return '<bdi>'+t.month+'</bdi>'+row20(T('الإيرادات / الهدف','Revenue / target'),(x?fmt(x.sales):'—')+' / '+fmt(t.target))+row20(T('التكلفة / السقف','Cost / cap'),(x?fmt(x.cost):'—')+' / '+fmt(t.limit))
 }).join('')+link17(base+'votes',T('اقتراح ميزانية','Propose a budget')))
 h+=monthly21(d,manager&&!demo)+link17('#learn',T('حاسبات الاستثمار والدروس','Calculators and lessons'))
 }
 if(view==='votes'){
 h+=block('<p>'+T('الموافقة تتطلب أكثر من 50% من الملكية، وموافقة البائع والمشتري للبيع أو المموّل للجولة. اقتراح القرار لا يحتسب صوتًا.','Over 50% ownership must vote yes. Sales also need both parties and rounds need the subscriber. Proposing does not cast a vote.')+'</p>'+row20(T('وزن صوتك','Voting power'),pct21(s.shares[a])))
 if(p)h+=block(show(p)+'<div class="actions16">'+(s.shares[a]&&![...p.yes,...p.no].includes(a)?form22('vote','<input type="hidden" name="choice" value="yes">',T('أوافق','Approve'))+form22('vote','<input type="hidden" name="choice" value="no">',T('أرفض','Reject')):'')+(p.actor===a||manager?form22('withdraw','',T('سحب المقترح','Withdraw')):'')+'</div>')
 else if(s.shares[a]){
 const target=select18(T('المموّل','Subscriber'),'to',participants)
 h+=block('<h3>'+T('اقتراح قرار','New proposal')+'</h3>'+proposal('budget',month+input(T('هدف الإيرادات','Revenue target'),'target')+input(T('سقف المصروفات','Spending cap'),'limit'))+proposal('dividend','<p>'+T('المتاح هو الأقل من الفارق التراكمي والنقد المبلّغ عنه بعد خصم التوزيعات السابقة.','Available = lesser of cumulative surplus and reported cash, less prior distributions.')+' '+fmt(st.available)+'</p>'+input(T('قيمة التوزيع','Total distribution'),'amount'))+proposal('round',target+input(T('مبلغ التمويل','Funding'),'amount')+stake21(T('الحصة الجديدة من الشركة بعد الجولة %','New shares as % of post-round total'),'stake',''))+proposal('sale',select18(T('المشتري','Buyer'),'to',participants.filter(([i])=>i!==a))+input(T('سعر البيع بين الطرفين','Private sale price'),'amount')+stake21(T('نسبة الشركة المباعة %','Company stake sold %'),'stake',''))+proposal('motion','')+link17(base+'funds',T('طلب دفعة إنجاز','Milestone release')))
 }else h+=block(T('لا توجد حصة للتصويت.','No voting stake.'))
 if(!p&&s.log.length)h+=block('<b>'+names22[s.log.at(-1).outcome]+'</b>'+show(s.log.at(-1)))
 }
 if(view==='funds'){
 const free=s.held-s.goals.filter(x=>!x.done).reduce((n,x)=>n+x.amount,0)
 h+=block(row20(T('محجوز','Held'),fmt(s.held))+row20(T('غير مخصص','Unallocated'),fmt(free))+row20(T('المفرج عنه','Released'),fmt(s.released))+'<small>'+T('هذا سجل محاكاة منفصل عن النقد المبلّغ عنه شهريًا.','This simulation ledger is separate from monthly reported cash.')+'</small>')
 if(manager)h+=block('<h3>'+T('مرحلة جديدة','Add milestone')+'</h3>'+form22('goal',field(T('الإنجاز المطلوب','Deliverable'),'note','maxlength="150" minlength="3"')+month+input(T('الدفعة','Tranche'),'amount'),T('تخصيص الدفعة','Allocate')))
 h+=s.goals.map((g,i)=>block(row20(esc(g.title),fmt(g.amount))+'<p>'+g.month+'</p>'+(g.done?'✓ '+esc(g.evidence):!p&&s.shares[a]?form22('propose','<input type="hidden" name="goal" value="'+i+'">'+area17(T('دليل الإنجاز ومرجع المراجعة','Evidence and reference'),'note',3,400),T('طلب تصويت على الصرف','Request release vote'),'release'):''))).join('')
 }
 if(view==='capital')h+=block('<h3>'+T('الملكية عند الإغلاق والآن','At closing vs now')+'</h3>'+d.people.map((x,i)=>row20(person(i),pct21(d.offer.table.after[i])+' → '+pct21(s.shares[i]))+'<div class="strip21"><i style="width:'+pct21(s.shares[i])+';background:'+colors21[i%9]+'"></i></div>'+row20(T('إجمالي التوزيعات','Cumulative dividends'),fmt(s.log.reduce((n,r)=>n+(r.outcome==='passed'&&r.parts?r.parts[i]:0),0)))).join('')+link17(base+'votes',T('جولة أو تخارج','Round or exit')))
 if(view==='meet'){
 if(manager)h+=block(form22('schedule',field(T('بداية الاجتماع · ','Start · ')+esc(tz5),'time','type="datetime-local"')+select18(T('عدد الاجتماعات الشهرية','Monthly occurrences'),'repeat',[1,3,6,12].map(i=>[i,i]))+area17(T('جدول الأعمال','Agenda'),'note',3,400),T('جدولة','Schedule')))
 h+=s.meetings.map(m=>{const hidden='<input type="hidden" name="stamp" value="'+m.time+'">';return block('<h3>'+dateText(m.time)+'</h3><p>'+esc(m.agenda)+'</p>'+m.messages.map(z=>row20(person(z.actor),esc(z.text))).join('')+(m.minutes?'<p class="note">'+esc(m.minutes)+'</p>':form22('comment',hidden+area17(T('مداخلة مكتوبة','Written contribution'),'note',3,400),T('إضافة','Add'))+(manager&&m.time<=Date.now()?form22('minutes',hidden+area17(T('المحضر الختامي','Final minutes'),'note',3,900),T('إغلاق الاجتماع','Close meeting')):''))) }).join('')||block(T('لا اجتماعات بعد.','No meetings yet.'))
 }
 if(view==='history')h+=s.log.slice().reverse().map(r=>block(row20(names22[r.outcome],dateText(r.at))+show(r))).join('')||block(T('لا قرارات بعد.','No decisions yet.'))
 body(h+link17('#company',top)+'</div>')
 if(demo){
 $('#seat22').onchange=e=>{seat22=+e.target.value;boot()}
 $('#reset22').onclick=()=>{trial22=null;seat22=0;boot()}
 }
 document.querySelectorAll('#company22 form').forEach(f=>form(f,async v=>{
 const action=f.dataset.act22,b={...v,action,kind:f.dataset.kind,op:'board',id:key,rev:d.rev}
 if(f.dataset.deal==='month'){b.op='month';for(const k of ['sales','cost','cash'])b[k]=Number(v[k])}
 if(v.time)b.time=Date.parse(v.time)
 if(v.stamp)b.time=+v.stamp
 if(v.choice)b.yes=v.choice==='yes'
 for(const k of ['goal','to','repeat'])if(v[k]!=null)b[k]=+v[k]
 for(const k of ['limit','target','amount'])if(v[k]!=null)b[k]=Math.round(+v[k]*scale21(c))
 if(v.stake)b.stake=Math.round(+v.stake*100)
 if(demo)d.board=act22(d,a,b,Date.now());else await api('deals21',b)
 if(action==='propose'&&view!=='votes')go(base+'votes')
 else{await boot();flash(T('حُفظت المحاكاة','Simulation updated'))}
 }))
}
