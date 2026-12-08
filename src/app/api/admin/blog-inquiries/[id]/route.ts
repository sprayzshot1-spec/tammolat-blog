import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const validStatuses = new Set(["new", "reviewing", "replied", "featured", "closed"]);

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user || !process.env.ADMIN_USER_ID || user.id !== process.env.ADMIN_USER_ID) {
    return NextResponse.json({ error: "غير مصرح." }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await request.json();
  const status = String(body.status ?? "");
  const admin_notes = String(body.admin_notes ?? "").slice(0, 5000);

  if (!validStatuses.has(status)) {
    return NextResponse.json({ error: "حالة غير صالحة." }, { status: 400 });
  }

  const { error } = await supabase
    .from("blog_inquiries")
    .update({ status, admin_notes })
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: "تعذر تحديث المشاركة." }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
