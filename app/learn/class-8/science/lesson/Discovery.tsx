import { useState, useRef, type PointerEvent } from "react";
import { scenes } from "../scenes";
import ScienceFilm from "../films/ScienceFilm";
import { missions } from "./missions";
import styles from "./lesson.module.css";
export function Discovery({ chapter, bn }: { chapter: number; bn: boolean }) {
  const previousTime = useRef(0);
  function tilt(event: PointerEvent<HTMLImageElement>) {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const elapsed = Math.max(8, event.timeStamp - previousTime.current);
    previousTime.current = event.timeStamp;
    const angle = Math.max(-4, Math.min(4, (3 * event.movementX) / elapsed));
    const image = event.currentTarget;
    image.getAnimations().forEach((animation) => animation.cancel());
    image.animate(
      [{ transform: "perspective(600px) rotateY(" + angle + "deg)" }, { transform: "none" }],
      { duration: 400, easing: "ease-out" },
    );
  }
  const scene = scenes[chapter],
    lang = bn ? 0 : 1;
  const [choice, setChoice] = useState<number | null>(null);
  return (
    <>
      <div className={styles.opening}>
        <img
          onPointerMove={tilt}
          src={`/science-scenes/chapter-${chapter}.webp`}
          alt={scene.alt[lang]}
          width={400}
          height={400}
        />
        <div>
          <p>{missions[chapter].opening[lang]}</p>
          <h2>{scene.question[lang]}</h2>
          <div className={styles.choices}>
            {scene.answers.map((option, index) => (
              <button
                type="button"
                key={index}
                aria-pressed={choice === index}
                onClick={() => setChoice(index)}
              >
                {option[lang]}
              </button>
            ))}
          </div>
          {choice !== null && (
            <p className={styles.response} role="status" key={choice}>
              <b>
                {choice === scene.correct
                  ? bn
                    ? "মিলেছে! "
                    : "Exactly! "
                  : bn
                    ? "একটু ভেবে দেখো। "
                    : "Look again. "}
              </b>
              {scene.feedback[choice][lang]}
            </p>
          )}
        </div>
      </div>
      <div className={styles.anchor} id="science-film">
        <ScienceFilm chapter={chapter} bn={bn} />
      </div>
    </>
  );
}
