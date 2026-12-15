"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function SlideViewer({ slides, title }: { slides: string[]; title: string }) {
  const [index, setIndex] = useState(0);
  const last = slides.length - 1;
  const go = useCallback(
    (to: number) => setIndex(Math.min(Math.max(to, 0), last)),
    [last]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index]);

  if (slides.length === 0) return null;

  return (
    <div>
      <div className="relative bg-white rounded-xl shadow overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element -- plain img: no Vercel image optimisation quota used */}
        <img
          src={slides[index]}
          alt={`${title}, slide ${index + 1} of ${slides.length}`}
          className="w-full aspect-video object-contain"
        />
        <button
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label="Previous slide"
          className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-blue-600/80 text-white p-2 disabled:opacity-0 hover:bg-blue-700"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={() => go(index + 1)}
          disabled={index === last}
          aria-label="Next slide"
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-blue-600/80 text-white p-2 disabled:opacity-0 hover:bg-blue-700"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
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
