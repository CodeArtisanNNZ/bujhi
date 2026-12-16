import styles from "../english-studio.module.css";
import { RotateCcw, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";
type Review = { stage: number; due: number };
const reviewIntervalsInDays = [1, 3, 7, 14, 30];
export default function ReviewSchedule({
  reviewKey,
  checked,
  ready,
}: {
  reviewKey: string;
  checked: boolean;
  ready: boolean;
}) {
  const [review, setReview] = useState<Review | null>(null),
    [saveError, setSaveError] = useState(false);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(reviewKey) || "null");
      if (saved && Number.isInteger(saved.stage) && saved.stage >= 0 && Number.isFinite(saved.due))
        setReview(saved);
    } catch {
      setSaveError(true);
    }
  }, [reviewKey]);
  function schedule(remembered: boolean) {
    const stage = remembered
      ? Math.min(reviewIntervalsInDays.length - 1, (review?.stage ?? -1) + 1)
      : 0;
    const next = { stage, due: Date.now() + reviewIntervalsInDays[stage] * 86_400_000 };
    try {
      localStorage.setItem(reviewKey, JSON.stringify(next));
      setReview(next);
      setSaveError(false);
    } catch {
      setSaveError(true);
    }
  }
  return (
    <section className={styles.review}>
      <div className={styles.kicker}>
        <RotateCcw size={18} /> REMEMBER TOMORROW
      </div>
      <h3>Try again without looking.</h3>
      <p>Recall the target word and retell the idea. Rate your recall after trying.</p>
      <div className={styles.audio}>
        <button type="button" disabled={!checked} onClick={() => schedule(false)}>
          Need practice
        </button>
        <button type="button" disabled={!ready} onClick={() => schedule(true)}>
          <CheckCircle2 size={18} /> Remembered
        </button>
      </div>
      {review && (
        <p role="status">
          {review.due <= Date.now()
            ? "Review due now."
            : "Next review: " +
              new Date(review.due).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
        </p>
      )}
      {saveError && <p role="alert">Could not save the review on this device.</p>}
      <small>Review dates are stored only in this browser. No notification is scheduled.</small>
    </section>
  );
}
