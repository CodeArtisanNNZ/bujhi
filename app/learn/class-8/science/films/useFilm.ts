import { useEffect, useRef, useState } from "react";
import type { mountFilm } from "./render";
const duration = 18;
type Engine = ReturnType<typeof mountFilm>;
export function useFilm(chapter: number) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<Engine | null>(null);
  const time = useRef(0);
  const view = useRef(0);
  const [position, setPosition] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "still">("loading");
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [slow, setSlow] = useState(false);
  const [angle, setAngle] = useState(0);
  useEffect(() => {
    const surface = canvas.current!;
    let disposed = false;
    const fallback = () => {
      if (!disposed) {
        setStatus("still");
        setPlaying(false);
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio > 0.2),
      { threshold: [0, 0.2, 0.25] },
    );
    observer.observe(surface);
    const resize = new ResizeObserver(() => engine.current?.draw(time.current, view.current));

    resize.observe(surface);
    surface.addEventListener("webglcontextlost", fallback);
    import("./render")
      .then(({ mountFilm }) => {
        if (disposed) return;
        engine.current = mountFilm(surface, chapter);
        engine.current.draw(0);
        setStatus("ready");
        setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      })
      .catch(fallback);
    return () => {
      disposed = true;
      observer.disconnect();
      resize.disconnect();
      surface.removeEventListener("webglcontextlost", fallback);
      engine.current?.dispose();
      engine.current = null;
    };
  }, [chapter]);
  useEffect(() => {
    if (status !== "ready") return;
    view.current = angle;
    const film = engine.current!;
    film.draw(time.current, angle);
    if (!playing || !visible) return;
    let request = 0,
      previous = performance.now(),
      lastReport = 0;
    function tick(now: number) {
      const elapsed = now - previous;
      if (elapsed >= 1000 / 32) {
        previous = now;
        time.current = Math.min(
          1,
          time.current + (Math.min(elapsed, 120) * (slow ? 0.5 : 1)) / (duration * 1000),
        );
        film.draw(time.current, angle);
        if (now - lastReport >= 85 || time.current === 1) {
          setPosition(time.current);
          lastReport = now;
        }
      }
      if (time.current < 1) request = requestAnimationFrame(tick);
      else setPlaying(false);
    }
    request = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(request);
  }, [status, playing, visible, slow, angle]);
  function seek(value: number) {
    setPlaying(false);
    time.current = value;
    setPosition(value);
    if (status === "ready") engine.current?.draw(value, angle);
  }
  function toggle() {
    if (time.current >= 1) seek(0);
    setPlaying(!playing);
  }
  const replay = () => {
    seek(0);
    setPlaying(true);
  };
  return {
    replay,
    canvas,
    position,
    status,
    playing,
    slow,
    setSlow,
    seek,
    toggle,
    angle,
    setAngle,
    duration,
  };
}
