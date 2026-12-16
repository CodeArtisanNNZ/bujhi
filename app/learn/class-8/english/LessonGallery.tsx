import styles from "../english-studio.module.css";
import type { Lesson, EnglishBook } from "../englishPractice";
import { lessonPhoto } from "./grammarPhotos";
type GalleryProps = {
  bookId: EnglishBook;
  chapter: number;
  lessons: Lesson[];
  selectedIndex: number;
  onSelect: (index: number) => void;
};
export default function LessonGallery({
  bookId,
  chapter,
  lessons,
  selectedIndex,
  onSelect,
}: GalleryProps) {
  return (
    <nav className={styles.photoLessons} aria-label="Choose a lesson">
      {lessons.map((lesson, lessonIndex) => {
        const photo = lesson.mission
          ? { local: lesson.mission.src, url: "" }
          : lessonPhoto(bookId, chapter, lessonIndex);
        return (
          <button
            type="button"
            key={lessonIndex}
            aria-pressed={selectedIndex === lessonIndex}
            onClick={() => onSelect(lessonIndex)}
          >
            {photo && (
              <img
                src={photo.local || photo.url}
                alt=""
                loading={chapter === 1 && bookId === "english-for-today" ? "eager" : "lazy"}
                decoding="async"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (!img.dataset.fallback && photo.local && photo.url) {
                    img.dataset.fallback = "1";
                    img.src = photo.url;
                  } else img.style.display = "none";
                }}
              />
            )}
            <span>
              <small>
                {bookId === "english-for-today"
                  ? "Lesson " + (lessonIndex + 1)
                  : "Practice " + (lessonIndex + 1)}
              </small>
              <strong>{lesson.title}</strong>
            </span>
          </button>
        );
      })}
    </nav>
  );
}
