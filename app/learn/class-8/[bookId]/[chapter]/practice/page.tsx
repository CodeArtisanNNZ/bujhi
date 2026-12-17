import { notFound, redirect } from "next/navigation";
import { findStudyBook } from "../../../../../data/class8StudyBooks";
import { sectionsFor } from "../../../practice/catalogue";
import Practice from "../../../practice/Practice";
export default async function PracticePage({
  params,
}: {
  params: Promise<{ bookId: string; chapter: string }>;
}) {
  const { bookId, chapter } = await params;
  const book = findStudyBook(bookId);
  const unit = book?.entries.find((item) => "chapter-" + item.number === chapter);
  if (!book || !unit) notFound();
  if (book.id === "science") redirect("/learn/class-8/science/" + chapter + "#exam");
  return (
    <Practice
      key={bookId + chapter}
      title={book.title}
      book={book.id}
      chapter={unit.number}
      sections={sectionsFor(book.id)}
    />
  );
}
