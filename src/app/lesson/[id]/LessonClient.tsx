"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
import { useStore } from "@/context/Store";
import { KIND_ICON, KIND_LABEL, LESSONS, langById } from "@/data/content";

export default function LessonClient() {
  const params = useParams<{ id: string }>();
  const store = useStore();
  const lesson = LESSONS.find((l) => l.id === params.id) ?? store.generatedLessons.find((l) => l.id === params.id);
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [checked, setChecked] = useState<null | boolean>(null);
  const [correct, setCorrect] = useState(0);
  const [finished, setFinished] = useState(false);

  const shuffled = useMemo(() => {
    if (!lesson) return [];
    return lesson.exercises.map((ex) =>
      ex.options ? [...ex.options].sort(() => 0.5 - Math.random()) : undefined
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.id]);

  if (!lesson) {
    return (
      <div className="glass fade-up p-8 text-center">
        <div className="text-5xl">🧭</div>
        <h1 className="font-black text-white">این درس پیدا نشد</h1>
        <Link href="/path" className="btn btn-primary">برگشت به مسیر</Link>
      </div>
    );
  }

  const lang = langById(lesson.lang);
  const ex = lesson.exercises[step];
  const isLast = step === lesson.exercises.length - 1;

  const check = () => {
    const answer = ex.type === "fill" ? typed.trim() : picked ?? "";
    const ok = answer.toLowerCase() === ex.answer.toLowerCase();
    setChecked(ok);
    if (ok) setCorrect((c) => c + 1);
  };

  const next = () => {
    if (isLast) {
      store.completeLesson(lesson.id, lesson.xp);
      setFinished(true);
    } else {
      setStep((s) => s + 1);
      setPicked(null);
      setTyped("");
      setChecked(null);
    }
  };

  if (finished) {
    return (
      <div className="glass glass-blur fade-up mx-auto max-w-xl p-8 text-center">
        <div className="pop text-7xl">🎉</div>
        <h1 className="font-black text-white">درس کامل شد!</h1>
        <p style={{ color: "var(--muted)" }}>
          {correct} از {lesson.exercises.length} تمرین درست بود و {lesson.xp} XP گرفتی.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link href="/path" className="btn btn-primary">ادامه مسیر 🗺️</Link>
          <Link href="/flashcards" className="btn btn-ghost">مرور فلش‌کارت 🃏</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="fade-up mx-auto grid max-w-2xl gap-4">
      <section className="glass glass-blur p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="chip">{lang.flag} {lang.nameFa} · واحد {lesson.unit}</span>
          <span className="chip chip-on">{lesson.xp} XP</span>
        </div>
        <h1 className="mb-1 mt-3 text-2xl font-black text-white">
          {KIND_ICON[lesson.kind]} {lesson.title}
        </h1>
        <p className="m-0 text-sm" style={{ color: "var(--muted)" }}>{KIND_LABEL[lesson.kind]}</p>
        <p className="leading-8" style={{ color: "var(--muted)" }}>{lesson.intro}</p>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${((step + (checked !== null ? 1 : 0)) / lesson.exercises.length) * 100}%` }} />
        </div>
        <p className="mb-0 mt-2 text-xs" style={{ color: "var(--muted)" }}>
          تمرین {step + 1} از {lesson.exercises.length}
        </p>
      </section>

      <section className="glass p-6" key={step}>
        <h2 className="mt-0 text-lg font-black leading-9 text-white">{ex.prompt}</h2>
        {ex.type === "fill" ? (
          <div>
            <input
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && checked === null && typed.trim() && check()}
              placeholder="جوابت را بنویس…"
              dir={lang.dir}
              disabled={checked !== null}
              autoFocus
            />
            {ex.hint && <p className="text-sm" style={{ color: "var(--muted)" }}>💡 {ex.hint}</p>}
          </div>
        ) : (
          <div className="grid gap-2 sm:grid-cols-2">
            {(shuffled[step] ?? ex.options ?? []).map((opt) => {
              const isPicked = picked === opt;
              const showRight = checked !== null && opt === ex.answer;
              const showWrong = checked === false && isPicked;
              return (
                <button
                  key={opt}
                  disabled={checked !== null}
                  onClick={() => setPicked(opt)}
                  className="glass card-hover cursor-pointer p-4 text-right font-bold text-white"
                  style={{
                    borderColor: showRight ? "#34d399" : showWrong ? "#f87171" : isPicked ? "#38bdf8" : undefined,
                    background: showRight ? "rgba(52,211,153,.18)" : showWrong ? "rgba(248,113,113,.18)" : undefined,
                  }}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {checked !== null && (
          <div className="pop mt-4 rounded-2xl p-4 font-bold" style={{ background: checked ? "rgba(52,211,153,.15)" : "rgba(248,113,113,.15)", color: checked ? "#6ee7b7" : "#fca5a5" }}>
            {checked ? "✅ آفرین، درست بود!" : `❌ جواب درست: ${ex.answer}`}
          </div>
        )}

        <div className="mt-5 flex items-center justify-between">
          <Link href="/path" className="btn btn-ghost">خروج</Link>
          {checked === null ? (
            <button className="btn btn-primary" disabled={ex.type === "fill" ? !typed.trim() : !picked} onClick={check}>
              بررسی جواب
            </button>
          ) : (
            <button className="btn btn-green" onClick={next}>
              {isLast ? "تمام کردن درس 🎉" : "تمرین بعدی ←"}
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
