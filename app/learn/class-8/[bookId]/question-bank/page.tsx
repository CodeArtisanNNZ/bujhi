import {notFound} from "next/navigation";
import {findStudyBook,studyBooks} from "../../../../data/class8StudyBooks";
import QuestionBank from "../../QuestionBank";
type Props={params:Promise<{bookId:string}>};
export function generateStaticParams(){return studyBooks.map(book=>({bookId:book.id}));}
export async function generateMetadata({params}:Props){const book=findStudyBook((await params).bookId);return {title:book?`প্রশ্ন ব্যাংক · ${book.title} · Bujhi`:"প্রশ্ন ব্যাংক · Bujhi"};}
export default async function QuestionBankPage({params}:Props){const book=findStudyBook((await params).bookId);if(!book)notFound();return <QuestionBank book={book}/>;}
