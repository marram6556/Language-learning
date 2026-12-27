"use client";
import Link from "next/link";
import { useStore } from "@/context/Store";
import { KIND_ICON, KIND_LABEL, langById, lessonsOf } from "@/data/content";

export default function PathPage() {
  const store = useStore();
  const lang = langById(store.lang);
  const lessons = [...lessonsOf(store.lang), ...store.generatedLessons.filter((l) => l.lang === store.lang)];
  const units = [...new Set(lessons.map((l) => l.unit))];
  const doneCount = lessons.filter((l) => store.completedLessons.includes(l.id)).length;
  let unlocked = true;

  return (
    <div className="fade-up mx-auto grid max-w-3xl gap-4">
      <section className="glass glass-blur p-6 text-center lg:p-8">
        <div className="text-6xl">{lang.flag}</div>
        <h1 className="mb-1 mt-3 text-3xl font-black text-white">مسیر یادگیری {lang.nameFa}</h1>
        <p style={{ color: "var(--muted)" }}>سطح {store.level} · {doneCount} از {lessons.length} درس کامل شده</p>
        <div className="progress-track mx-auto max-w-md">
          <div className="progress-fill" style={{ width: lessons.length ? `${(doneCount / lessons.length) * 100}%` : "0%" }} />
        </div>
      </section>

      {units.map((unit) => (
        <section key={unit} className="grid gap-3">
          <h2 className="mb-0 mt-2 flex items-center gap-2 text-lg font-black text-white">
            <span className="chip chip-on">واحد {unit}</span>
            {unit === 1 ? "شروع و آشنایی" : unit === 2 ? "زندگی روزمره" : unit >= 90 ? "درس‌های ساخته‌شده از کتاب تو" : "ادامه مسیر"}
          </h2>
          <div className="relative grid gap-3 ps-6">
            <div className="absolute bottom-4 right-[11px] top-4 w-0.5 rounded" style={{ background: "linear-gradient(180deg,#38bdf8,#a78bfa,#34d399)" }} />
            {lessons.filter((l) => l.unit === unit).map((lesson) => {
              const done = store.completedLessons.includes(lesson.id);
              const isUnlocked = unlocked;
              if (!done) unlocked = false;
              const node = (
                <div className={`glass relative flex items-center gap-4 p-4 ${isUnlocked ? "card-hover" : "opacity-55"}`}>
                  <span
                    className="absolute -right-6 flex h-6 w-6 translate-x-1/2 items-center justify-center rounded-full text-xs"
                    style={{ background: done ? "#34d399" : isUnlocked ? "#38bdf8" : "#475569", color: "#0b1120", fontWeight: 900 }}
                  >
                    {done ? "✓" : isUnlocked ? "▶" : "🔒"}
                  </span>
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl" style={{ background: "rgba(255,255,255,.07)" }}>
                    {KIND_ICON[lesson.kind]}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-black text-white">{lesson.title}</span>
                    <span className="text-sm" style={{ color: "var(--muted)" }}>
                      {KIND_LABEL[lesson.kind]} · {lesson.exercises.length} تمرین · {lesson.xp} XP
                    </span>
                  </span>
                  <span className={`chip ${done ? "chip-on" : ""}`}>{done ? "کامل شد" : isUnlocked ? "شروع" : "قفل"}</span>
                </div>
              );
              return isUnlocked ? (
                <Link key={lesson.id} href={`/lesson/${lesson.id}`} className="no-underline">{node}</Link>
              ) : (
                <div key={lesson.id}>{node}</div>
              );
            })}
          </div>
        </section>
      ))}

      <section className="glass p-6 text-center">
        <div className="text-4xl">📕</div>
        <h2 className="mb-1 mt-2 font-black text-white">کتاب PDF بده، درس تحویل بگیر</h2>
        <p className="mx-auto max-w-lg leading-8" style={{ color: "var(--muted)" }}>
          PDF آموزشی را وارد کن؛ OS متنش را استخراج می‌کند و درس، فلش‌کارت و آزمون از رویش می‌سازد.
        </p>
        <Link href="/library" className="btn btn-primary">وارد کردن کتاب 📥</Link>
      </section>
    </div>
  );
}
