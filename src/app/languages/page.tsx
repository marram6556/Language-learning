"use client";
import Link from "next/link";
import { useStore } from "@/context/Store";
import { LANGUAGES, LEVELS, VOCAB, lessonsOf } from "@/data/content";

export default function LanguagesPage() {
  const store = useStore();
  return (
    <div className="fade-up grid gap-4">
      <section className="glass glass-blur p-6 lg:p-8">
        <h1 className="m-0 text-3xl font-black text-white">🌍 زبان‌ها</h1>
        <p className="leading-8" style={{ color: "var(--muted)" }}>
          زبانی که می‌خواهی یاد بگیری و سطحت را انتخاب کن. انتخابت ذخیره می‌شود و مسیر، فلش‌کارت و آزمون بر اساس همان زبان می‌شود.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="font-bold">سطح من:</span>
          {LEVELS.map((lv) => (
            <button key={lv} onClick={() => store.setLevel(lv)} className={`chip cursor-pointer !px-4 !py-2 text-sm font-bold ${store.level === lv ? "chip-on" : ""}`}>
              {lv}
            </button>
          ))}
          <span className="text-xs" style={{ color: "var(--muted)" }}>A1 مبتدی تا C1 پیشرفته</span>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {LANGUAGES.map((l) => {
          const lessons = lessonsOf(l.id);
          const done = lessons.filter((x) => store.completedLessons.includes(x.id)).length;
          const active = store.lang === l.id;
          return (
            <div key={l.id} className="glass card-hover relative overflow-hidden p-5" style={active ? { borderColor: l.color } : undefined}>
              <div className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full opacity-30" style={{ background: `radial-gradient(circle, ${l.color}, transparent 65%)` }} />
              <div className="relative text-5xl">{l.flag}</div>
              <h2 className="relative mb-0 mt-3 text-xl font-black text-white">{l.nameFa}</h2>
              <div className="relative text-sm" style={{ color: "var(--muted)" }} dir={l.dir}>{l.nameNative}</div>
              <p className="relative min-h-12 text-sm leading-7" style={{ color: "var(--muted)" }}>{l.tagline}</p>
              <div className="relative mb-4 flex flex-wrap gap-2">
                <span className="chip">{lessons.length} درس</span>
                <span className="chip">{VOCAB[l.id]?.length ?? 0} واژه</span>
                {done > 0 && <span className="chip chip-on">{done} کامل‌شده</span>}
              </div>
              {active ? (
                <Link href="/path" className="btn btn-green relative w-full">🗺️ رفتن به مسیر یادگیری</Link>
              ) : (
                <button onClick={() => store.setLang(l.id)} className="btn btn-primary relative w-full">شروع {l.nameFa}</button>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
