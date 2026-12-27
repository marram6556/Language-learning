"use client";
import { useMemo, useState } from "react";
import { useStore } from "@/context/Store";
import { VOCAB, langById } from "@/data/content";

interface Question { prompt: string; options: string[]; answer: string; }

function buildQuiz(lang: string, extra: { word: string; meaning: string }[] = []): Question[] {
  const pool = [...(VOCAB[lang] ?? []), ...extra.filter((w) => !w.meaning.startsWith("از کتاب"))];
  const words = [...pool].sort(() => 0.5 - Math.random()).slice(0, 8);
  return words.map((w, i) => {
    const others = pool.filter((x) => x.word !== w.word).sort(() => 0.5 - Math.random()).slice(0, 3);
    if (i % 2 === 0) {
      return {
        prompt: `معنی «${w.word}» چیست؟`,
        options: [w.meaning, ...others.map((o) => o.meaning)].sort(() => 0.5 - Math.random()),
        answer: w.meaning,
      };
    }
    return {
      prompt: `«${w.meaning}» به این زبان چه می‌شود؟`,
      options: [w.word, ...others.map((o) => o.word)].sort(() => 0.5 - Math.random()),
      answer: w.word,
    };
  });
}

export default function QuizPage() {
  const store = useStore();
  const lang = langById(store.lang);
  const [round, setRound] = useState(0);
  const questions = useMemo(() => buildQuiz(store.lang, store.generatedVocab[store.lang] ?? []), [store.lang, round]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = questions[idx];

  const pick = (opt: string) => {
    if (picked) return;
    setPicked(opt);
    if (opt === q.answer) setScore((s) => s + 10);
  };

  const next = () => {
    if (idx === questions.length - 1) {
      const finalScore = score;
      store.addXp(finalScore);
      store.setQuizBest(finalScore);
      setFinished(true);
    } else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  };

  const restart = () => {
    setRound((r) => r + 1);
    setIdx(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((score / (questions.length * 10)) * 100);
    return (
      <div className="glass glass-blur fade-up mx-auto max-w-xl p-8 text-center">
        <div className="pop text-7xl">{pct >= 80 ? "🏆" : pct >= 50 ? "🎯" : "💪"}</div>
        <h1 className="font-black text-white">آزمون تمام شد</h1>
        <p className="text-lg" style={{ color: "var(--muted)" }}>
          امتیازت {score} از {questions.length * 10} شد ({pct}٪) و {score} XP گرفتی.
          {store.quizBest > 0 && ` بهترین رکوردت: ${Math.max(store.quizBest, score)}`}
        </p>
        <button className="btn btn-primary mt-3" onClick={restart}>آزمون دوباره 🔁</button>
      </div>
    );
  }

  return (
    <div className="fade-up mx-auto grid max-w-2xl gap-4">
      <section className="glass glass-blur p-6">
        <div className="flex items-center justify-between">
          <h1 className="m-0 text-2xl font-black text-white">🏆 آزمون {lang.nameFa} {lang.flag}</h1>
          <span className="chip chip-on">امتیاز: {score}</span>
        </div>
        <div className="progress-track mt-4">
          <div className="progress-fill" style={{ width: `${((idx + (picked ? 1 : 0)) / questions.length) * 100}%` }} />
        </div>
        <p className="mb-0 mt-2 text-sm" style={{ color: "var(--muted)" }}>سؤال {idx + 1} از {questions.length} · هر جواب درست ۱۰ امتیاز</p>
      </section>

      {q && (
        <section className="glass p-6" key={`${round}-${idx}`}>
          <h2 className="mt-0 text-xl font-black text-white">{q.prompt}</h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {q.options.map((opt) => {
              const showRight = picked !== null && opt === q.answer;
              const showWrong = picked === opt && opt !== q.answer;
              return (
                <button
                  key={opt}
                  disabled={picked !== null}
                  onClick={() => pick(opt)}
                  className="glass card-hover cursor-pointer p-4 text-right font-bold text-white"
                  style={{
                    borderColor: showRight ? "#34d399" : showWrong ? "#f87171" : undefined,
                    background: showRight ? "rgba(52,211,153,.18)" : showWrong ? "rgba(248,113,113,.18)" : undefined,
                  }}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <div className="mt-5 flex items-center justify-between">
              <span className="font-bold" style={{ color: picked === q.answer ? "#6ee7b7" : "#fca5a5" }}>
                {picked === q.answer ? "✅ درست بود، +۱۰" : `❌ جواب درست: ${q.answer}`}
              </span>
              <button className="btn btn-green" onClick={next}>
                {idx === questions.length - 1 ? "دیدن نتیجه" : "سؤال بعدی ←"}
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
