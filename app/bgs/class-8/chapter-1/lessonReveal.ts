/**
 * Reveal the next reading block as it enters the viewport. Native scrolling
 * and document layout stay untouched; JavaScript never hides content.
 */
const LONG_SECTION_RATIO = 1.15;

export function isLongSection(height: number, viewport: number): boolean {
  return height > viewport * LONG_SECTION_RATIO;
}

export function mountLessonReveal(root: HTMLDivElement): () => void {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const candidates = new Set<HTMLElement>();
  let observer: IntersectionObserver | undefined;

  function clear() {
    observer?.disconnect();
    observer = undefined;
    candidates.forEach(element => element.removeAttribute("data-lesson-reveal"));
    candidates.clear();
  }

  function start() {
    clear();
    if (motion.matches || !("IntersectionObserver" in window)) return;
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        observer?.unobserve(element);
        if (element.matches(":focus-within")) continue;
        // No pending opacity/transform: even an interrupted animation remains readable.
        element.dataset.lessonReveal = "entering";
      }
    }, {rootMargin: "0px", threshold: 0});

    const viewport = window.innerHeight;
    for (const section of root.querySelectorAll<HTMLElement>(":scope > section[id]")) {
      if (section.id === "chapter-cover") continue;
      // Large textbook sections reveal individual blocks, not a viewport-tall page.
      const blocks = isLongSection(section.offsetHeight, viewport)
        ? Array.from(section.children).filter((child): child is HTMLElement => child instanceof HTMLElement)
        : [section];
      for (const block of blocks) {
        const box = block.getBoundingClientRect();
        if (block.hidden || box.height === 0 || box.top < viewport) continue;
        candidates.add(block);
        observer.observe(block);
      }
    }
  }

  function finish(event: AnimationEvent) {
    const element = event.target;
    if (element instanceof HTMLElement && candidates.has(element) &&
        element.dataset.lessonReveal === "entering") {
      element.removeAttribute("data-lesson-reveal");
      candidates.delete(element);
    }
  }

  root.addEventListener("animationend", finish);
  motion.addEventListener("change", start);
  start();
  return () => {
    clear();
    root.removeEventListener("animationend", finish);
    motion.removeEventListener("change", start);
  };
}
