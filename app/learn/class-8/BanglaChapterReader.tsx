"use client";
import { Lightbulb, ArrowRight, FileText } from "lucide-react";
import type { StudyEntry } from "../../data/class8StudyTypes";
import { useRef, useEffect, useState } from "react";
import styles from "./AtithirSmritiStory.module.css";
import local from "./BanglaChapterReader.module.css";
const bn = (n: number) => n.toLocaleString("bn-BD", { useGrouping: false });

type Page = {
  key: string;
  n: number;
  lines: [number, number, [number, number][]][];
  ocr: [number, string][];
};
type Lesson = {
  story: {
    title: string;
    note: string;
    art: [number, number];
    paras?: string[];
    parts?: [string, number, number, number][];
  }[];
  pages: Page[];
  end: number;
};
const root = "/learn/bn/";
function Original({
  p,
  a,
  b,
  fs,
}: {
  p: Page;
  a: number;
  b: number;
  fs: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const image = new Image();
    let current = 0;
    function paint(width: number) {
      if (!canvas || !width || !image.naturalWidth || current === width) return;
      current = width;

      const scale = fs / 39,
        ops: number[][] = [];
      let top = 4,
        prev = 0;
      for (const [y, z, spans] of p.lines.slice(a, b)) {
        if (prev && y - prev > 22) top += fs * 0.65;
        if (!spans.length) continue;
        const height = z - y,
          origin = spans[0][0];
        let start = origin,
          right = start;
        function flush() {
          const r = Math.min(
            height > 61 ? 1 : scale,
            width / (right - start + 4),
          );
          const w = (right - start + 4) * r;
          ops.push([
            start - 2,
            y - 1,
            right - start + 4,
            height + 2,
            height > 61 ? (width - w) / 2 : 0,
            top,
            w,
            (height + 2) * r,
          ]);
          top += Math.max(fs * 1.38, (height + 2) * r + fs * 0.47);
        }
        for (const [x, x2] of spans) {
          if (right > start && (x2 - start + 4) * scale > width) {
            flush();
            start = x;
          }
          right = x2;
        }
        flush();
        prev = z;
      }
      canvas.width = width * 2;
      canvas.height = Math.ceil(top * 2);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.scale(2, 2);
      ctx.imageSmoothingQuality = "high";
      ops.forEach((args) =>
        ctx.drawImage(
          image,
          args[0],
          args[1],
          args[2],
          args[3],
          args[4],
          args[5],
          args[6],
          args[7],
        ),
      );
    }

    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => paint(canvas.clientWidth));
    });
    const lazy = new IntersectionObserver(
      (events) => {
        if (events.some((x) => x.isIntersecting)) {
          lazy.disconnect();
          image.onload = () => paint(canvas.clientWidth);
          image.src = root + p.key + ".png";
          observer.observe(canvas);
        }
      },
      { rootMargin: "700px" },
    );
    lazy.observe(canvas);
    return () => {
      lazy.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
      image.onload = null;
    };
  }, [p, a, b, fs]);
  return (
    <a
      style={{
        display: "block",
        clear: "both",
        color: "#78433b",
        background: "#fffdf8",
      }}
      href={root + p.key + ".png"}
      target="_blank"
      rel="noreferrer"
    >
      <small>পৃষ্ঠা {bn(p.n)} ↗</small>
      <canvas
        ref={ref}
        style={{ width: "100%", display: "block" }}
        height={Math.max(90, (b - a) * 15)}
        aria-label={"মূল পাঠ, পৃষ্ঠা " + bn(p.n)}
      />
    </a>
  );
}
function Reading({
  bookId,
  entry,
  pdfPath,
}: {
  bookId: string;
  entry: StudyEntry;
  pdfPath: string;
}) {
  const id = bookId + "-" + entry.number;
  const [data, setData] = useState<Lesson | null>(null),
    [size, setSize] = useState(19),
    [failed, setFailed] = useState(false);
  useEffect(() => {
    const ctrl = new AbortController();
    setData(null);
    setFailed(false);
    fetch(root + id + ".json", { cache: "no-cache", signal: ctrl.signal })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((x) => {
        if (!ctrl.signal.aborted) setData(x);
      })
      .catch(() => {
        if (!ctrl.signal.aborted) setFailed(true);
      });
    return () => ctrl.abort();
  }, [id]);
  if (!data)
    return failed ? <a href={pdfPath}>মূল বই খোলো</a> : <p>পাঠ খুলছে…</p>;
  return (
    <div className={styles.storyArticle} lang="bn" data-no-translate>
      <header id="study-summary" className={styles.storyHeader}>
        <p>
          মূল পাঠ · পৃষ্ঠা {bn(entry.pages[0])}–{bn(data.end)}
        </p>
        <h2>ছবির সঙ্গে মূল {entry.part === "কবিতা" ? "কবিতা" : "পাঠ"} পড়ি</h2>
        <button
          type="button"
          aria-label="লেখা ছোট করো"
          style={{ padding: "8px 14px", minHeight: 44 }}
          onClick={() => setSize(Math.max(15, size - 2))}
        >
          অ−
        </button>{" "}
        <button
          type="button"
          aria-label="লেখা বড় করো"
          style={{ padding: "8px 14px", minHeight: 44 }}
          onClick={() => setSize(Math.min(31, size + 2))}
        >
          অ+
        </button>
      </header>
      <details className={styles.storyQuickPoints}>
        <summary className={styles.storyQuickTitle}>
          <Lightbulb /> পড়ার আগে: পটভূমি ও মূল ভাব
        </summary>
        <div className={styles.storyQuickGrid}>
          <div>
            <b>মূল বিষয়</b>
            <p>{entry.guide.summary}</p>
          </div>
          <div>
            <b>পড়ার লক্ষ্য</b>
            <p>{entry.guide.remember}</p>
          </div>
        </div>
      </details>
      <div className={styles.storyBody}>
        {data.story.map((scene, i) => {
          const [sheet, n] = scene.art,
            rows = sheet >= 9 ? 2 : 5;
          return (
            <section
              key={scene.title}
              id={"study-reading-" + (i + 1)}
              className={styles.storyScene + " " + styles.storySceneVisible}
            >
              <figure className={styles.storyFigure}>
                <div
                  role="img"
                  aria-label={scene.title}
                  style={{
                    width: "100%",
                    aspectRatio: "5/3",
                    borderRadius: 10,
                    backgroundImage: "url(" + root + "art" + sheet + ".webp)",
                    backgroundSize: "306% " + rows * 102 + "%",
                    backgroundPosition:
                      (n % 3) * 50 +
                      "% " +
                      (Math.floor(n / 3) * 100) / (rows - 1) +
                      "%",
                  }}
                />
                <figcaption>
                  <span>দৃশ্য {bn(i + 1)}</span>
                  {scene.title}
                </figcaption>
              </figure>
              <div className={styles.storyCopy}>
                <div className={styles.storySceneHeading}>
                  <span>{bn(i + 1)}</span>
                  <h3>{scene.title}</h3>
                </div>
                {scene.paras?.map((p, j) => (
                  <p key={j} style={{ fontSize: size, whiteSpace: "pre-line", overflowWrap: "anywhere" }}>
                    {p}
                  </p>
                ))}
                {scene.parts?.map(([key, num, a, b]) => (
                  <Original
                    key={key}
                    p={data.pages[num - entry.pages[0]]}
                    a={a}
                    b={b}
                    fs={size}
                  />
                ))}
                <aside className={styles.storyRemember}>
                  <Lightbulb />
                  <div>
                    <b>মনে রাখো</b>
                    <p>{scene.note}</p>
                  </div>
                </aside>
              </div>
            </section>
          );
        })}
      </div>
      <details className={styles.storyQuickPoints}>
        <summary className={styles.storyQuickTitle}>মূল পৃষ্ঠা ও অনুশীলনী</summary>
        {data.pages.map((p) => (
          <a
            key={p.key}
            href={root + p.key + ".png"}
            target="_blank"
            rel="noreferrer"
            style={{ display: "block" }}
          >
            পৃষ্ঠা {bn(p.n)}
            <img
              loading="lazy"
              alt={"মূল পৃষ্ঠা " + bn(p.n)}
              style={{ width: "100%" }}
              src={root + p.key + ".png"}
            />
          </a>
        ))}
      </details>
      {!data.story[0].paras && (
        <details>
          <summary>লেখা কপি করি · OCR খসড়া</summary>
          <p>বানান বা লাইন বাদ পড়তে পারে। মূল বই মিলিয়ে নাও।</p>
          {data.pages.map((p) => (
            <p key={p.key} style={{ whiteSpace: "pre-wrap" }}>
              {p.ocr.map((x) => x[1]).join("\n")}
            </p>
          ))}
        </details>
      )}

      <section className={styles.storyClosing}>
        <Lightbulb />
        <div>
          <strong>মনে রাখো</strong>
          <p>{entry.guide.remember}</p>
        </div>
      </section>
      <section className={local.readOriginal}>
        <FileText aria-hidden="true" />
        <div>
          <strong>মূল পাঠ পড়ি</strong>
          <p>
            পৃষ্ঠা {bn(entry.pages[0])}–{bn(entry.pages[1])}: পাঠ্যবইয়ের আসল লেখা,
            শব্দার্থ ও অনুশীলনী।
          </p>
          <a href={pdfPath} target="_blank" rel="noreferrer">
            পাঠ্যবই খোলো <ArrowRight size={15} />
          </a>
        </div>
      </section>
    </div>
  );
}

export default function BanglaChapterReader(props: {
  bookId: string;
  entry: StudyEntry;
  pdfPath: string;
}) {
  return <Reading key={props.bookId + "-" + props.entry.number} {...props} />;
}

