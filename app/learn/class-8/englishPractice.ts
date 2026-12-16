export type EnglishBook = "english-for-today" | "english-grammar";
export type Mission = { src: string; alt: string; hook: string; hunt: string; sentence: string };
export type Lesson = {
  title: string;
  script: string;
  word: string;
  meaning: string;
  question: string;
  answer: string;
  task: string;
  mission?: Mission;
};
export type LessonLocation = { bookId: EnglishBook; chapter: number; index: number };
export type Textbook = { pdfPath: string; pages: [number, number] };
export type ActivityProps = LessonLocation & Textbook & { lesson: Lesson };
export { reading } from "./english/reading";
export { grammar } from "./english/grammar";

export type ReadingLesson = Lesson & { mission: Mission };
