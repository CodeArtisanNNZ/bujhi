import styles from "../english-studio.module.css";
import type { ActivityProps } from "../englishPractice";
import EnglishPicture from "../EnglishPicture";
export default function LessonOpening({ bookId, chapter, index, lesson }: ActivityProps) {
  const { mission, title } = lesson;
  return mission ? (
    <figure className={styles.scene}>
      <img src={mission.src} alt={mission.alt} width={500} height={327} />
      <figcaption>
        <small>
          LESSON {index + 1} / {title}
        </small>
        <h3>{mission.hook}</h3>
        <p>{mission.hunt}</p>
        <small>AI-generated scene · BUJHI</small>
      </figcaption>
    </figure>
  ) : (
    <figure className={styles.picturePage}>
      <EnglishPicture bookId={bookId} chapter={chapter} index={index} title={title} />
      <figcaption>
        <div>
          <small>LOOK FIRST · PICTURE TALK</small>
          <h3>{title}</h3>
          <p>
            Look closely at the photograph. Name two things you can see. What might happen next? Say
            your ideas aloud before you read.
          </p>
        </div>
        <span>REAL-WORLD PHOTO</span>
      </figcaption>
    </figure>
  );
}
