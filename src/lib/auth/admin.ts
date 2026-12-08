import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) redirect("/admin/login");

  const adminId = process.env.ADMIN_USER_ID;
  if (!adminId || user.id !== adminId) redirect("/");

  return { supabase, user };
}
