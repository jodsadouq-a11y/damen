<div align="center">

<img src="web/logo.svg" alt="شعار ضامن" width="110">

# ضامن · Damen

**مشاريع محلية، شراكات أوسع**

منصة تجريبية تجمع رواد الأعمال والمستثمرين في فلسطين والأردن والسعودية

[![CI](https://github.com/jodsadouq-a11y/damen/actions/workflows/ci.yml/badge.svg)](https://github.com/jodsadouq-a11y/damen/actions/workflows/ci.yml)
![الإصدار 25.0](https://img.shields.io/badge/version-25.0-007662)
![Node.js 24](https://img.shields.io/badge/Node.js-24-032f30)
![عربي وإنجليزي](https://img.shields.io/badge/lang-AR%20%7C%20EN-dba54f)

Designed by **Abdulraouf Sadouq**

[الفكرة](#الفكرة) · [جولة في الواجهات](#جولة-في-الواجهات) · [التشغيل](#التشغيل) · [كيف تعمل](#كيف-تعمل) · [English](#english)

</div>

![الصفحة الرئيسية لمنصة ضامن](docs/images/home.webp)

> [!IMPORTANT]
> ضامن نسخة تجريبية خاصة. المشاريع والأرقام توضيحية، والاستثمار والجوائز افتراضية. لا تستقبل المنصة أموالًا حقيقية، والعمليات المالية مغلقة برمجيًا.

## الفكرة

يحتاج صاحب المشروع إلى أكثر من صفحة لعرض فكرته. يحتاج إلى أن يتدرّب، ويجهّز أدلته، ويقابل المستثمرين، ويفهم أثر كل عرض على حصته. تجمع ضامن هذه الخطوات في مكان واحد:

```mermaid
flowchart LR
  A[التدريب] --> B[التوثيق والتأهيل] --> C[تقرير الجاهزية] --> D[العرض المباشر] --> E[غرفة الصفقة] --> F[مجلس الشركة]
```

**لرائد الأعمال:** يتدرّب على العرض، ويوثّق مشروعه، ثم يقدّمه أمام لجنة ويفاوض.

**للمستثمر:** يستكشف المشاريع، ويراجع الأدلة، ويجرّب أثر الشروط على الملكية قبل أن يقرر.

**للإدارة:** تراجع الطلبات، وتدير اللجان والعضويات والدعم.

## جولة في الواجهات

### استكشاف المشاريع

تعرض الصفحة الرئيسية المشاريع التوضيحية مع البحث والتصفية حسب الدولة والقطاع. تعرض صفحة المشروع التمويل المطلوب والحصة والحد الأدنى ومراحل الصرف.

![صفحة مشروع زيتونة طولكرم](docs/images/project.webp)

### لوحة العمل

نقطة البداية بعد الدخول، وتعرض مشاريعك وحالة مراجعتها وجلساتك القادمة. القائمة الجانبية تصل إلى كل الأقسام.

![لوحة رائد الأعمال](docs/images/dashboard.webp)

### البروفة والبث المباشر

البروفة تدريب على جلسة العرض مع مؤقّت ولجنة من الشخصيات. تمر الجولة بثماني مراحل، من تقديم المشروع إلى الملخص، ويمكن فيها تجربة التفاوض المباشر والعرض المشترك. البث المباشر يستخدم جلسات فيديو حقيقية عبر WebRTC.

![بروفة جلسة العرض](docs/images/rehearsal.webp)

### المساعد الاستثماري

يحسب جاهزية ملف العرض من 100 وفق قواعد ثابتة، ويشرح مصدر كل نقطة. الدرجة تقيس اكتمال الملف، ولا تتوقع نجاح المشروع أو عائده.

![تقرير جاهزية المشروع](docs/images/insights.webp)

### غرف الصفقات ومجالس الشركات

في غرفة الصفقة يغيّر المؤسس والمستثمرون المبالغ والنسب ويرون أثرها على الملكية. بعد الجولة ينتقل المشروع إلى مجلس الشركة، وفيه الأداء والتصويت ودفعات التمويل والاجتماعات والمحاضر.

| غرفة الصفقة | مجلس الشركة |
|---|---|
| ![تجربة عرض مقابل](docs/images/deals.webp) | ![مجلس شركة افتراضية](docs/images/company.webp) |

### التعلّم والمحاكاة

- **أكاديمية ضامن:** مسار للمؤسس ومسار للمستثمر، مع دروس بالفيديو ومحاكاة وشهادات داخلية.
- **مختبر ضامن:** إدارة محفظة افتراضية بقيمة 100 ألف دولار خلال خمس سنوات، ودوري للفرق.
- **عالم ضامن:** سوق من 240 شركة خيالية، يبدأ موسم جديد فيه كل يوم وتتغير الأسعار كل 30 دقيقة.

![عالم ضامن](docs/images/world.webp)

| الأكاديمية | المختبر |
|---|---|
| ![أكاديمية ضامن](docs/images/academy.webp) | ![مختبر ضامن](docs/images/lab.webp) |

### المجتمع والإدارة

يضم المجتمع الملفات والمنشورات والمتابعة والرسائل وصفحات الشركات، والظهور فيه اختياري. تتابع غرفة العمليات المراجعات واللجان والشكاوى والمواسم.

| مجتمع ضامن | غرفة العمليات |
|---|---|
| ![مجتمع ضامن](docs/images/community.webp) | ![غرفة العمليات](docs/images/operations.webp) |

### على الهاتف

<p align="center">
<img src="docs/images/mobile-home.webp" alt="الصفحة الرئيسية على الهاتف" width="30%">
<img src="docs/images/mobile-desk.webp" alt="عالم ضامن على الهاتف" width="30%">
<img src="docs/images/mobile-community.webp" alt="المجتمع على الهاتف" width="30%">
</p>

## التشغيل

المتطلبات: Bash (لينكس أو macOS أو WSL)، وPython 3، وNode.js 24 (الحد الأدنى 22.13). لا توجد حزم npm للتثبيت.

```bash
git clone https://github.com/jodsadouq-a11y/damen.git
cd damen
npm run dev
```

افتح `http://127.0.0.1:8787` للموقع، و`http://127.0.0.1:8787/desk/` لمساحة العمل. تعمل المعاينة ببيانات خيالية في الذاكرة وتُمسح عند الإيقاف.

لتجربة حساب آخر:

```bash
DEMO_USER=investor npm run dev   # مستثمر
DEMO_USER=owner npm run dev      # الإدارة
```

> [!WARNING]
> خادم المعاينة يُدخل الزائر دون كلمة مرور ويعمل على جهازك فقط. للنشر الحقيقي اتبع [دليل النشر](docs/deployment.md).

| الأمر | الوظيفة |
|---|---|
| `npm run dev` | بناء المنصة ومعاينتها محليًا |
| `npm run build` | جمع الخادم والواجهة في `dist/server/index.js` |
| `npm test` | تشغيل الاختبارات على قاعدة مؤقتة، بعد البناء |
| `npm run ci` | البناء والتحقق والاختبار معًا |
| `python3 build.py` | إعادة توليد صفحات المشاريع وخريطة الموقع |

## كيف تعمل

الواجهة JavaScript وCSS دون إطار عمل. الخادم Worker واحد يقدّم الصفحات وواجهة `/api/`، ويحفظ البيانات في D1 والملفات في R2. الهوية تأتي من بوابة مصادقة أمام الخادم.

```text
web/        الواجهة: الصفحة العامة، ومساحة العمل في web/desk
worker/     مصدر الخادم، موزّع على وحدات تُدمج عند البناء
drizzle/    ملفات ترحيل قاعدة D1 بالترتيب الرقمي
scripts/    البناء والمعاينة والاختبارات
mobile/     نموذج أولي بتطبيق Flutter
supabase/   مخطط تجريبي مستقل يستخدمه نموذج الهاتف
docs/       الوثائق وصور الواجهات
build.py    مولّد صفحات المشاريع وخريطة الموقع
```

| الوثيقة | المحتوى |
|---|---|
| [البنية التقنية](docs/architecture.md) | وحدات الخادم والبناء وقاعدة البيانات |
| [دليل النشر](docs/deployment.md) | الإعداد والمصادقة والأسرار |
| [الأمان](SECURITY.md) | الضوابط والحدود المعروفة |
| [سجل الإصدارات](CHANGELOG.md) | ملخص المراحل |
| [ملاحظات تفصيلية](docs/release-notes.md) | الوثيقة الأصلية لكل مرحلة |

## الحدود الحالية

- لم تُختبر جودة البث على أجهزة فعلية، والاتصال المباشر مناسب للمجموعات الصغيرة.
- الترجمة الإنجليزية لا تغطي كل الأدوات المتخصصة.
- لم يُختبر بناء تطبيق الهاتف، ولا يطابق كل مراحل الويب.
- التشغيل المالي الحقيقي يتطلب ترخيصًا وشركاء معتمدين في كل سوق.

## English

![Damen home page in English](docs/images/home-en.webp)

Damen is a private-pilot platform that connects founders and investors in Palestine, Jordan and Saudi Arabia. Founders rehearse a pitch, document their venture and present it live. Investors review the evidence, model deal terms and follow the company afterwards.

It also includes an academy, a five-year portfolio lab and a daily simulated market. The interface is available in Arabic and English, though some specialised tools are still Arabic only.

It runs as a single Worker backed by D1 and R2, with no npm dependencies. Run `npm run dev` for a local preview with fictional data. All projects, investments and prizes are simulated, and no real money is accepted.

## الحقوق

جميع الحقوق محفوظة لصاحب المشروع، ولم تُمنح رخصة استخدام مفتوحة. المكونات الخارجية تتبع رخصها: خط Noto Arabic ([OFL 1.1](font-license.txt))، وأيقونات Lucide ([ISC](icons-license.txt))، وPDF.js ([Apache 2.0](web/pdf19/license.txt)).

<div align="center">

---

Designed by **Abdulraouf Sadouq**

</div>
