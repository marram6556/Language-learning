"use client";
import Link from "next/link";
import { useStore } from "@/context/Store";
import { LANGUAGES, LEVELS, VOCAB, langById, lessonsOf } from "@/data/content";

export default function ProfilePage() {
  const store = useStore();
  const lang = langById(store.lang);
  const lessons = lessonsOf(store.lang);
  const doneLessons = lessons.filter((l) => store.completedLessons.includes(l.id)).length;
  const mastered = Object.entries(store.srs).filter(([k, e]) => k.startsWith(`${store.lang}:`) && e.box >= 3).length;
  const booksStarted = store.ingestedBooks.length;

  return (
    <div className="fade-up mx-auto grid max-w-3xl gap-4">
      <section className="glass glass-blur p-6 text-center lg:p-8">
        <div className="floaty mx-auto flex h-24 w-24 items-center justify-center rounded-full text-5xl" style={{ background: "linear-gradient(135deg,#0ea5e9,#8b5cf6)" }}>
          {lang.flag}
        </div>
        <h1 className="mb-1 mt-4 text-3xl font-black text-white">{store.name || "زبان‌آموز"}</h1>
        <p style={{ color: "var(--muted)" }}>در حال یادگیری {lang.nameFa} · سطح {store.level} · سطح کاربری {store.userLevel}</p>
        <div className="progress-track mx-auto max-w-md">
          <div className="progress-fill" style={{ width: `${(store.xpInLevel / store.xpForNext) * 100}%` }} />
        </div>
        <p className="text-sm" style={{ color: "var(--muted)" }}>{store.xpInLevel} از {store.xpForNext} XP تا سطح بعد</p>
        <div className="mx-auto mt-4 max-w-sm">
          <input
            value={store.name}
            onChange={(e) => store.setName(e.target.value)}
            placeholder="اسمت را بنویس…"
            className="text-center"
          />
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { icon: "🔥", label: "زنجیره روزانه", value: `${store.streak} روز` },
          { icon: "⭐", label: "کل XP", value: String(store.xp) },
          { icon: "✅", label: "درس کامل", value: `${doneLessons}/${lessons.length}` },
          { icon: "🃏", label: "واژه مسلط", value: `${mastered}/${VOCAB[store.lang]?.length ?? 0}` },
          { icon: "🏆", label: "بهترین آزمون", value: store.quizBest ? String(store.quizBest) : "—" },
          { icon: "📥", label: "کتاب واردشده", value: String(booksStarted) },
          { icon: "🧠", label: "درس ساخته‌شده از کتاب", value: String(store.generatedLessons.length) },
          { icon: "🎖️", label: "سطح کاربری", value: String(store.userLevel) },
        ].map((s) => (
          <div key={s.label} className="glass card-hover p-5 text-center">
            <div className="text-3xl">{s.icon}</div>
            <div className="mt-1 text-xl font-black text-white">{s.value}</div>
            <div className="text-sm" style={{ color: "var(--muted)" }}>{s.label}</div>
          </div>
        ))}
      </section>

      <section className="glass p-6">
        <h2 className="mt-0 font-black text-white">⚙️ تنظیمات یادگیری</h2>
        <p className="mb-2 font-bold">زبان</p>
        <div className="flex flex-wrap gap-2">
          {LANGUAGES.map((l) => (
            <button key={l.id} onClick={() => store.setLang(l.id)} className={`chip cursor-pointer !px-4 !py-2 font-bold ${store.lang === l.id ? "chip-on" : ""}`}>
              {l.flag} {l.nameFa}
            </button>
          ))}
        </div>
        <p className="mb-2 mt-5 font-bold">سطح</p>
        <div className="flex flex-wrap gap-2">
          {LEVELS.map((lv) => (
            <button key={lv} onClick={() => store.setLevel(lv)} className={`chip cursor-pointer !px-4 !py-2 font-bold ${store.level === lv ? "chip-on" : ""}`}>
              {lv}
            </button>
          ))}
        </div>
      </section>

      <section className="glass p-6">
        <h2 className="mt-0 font-black text-white">📥 کتاب‌های واردشده</h2>
        {store.ingestedBooks.length === 0 ? (
          <p style={{ color: "var(--muted)" }}>
            هنوز کتابی وارد نکرده‌ای. <Link href="/library" className="font-bold text-sky-300">PDF بده تا OS درس بسازد ←</Link>
          </p>
        ) : (
          <div className="grid gap-3">
            {store.ingestedBooks.map((b) => (
              <Link key={b.id} href="/path" className="glass card-hover block p-4 no-underline">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-black text-white">{langById(b.lang).flag} {b.title}</span>
                  <span className="chip">{b.lessonsCreated} درس · {b.vocabCreated} فلش‌کارت</span>
                </div>
                <p className="mb-0 mt-1 text-sm" style={{ color: "var(--muted)" }}>{b.pages} صفحه · {langById(b.lang).nameFa}</p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
