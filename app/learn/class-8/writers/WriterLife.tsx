import { writerLives } from "../../../data/class8WriterLives";
import styles from "./life.module.css";

type Props = { writerId: string; intro: string };

export function WriterLife({ writerId, intro }: Props) {
  const life = writerLives[writerId];
  if (!life) return <p>{intro}</p>;
  const { birth, death, disappeared, story, sources, note } = life;
  return (
    <div className={styles.life}>
      <dl>
        <div>
          <dt>জন্ম</dt>
          <dd>{birth}</dd>
        </div>
        {(death || disappeared) && (
          <div>
            <dt>{disappeared ? "নিখোঁজ" : "মৃত্যু"}</dt>
            <dd>{disappeared ?? death}</dd>
          </div>
        )}
      </dl>
      <p>{story}</p>
      {note && <small>{note}</small>}
      <details>
        <summary>পাঠের পরিচয় ও তথ্যসূত্র</summary>
        <p>{intro}</p>
        <ul>
          {sources.map((url) => (
            <li key={url}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                {new URL(url).hostname.replace(/^www\./, "")} ↗
              </a>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
