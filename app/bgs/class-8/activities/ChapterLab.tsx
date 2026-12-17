"use client";
import type { ChapterActivity } from "./types";
import { useState } from "react";
import { activities } from "./chapters";
import { Decision } from "./Decision";
import { MatchingGame } from "./MatchingGame";
import { Journal } from "./Journal";
import styles from "./lab.module.css";
const steps = ["সিদ্ধান্ত নিই", "মিলিয়ে দেখি", "বই থেকে খুঁজি"];
export default function ChapterLab({ chapter }: { chapter: number }) {
  const activity = activities[chapter];
  if (!activity) return null;
  return <ActivitySteps key={chapter} chapter={chapter} activity={activity} />;
}
function ActivitySteps({ chapter, activity }: { chapter: number; activity: ChapterActivity }) {
  const [step, setStep] = useState(0);
  return (
    <section className={styles.lab} lang="bn" aria-label="অধ্যায়ের অনুশীলন">
      <div className={styles.intro}>
        <figure>
          <img
            width={502}
            height={502}
            src={`/bgs-scenes/chapter-${chapter}.webp`}
            alt={activity.imageDescription}
          />
          <figcaption>এআই দিয়ে আঁকা কল্পদৃশ্য</figcaption>
        </figure>
        <div>
          <small>বুঝি / অধ্যায় {chapter.toLocaleString("bn-BD")} · ভাবনার খেলা</small>
          <h2>{activity.title}</h2>
          <p>{activity.story}</p>
        </div>
      </div>
      <nav data-motion-group aria-label="অনুশীলনের ধাপ">
        {steps.map((label, index) => (
          <button
            type="button"
            key={label}
            aria-pressed={step === index}
            onClick={() => setStep(index)}
          >
            {label}
          </button>
        ))}
      </nav>
      <div className={styles.body}>
        <div data-motion-panel hidden={step !== 0}>
          <Decision activity={activity} onNext={() => setStep(1)} />
        </div>
        <div data-motion-panel hidden={step !== 1}>
          <MatchingGame activity={activity} onNext={() => setStep(2)} />
        </div>
        <div data-motion-panel hidden={step !== 2}>
          <Journal activity={activity} chapter={chapter} />
        </div>
      </div>
    </section>
  );
}
