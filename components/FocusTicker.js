"use client";

import { useEffect, useRef, useState } from "react";
import { focus } from "@/lib/content";

function Row({ copy }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={copy || undefined}>
      {focus.map((f) => (
        <li key={f} className="flex items-center">
          <span className="display px-6 text-[clamp(1.8rem,3.6vw,3rem)] whitespace-nowrap">{f}</span>
          <svg viewBox="0 0 12 12" className="h-3 w-3 shrink-0" aria-hidden>
            <circle cx="6" cy="6" r="5" fill="var(--color-marker)" />
          </svg>
        </li>
      ))}
    </ul>
  );
}

function PauseIcon({ paused }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
      {paused ? <path d="M8 5.5v13l10.5-6.5z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
    </svg>
  );
}

// The club's seven focus areas run past like a ticker tape.
// Stops offscreen, on hover or focus, and with its own pause control.
export default function FocusTicker() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(true);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      aria-labelledby="focus-title"
      className="ticker relative overflow-hidden border-b-2 border-ink bg-paper py-5"
      data-paused={!visible || stopped}
    >
      <h2 id="focus-title" className="sr-only">
        Our focus: {focus.join(", ")}
      </h2>
      <div className="ticker-track flex w-max" aria-hidden>
        <Row />
        <Row copy />
      </div>
      <button
        type="button"
        onClick={() => setStopped((v) => !v)}
        aria-pressed={stopped}
        aria-label={stopped ? "Play focus ticker" : "Pause focus ticker"}
        className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink transition-colors hover:bg-marker sm:right-6"
      >
        <PauseIcon paused={stopped} />
      </button>
    </section>
  );
}
