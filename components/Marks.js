// Marker-pen annotations that sit over or beside type.
// Strokes carry pathLength="1" so the pen can draw them on.

export function Circled({ children, delay = 0, now = false, className = "" }) {
  const cls = now ? "draw-now" : "pen";
  return (
    <span className={`relative inline-block ${className}`} data-ink={now ? undefined : true}>
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden
        className="pointer-events-none absolute -inset-x-[6%] -inset-y-[9%] h-[118%] w-[112%] overflow-visible"
        viewBox="0 0 300 100"
        preserveAspectRatio="none"
      >
        <path
          className={cls}
          style={{ "--d": `${delay}ms` }}
          pathLength="1"
          d="M262 14C214 2 92 0 38 16 8 25 2 52 12 72c14 26 92 26 152 25 66-1 126-9 130-38 3-24-27-38-62-44-40-7-104-6-146 3"
          fill="none"
          stroke="var(--color-marker)"
          strokeWidth="4.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}

export function Underlined({ children, delay = 0, className = "", color = "var(--color-marker)" }) {
  return (
    <span className={`relative inline-block ${className}`} data-ink>
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden
        className="pointer-events-none absolute -bottom-[0.18em] left-0 h-[0.42em] w-full overflow-visible"
        viewBox="0 0 300 20"
        preserveAspectRatio="none"
      >
        <path
          className="pen"
          style={{ "--d": `${delay}ms` }}
          pathLength="1"
          d="M3 12C70 5 170 4 297 9"
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          className="pen"
          style={{ "--d": `${delay + 380}ms` }}
          pathLength="1"
          d="M40 17c80-5 160-6 220-3"
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}

/** A loose highlighter swipe behind a word. */
export function Highlight({ children, delay = 0, className = "" }) {
  return (
    <span className={`relative inline-block ${className}`} data-ink>
      <svg
        aria-hidden
        className="pointer-events-none absolute -inset-x-[3%] top-[22%] h-[70%] w-[106%] overflow-visible"
        viewBox="0 0 300 40"
        preserveAspectRatio="none"
      >
        <path
          className="pen"
          style={{ "--d": `${delay}ms` }}
          pathLength="1"
          d="M16 22C90 17 210 15 284 20"
          fill="none"
          stroke="var(--color-marker)"
          strokeOpacity="0.85"
          strokeWidth="30"
          strokeLinecap="round"
        />
      </svg>
      <span className="relative">{children}</span>
    </span>
  );
}

export function Tick({ delay = 0, className = "h-5 w-6" }) {
  return (
    <svg aria-hidden viewBox="0 0 30 24" className={`overflow-visible ${className}`}>
      <path
        className="pen"
        style={{ "--d": `${delay}ms` }}
        pathLength="1"
        d="M3 13c3 2.5 5.5 5.5 8 8C15 13 21 6 28 2"
        fill="none"
        stroke="var(--color-marker)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Curved hand-drawn arrow; points right-down by default. */
export function SketchArrow({ delay = 0, className = "h-12 w-20", flip = false }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 90 56"
      className={`overflow-visible ${className}`}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        className="pen"
        style={{ "--d": `${delay}ms` }}
        pathLength="1"
        d="M4 8c22-6 52 0 66 30"
        fill="none"
        stroke="var(--color-marker)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        className="pen"
        style={{ "--d": `${delay + 650}ms` }}
        pathLength="1"
        d="M58 33l13 9 3-15"
        fill="none"
        stroke="var(--color-marker)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
