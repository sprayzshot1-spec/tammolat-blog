"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const supabase = createClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const { data, error: signInError } = await supabase.auth.signInWithPassword({ email, password });

    if (signInError || !data.user) {
      setError("تعذر تسجيل الدخول. راجع البريد الإلكتروني وكلمة المرور.");
      setLoading(false);
      return;
    }

    // The server page verifies the authenticated user against ADMIN_USER_ID.
    router.replace("/admin/inquiries");
    router.refresh();
  }

  return (
    <main dir="rtl" className="flex min-h-[75vh] items-center justify-center px-4 py-12">
      <form onSubmit={submit} className="w-full max-w-md space-y-5 rounded-3xl border border-slate-200 bg-white p-8 shadow-lg dark:border-slate-700 dark:bg-slate-800">
        <div className="text-center">
          <p className="mb-2 text-sm font-bold text-amber-700">تأملات وسط الضباب</p>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">دخول الإدارة</h1>
          <p className="mt-2 text-sm text-slate-500">هذه الصفحة مخصصة لمدير الموقع.</p>
        </div>
        <label className="block text-sm font-bold">البريد الإلكتروني
          <input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-300 bg-transparent p-3" dir="ltr" />
        </label>
        <label className="block text-sm font-bold">كلمة المرور
          <input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-300 bg-transparent p-3" dir="ltr" />
        </label>
        {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p>}
        <button disabled={loading} className="w-full rounded-xl bg-slate-900 p-3 font-black text-white hover:bg-slate-700 disabled:opacity-60">
          {loading ? "جارٍ التحقق..." : "تسجيل الدخول"}
        </button>
      </form>
    </main>
  );
}
