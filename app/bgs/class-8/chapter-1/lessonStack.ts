/**
 * Native scroll stacking for lesson cards. Tall lessons pin only after their
 * bottom can be read; short lessons pin beneath the sticky reading headers.
 */
const CARD_BOTTOM_GAP = 14;
const HEADER_GAP = 8;
const STACK_STEP = 5;
const MAX_STACK_STEPS = 4;

export function lessonStickyTop(height: number, viewport: number, header: number, index: number): number {
  return Math.min(
    header + HEADER_GAP + Math.min(index, MAX_STACK_STEPS) * STACK_STEP,
    viewport - height - CARD_BOTTOM_GAP,
  );
}

/** Attach after hydration; all content and ordinary scrolling work without it. */
export function mountLessonStack(group: HTMLDivElement, bar: HTMLElement): () => void {
  const markers = Array.from(group.querySelectorAll<HTMLElement>("[data-stack-anchor]"));
  const cards = Array.from(group.querySelectorAll<HTMLElement>(":scope > section[id]"));
  const byId = new Map(markers.map(marker => [marker.dataset.stackAnchor, marker]));
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const compact = window.matchMedia("(max-height: 420px)");
  let frame = 0;
  let stopped = false;

  function enabled(): boolean {
    return !motion.matches && !compact.matches && CSS.supports("position", "sticky") &&
      CSS.supports("overflow", "clip") && CSS.supports("selector(:has(*))");
  }

  function headerBottom(): number {
    const top = Number.parseFloat(getComputedStyle(bar).top) || 0;
    return top + bar.offsetHeight;
  }

  function update() {
    frame = 0;
    if (stopped) return;
    if (!enabled()) {
      delete group.dataset.stackReady;
      return;
    }
    cards.forEach((card, i) => {
      card.style.setProperty("--lesson-pin-top", `${lessonStickyTop(card.offsetHeight, window.innerHeight, headerBottom(), i)}px`);
      card.style.setProperty("--lesson-stack-order", String(i + 1));
    });
    group.dataset.stackReady = "true";
  }

  function schedule() {
    if (!frame && !stopped) frame = window.requestAnimationFrame(update);
  }

  function markerForHash(hash: string) {
    try { return byId.get(decodeURIComponent(hash.slice(1))); }
    catch { return undefined; }
  }

  // A pinned card's visual rect is not its location in the reading sequence.
  // Use the stationary marker for chapter-map and browser-history navigation.
  function scrollToMarker(marker: HTMLElement) {
    window.scrollTo({
      top: marker.getBoundingClientRect().top + window.scrollY - headerBottom() - HEADER_GAP,
      behavior: "instant",
    });
  }

  function onClick(event: MouseEvent) {
    if (!enabled() || event.defaultPrevented || event.button !== 0 ||
        event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        !(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>("a[href]");
    if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
    const url = new URL(link.href, window.location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname ||
        url.search !== location.search) return;
    const marker = markerForHash(url.hash);
    if (!marker) return;
    event.preventDefault();
    if (url.hash !== window.location.hash) window.history.pushState(null, "", url.hash);
    scrollToMarker(marker);
  }

  function onHashChange() {
    const marker = markerForHash(window.location.hash);
    if (enabled() && marker) scrollToMarker(marker);
  }

  const observer = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(schedule);
  cards.forEach(card => observer?.observe(card));
  observer?.observe(bar);
  window.addEventListener("resize", schedule);
  window.visualViewport?.addEventListener("resize", schedule);
  motion.addEventListener("change", schedule);
  compact.addEventListener("change", schedule);
  document.addEventListener("click", onClick);
  window.addEventListener("hashchange", onHashChange);
  update();

  return () => {
    stopped = true;
    if (frame) window.cancelAnimationFrame(frame);
    observer?.disconnect();
    window.removeEventListener("resize", schedule);
    window.visualViewport?.removeEventListener("resize", schedule);
    motion.removeEventListener("change", schedule);
    compact.removeEventListener("change", schedule);
    document.removeEventListener("click", onClick);
    window.removeEventListener("hashchange", onHashChange);
    delete group.dataset.stackReady;
    cards.forEach(card => {
      card.style.removeProperty("--lesson-pin-top");
      card.style.removeProperty("--lesson-stack-order");
    });
  };
}
