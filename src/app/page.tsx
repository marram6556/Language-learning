"use client";
import Link from "next/link";
import { useStore } from "@/context/Store";
import { LANGUAGES, langById, lessonsOf } from "@/data/content";

export default function Home() {
  const store = useStore();
  const lang = langById(store.lang);
  const lessons = [...lessonsOf(store.lang), ...store.generatedLessons.filter((l) => l.lang === store.lang)];
  const done = lessons.filter((l) => store.completedLessons.includes(l.id)).length;
  const next = lessons.find((l) => !store.completedLessons.includes(l.id));
  const dueCount = Object.values(store.srs).filter((e) => e.due <= Date.now()).length;

  return (
    <div className="fade-up grid gap-4">
      <section className="glass glass-blur relative overflow-hidden p-6 lg:p-10">
        <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full opacity-40" style={{ background: `radial-gradient(circle, ${lang.color}, transparent 65%)` }} />
        <p className="chip chip-on relative">🚀 سیستم‌عامل یادگیری زبان</p>
        <h1 className="relative mb-3 mt-4 text-3xl font-black leading-snug text-white lg:text-5xl">
          {store.name ? `${store.name}، ` : ""}امروز {lang.flag} {lang.nameFa} یاد بگیر
        </h1>
        <p className="relative max-w-2xl leading-8" style={{ color: "var(--muted)" }}>
          مثل یک OS جدید: مسیر یادگیری قدم‌به‌قدم، کتاب‌های PDF آموزشی، فلش‌کارت با مرور فاصله‌دار و آزمون.
          هر روز کمی جلو برو؛ زنجیره‌ات را نشکن 🔥
        </p>
        <div className="relative mt-6 flex flex-wrap gap-3">
          {next ? (
            <Link href={`/lesson/${next.id}`} className="btn btn-primary">▶ ادامه درس: {next.title}</Link>
          ) : (
            <Link href="/path" className="btn btn-green">🎉 مسیر این زبان کامل شد</Link>
          )}
          <Link href="/flashcards" className="btn btn-ghost">🃏 مرور فلش‌کارت{dueCount > 0 ? ` (${dueCount} سررسید)` : ""}</Link>
          <Link href="/library" className="btn btn-ghost">📥 وارد کردن کتاب PDF</Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { icon: "🔥", label: "زنجیره روزانه", value: `${store.streak} روز` },
          { icon: "⭐", label: "امتیاز تجربه", value: `${store.xp} XP` },
          { icon: "✅", label: "درس‌های کامل", value: `${done} از ${lessons.length}` },
          { icon: "🏆", label: "بهترین آزمون", value: store.quizBest ? `${store.quizBest} امتیاز` : "هنوز نه" },
        ].map((s) => (
          <div key={s.label} className="glass card-hover p-5">
            <div className="text-3xl">{s.icon}</div>
            <div className="mt-2 text-xl font-black text-white">{s.value}</div>
            <div className="text-sm" style={{ color: "var(--muted)" }}>{s.label}</div>
          </div>
        ))}
      </section>

      <section className="glass p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="m-0 text-xl font-black text-white">🌍 زبان‌ها</h2>
          <Link href="/languages" className="text-sm font-bold text-sky-300 no-underline">همه زبان‌ها ←</Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {LANGUAGES.map((l) => (
            <button
              key={l.id}
              onClick={() => store.setLang(l.id)}
              className="glass card-hover cursor-pointer p-4 text-right"
              style={store.lang === l.id ? { borderColor: l.color, boxShadow: `0 0 0 1px ${l.color}, 0 18px 40px rgba(0,0,0,.4)` } : undefined}
            >
              <div className="text-4xl">{l.flag}</div>
              <div className="mt-2 font-black text-white">{l.nameFa}</div>
              <div className="text-xs" style={{ color: "var(--muted)" }}>{l.nameNative}</div>
              {store.lang === l.id && <span className="chip chip-on mt-2">زبان فعلی</span>}
            </button>
          ))}
        </div>
      </section>

      <section className="glass p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="m-0 text-xl font-black text-white">📥 کتاب بده، درس تحویل بگیر</h2>
          <Link href="/library" className="text-sm font-bold text-sky-300 no-underline">وارد کردن کتاب ←</Link>
        </div>
        <p className="leading-8" style={{ color: "var(--muted)" }}>
          PDF آموزشی را وارد کن؛ OS متن را استخراج می‌کند و از رویش درس، فلش‌کارت و آزمون می‌سازد.
          {store.ingestedBooks.length > 0
            ? ` تا حالا ${store.ingestedBooks.length} کتاب وارد کرده‌ای و ${store.generatedLessons.length} درس از آن‌ها ساخته شده.`
            : " هنوز کتابی وارد نکرده‌ای."}
        </p>
        <Link href="/library" className="btn btn-primary">📄 وارد کردن اولین کتاب</Link>
      </section>
    </div>
  );
}
