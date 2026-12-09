'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function IndexMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <>
      {/* زر الفهرس للكمبيوتر: يفتح الفهرس مباشرة */}
      <button
        onClick={() => setIsOpen(true)}
        className="hidden md:flex fixed top-6 left-6 z-40 p-3 bg-white dark:bg-slate-800 text-slate-800 dark:text-white rounded-full shadow-lg border border-slate-200 dark:border-slate-700 hover:scale-105 transition-transform items-center gap-2 group"
        title="فهرس المدونة"
        aria-label="فتح فهرس المدونة"
      >
        <span className="text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity absolute left-14 whitespace-nowrap bg-slate-800 text-white px-2 py-1 rounded">
          الفهرس
        </span>
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* زر القائمة للموبايل */}
      <button
        onClick={() => setIsMobileMenuOpen((open) => !open)}
        className="md:hidden fixed top-6 left-6 z-40 p-3 bg-white dark:bg-slate-800 text-slate-800 dark:text-white rounded-full shadow-lg border border-slate-200 dark:border-slate-700"
        title="القائمة"
        aria-label="فتح قائمة الموقع"
        aria-expanded={isMobileMenuOpen}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* خلفية شفافة لإغلاق قائمة الموبايل عند الضغط خارجها */}
      {isMobileMenuOpen && (
        <button
          className="md:hidden fixed inset-0 z-40 cursor-default"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-label="إغلاق القائمة"
        />
      )}

      {/* قائمة الموبايل: الفهرس والمشاركة */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed top-[76px] left-6 z-[55] w-48 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 p-3 flex flex-col gap-2">
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              setIsOpen(true);
            }}
            className="w-full text-right px-4 py-3 rounded-lg text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 font-semibold transition-colors"
          >
            ☰ الفهرس
          </button>

          <Link
            href="/participate"
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full text-center px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold transition-colors"
          >
            شاركنا
          </Link>
        </div>
      )}

      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-50 transition-opacity backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div 
        className={`fixed top-0 right-0 w-[85vw] md:w-96 h-full bg-white dark:bg-slate-900 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out overflow-y-auto ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-8 border-b pb-4 dark:border-slate-800">
            <h2 className="text-2xl font-bold">فهرس المدونة</h2>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition text-slate-500"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
                📚 السلاسل والمقالات
              </h3>
              <ul className="space-y-4 pr-4 border-r-2 border-slate-100 dark:border-slate-800">
                <li>
                  <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2">هل انتصرت مصر علي الارجنتين</div>
                  <ul className="space-y-2 pr-4 border-r border-slate-200 dark:border-slate-700">
                    <li>
                      <Link 
                        href="/posts/egypt-argentina-02" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الأول: صفارة الإنذار
                      </Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2">عوالم اياك نعبد واياك نستعين</div>
                  <ul className="space-y-2 pr-4 border-r border-slate-200 dark:border-slate-700">
                    <li>
                      <Link 
                        href="/posts/eyaka-naaboud-part-1" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الأول: عتبات الدخول
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/eyaka-naaboud-part-2" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثاني: التدريب وتدرج اليقين
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/eyaka-naaboud-part-3" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثالث
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/eyaka-naaboud-part-4" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الرابع
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/eyaka-naaboud-part-5" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الخامس
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/eyaka-naaboud-part-6" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء السادس
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/eyaka-naaboud-part-7" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء السابع
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/eyaka-naaboud-part-8" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثامن
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/eyaka-naaboud-part-9" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء التاسع: جندي الرعب
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/eyaka-naaboud-part-10" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء العاشر: سر المغضوب عليهم
                      </Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2"> رقعة الشطرنج الأخيرة</div>
                  <ul className="space-y-2 pr-4 border-r border-slate-200 dark:border-slate-700">
                    <li>
                      <Link 
                        href="/posts/last-chessboard-part-1" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الأول: أول حجر دومينو
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/last-chessboard-part-2" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثاني: لماذا بدأت القصة من بابل؟
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/last-chessboard-part-3" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثالث: شفرة الهيكل
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/last-chessboard-part-4" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الرابع: معادلة الإسراء
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/last-chessboard-part-5" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الخامس: لماذا لا تتطابق التفسيرات ؟
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/last-chessboard-part-6" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء السادس: التاريخ الخفي؟
                      </Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2">انا والآخر ( إشكالية العقل والنقل )</div>
                  <ul className="space-y-2 pr-4 border-r border-slate-200 dark:border-slate-700">
                    <li>
                      <Link 
                        href="/posts/me-and-other-part-1" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الأول
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/me-and-other-part-2" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثاني
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/me-and-other-part-3" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثالث
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/me-and-other-part-4" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الرابع
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/me-and-other-part-5" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الخامس
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/me-and-other-part-6" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء السادس
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/me-and-other-part-7" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء السابع
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/me-and-other-part-8" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثامن
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/me-and-other-part-9" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء التاسع
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/me-and-other-part-10" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء العاشر
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/me-and-other-part-11" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الحادي عشر
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/me-and-other-part-12" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثاني عشر
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/me-and-other-part-13" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثالث عشر
                      </Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2">التحذير الأخير</div>
                  <ul className="space-y-2 pr-4 border-r border-slate-200 dark:border-slate-700">
                    <li>
                      <Link 
                        href="/posts/final-warning-part-1" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الأول: ترمينيتور 84
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/final-warning-part-2" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثاني: اضحك وابكي
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/final-warning-part-3" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثالث: وشهد شاهد من أهلها
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/final-warning-part-4" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الرابع: الإله..الإنسان.. الآلة
                      </Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2">الهرم المقلوب</div>
                  <ul className="space-y-2 pr-4 border-r border-slate-200 dark:border-slate-700">
                    <li>
                      <Link 
                        href="/posts/inverted-pyramid-part-1" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الأول: صورة تخيلية
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/inverted-pyramid-part-2" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثاني: اكبر اختبار جماعي في التاريخ
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/inverted-pyramid-part-3" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثالث: مخبا القيامة 
                      </Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2">طاقة التكوين</div>
                  <ul className="space-y-2 pr-4 border-r border-slate-200 dark:border-slate-700">
                    <li>
                      <Link 
                        href="/posts/creation-energy-part-1" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الأول: بين السلب والايجاب
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/creation-energy-part-2" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثاني: ملف اسكوديرو 
                      </Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2">التفكير الجانبي</div>
                  <ul className="space-y-2 pr-4 border-r border-slate-200 dark:border-slate-700">
                    <li>
                      <Link 
                        href="/posts/lateral-thinking-part-1" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الأول: العقل والجمال
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/lateral-thinking-part-2" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثاني: في الميزان المرض النفسي
                      </Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2">المطارق الربانية على المخططات الماسونية</div>
                  <ul className="space-y-2 pr-4 border-r border-slate-200 dark:border-slate-700">
                    <li>
                      <Link 
                        href="/posts/divine-hammers-part-1" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الأول: العين التي تري كل شئ
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/divine-hammers-part-2" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثاني: الرجل الابيض
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/divine-hammers-part-3" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثالث: ذئاب يلوستون
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/divine-hammers-part-4" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الرابع: البجعة السوداء
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/divine-hammers-part-5" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الخامس: شبكة العنكبوت
                      </Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2">هاروت وماروت</div>
                  <ul className="space-y-2 pr-4 border-r border-slate-200 dark:border-slate-700">
                    <li>
                      <Link 
                        href="/posts/harut-and-marut-part-1" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الأول: عصر الظلمات
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/harut-and-marut-part-2" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثاني: سحر التخييل
                      </Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2">ملك الارض السابعة (قصة قصيرة)</div>
                  <ul className="space-y-2 pr-4 border-r border-slate-200 dark:border-slate-700">
                    <li>
                      <Link 
                        href="/posts/seventh-land-part-1" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الأول
                      </Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2">عندما يختار الله الحاكم</div>
                  <ul className="space-y-2 pr-4 border-r border-slate-200 dark:border-slate-700">
                    <li>
                      <Link 
                        href="/posts/god-chooses-ruler-part-1" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الأول: طالوت
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/god-chooses-ruler-part-2" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثاني: الفيلسوف
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/god-chooses-ruler-part-3" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثالث: الديمقراطية
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/god-chooses-ruler-part-4" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الرابع: السادات
                      </Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2">معمارية القران</div>
                  <ul className="space-y-2 pr-4 border-r border-slate-200 dark:border-slate-700">
                    <li>
                      <Link 
                        href="/posts/quranic-architecture-part-1" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الأول: ما لم يذكر من قبل
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/quranic-architecture-part-2" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثاني: قانون الزوجية
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/quranic-architecture-part-3" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثالث: بين العقل والقلب
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/quranic-architecture-part-4" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الرابع: الثابت والمتغير
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/quranic-architecture-part-5" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الخامس: الجسد والروح والنفس
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/quranic-architecture-part-6" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء السادس: الاكوان المتوازية
                      </Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2">أسرار العلم من الكتاب</div>
                  <ul className="space-y-2 pr-4 border-r border-slate-200 dark:border-slate-700">
                    <li>
                      <Link 
                        href="/posts/secrets-of-the-Book-part-1" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الأول:  في مواجهة العفريت
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/secrets-of-the-Book-part-2" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثاني: برخيا في مواجهة أينشتاين
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/secrets-of-the-Book-part-3" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثالث: روندا بايرن في مواجهة القلم
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/secrets-of-the-Book-part-4" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الرابع: يوشع بن نون
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/secrets-of-the-Book-part-5" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الخامس: الخواص في مواجهة جوجل
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/secrets-of-the-Book-part-6" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء السادس: يوسف في مواجهة نوستراداموس
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/secrets-of-the-Book-part-7" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء السابع: يوسف في مواجهة الجن
                      </Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2">لعنة رصد الفراعنة</div>
                  <ul className="space-y-2 pr-4 border-r border-slate-200 dark:border-slate-700">
                    <li>
                      <Link 
                        href="/posts/curse-of-pharaohs-part-1" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الأول: البدايات
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/curse-of-pharaohs-part-2" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثاني: إيميلي روز
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/curse-of-pharaohs-part-3" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثالث: الصنف الرابع
                      </Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2">إشارات المهدي في القراّن</div>
                  <ul className="space-y-2 pr-4 border-r border-slate-200 dark:border-slate-700">
                    <li>
                      <Link 
                        href="/posts/signs-of-Mahdi-part-1" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الأول: ما لم يذكر من قبل
                      </Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2">الطريق الي الله</div>
                  <ul className="space-y-2 pr-4 border-r border-slate-200 dark:border-slate-700">
                    <li>
                      <Link 
                        href="/posts/path-to-God-part-1" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الأول: احدي ليالي الشتاء
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/path-to-God-part-2" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثاني: فضاء معرفي لفهم الآخر
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/path-to-God-part-3" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثالث: النسبية
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/path-to-God-part-4" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الرابع: استيفن هوكينج
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/path-to-God-part-5" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الخامس: جيمس واتسن
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/path-to-God-part-6" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء السادس: حسن فتحي
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/path-to-God-part-7" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء السابع: الديالكتيك
                      </Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2">تاريخ المسيخ الدجال</div>
                  <ul className="space-y-2 pr-4 border-r border-slate-200 dark:border-slate-700">
                    <li>
                      <Link 
                        href="/posts/history-of-antichrist-part-1" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الأول: فتنة المسيخ
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/history-of-antichrist-part-2" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثاني: ميلاد المسيخ الدجال
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/history-of-antichrist-part-3" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثالث: يوشع بن نون
                      </Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2">الذكاء الاصطناعي يخلق قرأنا جديدا</div>
                  <ul className="space-y-2 pr-4 border-r border-slate-200 dark:border-slate-700">
                    <li>
                      <Link 
                        href="/posts/artificial-intelligence-quran-01" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الأول: لا شرقية ولا غربية
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/posts/artificial-intelligence-quran-02" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الثاني: كش ملك
                      </Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2">صاحب البيت اسمه محمد</div>
                  <ul className="space-y-2 pr-4 border-r border-slate-200 dark:border-slate-700">
                    <li>
                      <Link 
                        href="/posts/owner-house-muhammad-01" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الأول
                      </Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2">حائط الموت</div>
                  <ul className="space-y-2 pr-4 border-r border-slate-200 dark:border-slate-700">
                    <li>
                      <Link 
                        href="/posts/wall-of-death-01" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors text-sm" 
                        onClick={() => setIsOpen(false)}
                      >
                        - الجزء الأول: الساعة الثانية عشرة
                      </Link>
                    </li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
