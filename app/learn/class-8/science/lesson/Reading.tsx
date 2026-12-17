import { investigations } from "../../../../data/scienceInvestigations";
import { studyData } from "./studyData";
import styles from "./study.module.css";

export function Reading({ chapter, bn }: { chapter: number; bn: boolean }) {
  const lang = bn ? 0 : 1;
  const { intro, extension, example, terms } = studyData[chapter];
  const sections = [intro, ...investigations[chapter].steps, extension];
  return (
    <article className={styles.reading}>
      <small>{bn ? "মূল ধারণা থেকে প্রয়োগ" : "From ideas to applications"}</small>
      {sections.map(([heading, body], index) => (
        <section key={index}>
          <h2>
            <span>{(index + 1).toLocaleString(bn ? "bn-BD" : "en")}</span>
            {heading[lang]}
          </h2>
          <p>{body[lang]}</p>
        </section>
      ))}
      <aside className={styles.example}>
        <small>{bn ? "সমাধানসহ উদাহরণ" : "Worked example"}</small>
        <h3>{example[0][lang]}</h3>
        <p>{example[1][lang]}</p>
      </aside>
      <h3>{bn ? "পরীক্ষার আগে ঝালাই" : "Quick revision"}</h3>
      <dl>
        {terms.map(({ name, clue }, index) => (
          <div key={index}>
            <dt>{name[lang]}</dt>
            <dd>{clue[lang]}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
