import { LESSONS } from "@/data/content";
import LessonClient from "./LessonClient";

export function generateStaticParams() {
  return LESSONS.map((l) => ({ id: l.id }));
}

export default function LessonPage() {
  return <LessonClient />;
}
