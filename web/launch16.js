const area16=location.pathname.startsWith('/desk/')
let lang16=new URLSearchParams(location.search).get('lang')
try{
 if(!['ar','en'].includes(lang16))lang16=localStorage.damenLanguage
 else localStorage.damenLanguage=lang16
}catch{}
const en16=lang16==='en',T=(a,b)=>en16?b:a
document.documentElement.lang=T('ar','en')
document.documentElement.dir=T('rtl','ltr')
const labels16={'السعودية':'Saudi Arabia','فلسطين':'Palestine','الأردن':'Jordan','رائد أعمال':'Founder','مستثمر':'Investor','كلاهما':'Both','التقنية الزراعية':'AgriTech','السياحة':'Tourism','الخدمات اللوجستية':'Logistics','التجارة والتجزئة':'Retail','الأغذية والمشروبات':'Food & beverage','التقنية والذكاء الاصطناعي':'Tech & AI','الطاقة':'Energy','أخرى':'Other'}
const L16=x=>en16&&Object.hasOwn(labels16,x)?labels16[x]:x
const examples16={
 nama:['Nama Farms','Riyadh','Hydroponic farms growing fresh vegetables with less water.'],
 zayt:['Tulkarm Olive','Tulkarm','An olive press connects West Bank growers to a bottling line with origin tracking.'],
 ram:['Rum Camp','Wadi Rum','A desert camp adds guest accommodation and trips led by local guides.'],
 wasl:['Wasl Logistics','Jeddah','An electric urban delivery fleet serving Saudi online retailers.'],
 khayt:['Khayt Studio','Ramallah','A Palestinian embroidery studio connecting artisans with fashion retailers.'],
 mina:['Aqaba Digital Port','Aqaba','Container coordination for shipping companies and warehouses in Aqaba.'],
 bun:['Bun Roasters','Al Khobar','A specialty roaster expanding into café supply and home subscriptions.'],
 madar:['Madar Cloud','Riyadh','Cloud infrastructure for business data processing and AI applications.'],
 athar:['Athar Perfumes','Jeddah','A local fragrance brand expanding its online shop and distribution.'],
 shams:['Shams Energy','Dammam','Rooftop solar installations for warehouses and factories.']
}
const search16={}
for(const p of projects){
 const a=examples16[p[0]]
 if(!a)continue
 search16[p[0]]=[...p.slice(1,5),p[13],...a,L16(p[2]),L16(p[13])].join(' ')
 if(en16&&!area16){p[1]=a[0];p[2]=L16(p[2]);p[3]=a[1];p[4]=a[2];p[13]=L16(p[13])}
}
function switch16(){
 if(document.querySelector('#welcome16,#proposal,#edit13')&&!confirm(T('تغيير اللغة يعيد تحميل الصفحة ويفقدك التعديلات غير المحفوظة. هل تريد المتابعة؟','Switching languages discards unsaved changes. Continue?')))return
 const u=new URL(location.href)
 u.searchParams.set('lang',T('en','ar'))
 if(document.querySelector('#join15'))sessionStorage.pending16=document.querySelector('#join15').elements.token.value
 location.assign(u)
}
const langButton16='<button type="button" class="lang16" onclick="switch16()" lang="'+T('en','ar')+'">'+T('EN','العربية')+'</button>'
if(area16){
 document.querySelector('.tools').insertAdjacentHTML('afterbegin',langButton16)
 if(en16){
  document.title='Damen | Workspace'
  document.querySelector('.lock').textContent='Funding off'
  document.querySelector('.tools .outline').textContent='Explore'
  document.querySelector('main').textContent='Loading your workspace…'
 }
}else if(en16){
 document.title=(projects.find(p=>location.pathname==='/'+p[0]+'/')?.[1]||'Explore startups')+' | Damen'
 const foot=document.querySelector('footer')
 if(foot)foot.innerHTML='<a class="green" href="/brand/">Brand guide (AR)</a>Damen © 2026 · Sample data only. Capital and returns are not guaranteed.<span class="credit" lang="en" dir="ltr">Designed by <b>Abdulraouf Sadouq</b></span>'
}
function start16(){
 const hero=document.querySelector('.hero')
 hero.style.setProperty('--photo','url(/region.webp)')
 hero.innerHTML='<small>'+T('ضامن  /  تجربة بالدعوة','DAMEN  /  PRIVATE BETA')+'</small><h1>'+T('مشاريع محلية، <strong>شراكات أوسع</strong>','Local ventures.<br><strong>Wider connections.</strong>')+'</h1><p>'+T('تعرّف على مشاريع من فلسطين والأردن والسعودية، أو جهّز عرض مشروعك للقاء المستثمرين.','Explore ventures from Palestine, Jordan and Saudi Arabia, or prepare your pitch for investors.')+'</p><div class="row"><button class="light" id="explore16">'+T('استكشف المشاريع','Explore projects')+'</button><a href="/desk/#home" id="enter16">'+T('لديّ دعوة','Use invitation')+'</a></div><div class="fine16">'+T('مشاريع وأرقام توضيحية فقط. لا نقبل أموالًا.','Sample projects and figures only. No funds accepted.')+'</div>'
 document.querySelector('#explore16').onclick=()=>document.querySelector('.filters').scrollIntoView({behavior:'smooth'})
}
