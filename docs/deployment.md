# دليل النشر والإعداد

## المتطلبات

- بيئة Worker متوافقة، مع قاعدة D1 باسم `DB` وتخزين R2 باسم `BUCKET`.
- HTTPS، وهو شرط للكاميرا والميكروفون.
- بوابة مصادقة موثوقة أمام الخادم.

> [!WARNING]
> يثق الخادم بالترويستين `oai-authenticated-user-id` و`oai-authenticated-user-email`. يجب أن تنزع البوابة أي قيمة يرسلها الزائر وتضع القيم المؤكدة بنفسها. نشر الخادم دونها يسمح لأي شخص بانتحال أي حساب، بما في ذلك المالك.

## الخطوات

1. أنشئ ملفات الإعداد الخاصة. كلاهما مستثنى من Git:

   ```bash
   cp .openai/hosting.example.json .openai/hosting.json
   printf '%s' 'owner@example.com' | sha256sum | cut -d' ' -f1 > worker/owner.sha256
   ```

   ضع معرّف مشروعك في `hosting.json`، واستخدم بريد المالك المؤكد بحروف صغيرة. على macOS استبدل `sha256sum` بـ `shasum -a 256`.

2. عند تغيير النطاق، أعد توليد الصفحات العامة:

   ```bash
   SITE_URL=https://your-domain.example python3 build.py
   ```

3. طبّق ملفات `drizzle/` بالترتيب الرقمي على قاعدة فارغة.
4. اضبط الأسرار الاختيارية الواردة في `.env.example` من مخزن أسرار الاستضافة.
5. نفّذ `npm run ci` ثم انشر محتويات `dist/`.

إذا غاب ملف `owner.sha256` ينجح البناء ببصمة صفرية لا تطابق أي بريد، فلا يحصل أحد على صلاحيات الإدارة.

## تطبيق الهاتف

نموذج أولي لم يُختبر بناؤه:

```bash
flutter create damen_app
```

انسخ `mobile/lib` و`mobile/assets` و`mobile/pubspec.yaml` إلى المشروع الجديد، واحذف اختبار العداد الافتراضي، ثم:

```bash
flutter pub get
flutter run
```

للربط بقاعدة تجريبية، نفّذ `supabase/schema.sql` ثم `supabase/demo.sql`، ومرّر `SUPABASE_URL` و`SUPABASE_KEY` عبر `--dart-define`. استخدم المفتاح العام فقط، ولا تضع `service_role` في التطبيق.
