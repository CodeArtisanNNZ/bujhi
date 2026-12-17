import { FlaskConical } from "lucide-react";
import { CellLab } from "../ChapterTwoFeed";
import ScienceInlineModels from "../ScienceInlineModels";
import { missions } from "./missions";
import styles from "./lesson.module.css";
export function Experiment({ chapter, bn }: { chapter: number; bn: boolean }) {
  const mission = missions[chapter],
    lang = bn ? 0 : 1;
  return (
    <>
      <div className={styles.brief}>
        <FlaskConical aria-hidden size={24} />
        <p>{mission.experiment[lang]}</p>
      </div>
      {chapter === 2 ? <CellLab bn={bn} /> : <ScienceInlineModels chapter={chapter} bn={bn} />}
    </>
  );
}
