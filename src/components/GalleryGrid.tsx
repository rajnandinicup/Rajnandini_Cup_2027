"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { ImageItem } from "@/lib/assets";
import Icon from "./Icon";

export default function GalleryGrid({ items }: { items: ImageItem[] }) {
  const albums = useMemo(() => Array.from(new Set(items.map((i) => i.album).filter(Boolean))), [items]);
  const [album, setAlbum] = useState("All");
  const [index, setIndex] = useState<number | null>(null);
  const shown = album === "All" ? items : items.filter((i) => i.album === album);

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + shown.length) % shown.length)), [shown.length]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, step]);

  return (
    <>
      {albums.length > 1 && (
        <div className="filters" role="tablist" aria-label="Albums">
          {["All", ...albums].map((a) => (
            <button key={a} role="tab" aria-selected={album === a} className={`filter${album === a ? " on" : ""}`} onClick={() => setAlbum(a)}>
              {a}
            </button>
          ))}
        </div>
      )}
      <div className="gallery">
        {shown.map((img, i) => (
          <button key={img.src} className="g-item" onClick={() => setIndex(i)} aria-label={`Open photo: ${img.alt}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
            {img.caption && <span className="g-cap">{img.caption}</span>}
          </button>
        ))}
      </div>

      {index !== null && shown[index] && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={close}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shown[index].src} alt={shown[index].alt} onClick={(e) => e.stopPropagation()} />
          <button className="lb-btn lb-close" aria-label="Close" onClick={close}>
            <Icon name="close" />
          </button>
          {shown.length > 1 && (
            <>
              <button className="lb-btn lb-prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }}>
                <Icon name="left" />
              </button>
              <button className="lb-btn lb-next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }}>
                <Icon name="right" />
              </button>
            </>
          )}
          <div className="lb-count">
            {index + 1} / {shown.length}
          </div>
        </div>
      )}
    </>
  );
}
