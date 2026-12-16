"use client";
import { useEffect, useState } from "react";
import styles from "./english-studio.module.css";
import { topics, savedPhotos, loadPhotos, type Photo } from "./english/grammarPhotos";
export default function EnglishPicture({
  bookId,
  chapter,
  index,
  title,
  compact = false,
}: {
  bookId: "english-for-today" | "english-grammar";
  chapter: number;
  index: number;
  title: string;
  compact?: boolean;
}) {
  const key = bookId + ":" + chapter + ":" + index;
  const query = topics[key]?.query || title + " photograph";
  const [photos, setPhotos] = useState<Photo[]>(() => savedPhotos(key)),
    [failed, setFailed] = useState(false),
    [current, setCurrent] = useState(0),
    [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    setPhotos(savedPhotos(key));
    setCurrent(0);
    setAttempt(0);
    setFailed(false);
    loadPhotos(key, query)
      .then((p) => {
        if (active) {
          setPhotos(p);
          setFailed(!p.length);
        }
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, [key, query]);
  const photo = photos[current];
  const variants = photo
    ? [
        ...(photo.local ? [photo.local] : []),
        photo.url,
        "/_next/image?url=" +
          encodeURIComponent(photo.url) +
          "&w=" +
          (compact ? 384 : 1080) +
          "&q=75",
      ]
    : [];
  const searchUrl =
    "https://commons.wikimedia.org/w/index.php?title=Special:MediaSearch&type=image&search=" +
    encodeURIComponent(query);
  return (
    <div className={compact ? styles.realPhotoCompact : styles.realPhoto}>
      {photo ? (
        <>
          <img
            key={variants[attempt]}
            src={variants[attempt]}
            alt={photo.name.replace(/\.[^.]+$/, "")}
            loading={compact ? "lazy" : "eager"}
            decoding="async"
            onError={() => {
              if (attempt + 1 < variants.length) {
                setAttempt((v) => v + 1);
                return;
              }
              if (current + 1 < photos.length) {
                setAttempt(0);
                setCurrent((v) => v + 1);
              } else {
                setPhotos([]);
                setFailed(true);
              }
            }}
          />
          <div className={styles.photoCredit}>
            <a href={photo.page} target="_blank" rel="noopener noreferrer">
              {photo.credit} · {photo.source || "Wikimedia Commons"}
            </a>
            {" · "}
            {photo.licenseUrl ? (
              <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">
                {photo.license}
              </a>
            ) : (
              photo.license
            )}
            {" · " + photo.name + " · displayed at reduced size"}
            {!compact && photos.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  setAttempt(0);
                  setCurrent((v) => (v + 1) % photos.length);
                }}
              >
                Next photo ({current + 1}/{photos.length}) →
              </button>
            )}
          </div>
        </>
      ) : (
        <div className={styles.photoUnavailable} role="status">
          {failed ? (
            <>
              <span>Photo unavailable for this lesson.</span>
              <a href={searchUrl} target="_blank" rel="noopener noreferrer">
                Browse related photographs ↗
              </a>
            </>
          ) : (
            <span>Loading real photograph…</span>
          )}
        </div>
      )}
    </div>
  );
}
