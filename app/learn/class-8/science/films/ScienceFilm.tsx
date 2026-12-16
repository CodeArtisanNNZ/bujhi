"use client";
import { useRef } from "react";
import { Play, Pause, RotateCcw, Maximize2, MoveHorizontal } from "lucide-react";
import { films } from "./captions";
import { useFilm } from "./useFilm";
import styles from "./film.module.css";
type Props = { chapter: number; bn: boolean };
export default function ScienceFilm(props: Props) {
  return <Player key={props.chapter} {...props} />;
}
function Player({ chapter, bn }: Props) {
  const player = useFilm(chapter);
  const panel = useRef<HTMLElement>(null);
  const drag = useRef<{ x: number; angle: number } | null>(null);
  const film = films[chapter - 1];
  const locale = bn ? 0 : 1;
  const phase = Math.min(2, Math.floor(player.position * 3));
  const t = (bangla: string, english: string) => (bn ? bangla : english);
  const ready = player.status === "ready";
  const canRotate = ready && chapter !== 11;
  const title = film.title[locale];
  return (
    <section className={styles.panel} ref={panel} aria-label={title} data-film={chapter}>
      <header>
        <div>
          <small>
            {t("বুঝি  /  বিজ্ঞান", "BUJHI  /  SCIENCE")} · {String(chapter).padStart(2, "0")}
          </small>
          <h2>{title}</h2>
        </div>
        <span>
          {ready ? "3D" : t("দৃশ্য", "SCENE")} · {phase + 1}/3
        </span>
      </header>
      <div className={styles.screen}>
        {!ready && (
          <img
            src={"/science-films/" + chapter + ".webp"}
            alt=""
            style={{ transform: "translateX(-" + (phase * 100) / 3 + "%)" }}
          />
        )}
        <canvas
          aria-label={title}
          ref={player.canvas}
          style={{ opacity: ready ? 1 : 0, cursor: canRotate ? "grab" : "default" }}
          onPointerDown={(e) => {
            if (!canRotate) return;
            drag.current = { x: e.clientX, angle: player.angle };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (drag.current)
              player.setAngle(
                Math.max(
                  -0.52,
                  Math.min(
                    0.52,
                    drag.current.angle + (drag.current.x - e.clientX) / e.currentTarget.clientWidth,
                  ),
                ),
              );
          }}
          onLostPointerCapture={() => {
            drag.current = null;
          }}
        />
        {canRotate && (
          <button type="button" className={styles.view} onClick={() => player.setAngle(0)}>
            <MoveHorizontal size={15} />
            {Math.abs(player.angle) > 0.005
              ? t("সামনে ফিরি", "Reset view")
              : t("টেনে ঘোরাও", "Drag to orbit")}
          </button>
        )}
      </div>
      {ready ? (
        <div className={styles.controls}>
          <button
            type="button"
            aria-label={player.playing ? t("বিরতি", "Pause") : t("চালাও", "Play")}
            onClick={player.toggle}
          >
            {player.playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button
            type="button"
            aria-label={t("আবার শুরু", "Replay")}
            onClick={() => {
              player.replay();
            }}
          >
            <RotateCcw size={17} />
          </button>
          <input
            type="range"
            min={0}
            max={player.duration}
            step={0.02}
            value={player.position * player.duration}
            onChange={(event) => player.seek(Number(event.target.value) / player.duration)}
            aria-label={t("সময়", "Playback time")}
          />
          <span>{Math.floor(player.position * player.duration)}s</span>
          <button
            type="button"
            aria-label={t("অর্ধেক গতি", "Half speed")}
            aria-pressed={player.slow}
            onClick={() => player.setSlow(!player.slow)}
          >
            {player.slow ? "½×" : "1×"}
          </button>
          <button
            type="button"
            className={styles.expand}
            aria-label={t("পূর্ণ পর্দা", "Fullscreen")}
            onClick={() => {
              if (document.fullscreenElement) void document.exitFullscreen();
              else void panel.current?.requestFullscreen?.().catch(() => {});
            }}
          >
            <Maximize2 size={16} />
          </button>
        </div>
      ) : (
        <div className={styles.notice}>
          {player.status === "loading"
            ? t("দৃশ্য তৈরি হচ্ছে…", "Loading scene…")
            : t(
                "এই ডিভাইসে নিচের তিনটি ধাপে দৃশ্য দেখো।",
                "Use the three still frames on this device.",
              )}
        </div>
      )}
      <nav aria-label={t("দৃশ্য বাছাই", "Choose scene")}>
        {[t("শুরু", "Start"), t("পরিবর্তন", "Change"), t("ফল", "Result")].map((text, i) => (
          <button
            type="button"
            key={i}
            aria-pressed={phase === i}
            onClick={() =>
              player.seek([0.045, chapter === 7 ? 0.55 : 0.49, chapter === 9 ? 0.965 : 0.918][i])
            }
          >
            {text}
          </button>
        ))}
      </nav>
      <p>{film.captions[phase][locale]}</p>
    </section>
  );
}
