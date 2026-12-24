import TeachingModes from "../teaching/TeachingModes";
import styles from "../english-studio.module.css";
import { useState } from "react";
import type { ActivityProps } from "../englishPractice";
import ReadingMission from "../ReadingMission";
import LessonOpening from "./LessonOpening";
import TextbookReader from "./TextbookReader";
import ListeningRoom from "./ListeningRoom";
import Vocabulary from "./Vocabulary";
import Speaking from "./Speaking";
import Writing from "./Writing";
import ReviewSchedule from "./ReviewSchedule";
import { useSpeech } from "./useSpeech";
export default function LessonActivities(props: ActivityProps) {
  const { lesson, pdfPath, pages, bookId, chapter, index } = props;
  const { title, mission, task, script } = lesson;
  const speech = useSpeech();
  const [spoken, setSpoken] = useState(false);
  const [written, setWritten] = useState("");
  const [vocabularyResult, setVocabularyResult] = useState<boolean | null>(null);
  const reviewKey = "bujhi-english-review:" + bookId + ":" + chapter + ":" + index;
  return (
    <div className={styles.flow}>
      <LessonOpening {...props} />
      <TeachingModes key={reviewKey} bookId={bookId} title={bookId==="english-for-today"?"English For Today":"English Grammar and Composition"} practiceChapter={chapter} pdfPath={pdfPath} accent="#366354"
        entry={{number:index+1,title,pages,guide:{summary:lesson.meaning,outcomes:[lesson.task],remember:"Use the word or rule in context, not just by memorising its definition.",question:lesson.question,answer:lesson.answer,activity:lesson.task,terms:[[lesson.word,lesson.meaning]]}}}
        story={{scene:[script,script],prompt:[lesson.question,lesson.question],answer:[lesson.answer,lesson.answer]}}/>

      <TextbookReader title={title} pdfPath={pdfPath} pages={pages} speech={speech} />
      {mission && <ReadingMission title={title} mission={mission} />}
      <ListeningRoom lesson={lesson} speech={speech} />
      <Vocabulary {...props} speech={speech} onCheck={setVocabularyResult} />
      <Speaking task={task} script={script} speech={speech} spoken={spoken} setSpoken={setSpoken} />
      <Writing task={task} pdfPath={pdfPath} written={written} setWritten={setWritten} />
      <ReviewSchedule
        reviewKey={reviewKey}
        checked={vocabularyResult !== null}
        ready={vocabularyResult === true && spoken && Boolean(written.trim())}
      />
    </div>
  );
}
