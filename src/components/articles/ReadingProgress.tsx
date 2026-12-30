"use client";

import { useEffect, useState } from "react";

export default function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    function updateProgress() {
      const article = document.getElementById(
        "article-body"
      );

      if (!article) return;

      const rect = article.getBoundingClientRect();

      const distance = Math.max(
        1,
        rect.height - window.innerHeight * 0.5
      );

      const percentage =
        ((window.innerHeight * 0.5 - rect.top) /
          distance) *
        100;

      setProgress(
        Math.min(100, Math.max(0, percentage))
      );
    }

    function handleScroll() {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(updateProgress);
    }

    updateProgress();

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      handleScroll
    );

    return () => {
      cancelAnimationFrame(frame);

      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleScroll
      );
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px]"
    >
      <div
        style={{ width: `${progress}%` }}
        className="h-full bg-primary"
      />
    </div>
  );
}