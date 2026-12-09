import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const allowedCategories = new Set([
  "question", "discussion", "suggestion", "correction", "experience", "other",
]);

function clean(value: unknown, max: number) {
  return String(value ?? "").trim().slice(0, max);
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;",
  })[char]!);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Silent success for honeypot submissions, without storing them.
    if (clean(body.website, 200)) return NextResponse.json({ success: true, emailSent: false });

    const full_name = clean(body.full_name, 120);
    const country = clean(body.country, 100);
    const governorate = clean(body.governorate, 120);
    const whatsapp = clean(body.whatsapp, 25);
    const category = clean(body.category, 30);
    const related_content = clean(body.related_content, 500);
    const message = clean(body.message, 10000);

    if (full_name.length < 2 || whatsapp.length < 8 || message.length < 5) {
      return NextResponse.json({ error: "يرجى مراجعة الاسم ورقم واتساب ونص المشاركة." }, { status: 400 });
    }
    if (!allowedCategories.has(category)) {
      return NextResponse.json({ error: "نوع المشاركة غير صالح." }, { status: 400 });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseServiceKey) {
      console.error("Missing Supabase environment variables on server.");
      return NextResponse.json({ error: "إعدادات الخادم غير مكتملة." }, { status: 500 });
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data, error } = await supabase
      .from("blog_inquiries")
      .insert({
        full_name,
        country: country || null,
        governorate: governorate || null,
        whatsapp,
        category,
        related_content: related_content || null,
        message,
      })
      .select("id, created_at")
      .single();

    if (error) {
      console.error("blog_inquiries insert failed:", error.message);
      return NextResponse.json({ error: "تعذر حفظ المشاركة حاليًا. حاول مرة أخرى لاحقًا." }, { status: 500 });
    }

    let emailSent = false;
    try {
      if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        const transporter = nodemailer.createTransport({
          host: "smtp.zoho.com",
          port: 465,
          secure: true,
          auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
        });

        const categoryLabels: Record<string, string> = {
          question: "سؤال أو استفسار",
          discussion: "مناقشة فكرة",
          suggestion: "اقتراح موضوع",
          correction: "إضافة أو تصحيح",
          experience: "تجربة أو رأي",
          other: "أخرى",
        };

        const rows = [
          ["رقم المشاركة", data.id],
          ["الاسم", full_name],
          ["واتساب", whatsapp],
          ["البلد", country],
          ["المحافظة / المدينة", governorate],
          ["النوع", categoryLabels[category]],
          ["المحتوى المرتبط", related_content],
          ["نص المشاركة", message],
        ].filter(([, value]) => Boolean(value));

        const htmlRows = rows.map(([label, value]) =>
          `<tr><th style="text-align:right;background:#f1f5f9;padding:10px;border:1px solid #e2e8f0">${escapeHtml(String(label))}</th><td style="padding:10px;border:1px solid #e2e8f0;white-space:pre-wrap">${escapeHtml(String(value))}</td></tr>`
        ).join("");

        await transporter.sendMail({
          from: `"تأملات وسط الضباب" <${process.env.EMAIL_USER}>`,
          to: process.env.EMAIL_USER,
          subject: "مشاركة جديدة من موقع تأملات وسط الضباب",
          html: `<div dir="rtl" style="font-family:Arial,Tahoma,sans-serif;text-align:right"><h2>وصلت مشاركة جديدة</h2><table style="width:100%;border-collapse:collapse">${htmlRows}</table><p><a href="https://www.ahmedshaker.org/admin/inquiries">فتح لوحة الإدارة</a></p></div>`,
        });
        emailSent = true;
      }
    } catch (emailError) {
      console.error("Inquiry email failed:", emailError);
    }

    return NextResponse.json({ success: true, emailSent });
  } catch (error) {
    console.error("blog inquiry API error:", error);
    return NextResponse.json({ error: "حدث خطأ أثناء معالجة المشاركة." }, { status: 500 });
  }
}