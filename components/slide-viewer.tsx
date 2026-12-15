"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

export function SlideViewer({ slides, title }: { slides: string[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [full, setFull] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const last = slides.length - 1;
  const go = useCallback(
    (to: number) => setIndex(Math.min(Math.max(to, 0), last)),
    [last]
  );

  // Full screen uses the browser's own full screen where it exists; on phones that lack it
  // (iPhone Safari), the viewer still fills the whole window.
  const open = () => {
    setFull(true);
    box.current?.requestFullscreen?.().catch(() => {});
  };
  const close = () => {
    setFull(false);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  };

  useEffect(() => {
    const onChange = () => {
      if (!document.fullscreenElement) setFull(false);
    };
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
      if (e.key === "Escape" && full) close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index, full]);

  if (slides.length === 0) return null;

  const arrow =
    "absolute top-1/2 -translate-y-1/2 rounded-full bg-blue-600/80 text-white p-2 disabled:opacity-0 hover:bg-blue-700";

  return (
    <div>
      <div
        ref={box}
        className={
          full
            ? "fixed inset-0 z-50 bg-black flex items-center justify-center"
            : "relative bg-white rounded-xl shadow overflow-hidden"
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- plain img: no Vercel image optimisation quota used */}
        <img
          src={slides[index]}
          alt={`${title}, slide ${index + 1} of ${slides.length}`}
          className={full ? "max-w-full max-h-full object-contain" : "w-full aspect-video object-contain"}
        />
        <button onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous slide" className={`${arrow} left-2`}>
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button onClick={() => go(index + 1)} disabled={index === last} aria-label="Next slide" className={`${arrow} right-2`}>
          <ChevronRight className="h-6 w-6" />
        </button>
        <button
          onClick={full ? close : open}
          aria-label={full ? "Exit full screen" : "Full screen"}
          title={full ? "Exit full screen (Esc)" : "Full screen"}
          className="absolute top-2 right-2 rounded-full bg-blue-600/80 text-white p-2 hover:bg-blue-700"
        >
          {full ? <X className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
        </button>
        {full && (
          <p className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-sm text-white">
            {index + 1} / {slides.length}
          </p>
        )}
      </div>
      <p className="text-center text-sm text-gray-600 mt-2">
        Slide {index + 1} / {slides.length}
      </p>
      <div className="flex gap-2 overflow-x-auto pb-2 mt-2">
        {slides.map((src, i) => (
          <button
            key={src}
            onClick={() => go(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`shrink-0 w-28 rounded border-2 overflow-hidden ${
              i === index ? "border-blue-600" : "border-transparent opacity-70 hover:opacity-100"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" loading="lazy" className="w-full aspect-video object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
