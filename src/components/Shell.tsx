"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useStore } from "@/context/Store";
import { langById } from "@/data/content";

const NAV = [
  { href: "/", label: "خانه", icon: "🏠" },
  { href: "/languages", label: "زبان‌ها", icon: "🌍" },
  { href: "/path", label: "مسیر یادگیری", icon: "🗺️" },
  { href: "/library", label: "وارد کردن کتاب", icon: "📥" },
  { href: "/flashcards", label: "فلش‌کارت", icon: "🃏" },
  { href: "/quiz", label: "آزمون", icon: "🏆" },
  { href: "/profile", label: "پروفایل", icon: "👤" },
];

export default function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const store = useStore();
  const lang = langById(store.lang);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <div className="mx-auto flex min-h-screen max-w-[1400px] flex-col lg:flex-row">
      {/* سایدبار دسکتاپ */}
      <aside className="glass glass-blur sticky top-4 m-4 mb-0 hidden w-64 shrink-0 flex-col gap-1 self-start p-4 lg:flex" style={{ height: "calc(100vh - 2rem)" }}>
        <Link href="/" className="mb-5 flex items-center gap-3 px-2 no-underline">
          <span className="floaty flex h-12 w-12 items-center justify-center rounded-2xl text-2xl" style={{ background: "linear-gradient(135deg,#0ea5e9,#8b5cf6)" }}>🌐</span>
          <span>
            <span className="block text-lg font-black text-white">LinguaOS</span>
            <span className="block text-xs" style={{ color: "var(--muted)" }}>آموزشگاه مجازی زبان</span>
          </span>
        </Link>
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} className={`nav-link ${isActive(n.href) ? "active" : ""}`}>
            <span className="text-lg">{n.icon}</span> {n.label}
          </Link>
        ))}
        <div className="glass mt-auto p-4">
          <div className="mb-1 flex items-center justify-between text-sm">
            <span>سطح {store.userLevel}</span>
            <span style={{ color: "var(--muted)" }}>{store.xpInLevel}/{store.xpForNext} XP</span>
          </div>
          <div className="progress-track"><div className="progress-fill" style={{ width: `${(store.xpInLevel / store.xpForNext) * 100}%` }} /></div>
          <p className="mb-0 mt-3 text-xs" style={{ color: "var(--muted)" }}>
            {lang.flag} در حال یادگیری {lang.nameFa} · سطح {store.level}
          </p>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        {/* نوار بالا */}
        <header className="glass glass-blur sticky top-3 z-40 m-3 mb-0 flex items-center justify-between gap-3 px-4 py-3 lg:m-4 lg:mb-0">
          <Link href="/" className="flex items-center gap-2 font-black text-white no-underline lg:hidden">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl" style={{ background: "linear-gradient(135deg,#0ea5e9,#8b5cf6)" }}>🌐</span>
            LinguaOS
          </Link>
          <span className="chip hidden lg:inline-flex">{lang.flag} {lang.nameFa} · {store.level}</span>
          <div className="flex items-center gap-2 text-sm font-bold">
            <span className="chip" title="روزهای متوالی">🔥 {store.streak} روز</span>
            <span className="chip" title="امتیاز تجربه">⭐ {store.xp} XP</span>
            <span className="chip chip-on" title="سطح کاربر">🎖️ سطح {store.userLevel}</span>
          </div>
        </header>

        <main className="p-3 pb-28 lg:p-4 lg:pb-8">{children}</main>
      </div>

      {/* داک موبایل */}
      <nav className="glass glass-blur fixed inset-x-3 bottom-3 z-40 flex justify-between gap-1 overflow-x-auto p-2 lg:hidden">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} className={`nav-link flex-col !gap-0.5 px-2.5 py-1.5 text-[10px] ${isActive(n.href) ? "active" : ""}`}>
            <span className="text-lg leading-none">{n.icon}</span>
            {n.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
