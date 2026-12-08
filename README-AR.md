# إضافة صفحة «شاركنا» لموقع تأملات وسط الضباب

هذه حزمة أولية مستقلة لإضافة:
- صفحة عامة `/participate` لإرسال سؤال أو استفسار.
- تسجيل دخول المدير `/admin/login` باستخدام حساب Supabase Auth الحالي.
- لوحة متابعة `/admin/inquiries`.
- إشعار بريد عبر Zoho SMTP.
- جدول مستقل باسم `blog_inquiries`.

## 1) تثبيت الحزم

من مجلد المشروع:

```bash
npm install @supabase/supabase-js @supabase/ssr nodemailer
npm install -D @types/nodemailer
```

ملاحظة: ملف `package.json` الذي أرسلته لا يحتوي حاليًا على Supabase أو Nodemailer؛ لذلك هذه الحزم مطلوبة.

## 2) نسخ الملفات

انسخ محتويات `src/` في هذه الحزمة إلى مجلد `src/` في مشروع `tammolat-blog` مع الحفاظ على المجلدات.

التعديل المقترح على `src/app/_components/header.tsx` موضح في `header-snippet.tsx`؛ أضف رابط «شاركنا» بجانب رابط الموقع في الهيدر الحالي، ولا تستبدل مكونًا آخر إذا كان الهيدر الفعلي مختلفًا.

## 3) متغيرات Vercel

أضف في Production (وكذلك Preview إذا أردت اختباره):

```env
NEXT_PUBLIC_SUPABASE_URL=https://mgbcwgfvysogwhwnckeh.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=ضع_مفتاح_publishable_الحالي
ADMIN_USER_ID=ضع_UUID_حسابك_من_auth.users
EMAIL_USER=info@mrbrokereg.com
EMAIL_PASS=ضع_كلمة_مرور_Zoho
```

`ADMIN_USER_ID` هو UUID لحسابك الموجود في Authentication > Users داخل مشروع `in-drive-services-db`.
لا نحتاج إلى `SUPABASE_SERVICE_ROLE_KEY` في هذا الإصدار. لا تضع كلمة مرور البريد في أي متغير يبدأ بـ `NEXT_PUBLIC_`.
لا ترسل المفاتيح أو كلمات المرور في المحادثة.

## 4) إنشاء الجدول

افتح SQL Editor في مشروع `in-drive-services-db` ونفّذ ملف `supabase/blog_inquiries.sql` بعد استبدال `ADMIN_USER_ID_HERE` بالـ UUID الحقيقي لحساب المدير.

هذا مهم: SQL يضيف سياسة قراءة وتعديل وحذف للمدير المحدد فقط، وسياسة إدخال عامة للمشاركات الجديدة. الزوار لا يستطيعون قراءة المشاركات.

## 5) إعداد Supabase Auth

- تأكد أن حسابك الحالي موجود في `Authentication > Users` في المشروع نفسه.
- في Authentication > URL Configuration أضف رابط الموقع ضمن Site URL / Redirect URLs، مثل:
  `https://www.ahmedshaker.org/**`
- لا تفعّل التسجيل العام من صفحة الدخول؛ الصفحة لا تحتوي على إنشاء حساب.

## 6) البريد

يستخدم Nodemailer اتصال Zoho SMTP:
- Host: `smtp.zoho.com`
- Port: `465`
- Secure: `true`

إذا كان حساب Zoho يتطلب App Password، استخدم كلمة مرور التطبيق بدل كلمة المرور العادية.

## 7) ملاحظات أمنية قبل النشر

- لا تنشر لوحة الإدارة قبل ضبط `ADMIN_USER_ID` وتنفيذ SQL.
- الصفحة العامة لا تعرض أي مشاركات سابقة.
- يوجد حقل honeypot بسيط لتقليل الرسائل الآلية، لكنه ليس بديلًا عن CAPTCHA أو rate limiting عند زيادة الاستخدام.
- فشل إرسال البريد لا يلغي حفظ المشاركة؛ تظهر رسالة نجاح الحفظ مع تنبيه بأن إشعار البريد تعذر.
- بعد النسخ، نفّذ `npm run build` واختبر إرسال مشاركة، ثم اختبر أن مستخدمًا غير المدير لا يستطيع فتح `/admin/inquiries`.

## 8) الملفات

- `src/lib/supabase/client.ts`: عميل المتصفح.
- `src/lib/supabase/server.ts`: عميل الخادم مع Cookies.
- `src/lib/supabase/admin.ts`: عميل الخدمة للاستخدام داخل الخادم فقط.
- `src/lib/auth/admin.ts`: تحقق صلاحية المدير.
- `src/app/participate/page.tsx`: نموذج المشاركة.
- `src/app/api/blog-inquiries/route.ts`: حفظ المشاركة وإرسال البريد.
- `src/app/admin/login/page.tsx`: دخول المدير.
- `src/app/admin/inquiries/page.tsx`: لوحة المشاركات.
- `src/app/api/admin/blog-inquiries/[id]/route.ts`: تحديث الحالة والملاحظات.
- `src/app/admin/logout/route.ts`: تسجيل الخروج.

ملاحظة: لا تضف `NEXT_PUBLIC_ADMIN_USER_ID`؛ فمعرّف المدير يبقى متغيرًا على الخادم فقط.
