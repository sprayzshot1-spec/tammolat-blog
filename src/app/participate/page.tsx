//_Node.js_blog\tammolat-blog\src\app\participate
import InquiryForm from "./inquiry-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "اختبار صفحة المشاركة | تأملات وسط الضباب",
  description: "صفحة اختبار مؤقتة للتأكد من عمل العرض على الهواتف.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ParticipatePage() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-white px-5 py-16 text-slate-900 dark:bg-slate-900 dark:text-white"
    >
      <div className="mx-auto max-w-3xl text-center">

        <h1 className="mb-8 text-3xl font-black md:text-5xl">
          اختبار صفحة المشاركة
        </h1>

        <p className="mb-6 text-lg leading-9">
          إذا كنت ترى هذه الصفحة، فهذا يعني أن صفحة المشاركة
          تعمل بصورة طبيعية.
        </p>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <p className="text-xl font-bold text-emerald-700 dark:text-emerald-400">
            تم تحميل الصفحة بنجاح
          </p>

          <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300">
            هذه صفحة اختبار مؤقتة لا تحتوي على نموذج أو أي
            مكونات تفاعلية.
          </p>
        </div>
<div className="mt-8 rounded-2xl border p-6">
  <InquiryForm />
</div>
      </div>
    </main>
  );
}
