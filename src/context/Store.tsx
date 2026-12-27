"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Lesson, Level, Word } from "@/data/content";

export interface UploadedBook {
  id: string;
  title: string;
  lang: string;
  level: Level;
  size: number;
  addedAt: number;
}
export interface BookProgress { page: number; total: number; note: string; }
export interface IngestedBook {
  id: string; title: string; lang: string; pages: number; words: number;
  lessonsCreated: number; vocabCreated: number; addedAt: number;
}
export interface SrsEntry { box: number; due: number; } // box: 0..4 → فاصله مرور

export const SRS_INTERVALS_DAYS = [0, 1, 3, 7, 16];

interface State {
  lang: string;
  level: Level;
  xp: number;
  streak: number;
  lastActiveDay: string;
  completedLessons: string[];
  srs: Record<string, SrsEntry>;
  uploadedBooks: UploadedBook[];
  bookProgress: Record<string, BookProgress>;
  quizBest: number;
  name: string;
  generatedLessons: Lesson[];
  generatedVocab: Record<string, Word[]>;
  ingestedBooks: IngestedBook[];
}

const DEFAULT: State = {
  lang: "he", level: "A1", xp: 0, streak: 0, lastActiveDay: "",
  completedLessons: [], srs: {}, uploadedBooks: [], bookProgress: {}, quizBest: 0, name: "", generatedLessons: [], generatedVocab: {}, ingestedBooks: [],
};
const KEY = "lingua-os-v1";

function today(): string { return new Date().toISOString().slice(0, 10); }
function yesterday(): string { const d = new Date(); d.setDate(d.getDate() - 1); return d.toISOString().slice(0, 10); }

interface Store extends State {
  ready: boolean;
  userLevel: number;
  xpInLevel: number;
  xpForNext: number;
  setLang: (lang: string) => void;
  setLevel: (level: Level) => void;
  setName: (name: string) => void;
  addXp: (n: number) => void;
  completeLesson: (id: string, xp: number) => void;
  reviewWord: (key: string, known: boolean) => void;
  addUploadedBook: (b: UploadedBook) => void;
  removeUploadedBook: (id: string) => void;
  setBookProgress: (id: string, p: Partial<BookProgress>) => void;
  setQuizBest: (score: number) => void;
  addIngestion: (book: IngestedBook, lessons: Lesson[], vocab: Word[]) => void;
  removeIngestedBook: (id: string) => void;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(DEFAULT);
  const [ready, setReady] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = { ...DEFAULT, ...(JSON.parse(raw) as Partial<State>) };
        // زنجیره روزهای متوالی
        if (parsed.lastActiveDay && parsed.lastActiveDay !== today() && parsed.lastActiveDay !== yesterday()) {
          parsed.streak = 0;
        }
        setState(parsed);
      }
    } catch { /* ignore */ }
    loaded.current = true;
    setReady(true);
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* ignore */ }
  }, [state]);

  const touchStreak = useCallback((s: State): State => {
    const t = today();
    if (s.lastActiveDay === t) return s;
    return { ...s, lastActiveDay: t, streak: s.lastActiveDay === yesterday() ? s.streak + 1 : 1 };
  }, []);

  const value = useMemo<Store>(() => {
    const userLevel = Math.floor(state.xp / 200) + 1;
    return {
      ...state,
      ready,
      userLevel,
      xpInLevel: state.xp % 200,
      xpForNext: 200,
      setLang: (lang) => setState((s) => ({ ...s, lang })),
      setLevel: (level) => setState((s) => ({ ...s, level })),
      setName: (name) => setState((s) => ({ ...s, name })),
      addXp: (n) => setState((s) => touchStreak({ ...s, xp: s.xp + n })),
      completeLesson: (id, xp) =>
        setState((s) =>
          s.completedLessons.includes(id)
            ? touchStreak({ ...s, xp: s.xp + Math.round(xp / 4) })
            : touchStreak({ ...s, xp: s.xp + xp, completedLessons: [...s.completedLessons, id] })
        ),
      reviewWord: (key, known) =>
        setState((s) => {
          const cur = s.srs[key]?.box ?? 0;
          const box = known ? Math.min(4, cur + 1) : 0;
          const due = Date.now() + SRS_INTERVALS_DAYS[box] * 86400000;
          return touchStreak({ ...s, xp: s.xp + (known ? 2 : 0), srs: { ...s.srs, [key]: { box, due } } });
        }),
      addUploadedBook: (b) => setState((s) => ({ ...s, uploadedBooks: [b, ...s.uploadedBooks] })),
      removeUploadedBook: (id) =>
        setState((s) => {
          const bp = { ...s.bookProgress }; delete bp[id];
          return { ...s, uploadedBooks: s.uploadedBooks.filter((b) => b.id !== id), bookProgress: bp };
        }),
      setBookProgress: (id, p) =>
        setState((s) => touchStreak({
          ...s,
          bookProgress: { ...s.bookProgress, [id]: Object.assign({ page: 1, total: 0, note: "" }, s.bookProgress[id], p) },
        })),
      setQuizBest: (score) => setState((s) => ({ ...s, quizBest: Math.max(s.quizBest, score) })),
      addIngestion: (book, lessons, vocab) =>
        setState((s) => touchStreak({
          ...s,
          xp: s.xp + 15,
          ingestedBooks: [book, ...s.ingestedBooks],
          generatedLessons: [...s.generatedLessons, ...lessons],
          generatedVocab: {
            ...s.generatedVocab,
            [book.lang]: [...(s.generatedVocab[book.lang] ?? []), ...vocab].slice(-300),
          },
        })),
      removeIngestedBook: (id) =>
        setState((s) => ({
          ...s,
          ingestedBooks: s.ingestedBooks.filter((b) => b.id !== id),
          generatedLessons: s.generatedLessons.filter((l) => !l.id.startsWith(`gen-${id}-`)),
        })),
    };
  }, [state, ready, touchStreak]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore outside StoreProvider");
  return ctx;
}
