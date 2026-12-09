//src/app/_components/header.tsx

import Link from "next/link";
import Image from "next/image";
import { ThemeSwitcher } from "@/app/_components/theme-switcher";

const Header = () => {
  return (
    <header className="sticky top-0 z-10 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-5 py-3 flex items-center justify-between gap-4">

        {/* Right Side: Theme Switcher + Logo */}
        <div className="flex items-center gap-4 shrink-0">

          <ThemeSwitcher />

          <Link
            href="/"
            className="flex items-center gap-3 hover:opacity-80 transition-opacity text-slate-900 dark:text-slate-100 shrink-0"
          >
            <Image
              src="/images/logo.png"
              alt="لوجو تأملات وسط الضباب"
              width={58}
              height={58}
              priority
              className="rounded-full object-cover"
            />

            <span className="text-xl md:text-3xl font-bold tracking-tight">
              وسط الضباب
            </span>
          </Link>

        </div>

        {/* Left Side: Participate - Desktop Only */}
        <Link
          href="/participate"
          className="hidden md:inline-flex shrink-0 items-center justify-center rounded-full bg-emerald-500 px-5 md:px-7 py-3 text-sm md:text-base font-semibold text-white transition-all hover:bg-emerald-600 dark:bg-emerald-400 dark:text-slate-900 dark:hover:bg-emerald-300"
        >
          شاركنا
        </Link>

      </div>
    </header>
  );
};

export default Header;
