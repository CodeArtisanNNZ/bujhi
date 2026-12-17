import { findStudyBook } from "../../../data/class8StudyBooks";
import first from "./topics0.json";
import second from "./topics1.json";
import third from "./topics2.json";
import type { Section, Pair } from "./model";
const sources: Record<string, string[][][]> = { ...first, ...second, ...third };
export function sectionsFor(id: string): Section[] {
  const book = findStudyBook(id);
  if (!book || id === "science") return [];
  return book.entries.map(({ title, number, guide }) => ({
    title,
    number,
    summary: guide.summary,
    activity: guide.activity,
    remember: guide.remember,
    facts: id === "mathematics" ? [] : (sources[id][number - 1] as Pair[]),
  }));
}
