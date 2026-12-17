import { BookOpen } from "lucide-react";
import { useEffect, useRef } from "react";
import styles from "../chapter-two-feed.module.css";
function OriginalSciencePage({ page, bn }: { page: number; bn: boolean }) {
  return (
    <figure className={styles.bookPage}>
      <figcaption>
        <BookOpen size={15} />
        {bn ? "মূল NCTB বই" : "Original NCTB textbook"} · {bn ? "পৃষ্ঠা" : "Page"}{" "}
        {page.toLocaleString(bn ? "bn-BD" : "en")}
      </figcaption>
      <div className={styles.paper} data-chapter-pdf-page={page + 5}>
        <canvas aria-label={(bn ? "বইয়ের পৃষ্ঠা " : "Textbook page ") + page} />
        <p data-pdf-status role="status">
          {bn ? "বইয়ের পৃষ্ঠা লোড হচ্ছে…" : "Loading the original page…"}
        </p>
      </div>
      <a
        href={"/nctb/2026/class-8/science.pdf#page=" + (page + 5)}
        target="_blank"
        rel="noreferrer"
      >
        {bn ? "মূল পৃষ্ঠা বড় করে পড়ো" : "Open the full textbook page"} ↗
      </a>
    </figure>
  );
}
export function Textbook({
  start,
  count,
  bn,
  onPage,
}: {
  start: number;
  count: number;
  bn: boolean;
  onPage: (p: number) => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = root.current!;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) onPage(Number((entry.target as HTMLElement).dataset.index));
      },
      {
        rootMargin:
          "-" +
          Math.round(innerHeight * 0.36) +
          "px 0px -" +
          Math.round(innerHeight * 0.44) +
          "px 0px",
      },
    );
    container.querySelectorAll("[data-index]").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [onPage]);
  return (
    <div ref={root}>
      {Array.from({ length: count }, (_, i) => (
        <section key={i} data-index={i} className={styles.scene}>
          <OriginalSciencePage page={start + i} bn={bn} />
        </section>
      ))}
    </div>
  );
}
