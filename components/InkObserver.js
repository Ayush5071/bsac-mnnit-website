"use client";

import { useEffect } from "react";

// One observer for the whole page: when a [data-ink] block scrolls in,
// its pen strokes draw on. Each block draws once.
export default function InkObserver() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-ink]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-drawn"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-drawn");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.2 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
