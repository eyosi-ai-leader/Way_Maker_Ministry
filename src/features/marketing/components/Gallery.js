// src/features/marketing/components/Gallery.js
"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { gallery } from "@/features/marketing/content";
import {
  galleryCategories,
  galleryImages,
} from "@/features/marketing/gallery-data";

const labelOf = (id) =>
  galleryCategories.find((category) => category.id === id)?.label ?? id;

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [visible, setVisible] = useState(gallery.pageSize);
  const [current, setCurrent] = useState(null); // index inside the filtered list
  const touchX = useRef(null);

  const filtered = useMemo(
    () =>
      filter === "all"
        ? galleryImages
        : galleryImages.filter((img) => img.category === filter),
    [filter]
  );
  const total = filtered.length;
  const shown = filtered.slice(0, visible);
  const isOpen = current !== null;
  const photo = isOpen ? filtered[current] : null;

  const changeFilter = (id) => {
    setFilter(id);
    setVisible(gallery.pageSize);
    setCurrent(null);
  };

  const close = useCallback(() => setCurrent(null), []);
  const prev = useCallback(
    () => setCurrent((i) => (i === null ? i : (i - 1 + total) % total)),
    [total]
  );
  const next = useCallback(
    () => setCurrent((i) => (i === null ? i : (i + 1) % total)),
    [total]
  );

  // keyboard control + stop the page from scrolling behind the viewer
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, close, prev, next]);

  // swipe left / right on phones
  const onTouchStart = (event) => {
    touchX.current = event.touches[0].clientX;
  };
  const onTouchEnd = (event) => {
    if (touchX.current === null) return;
    const dx = event.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) < 50) return;
    if (dx > 0) prev();
    else next();
  };

  return (
    <section id="gallery" data-nav="#hub">
      <div className="wrap">
        <span className="eyebrow">{gallery.eyebrow}</span>
        <h2>{gallery.title}</h2>
        <p className="lead">{gallery.lead}</p>

        <div className="tabs" role="tablist">
          <button
            type="button"
            className="tab"
            role="tab"
            aria-selected={filter === "all"}
            onClick={() => changeFilter("all")}
          >
            All
          </button>
          {galleryCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              className="tab"
              role="tab"
              aria-selected={filter === category.id}
              onClick={() => changeFilter(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="gal">
          {shown.map((img, i) => (
            <button
              key={img.src}
              type="button"
              className="gi"
              style={{ "--i": i % gallery.pageSize }}
              onClick={() => setCurrent(i)}
              aria-label={`Open photo ${i + 1}: ${labelOf(img.category)}`}
            >
              <Image
                src={img.src}
                alt={`${labelOf(img.category)} photo ${i + 1}`}
                width={img.width}
                height={img.height}
                sizes="(max-width: 820px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              <span className="gi-tag">{labelOf(img.category)}</span>
              <span className="gi-zoom" aria-hidden="true">⤢</span>
            </button>
          ))}
        </div>

        <div className="gal-more">
          <span>
            Showing {shown.length} of {total} photos
          </span>
          {visible < total && (
            <button
              type="button"
              className="btn s"
              onClick={() => setVisible((value) => value + gallery.pageSize)}
            >
              Show more photos
            </button>
          )}
        </div>
      </div>

      {isOpen && (
        <div
          className="lb"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={close}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button
            type="button"
            className="lb-btn lb-close"
            aria-label="Close"
            onClick={close}
          >
            ✕
          </button>
          <button
            type="button"
            className="lb-btn lb-prev"
            aria-label="Previous photo"
            onClick={(event) => {
              event.stopPropagation();
              prev();
            }}
          >
            ‹
          </button>

          <figure className="lb-fig" onClick={(event) => event.stopPropagation()}>
            <Image
              className="lb-img"
              src={photo.src}
              alt={`${labelOf(photo.category)} photo`}
              width={photo.width}
              height={photo.height}
              unoptimized
            />
            <figcaption className="lb-cap">
              <span>{labelOf(photo.category)}</span>
              <span>
                {current + 1} / {total}
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            className="lb-btn lb-next"
            aria-label="Next photo"
            onClick={(event) => {
              event.stopPropagation();
              next();
            }}
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}