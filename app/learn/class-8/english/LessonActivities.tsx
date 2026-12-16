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
