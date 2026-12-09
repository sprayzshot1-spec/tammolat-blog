//_Node.js_blog\tammolat-blog\src\app\participate
import type { Metadata } from "next";
import InquiryForm from "./inquiry-form";

export const metadata: Metadata = {
  title: "شاركنا | تأملات وسط الضباب",
  description: "شاركنا سؤالك أو استفسارك أو فكرتك حول موضوعات الموقع وحلقات القناة.",
  robots: { index: true, follow: true },
};

export default function ParticipatePage() {
  return (
    <main className="min-h-screen overflow-x-clip px-4 py-12" dir="rtl">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 rounded-3xl bg-slate-900 px-7 py-10 text-white shadow-xl dark:bg-slate-800">
          <p className="mb-3 text-sm font-bold tracking-wide text-amber-300">تأملات وسط الضباب</p>
          <h1 className="mb-4 text-3xl font-black md:text-4xl">شاركنا سؤالك</h1>
          <p className="max-w-2xl leading-8 text-slate-200">
            هل لديك سؤال أو استفسار أو فكرة حول أحد موضوعات الموقع أو حلقات القناة؟
            اكتبها لنا؛ فقد تكون بداية لحوار مفيد أو موضوع لحلقة قادمة.
          </p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800 md:p-8">
          <InquiryForm />
          <p className="mt-6 border-t border-slate-100 pt-4 text-xs leading-6 text-slate-500 dark:border-slate-700">
            بيانات التواصل ونص المشاركة مخصصة للمراجعة والرد، ولن تُعرض للعامة.
            يرجى عدم إدراج كلمات مرور أو بيانات مالية أو معلومات شديدة الخصوصية.
          </p>
        </div>
      </div>
    </main>
  );
}