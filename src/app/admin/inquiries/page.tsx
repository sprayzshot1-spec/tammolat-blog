//_Node.js_blog\tammolat-blog\src\app\admin\inquiries
"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// البريد الإلكتروني المسموح له بدخول لوحة الإدارة (نفس الموجود في سياسة SQL)
const ADMIN_EMAILS = [
  "ah.shaker@gmail.com",
  "info@mrbrokereg.com",
  "sprayzshot1@gmail.com",
];

type Inquiry = {
  id: string;
  created_at: string;
  full_name: string;
  country: string | null;
  governorate: string | null;
  whatsapp: string;
  category: string;
  related_content: string | null;
  message: string;
  status: string;
  admin_notes: string | null;
};

const statuses: Record<string, string> = {
  new: "جديد",
  reviewing: "قيد المراجعة",
  replied: "تم الرد",
  featured: "مرشح للنقاش",
  closed: "مغلق",
};

const categories: Record<string, string> = {
  question: "سؤال أو استفسار",
  discussion: "مناقشة فكرة",
  suggestion: "اقتراح موضوع",
  correction: "إضافة أو تصحيح",
  experience: "تجربة أو رأي",
  other: "أخرى",
};

export default function AdminInquiriesPage() {
  const [authLoading, setAuthLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  // بيانات تسجيل الدخول
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  // بيانات المشاركات
  const [rows, setRows] = useState<Inquiry[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);

  async function verifyAdminAndLoad() {
    setAuthLoading(true);
    const { data: { user } } = await supabase.auth.getUser();

    if (!user || !user.email) {
      setIsAdmin(false);
      setAuthLoading(false);
      return;
    }

    const emailLower = user.email.trim().toLowerCase();
    if (ADMIN_EMAILS.includes(emailLower)) {
      setIsAdmin(true);
      setUserEmail(user.email);
      await fetchInquiries();
    } else {
      setIsAdmin(false);
      setLoginError(`الحساب (${user.email}) غير مدرج ضمن صلاحيات الإدارة.`);
    }
    setAuthLoading(false);
  }

  async function fetchInquiries() {
    setDataLoading(true);
    const { data, error } = await supabase
      .from("blog_inquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);

    if (error) {
      alert("تعذر تحميل المشاركات: " + error.message);
    } else {
      setRows(data ?? []);
    }
    setDataLoading(false);
  }

  useEffect(() => {
    verifyAdminAndLoad();
  }, []);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError("");

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setLoginError("بيانات الدخول غير صحيحة، راجع البريد الإلكتروني وكلمة المرور.");
      setLoginLoading(false);
      return;
    }

    await verifyAdminAndLoad();
    setLoginLoading(false);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setIsAdmin(false);
    setRows([]);
    setUserEmail("");
  }

  async function handleSave(row: Inquiry, status: string, admin_notes: string) {
    setBusyId(row.id);
    setSavedId(null);

    const { error } = await supabase
      .from("blog_inquiries")
      .update({ status, admin_notes })
      .eq("id", row.id);

    if (error) {
      alert("تعذر الحفظ: " + error.message);
    } else {
      setRows((current) =>
        current.map((item) => (item.id === row.id ? { ...item, status, admin_notes } : item))
      );
      setSavedId(row.id);
      setTimeout(() => setSavedId((prev) => (prev === row.id ? null : prev)), 2500);
    }
    setBusyId(null);
  }

  async function handleDelete(row: Inquiry) {
    if (!window.confirm(`هل تريد حذف مشاركة "${row.full_name}" نهائياً؟`)) return;
    setBusyId(row.id);

    const { error } = await supabase
      .from("blog_inquiries")
      .delete()
      .eq("id", row.id);

    if (error) {
      alert("تعذر الحذف: " + error.message);
    } else {
      setRows((current) => current.filter((item) => item.id !== row.id));
    }
    setBusyId(null);
  }

  const filtered = useMemo(() => {
    return rows.filter((row) => {
      const matchesStatus = filter === "all" || row.status === filter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        [row.full_name, row.whatsapp, row.message, row.related_content ?? ""].some((v) =>
          v.toLowerCase().includes(q)
        );
      return matchesStatus && matchesSearch;
    });
  }, [rows, filter, search]);

  if (authLoading) {
    return (
      <main dir="rtl" className="flex min-h-[70vh] items-center justify-center p-6 text-slate-500">
        جارٍ التحقق من الصلاحيات... ⏳
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main dir="rtl" className="flex min-h-[75vh] items-center justify-center px-4 py-12">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md space-y-5 rounded-3xl border border-slate-200 bg-white p-8 shadow-lg dark:border-slate-700 dark:bg-slate-800"
        >
          <div className="text-center">
            <p className="mb-2 text-sm font-bold text-amber-700">تأملات وسط الضباب</p>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">دخول الإدارة</h1>
            <p className="mt-2 text-sm text-slate-500">خاص بمدير الموقع فقط</p>
          </div>
          <label className="block text-sm font-bold">
            البريد الإلكتروني
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 bg-transparent p-3"
              dir="ltr"
            />
          </label>
          <label className="block text-sm font-bold">
            كلمة المرور
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 bg-transparent p-3"
              dir="ltr"
            />
          </label>
          {loginError && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-bold text-red-700">
              {loginError}
            </p>
          )}
          <button
            disabled={loginLoading}
            className="w-full rounded-xl bg-slate-900 p-3 font-black text-white hover:bg-slate-700 disabled:opacity-60"
          >
            {loginLoading ? "جارٍ الدخول..." : "تسجيل الدخول"}
          </button>
        </form>
      </main>
    );
  }

  return (
    <main dir="rtl" className="mx-auto min-h-screen max-w-7xl px-4 py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-amber-700">تأملات وسط الضباب</p>
          <h1 className="mt-1 text-3xl font-black">إدارة المشاركات</h1>
          <p className="mt-2 text-sm text-slate-500">
            الإجمالي: <b>{rows.length}</b> | الحساب: <span dir="ltr">{userEmail}</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={fetchInquiries}
            className="rounded-xl border px-4 py-2 text-sm font-bold hover:bg-slate-50"
          >
            🔄 تحديث
          </button>
          <Link href="/" className="rounded-xl border px-4 py-2 text-sm font-bold hover:bg-slate-50">
            الموقع
          </Link>
          <button
            onClick={handleLogout}
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-bold text-white hover:bg-slate-700"
          >
            تسجيل الخروج
          </button>
        </div>
      </div>

      <div className="space-y-5">
        <div className="grid gap-3 md:grid-cols-[1fr_240px]">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث بالاسم أو الواتساب أو نص المشاركة..."
            className="rounded-xl border bg-white p-3 dark:bg-slate-800"
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-xl border bg-white p-3 dark:bg-slate-800"
          >
            <option value="all">كل الحالات</option>
            {Object.entries(statuses).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>

        {dataLoading ? (
          <p className="p-8 text-center text-slate-500">جارٍ تحميل المشاركات... ⏳</p>
        ) : filtered.length === 0 ? (
          <p className="rounded-2xl border p-8 text-center text-slate-500">لا توجد مشاركات مطابقة.</p>
        ) : (
          <div className="space-y-4">
            {filtered.map((row) => (
              <article
                key={row.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-black">{row.full_name}</h2>
                    <p className="mt-1 text-xs text-slate-500">
                      {new Date(row.created_at).toLocaleString("ar-EG")}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
                      {statuses[row.status] ?? row.status}
                    </span>
                    <button
                      disabled={busyId === row.id}
                      onClick={() => handleDelete(row)}
                      className="rounded-lg bg-red-50 px-2.5 py-1 text-xs font-bold text-red-600 hover:bg-red-100 disabled:opacity-50"
                      title="حذف المشاركة"
                    >
                      🗑️ حذف
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                  <p>
                    <b>واتساب:</b>{" "}
                    <a
                      className="text-blue-700 underline"
                      dir="ltr"
                      href={`https://wa.me/${row.whatsapp.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {row.whatsapp}
                    </a>
                  </p>
                  <p><b>البلد:</b> {row.country || "—"} / {row.governorate || "—"}</p>
                  <p><b>النوع:</b> {categories[row.category] ?? row.category}</p>
                  <p><b>المحتوى المرتبط:</b> {row.related_content || "—"}</p>
                </div>

                <div className="mt-4 whitespace-pre-wrap rounded-xl bg-slate-50 p-4 leading-7 dark:bg-slate-900">
                  {row.message}
                </div>

                <div className="mt-4 grid gap-3 md:grid-cols-[220px_1fr_auto]">
                  <select
                    id={`status-${row.id}`}
                    defaultValue={row.status}
                    className="rounded-xl border bg-white p-3 text-sm dark:bg-slate-900"
                  >
                    {Object.entries(statuses).map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                  <input
                    id={`notes-${row.id}`}
                    defaultValue={row.admin_notes ?? ""}
                    placeholder="ملاحظات داخلية..."
                    className="rounded-xl border bg-white p-3 text-sm dark:bg-slate-900"
                  />
                  <button
                    disabled={busyId === row.id}
                    onClick={() => {
                      const status = (document.getElementById(`status-${row.id}`) as HTMLSelectElement).value;
                      const notes = (document.getElementById(`notes-${row.id}`) as HTMLInputElement).value;
                      handleSave(row, status, notes);
                    }}
                    className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-slate-700 disabled:opacity-50"
                  >
                    {busyId === row.id ? "جارٍ الحفظ..." : savedId === row.id ? "تم الحفظ ✓" : "حفظ"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}