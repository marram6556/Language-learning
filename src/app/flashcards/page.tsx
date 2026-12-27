"use client";
import { useMemo, useState } from "react";
import { useStore } from "@/context/Store";
import { VOCAB, langById } from "@/data/content";

export default function FlashcardsPage() {
  const store = useStore();
  const lang = langById(store.lang);
  const words = useMemo(() => {
    const all = [...(VOCAB[store.lang] ?? []), ...(store.generatedVocab[store.lang] ?? [])];
    // اول کارت‌های سررسید، بعد بقیه
    return [...all].sort((a, b) => {
      const da = store.srs[`${store.lang}:${a.word}`]?.due ?? 0;
      const db = store.srs[`${store.lang}:${b.word}`]?.due ?? 0;
      return da - db;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [store.lang]);

  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(0);
  const word = words[idx % Math.max(1, words.length)];
  const dueCount = words.filter((w) => (store.srs[`${store.lang}:${w.word}`]?.due ?? 0) <= Date.now()).length;
  const mastered = words.filter((w) => (store.srs[`${store.lang}:${w.word}`]?.box ?? 0) >= 3).length;

  const answer = (known: boolean) => {
    if (!word) return;
    store.reviewWord(`${store.lang}:${word.word}`, known);
    setDone((d) => d + 1);
    setFlipped(false);
    setTimeout(() => setIdx((i) => i + 1), 180);
  };

  return (
    <div className="fade-up mx-auto grid max-w-2xl gap-4">
      <section className="glass glass-blur p-6 text-center">
        <h1 className="m-0 text-3xl font-black text-white">🃏 فلش‌کارت {lang.nameFa} {lang.flag}</h1>
        <p style={{ color: "var(--muted)" }}>
          مرور فاصله‌دار: هرچه بهتر بلد باشی، دیرتر دوباره می‌آید. {dueCount} کارت سررسید داری و {mastered} واژه را خوب یاد گرفته‌ای.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <span className="chip">کارت {Math.min(idx + 1, words.length)} از {words.length}</span>
          <span className="chip chip-on">مرور امروز: {done}</span>
        </div>
      </section>

      {word && (
        <>
          <div className="flip-wrap h-80 cursor-pointer" onClick={() => setFlipped((f) => !f)}>
            <div className={`flip-inner ${flipped ? "flipped" : ""}`}>
              <div className="flip-face glass glass-blur">
                <span className="chip">{lang.nameNative}</span>
                <div className="text-5xl font-black text-white" dir={lang.dir}>{word.word}</div>
                <p style={{ color: "var(--muted)" }}>برای دیدن معنی روی کارت بزن</p>
              </div>
              <div className="flip-face flip-back glass glass-blur" style={{ borderColor: "rgba(52,211,153,.5)" }}>
                <div className="text-4xl font-black text-emerald-300">{word.meaning}</div>
                <p className="m-0 text-lg text-white" dir={lang.dir}>{word.example}</p>
                <p className="m-0" style={{ color: "var(--muted)" }}>{word.exampleFa}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="btn !py-4 text-base" style={{ background: "linear-gradient(120deg,#e11d48,#fb7185)", color: "#fff" }} onClick={() => answer(false)}>
              😕 بلد نبودم
            </button>
            <button className="btn btn-green !py-4 text-base" onClick={() => answer(true)}>
              😎 بلد بودم (+2 XP)
            </button>
          </div>
          <p className="text-center text-sm" style={{ color: "var(--muted)" }}>
            فاصله مرور بعدی: بلد باشی ۱، ۳، ۷ و بعد ۱۶ روز؛ بلد نباشی همین امروز دوباره می‌آید.
          </p>
        </>
      )}
    </div>
  );
}
