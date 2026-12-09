//_Node.js_blog\tammolat-blog\src\app\participate

"use client";

import { useState, type FormEvent } from "react";

const categories = [
  ["question", "سؤال أو استفسار"],
  ["discussion", "مناقشة فكرة مطروحة"],
  ["suggestion", "اقتراح موضوع جديد"],
  ["correction", "إضافة أو تصحيح معلومة"],
  ["experience", "مشاركة تجربة أو رأي"],
  ["other", "أخرى"],
];

export default function ParticipatePage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setResult(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/blog-inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "تعذر إرسال المشاركة.");
      }

      form.reset();

      setResult({
        ok: true,
        text: data.emailSent
          ? "وصلتنا مشاركتك بنجاح، شكرًا لك."
          : "تم حفظ مشاركتك بنجاح، لكن تعذر إرسال إشعار البريد حاليًا.",
      });
    } catch (error) {
      setResult({
        ok: false,
        text:
          error instanceof Error
            ? error.message
            : "حدث خطأ غير متوقع.",
      });
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-100 dark:border-slate-600 dark:bg-slate-900 dark:text-white";

  return (
    <main
      className="min-h-screen px-4 py-12"
      dir="rtl"
    >
      <div className="mx-auto max-w-3xl">

        {/* مقدمة الصفحة */}
        <div className="mb-8 rounded-3xl bg-slate-900 px-7 py-10 text-white shadow-xl dark:bg-slate-800">
          <p className="mb-3 text-sm font-bold tracking-wide text-amber-300">
            تأملات وسط الضباب
          </p>

          <h1 className="mb-4 text-3xl font-black md:text-4xl">
            شاركنا سؤالك
          </h1>

          <p className="max-w-2xl leading-8 text-slate-200">
            هل لديك سؤال أو استفسار أو فكرة حول أحد موضوعات الموقع
            أو حلقات القناة؟
            اكتبها لنا؛ فقد تكون بداية لحوار مفيد أو موضوع لحلقة قادمة.
          </p>
        </div>

        {/* نموذج المشاركة */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800 md:p-8">

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <div className="grid gap-5 md:grid-cols-2">

              <label className="block text-sm font-bold text-slate-700 dark:text-slate-200">
                الاسم *
                <input
                  name="full_name"
                  required
                  minLength={2}
                  maxLength={120}
                  className={inputClass}
                  placeholder="اسمك"
                />
              </label>

              <label className="block text-sm font-bold text-slate-700 dark:text-slate-200">
                رقم واتساب *
                <input
                  name="whatsapp"
                  required
                  minLength={8}
                  maxLength={25}
                  dir="ltr"
                  className={inputClass}
                  placeholder="+20..."
                />
              </label>

              <label className="block text-sm font-bold text-slate-700 dark:text-slate-200">
                البلد
                <input
                  name="country"
                  maxLength={100}
                  className={inputClass}
                  placeholder="البلد"
                />
              </label>

              <label className="block text-sm font-bold text-slate-700 dark:text-slate-200">
                المحافظة / المدينة (اختياري)
                <input
                  name="governorate"
                  maxLength={120}
                  className={inputClass}
                  placeholder="المحافظة أو المدينة"
                />
              </label>

            </div>

            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200">
              نوع المشاركة
              <select
                name="category"
                defaultValue="question"
                className={inputClass}
              >
                {categories.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200">
              الحلقة أو المقال المرتبط (اختياري)
              <input
                name="related_content"
                maxLength={500}
                className={inputClass}
                placeholder="عنوان الحلقة أو رابط المقال"
              />
            </label>

            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200">
              سؤالك أو استفسارك أو فكرتك *
              <textarea
                name="message"
                required
                minLength={5}
                maxLength={10000}
                rows={7}
                className={inputClass}
                placeholder="اكتب ما تريد طرحه بالتفصيل..."
              />
            </label>

            {/* حقل حماية من الرسائل الآلية */}
            <div
              aria-hidden="true"
              className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
            >
              <label>
                اترك هذا الحقل فارغًا
                <input
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </label>
            </div>

            {result && (
              <p
                role="status"
                className={`rounded-xl p-4 text-sm font-bold ${
                  result.ok
                    ? "bg-emerald-50 text-emerald-800"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {result.text}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-amber-700 px-6 py-4 font-black text-white transition hover:bg-amber-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "جارٍ إرسال المشاركة..."
                : "إرسال المشاركة"}
            </button>

          </form>

          <p className="mt-6 border-t border-slate-100 pt-4 text-xs leading-6 text-slate-500 dark:border-slate-700">
            بيانات التواصل ونص المشاركة مخصصة للمراجعة والرد،
            ولن تُعرض للعامة.
            يرجى عدم إدراج كلمات مرور أو بيانات مالية أو معلومات شديدة الخصوصية.
          </p>

        </div>
      </div>
    </main>
  );
}
