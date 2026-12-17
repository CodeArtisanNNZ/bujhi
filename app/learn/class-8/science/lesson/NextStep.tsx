import { ArrowRight } from "lucide-react";
import type { PointerEvent } from "react";
import styles from "./lesson.module.css";
function attract(event: PointerEvent<HTMLButtonElement>) {
  if (
    event.pointerType !== "mouse" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const button = event.currentTarget;
  const rect = button.getBoundingClientRect();
  button.style.translate =
    (event.clientX - rect.left - rect.width / 2) * 0.054 +
    "px " +
    (event.clientY - rect.top - rect.height / 2) * 0.12 +
    "px";
}
export function NextStep({ label, onNext }: { label: string; onNext: () => void }) {
  return (
    <button
      className={styles.primary}
      type="button"
      onPointerMove={attract}
      onPointerLeave={(event) => (event.currentTarget.style.translate = "")}
      onClick={onNext}
    >
      {label}
      <ArrowRight size={18} />
    </button>
  );
}
