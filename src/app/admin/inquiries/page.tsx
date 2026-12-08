import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin";
import InquiryAdminTable from "./table";

export const dynamic = "force-dynamic";

export default async function AdminInquiriesPage() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase
    .from("blog_inquiries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(500);

  if (error) {
    return <main dir="rtl" className="mx-auto max-w-6xl p-8">تعذر تحميل المشاركات: {error.message}</main>;
  }

  return (
    <main dir="rtl" className="mx-auto min-h-screen max-w-7xl px-4 py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-amber-700">تأملات وسط الضباب</p>
          <h1 className="mt-1 text-3xl font-black">إدارة المشاركات</h1>
          <p className="mt-2 text-sm text-slate-500">إجمالي المشاركات المعروضة: {data?.length ?? 0}</p>
        </div>
        <div className="flex gap-2">
          <Link href="/" className="rounded-xl border px-4 py-2 text-sm font-bold">الموقع</Link>
          <form action="/admin/logout" method="post">
            <button className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-bold text-white">تسجيل الخروج</button>
          </form>
        </div>
      </div>
      <InquiryAdminTable initialRows={data ?? []} />
    </main>
  );
}
