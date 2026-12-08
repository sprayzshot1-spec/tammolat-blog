// أضف هذا الرابط داخل عنصر Header الحالي، بجوار اسم الموقع أو بعده:
import Link from "next/link";

// داخل JSX:
<Link
  href="/participate"
  className="mr-auto rounded-full border border-amber-700 px-4 py-2 text-sm font-bold text-amber-800 transition hover:bg-amber-700 hover:text-white dark:border-amber-400 dark:text-amber-300"
>
  شاركنا
</Link>

// ملاحظة: في الملف المرسل header.tsx لا يظهر أنه مستورد داخل layout.tsx مباشرة.
// ابحث عن مكان استدعاء Header أو Intro، وأضف الرابط في المكون الذي يعرض الهيدر فعليًا.
