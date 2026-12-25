import BgsChapterOne from "./BgsChapterOne";
import {findStudyBook} from "../../../data/class8StudyBooks";
import {notFound} from "next/navigation";
export default function ChapterPage(){const book=findStudyBook("bangladesh-global-studies");if(!book)notFound();return <BgsChapterOne book={book}/>;}
