
import Link from "next/link";
import Image from "next/image";

const Header = () => {
  return (
    <header className="mb-20 mt-8">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <Link
          href="/"
          className="flex items-center gap-4 hover:opacity-80 transition-opacity text-slate-900 dark:text-slate-100"
        >
          <Image
            src="/images/logo.png"
            alt="لوجو تأملات وسط الضباب"
            width={160}
            height={160}
            className="rounded-full object-cover"
          />
          <span className="text-2xl md:text-4xl font-bold tracking-tight md:tracking-tighter">
            وسط الضباب
          </span>
        </Link>

        <Link
          href="/participate"
          className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm md:text-base font-semibold text-white transition-all hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
        >
          شاركنا
        </Link>
      </div>
    </header>
  );
};

export default Header;
