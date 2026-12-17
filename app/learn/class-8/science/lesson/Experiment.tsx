import { useState } from "react";
import { FlaskConical } from "lucide-react";
import { investigations } from "../../../../data/scienceInvestigations";
import { CellLab } from "../ChapterTwoFeed";
import ScienceInlineModels from "../ScienceInlineModels";
import { missions } from "./missions";
import styles from "./lesson.module.css";
export function Experiment({ chapter, bn }: { chapter: number; bn: boolean }) {
  const mission = missions[chapter],
    lang = bn ? 0 : 1;
  const [active, setActive] = useState(0);
  const concepts = mission.concepts.map((index) => investigations[chapter].steps[index]);
  return (
    <>
      <div className={styles.brief}>
        <FlaskConical aria-hidden size={24} />
        <p>{mission.experiment[lang]}</p>
      </div>
      {chapter === 2 ? <CellLab bn={bn} /> : <ScienceInlineModels chapter={chapter} bn={bn} />}
      <section className={styles.concepts}>
        <h3>{bn ? "আর কী জানা গেল?" : "Connect the ideas"}</h3>
        {concepts.length > 1 ? (
          <div className={styles.choices}>
            {concepts.map(([label], i) => (
              <button
                key={i}
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              >
                {label[lang]}
              </button>
            ))}
          </div>
        ) : (
          <strong>{concepts[0][0][lang]}</strong>
        )}
        <p key={active} className={styles.enter}>
          {concepts[active][1][lang]}
        </p>
      </section>
    </>
  );
}
