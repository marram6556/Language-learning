"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { useStore } from "@/context/Store";
import { LANGUAGES, langById } from "@/data/content";
import { buildCurriculum, extractPdfText } from "@/lib/ingest";

type Phase = "idle" | "extracting" | "building" | "done" | "error";

export default function IngestPage() {
  const store = useStore();
  const fileRef = useRef<HTMLInputElement>(null);
  const [lang, setLang] = useState(store.lang);
  const [phase, setPhase] = useState<Phase>("idle");
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const [msg, setMsg] = useState("");
  const [lastResult, setLastResult] = useState<{ title: string; lessons: number; vocab: number; pages: number } | null>(null);

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setPhase("error");
      setMsg("فقط فایل PDF قبول می‌شود.");
      return;
    }
    setPhase("extracting");
    setMsg("");
    setLastResult(null);
    try {
      const { pages } = await extractPdfText(file, (done, total) => setProgress({ done, total }));
      setPhase("building");
      const bookId = `${Date.now()}`;
      const title = file.name.replace(/\.pdf$/i, "");
      const result = buildCurriculum(bookId, title, lang, pages);
      if (result.lessons.length === 0 && result.vocab.length === 0) {
        setPhase("error");
        setMsg("از این PDF متنی استخراج نشد؛ شاید اسکن تصویری است. PDF را به Muse بده تا با OCR و تحلیل، برنامه درسی بسازد.");
        return;
      }
      store.addIngestion(
        {
          id: bookId, title, lang, pages: result.pages, words: result.totalWords,
          lessonsCreated: result.lessons.length, vocabCreated: result.vocab.length, addedAt: Date.now(),
        },
        result.lessons,
        result.vocab
      );
      store.setLang(lang);
      setLastResult({ title, lessons: result.lessons.length, vocab: result.vocab.length, pages: result.pages });
      setPhase("done");
    } catch {
      setPhase("error");
      setMsg("خواندن PDF ناموفق بود؛ فایل شاید رمزدار یا خراب است.");
    }
  };

  return (
    <div className="fade-up grid gap-4">
      <section className="glass glass-blur p-6 lg:p-8">
        <h1 className="m-0 text-3xl font-black text-white">📥 وارد کردن کتاب</h1>
        <p className="max-w-3xl leading-8" style={{ color: "var(--muted)" }}>
          اینجا کتاب را نمی‌خوانی؛ OS از روی PDF <b className="text-white">درس می‌سازد</b>: متن استخراج می‌شود،
          فصل‌ها و واژه‌ها پیدا می‌شوند و درس تعاملی، فلش‌کارت و سؤال آزمون به مسیر یادگیری‌ات اضافه می‌شود.
          فایل از مرورگرت بیرون نمی‌رود.
        </p>
        <div className="glass mt-4 p-4 text-sm leading-8" style={{ color: "var(--muted)" }}>
          ⭐ <b className="text-white">مسیر باکیفیت:</b> PDFهای آموزشی را به Muse بده؛ او آن‌ها را به برنامه درسی
          ساخت‌یافته (درس، تمرین، فلش‌کارت) تبدیل و در ریپو ثبت می‌کند. وارد کردن همین‌جا مسیر فوری و نمایشی است.
        </div>
      </section>

      <section className="glass p-6">
        <h2 className="mt-0 font-black text-white">۱) زبان کتاب را انتخاب کن</h2>
        <div className="flex flex-wrap gap-2">
          {LANGUAGES.map((l) => (
            <button key={l.id} onClick={() => setLang(l.id)} className={`chip cursor-pointer !px-4 !py-2 font-bold ${lang === l.id ? "chip-on" : ""}`}>
              {l.flag} {l.nameFa}
            </button>
          ))}
        </div>
        <h2 className="mb-3 mt-6 font-black text-white">۲) PDF را بده تا درس بسازم</h2>
        <button
          className="btn btn-primary !px-8 !py-4 text-base"
          disabled={phase === "extracting" || phase === "building"}
          onClick={() => fileRef.current?.click()}
        >
          {phase === "extracting" ? "در حال استخراج متن…" : phase === "building" ? "در حال ساخت درس‌ها…" : "📄 انتخاب فایل PDF"}
        </button>
        <input ref={fileRef} type="file" accept="application/pdf" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />

        {(phase === "extracting" || phase === "building") && (
          <div className="mt-5">
            <div className="progress-track">
              <div className="progress-fill" style={{ width: progress.total ? `${(progress.done / progress.total) * 100}%` : "10%" }} />
            </div>
            <p className="text-sm" style={{ color: "var(--muted)" }}>
              {phase === "extracting" ? `صفحه ${progress.done} از ${progress.total} خوانده شد…` : "ساخت واحدهای درسی و فلش‌کارت از متن کتاب…"}
            </p>
          </div>
        )}
        {phase === "error" && <p className="mt-4 font-bold text-rose-300">{msg}</p>}
        {phase === "done" && lastResult && (
          <div className="pop mt-5 rounded-2xl p-5" style={{ background: "rgba(52,211,153,.13)", border: "1px solid rgba(52,211,153,.4)" }}>
            <h3 className="m-0 font-black text-emerald-300">🎉 کتاب «{lastResult.title}» به درس تبدیل شد</h3>
            <p className="leading-8" style={{ color: "var(--muted)" }}>
              از {lastResult.pages} صفحه، {lastResult.lessons} درس و {lastResult.vocab} فلش‌کارت ساخته و به مسیر
              یادگیری {langById(lang).nameFa} اضافه شد. +۱۵ XP
            </p>
            <div className="flex flex-wrap gap-2">
              <Link href="/path" className="btn btn-green">🗺️ دیدن درس‌های جدید در مسیر</Link>
              <Link href="/flashcards" className="btn btn-ghost">🃏 مرور فلش‌کارت‌ها</Link>
            </div>
          </div>
        )}
      </section>

      <section className="grid gap-3">
        <h2 className="mb-0 font-black text-white">📚 کتاب‌های واردشده</h2>
        {store.ingestedBooks.length === 0 ? (
          <p className="glass p-6 text-center leading-8" style={{ color: "var(--muted)" }}>
            هنوز کتابی وارد نشده. اولین PDF آموزشی را بده تا OS از رویش تدریس کند.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {store.ingestedBooks.map((b) => (
              <div key={b.id} className="glass card-hover p-5">
                <div className="flex items-start justify-between">
                  <span className="flex h-16 w-14 items-center justify-center rounded-xl text-3xl" style={{ background: "linear-gradient(160deg,rgba(14,165,233,.35),rgba(139,92,246,.35))" }}>
                    {langById(b.lang).flag}
                  </span>
                  <span className="chip chip-on">{langById(b.lang).nameFa}</span>
                </div>
                <h3 className="mb-1 mt-3 font-black text-white">{b.title}</h3>
                <p className="text-sm leading-7" style={{ color: "var(--muted)" }}>
                  {b.pages} صفحه · {b.words.toLocaleString("fa-IR")} واژه متن
                  <br />{b.lessonsCreated} درس و {b.vocabCreated} فلش‌کارت ساخته شد
                </p>
                <div className="flex gap-2">
                  <Link href="/path" className="btn btn-primary flex-1">🗺️ درس‌های کتاب</Link>
                  <button className="btn btn-ghost" title="حذف کتاب و درس‌هایش" onClick={() => store.removeIngestedBook(b.id)}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
