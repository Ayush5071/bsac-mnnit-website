// Authored illustrations for pillars, goals and formats.
// 64px grid, ink strokes, one orange accent each; drawn by the pen.

const ink = "currentColor";
const marker = "var(--color-marker)";

function P({ d, delay = 0, color = ink, w = 2.25, fill = "none", dash }) {
  return (
    <path
      d={d}
      pathLength="1"
      className="pen"
      style={{ "--d": `${delay}ms` }}
      fill={fill}
      stroke={color}
      strokeWidth={w}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dash}
    />
  );
}

function Dot({ cx, cy, r = 3, color = ink, delay = 0 }) {
  return <circle cx={cx} cy={cy} r={r} fill={color} className="pen-fade" style={{ "--d": `${delay}ms` }} />;
}

function Frame({ children, className = "h-16 w-16" }) {
  return (
    <svg viewBox="0 0 64 64" className={`overflow-visible ${className}`} aria-hidden>
      {children}
    </svg>
  );
}

const glyphs = {
  // Pillars
  strategy: () => (
    <>
      <Dot cx={10} cy={54} r={4} />
      <P d="M10 54c6-10 10-16 20-20" />
      <P d="M30 34c4-8 10-16 22-22" color={marker} w={2.75} delay={350} />
      <P d="M44 11h9v9" color={marker} w={2.75} delay={800} />
      <P d="M30 34c10 0 16 3 24 8" delay={500} />
      <P d="M48 46l6-4-5-5" delay={900} />
      <P d="M30 34h0" w={6} />
    </>
  ),
  analytics: () => (
    <>
      <P d="M8 8v48h48" />
      <Dot cx={18} cy={44} delay={200} />
      <Dot cx={25} cy={39} delay={260} />
      <Dot cx={30} cy={42} delay={320} />
      <Dot cx={36} cy={30} delay={380} />
      <Dot cx={42} cy={33} delay={440} />
      <Dot cx={48} cy={20} delay={500} />
      <P d="M14 48 52 16" color={marker} w={2.75} delay={600} />
    </>
  ),
  industry: () => (
    <>
      <P d="M6 56h52" />
      <P d="M10 56V30l12 8v-8l12 8v-8l12 8V14h8v42" delay={150} />
      <P d="M18 46h6v10h-6z" color={marker} w={2.5} delay={700} fill="none" />
      <P d="M32 46h6M44 46h4" delay={800} />
      <P d="M50 10c2-3 5-4 8-3" color={marker} w={2.25} delay={900} />
    </>
  ),
  technology: () => (
    <>
      <P d="M12 16 32 12M12 16 32 32M12 48 32 32M12 48 32 52M12 16 32 52M12 48 32 12M32 12 52 32M32 32 52 32M32 52 52 32" w={1.5} />
      <Dot cx={12} cy={16} r={4.5} delay={200} />
      <Dot cx={12} cy={48} r={4.5} delay={260} />
      <Dot cx={32} cy={12} r={4.5} delay={320} />
      <Dot cx={32} cy={32} r={4.5} delay={380} />
      <Dot cx={32} cy={52} r={4.5} delay={440} />
      <Dot cx={52} cy={32} r={6} color={marker} delay={600} />
    </>
  ),

  // Formats
  case: () => (
    <>
      <P d="M8 18h16l4 5h28v31H8z" />
      <P d="M8 28h48" delay={250} />
      <circle cx="36" cy="40" r="8" fill="none" stroke={marker} strokeWidth="2.75" pathLength="1" className="pen" style={{ "--d": "500ms" }} />
      <P d="M42 46l8 8" color={marker} w={2.75} delay={800} />
    </>
  ),
  plan: () => (
    <>
      <P d="M8 56h48" />
      <P d="M14 56V42h8v14M28 56V34h8v22M42 56V24h8v32" delay={150} />
      <P d="M12 32c10-4 20-10 26-18" color={marker} w={2.75} delay={600} />
      <P d="M31 12l8 1-1 8" color={marker} w={2.75} delay={900} />
    </>
  ),
  ai: () => (
    <>
      <P d="M20 14h24a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6V20a6 6 0 0 1 6-6Z" />
      <P d="M24 6v8M32 6v8M40 6v8M24 50v8M32 50v8M40 50v8M6 24h8M6 32h8M6 40h8M50 24h8M50 32h8M50 40h8" w={1.75} delay={200} />
      <P d="M23 38l5-12 5 12M25 34h6M39 26v12" color={marker} w={2.75} delay={600} />
    </>
  ),
  workshop: () => (
    <>
      <P d="M22 8h34v26H22z" />
      <P d="M28 26l7-7 5 4 9-9" color={marker} w={2.75} delay={450} />
      <circle cx="12" cy="28" r="5" fill="none" stroke={ink} strokeWidth="2.25" pathLength="1" className="pen" style={{ "--d": "250ms" }} />
      <P d="M4 56V44c0-5 3-8 8-8s8 3 8 8v12" delay={350} />
      <P d="M18 40l8-6" delay={700} />
    </>
  ),
  live: () => (
    <>
      <circle cx="32" cy="32" r="22" fill="none" stroke={ink} strokeWidth="2.25" pathLength="1" className="pen" />
      <circle cx="32" cy="32" r="13" fill="none" stroke={ink} strokeWidth="2.25" pathLength="1" className="pen" style={{ "--d": "200ms" }} />
      <Dot cx={32} cy={32} r={4.5} color={marker} delay={500} />
      <P d="M32 32 54 10" color={marker} w={2.75} delay={650} />
      <P d="M47 8h8v8" color={marker} w={2.75} delay={950} />
    </>
  ),

  // Goals
  bridge: () => (
    <>
      <P d="M4 44h56" />
      <P d="M8 44c8-22 40-22 48 0" color={marker} w={2.75} delay={300} />
      <P d="M18 44V31M32 44V24M46 44V31" delay={600} />
    </>
  ),
  decide: () => (
    <>
      <P d="M32 8v16" />
      <P d="M32 24 14 44M32 24l18 20" delay={250} />
      <circle cx="14" cy="50" r="6" fill="none" stroke={ink} strokeWidth="2.25" pathLength="1" className="pen" style={{ "--d": "500ms" }} />
      <circle cx="50" cy="50" r="6" fill={marker} className="pen-fade" style={{ "--d": "700ms" }} />
    </>
  ),
  expose: () => (
    <>
      <P d="M6 32c8-12 16-18 26-18s18 6 26 18c-8 12-16 18-26 18S14 44 6 32Z" />
      <circle cx="32" cy="32" r="8" fill={marker} className="pen-fade" style={{ "--d": "450ms" }} />
    </>
  ),
  ready: () => (
    <>
      <P d="M10 52 52 10" w={2} />
      <P d="M10 52h10M10 52V42" delay={150} />
      <P d="M40 10h12v12" color={marker} w={2.75} delay={500} />
      <P d="M18 28l4 4 8-8" color={marker} w={2.75} delay={700} />
    </>
  ),
};

export default function Glyph({ name, className }) {
  const G = glyphs[name];
  if (!G) return null;
  return (
    <Frame className={className}>
      <G />
    </Frame>
  );
}
