import pathlib,json,os
P=pathlib.Path
icons=json.loads(P('icons.json').read_text()) if P('icons.json').exists() else {i:P('/tmp/dassets/node_modules/lucide-static/icons/'+i+'.svg').read_text().split('<svg')[1].split('>',1)[1].split('</svg>')[0] for i in 'bookmark search arrow-left arrow-right plus circle-play chevron-down arrow-down-up x menu map-pin clock-3 wallet shield-check user users chart-no-axes-combined sprout truck coffee cpu flower sun check file-text messages-square compass sliders-horizontal'.split()}
P('icons.json').write_text(json.dumps(icons))
projects=[
['nama','نماء الزراعية','التقنية الزراعية','الرياض','مزارع ذكية تعتمد على الزراعة المائية لإنتاج خضروات طازجة باستهلاك أقل للمياه.',1500000,78,15,500,12,'sprout','#12845b',1],
['wasl','وصل للخدمات اللوجستية','الخدمات اللوجستية','جدة','شبكة توصيل كهربائية تربط المتاجر الإلكترونية بعملائها داخل المدن السعودية.',2000000,64,12,1000,18,'truck','#315ac4',2],
['bun','محمصة بُن','الأغذية والمشروبات','الخبر','محمصة قهوة مختصة تتوسع في توريد البن للمقاهي واشتراكات المنازل.',800000,92,20,500,4,'coffee','#935329',3],
['madar','مدار السحابية','التقنية والذكاء الاصطناعي','الرياض','بنية سحابية لمعالجة البيانات وتطوير تطبيقات الذكاء الاصطناعي للشركات.',3000000,45,10,1500,23,'cpu','#4337aa',4],
['athar','أثر للعطور','التجارة والتجزئة','جدة','علامة عطور محلية تطوّر متجرها الرقمي وشبكة توزيعها.',600000,55,16,500,15,'flower','#aa7437',5],
['shams','شمس للطاقة','الطاقة','الدمام','محطات طاقة شمسية على أسطح المستودعات والمصانع.',2500000,70,14,1000,9,'sun','#b18010',6]]
for project in projects: project.extend(['السعودية','SAR'])
projects[1:1]=[
 ['zayt','زيتونة طولكرم','التقنية الزراعية','طولكرم','معصرة تربط مزارعي شمال الضفة بخط تعبئة وتتبّع لمصدر زيت الزيتون.',360000,68,16,500,16,'sprout','#687030',8,'فلسطين','ILS'],
 ['ram','مخيّم رَمّ','السياحة','وادي رم','مخيّم صحراوي يوسّع أماكن الإقامة وينظّم رحلات مع أدلّاء من المجتمع المحلي.',180000,54,18,100,21,'sun','#b75b32',9,'الأردن','JOD']]
projects[4:4]=[
 ['khayt','خيط من رام الله','التجارة والتجزئة','رام الله','مشغل تطريز فلسطيني يربط الحرفيات بمتاجر الأزياء عبر منصة للطلبات والتصدير.',90000,73,12,100,11,'flower','#952748',10,'فلسطين','USD'],
 ['mina','ميناء العقبة الرقمي','الخدمات اللوجستية','العقبة','منصة تنسّق حركة الحاويات بين شركات الشحن والمستودعات في العقبة.',250000,41,14,250,28,'truck','#12659e',11,'الأردن','JOD']]
base=os.getenv('SITE_URL','https://damen-ventures-sa.vibrantpaint5.chatgpt.site').rstrip('/')
D=P('web')
(D/'data.js').write_text('const icons='+json.dumps(icons)+',projects='+json.dumps(projects,ensure_ascii=False))
urls=[]
for p in [None]+projects:
 path='/'+p[0]+'/' if p else '/'
 url=base+path
 urls.append(url)
 title=p[1]+' في '+p[13]+' | ضامن' if p else 'ضامن | فرص الاستثمار الجماعي في الشركات الناشئة في السعودية والأردن وفلسطين'
 desc=p[3]+'، '+p[13]+' · '+p[4] if p else 'استكشف جولات تمويل الشركات الناشئة في السعودية والأردن وفلسطين وقارن نسب الملكية ومراحل التمويل، أو اطرح مشروعك على ضامن. نسخة تجريبية.'
 content='<h1>'+p[1]+'</h1><p>'+desc+'</p><p>التمويل المستهدف '+str(p[5])+' '+p[14]+'، مقابل '+str(p[7])+'٪ من الملكية</p>' if p else '<h1>فرص الاستثمار الجماعي</h1>'+''.join(f'<article><a href="/{q[0]}/">{q[1]}</a><p>{q[4]}</p></article>' for q in projects)
 schema=json.dumps(dict({'@context':'https://schema.org','@type':'WebPage' if p else 'WebSite'},name=title,url=url,inLanguage='ar',description=desc),ensure_ascii=False)
 (D/path.strip('/')).mkdir(exist_ok=True)
 (D/path.strip('/')/'index.html').write_text(f'''<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title><meta name="description" content="{desc}"><link rel="canonical" href="{url}"><meta property="og:title" content="{title}"><meta property="og:image" content="{base}/{p[12] if p else 'region'}.webp"><meta property="og:description" content="{desc}"><script type="application/ld+json">{schema}</script><link rel="icon" href="/logo.svg"><link rel="stylesheet" href="/style.css"><body><header></header><main>{content}</main><footer><a class="green" href="/brand/">دليل الهوية البصرية</a>ضامن © 2026 · نموذج تجريبي بأرقام ومشاريع افتراضية. رأس المال والعوائد غير مضمونة.<span class="credit" lang="en" dir="ltr">Designed by <b>Abdulraouf Sadouq</b></span></footer><dialog></dialog><script src="/data.js"></script><script src="/launch16.js"></script><script src="/app.js"></script></body></html>''')
(D/'sitemap.xml').write_text('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join('<url><loc>'+url+'</loc></url>' for url in urls)+'</urlset>')
(D/'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml')
