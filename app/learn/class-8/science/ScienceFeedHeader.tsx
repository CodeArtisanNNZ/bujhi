"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Search,
  Heart,
  ArrowLeft,
} from "lucide-react";
import { class8BookContents } from "../../../data/class8BookContents";
import { translate } from "../../../i18n";
import styles from "./lesson/lesson.module.css";
import base from "./chapter-two-feed.module.css";

type Props = {
  chapter: number;
  bn: boolean;
  current: number;
  total: number;
  bookOnly: boolean;
  setBookOnly: (value: boolean) => void;
};
const chapters = class8BookContents.science;
const favoritesKey = "bujhi:8:science:favourites";
export default function ScienceFeedHeader({
  chapter,
  bn,
  current,
  total,
  bookOnly,
  setBookOnly,
}: Props) {
  const router = useRouter();
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState<number[]>([]);
  const [temporary, setTemporary] = useState(false);
  const t = (b: string, e: string) => (bn ? b : e);
  const number = (n: number) => n.toLocaleString(bn ? "bn-BD" : "en");
  const title = (n: number) =>
    bn ? chapters[n - 1].title : translate(chapters[n - 1].title, "en");
  useEffect(() => {
    try {
      const history = JSON.parse(localStorage.getItem(favoritesKey) || "[]");
      if (Array.isArray(history)) setSaved(history.filter(Number.isInteger));
    } catch {
      setTemporary(true);
    }
    function outside(e: PointerEvent) {
      if (menu.current && !menu.current.contains(e.target as Node)) menu.current.open = false;
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  function save() {
    const next = saved.includes(chapter) ? saved.filter((n) => n !== chapter) : [...saved, chapter];
    setSaved(next);
    try {
      localStorage.setItem(favoritesKey, JSON.stringify(next));
    } catch {
      setTemporary(true);
    }
  }
  function go(n: number) {
    if (menu.current) menu.current.open = false;
    router.push("/learn/class-8/science/chapter-" + n);
  }
  const results = chapters
    .map((_, i) => i + 1)
    .filter((n) =>
      [n, number(n), chapters[n - 1].title, translate(chapters[n - 1].title, "en")]
        .join(" ")
        .normalize()
        .toLowerCase()
        .includes(search.trim().normalize().toLowerCase()),
    );
  return (
    <header className={base.feedHeader}>
      <div className={styles.toolbar}>
        <Link href="/learn/class-8/science" aria-label={t("বিজ্ঞানের সূচিপত্র", "Science contents")}>
          <ArrowLeft size={18} />
        </Link>
        <button
          type="button"
          aria-label={t("আগের অধ্যায়", "Previous chapter")}
          disabled={chapter === 1}
          onClick={() => go(chapter - 1)}
        >
          <ChevronLeft size={18} />
        </button>
        <details
          className={styles.menu}
          ref={menu}
          onKeyDown={(e) => {
            if (e.key === "Escape" && menu.current) {
              menu.current.open = false;
              trigger.current?.focus();
            }
          }}
        >
          <summary ref={trigger}>
            <span>
              {number(chapter)} · {title(chapter)}
            </span>
            <ChevronDown size={16} />
          </summary>
          <div className={styles.dropdown}>
            <label>
              <Search size={16} />
              <input
                type="search"
                aria-label={t("অধ্যায় খুঁজি", "Search chapters")}
                placeholder={t("নাম বা নম্বর দিয়ে খোঁজো", "Find a chapter by name or number")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>
            {results.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => go(n)}
                aria-current={n === chapter ? "page" : undefined}
              >
                {number(n)} · {title(n)}
                {saved.includes(n) && <Heart size={15} fill="currentColor" />}
              </button>
            ))}
            {!results.length && <p role="status">{t("অন্য শব্দ দিয়ে খোঁজো", "Try another word")}</p>}
          </div>
        </details>
        <button
          type="button"
          aria-label={t("পরের অধ্যায়", "Next chapter")}
          disabled={chapter === chapters.length}
          onClick={() => go(chapter + 1)}
        >
          <ChevronRight size={18} />
        </button>
        <button
          type="button"
          className={styles.heart}
          aria-label={t("পছন্দের অধ্যায়", "Favourite chapter")}
          aria-pressed={saved.includes(chapter)}
          onClick={save}
        >
          <Heart size={20} />
          <Heart className={styles.fill} size={20} fill="currentColor" />
        </button>
      </div>
      <div className={styles.mode}>
        <div className={styles.pill} data-book={bookOnly}>
          <button aria-pressed={!bookOnly} onClick={() => setBookOnly(false)}>
            {t("বুঝে শিখি", "Discover")}
          </button>
          <button aria-pressed={bookOnly} onClick={() => setBookOnly(true)}>
            <BookOpen size={14} />
            {t("মূল বই", "Textbook")}
          </button>
        </div>
        <span>
          {temporary
            ? t("সেভ হয়নি", "Session only")
            : bookOnly
              ? t("পৃষ্ঠা", "Page")
              : t("ধাপ", "Step")}{" "}
          {number(current + 1)}/{number(total)}
        </span>
      </div>
      <div className={base.progress}>
        <i style={{ width: ((current + 1) / total) * 100 + "%" }} />
      </div>
    </header>
  );
}
