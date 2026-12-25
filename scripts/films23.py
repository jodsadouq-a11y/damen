from PIL import Image,ImageFont,ImageDraw
import subprocess
films=[
['فهم حصة المستثمر','قيمة الشركة قبل الجولة مليون دولار','يضيف المستثمر ربع مليون للشركة','بعد الجولة تصبح القيمة ١٫٢٥ مليون','حصة المستثمر ربع مليون ÷ ١٫٢٥ مليون = ٢٠٪'],
['اختبار الدليل','يعلن المؤسس عن نمو المبيعات','قارن فواتير الشهر بكشف التحصيل','افصل العقود الموقعة عن الأموال المستلمة','اطلب تفسيرًا للفجوة قبل اتخاذ القرار'],
['أثر جولة جديدة','تملك خُمس الشركة قبل الجولة','يحصل مستثمر جديد على ربع الشركة','يبقى للمساهمين السابقين ثلاثة أرباعها','حصتك الجديدة تساوي ٢٠٪ × ٧٥٪ = ١٥٪'],
['من المشكلة إلى التجربة','يتأخر المتجر في اكتشاف نفاد المنتجات','اسأل متى حدث ذلك وما تكلفة التأخير','جرّب تنبيهًا يوميًا مع خمسة متاجر','قارن أيام نفاد المخزون قبل التنبيه وبعده'],
['كم شهرًا يصمد المشروع؟','الرصيد المتاح ٦٠ ألف دولار','المدفوعات ١٥ ألفًا والمقبوضات ٥ آلاف شهريًا','الاستهلاك الصافي ١٠ آلاف شهريًا','عند ثبات التدفقات يكفي الرصيد ستة أشهر'],
['بناء عرض قابل للفحص','حدّد المبلغ المطلوب ومدة استخدامه','اربط كل دفعة بإنجاز قابل للقياس','مثال للتجربة بلوغ عشرين اشتراكًا مدفوعًا','قدّم سجل السداد وحدّد موعد المراجعة']]
for i,film in enumerate(films):
 p=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','640x360','-r','2','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','26','-movflags','+faststart',f'web/academy/{i}.mp4'],stdin=subprocess.PIPE)
 for j,t in enumerate(film):
  im=Image.new('RGB',(640,360),'#062e35');d=ImageDraw.Draw(im)
  def label(x,y,s,size,color):
   while True:
    f=ImageFont.truetype('/usr/share/fonts/truetype/noto/NotoKufiArabic-Regular.ttf',size)
    if f.getlength(s)<584:break
    size-=1
   d.text((x,y),s,font=f,anchor='mm',fill=color)
  label(320,46,'أكاديمية ضامن   /   '+film[0] if j else 'أكاديمية ضامن',16,'#7de7cc')
  label(320,174,t,30,'white')
  for k in range(5):d.rounded_rectangle((460-96*k,297,546-96*k,304),3,'#62e6be' if k<=j else '#1d525a')
  p.stdin.write(im.tobytes()*(6 if not j else 12))
 p.stdin.close();assert p.wait()==0
