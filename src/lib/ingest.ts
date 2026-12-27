// وارد کردن کتاب: استخراج متن PDF در مرورگر و ساخت خودکار درس/فلش‌کارت/آزمون.
// مسیر باکیفیت: PDF را به Muse بده تا برنامه درسی ساخت‌یافته بسازد (README را ببین).
import type { Exercise, Lesson, Word } from "@/data/content";

export interface IngestResult {
  pages: number;
  totalWords: number;
  headings: string[];
  lessons: Lesson[];
  vocab: Word[];
}

const STOP = new Set([
  "the", "and", "for", "with", "that", "this", "from", "are", "was", "were", "have", "has",
  "der", "die", "das", "und", "ist", "ein", "eine", "ich", "nicht", "es", "von", "zu", "den",
  "של", "את", "על", "לא", "הוא", "היא", "אני", "זה", "עם", "גם", "אבל", "או", "מה", "כל",
]);

function tokenize(text: string): string[] {
  return text.match(/[\p{L}][\p{L}'’-]{2,}/gu) ?? [];
}

export async function extractPdfText(
  file: File,
  onProgress: (done: number, total: number) => void
): Promise<{ pages: string[] }> {
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url
  ).toString();
  const data = await file.arrayBuffer();
  const doc = await pdfjs.getDocument({ data }).promise;
  const pages: string[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const tc = await page.getTextContent();
    let lastY: number | null = null;
    let text = "";
    for (const item of tc.items) {
      if (!("str" in item)) continue;
      const y = item.transform?.[5] ?? null;
      if (lastY !== null && y !== null && Math.abs(y - lastY) > 2) text += "\n";
      text += item.str + " ";
      lastY = y;
    }
    pages.push(text);
    onProgress(i, doc.numPages);
  }
  return { pages };
}

export function buildCurriculum(
  bookId: string,
  title: string,
  lang: string,
  pages: string[]
): IngestResult {
  const full = pages.join("\n");
  const lines = full.split("\n").map((l) => l.trim()).filter(Boolean);
  const totalWords = tokenize(full).length;

  // تیترها: خط‌های کوتاه بدون نقطه پایانی که شبیه عنوان فصل‌اند
  const headings = lines
    .filter((l) => l.length >= 3 && l.length <= 60 && !/[.!؟?]$/.test(l) && tokenize(l).length <= 7)
    .filter((l) => /chapter|unit|lesson|درس|فصل|واحد|שיעור|פרק|יחידה/i.test(l) || /^[A-Z\u0590-\u05FF]/.test(l))
    .slice(0, 24);

  // جفت واژه-معنی از خط‌هایی مثل «word - معنی» یا «word = معنی» یا «word : معنی»
  const pairs: Word[] = [];
  const pairRe = /^([\p{L}][\p{L}'’\- ]{0,30}?)\s*[-–—=:]\s*(.{2,60})$/u;
  for (const line of lines) {
    const m = line.match(pairRe);
    if (m && /[\u0600-\u06FF]/.test(m[2]) && !/[\u0600-\u06FF]/.test(m[1])) {
      pairs.push({ word: m[1].trim(), meaning: m[2].trim(), example: line, exampleFa: "از متن کتاب" });
    }
    if (pairs.length >= 80) break;
  }

  // واژه‌های پرتکرار به‌عنوان نامزد فلش‌کارت
  const freq = new Map<string, number>();
  for (const t of tokenize(full)) {
    const w = t.toLowerCase();
    if (STOP.has(w) || /[\u0600-\u06FF]/.test(w)) continue;
    freq.set(w, (freq.get(w) ?? 0) + 1);
  }
  const topWords = [...freq.entries()]
    .filter(([, c]) => c >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 40)
    .map(([w]) => w);

  const sentences = full
    .replace(/\s+/g, " ")
    .split(/(?<=[.!؟?])\s+/)
    .map((s) => s.trim())
    .filter((s) => tokenize(s).length >= 4 && tokenize(s).length <= 16 && !/[\u0600-\u06FF]{4,}/.test(s));

  const vocab: Word[] = [...pairs];
  for (const w of topWords) {
    if (vocab.some((v) => v.word.toLowerCase() === w)) continue;
    const sent = sentences.find((s) => s.toLowerCase().includes(w));
    vocab.push({
      word: w,
      meaning: "از کتاب — معنی را در یادداشت کامل کن",
      example: sent ?? w,
      exampleFa: `از کتاب «${title}»`,
    });
    if (vocab.length >= 60) break;
  }

  // ساخت درس‌ها: هر درس از یک بخش کتاب با تمرین جای خالی از جمله‌های واقعی متن
  const lessons: Lesson[] = [];
  const chunks = Math.min(6, Math.max(1, Math.ceil(sentences.length / 8)));
  for (let c = 0; c < chunks; c++) {
    const slice = sentences.slice(c * 8, c * 8 + 8);
    if (slice.length === 0) break;
    const exercises: Exercise[] = [];
    for (const sent of slice) {
      if (exercises.length >= 4) break;
      const words = tokenize(sent).filter((w) => !STOP.has(w.toLowerCase()) && w.length >= 3);
      if (words.length === 0) continue;
      const target = words[Math.floor(words.length / 2)];
      const blanked = sent.replace(new RegExp(`\\b${target}\\b`, "i"), "___");
      if (blanked === sent) continue;
      const distractors = topWords.filter((w) => w !== target.toLowerCase()).slice(0, 3);
      exercises.push({
        type: "choice",
        prompt: `جای خالی جمله کتاب را پر کن: ${blanked}`,
        options: [target, ...distractors].sort(() => 0.5 - Math.random()),
        answer: target,
      });
    }
    const pairSlice = pairs.slice(c * 4, c * 4 + 4);
    for (const p of pairSlice) {
      if (exercises.length >= 5) break;
      exercises.push({
        type: "choice",
        prompt: `معنی «${p.word}» در کتاب چیست؟`,
        options: [p.meaning, ...pairs.filter((x) => x !== p).slice(0, 3).map((x) => x.meaning)].sort(() => 0.5 - Math.random()),
        answer: p.meaning,
      });
    }
    if (exercises.length === 0) continue;
    lessons.push({
      id: `gen-${bookId}-${c + 1}`,
      lang,
      unit: 90 + c,
      title: headings[c] ? `از کتاب: ${headings[c]}` : `از کتاب «${title}» — بخش ${c + 1}`,
      kind: "vocab",
      xp: 25,
      intro: `این درس خودکار از متن PDF «${title}» ساخته شده: جمله‌ها و واژه‌های واقعی کتاب. برای نسخه باکیفیت‌تر، PDF را به Muse بده تا برنامه درسی ساخت‌یافته بسازد.`,
      exercises,
    });
  }

  return { pages: pages.length, totalWords, headings, lessons, vocab };
}
