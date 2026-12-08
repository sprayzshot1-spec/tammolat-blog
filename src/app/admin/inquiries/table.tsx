"use client";

import { useMemo, useState } from "react";

type Inquiry = {
  id: string; created_at: string; full_name: string; country: string | null;
  governorate: string | null; whatsapp: string; category: string;
  related_content: string | null; message: string; status: string; admin_notes: string | null;
};

const statuses: Record<string, string> = {
  new: "جديد", reviewing: "قيد المراجعة", replied: "تم الرد",
  featured: "مرشح للنقاش", closed: "مغلق",
};
const categories: Record<string, string> = {
  question: "سؤال أو استفسار", discussion: "مناقشة فكرة", suggestion: "اقتراح موضوع",
  correction: "إضافة أو تصحيح", experience: "تجربة أو رأي", other: "أخرى",
};

export default function InquiryAdminTable({ initialRows }: { initialRows: Inquiry[] }) {
  const [rows, setRows] = useState(initialRows);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const filtered = useMemo(() => rows.filter((row) => {
    const matchesStatus = filter === "all" || row.status === filter;
    const q = search.trim().toLowerCase();
    const matchesSearch = !q || [row.full_name, row.whatsapp, row.message, row.related_content ?? ""]
      .some((value) => value.toLowerCase().includes(q));
    return matchesStatus && matchesSearch;
  }), [rows, filter, search]);

  async function save(row: Inquiry, status: string, admin_notes: string) {
    setBusy(row.id);
    try {
      const response = await fetch(`/api/admin/blog-inquiries/${row.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, admin_notes }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "تعذر الحفظ");
      setRows((current) => current.map((item) => item.id === row.id ? { ...item, status, admin_notes } : item));
    } catch (error) {
      alert(error instanceof Error ? error.message : "حدث خطأ");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-3 md:grid-cols-[1fr_240px]">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="بحث بالاسم أو الواتساب أو نص المشاركة..." className="rounded-xl border bg-white p-3 dark:bg-slate-800" />
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-xl border bg-white p-3 dark:bg-slate-800">
          <option value="all">كل الحالات</option>
          {Object.entries(statuses).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </div>

      {filtered.length === 0 && <p className="rounded-2xl border p-8 text-center text-slate-500">لا توجد مشاركات مطابقة.</p>}

      <div className="space-y-4">
        {filtered.map((row) => (
          <article key={row.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-black">{row.full_name}</h2>
                <p className="mt-1 text-xs text-slate-500">{new Date(row.created_at).toLocaleString("ar-EG")}</p>
              </div>
              <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">{statuses[row.status] ?? row.status}</span>
            </div>
            <div className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
              <p><b>واتساب:</b> <a className="text-blue-700 underline" href={`https://wa.me/${row.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">{row.whatsapp}</a></p>
              <p><b>البلد:</b> {row.country || "—"} / {row.governorate || "—"}</p>
              <p><b>النوع:</b> {categories[row.category] ?? row.category}</p>
              <p><b>المحتوى المرتبط:</b> {row.related_content || "—"}</p>
            </div>
            <div className="mt-4 whitespace-pre-wrap rounded-xl bg-slate-50 p-4 leading-7 dark:bg-slate-900">{row.message}</div>
            <div className="mt-4 grid gap-3 md:grid-cols-[220px_1fr_auto]">
              <select id={`status-${row.id}`} defaultValue={row.status} className="rounded-xl border bg-white p-3 text-sm dark:bg-slate-900">
                {Object.entries(statuses).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
              <input id={`notes-${row.id}`} defaultValue={row.admin_notes ?? ""} placeholder="ملاحظات داخلية..." className="rounded-xl border bg-white p-3 text-sm dark:bg-slate-900" />
              <button disabled={busy === row.id} onClick={() => {
                const status = (document.getElementById(`status-${row.id}`) as HTMLSelectElement).value;
                const notes = (document.getElementById(`notes-${row.id}`) as HTMLInputElement).value;
                save(row, status, notes);
              }} className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white disabled:opacity-50">
                {busy === row.id ? "جارٍ الحفظ..." : "حفظ"}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
