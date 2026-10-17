// The hero's thesis: BSAC's question broken down the way a consultant
// would, into four MECE branches, then synthesised into one answer.
// Every stroke draws itself on load (CSS only; see .draw-now).
// Two layouts: a wide one-row tree, and a 2x2 tree for phones so the
// labels stay readable at 360px.

const BRANCHES = [
  { name: "Strategy", leaves: ["Case studies", "Simulations", "Trade-offs"] },
  { name: "Analytics", leaves: ["Patterns", "Insights", "Narratives"] },
  { name: "Technology", leaves: ["AI / ML", "Hackathons", "Prototypes"] },
  { name: "Industry", leaves: ["Alumni", "Live projects", "Consulting"] },
];

const LAYOUTS = {
  wide: {
    w: 560,
    h: 620,
    root: { x: 90, y: 18, w: 380, h: 96, size: 24, lines: [46, 78] },
    trunk: ["M280 114v42", "M76 156H484"],
    box: { w: 126, h: 50, size: 20 },
    leaf: { size: 17, gap: 52, first: 86 },
    cols: [
      { x: 76, top: 190, drop: "M76 156v34" },
      { x: 212, top: 190, drop: "M212 156v34" },
      { x: 348, top: 190, drop: "M348 156v34" },
      { x: 484, top: 190, drop: "M484 156v34" },
    ],
    synth: (stem, end) => `M${stem} ${end} C ${stem} ${end + 66}, 280 452, 280 516`,
    synthFrom: [0, 1, 2, 3],
    answer: { y: 516, size: 25 },
    mece: { x: 548, y: 283, tick: "M498 270c2 2 4 5 6 7 4-6 8-11 14-15" },
    note: { x: 394, y: 610, arrow: "M388 600c-4-4-6-7-8-12m0 0-1 8m1-8 7 3" },
  },
  compact: {
    w: 360,
    h: 590,
    root: { x: 14, y: 8, w: 332, h: 86, size: 21, lines: [44, 74] },
    trunk: ["M180 94v300", "M92 124H268", "M92 304H268"],
    box: { w: 150, h: 42, size: 19 },
    leaf: { size: 16, gap: 28, first: 32 },
    cols: [
      { x: 92, top: 140, drop: "M92 124v16" },
      { x: 268, top: 140, drop: "M268 124v16" },
      { x: 92, top: 320, drop: "M92 304v16" },
      { x: 268, top: 320, drop: "M268 304v16" },
    ],
    synth: (stem, end) => `M${stem} ${end} C ${stem} ${end + 40}, 180 ${end + 30}, 180 ${end + 76}`,
    synthFrom: [2, 3],
    trunkToAnswer: "M180 394v118",
    answer: { y: 512, size: 23 },
    mece: null,
    note: null,
  },
};

const ink = "var(--color-ink)";
const marker = "var(--color-marker)";

function Stroke({ d, delay, width = 2, color = ink }) {
  return (
    <path
      d={d}
      pathLength="1"
      className="draw-now"
      style={{ "--d": `${delay}ms` }}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

function Label({ children, delay, ...rest }) {
  return (
    <text className="appear-now" style={{ "--d": `${delay}ms` }} {...rest}>
      {children}
    </text>
  );
}

function box(x, y, w, h, r) {
  return `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1-${r} ${r}h-${w - 2 * r}a${r} ${r} 0 0 1-${r}-${r}v-${h - 2 * r}a${r} ${r} 0 0 1 ${r}-${r}Z`;
}

export default function IssueTree({ variant = "wide", className = "" }) {
  const L = LAYOUTS[variant];
  const cx = L.w / 2;
  const id = `tree-${variant}`;
  const display = { fontFamily: "var(--font-display)", fill: ink };

  return (
    <svg viewBox={`0 0 ${L.w} ${L.h}`} className={className} role="img" aria-labelledby={`${id}-title ${id}-desc`}>
      <title id={`${id}-title`}>The BSAC issue tree</title>
      <desc id={`${id}-desc`}>
        The question “How do students learn to think, analyze and build?” breaks into four
        branches: Strategy, Analytics, Technology and Industry. They resolve into one answer:
        learn by doing.
      </desc>

      {/* Root question */}
      <Stroke d={box(L.root.x, L.root.y, L.root.w, L.root.h, 8)} delay={150} width={2.25} />
      <Label delay={500} x={cx} y={L.root.y + L.root.lines[0] - 8} textAnchor="middle" fontWeight="800" fontSize={L.root.size} letterSpacing="-0.5" {...display}>
        How do students learn to
      </Label>
      <Label delay={620} x={cx} y={L.root.y + L.root.lines[1] - 8} textAnchor="middle" fontWeight="800" fontSize={L.root.size} letterSpacing="-0.5" {...display}>
        think, analyze and build?
      </Label>

      {L.trunk.map((d, i) => (
        <Stroke key={d} d={d} delay={800 + i * 200} />
      ))}

      {BRANCHES.map((b, i) => {
        const c = L.cols[i];
        const t = 1250 + i * 160;
        const half = L.box.w / 2;
        const stem = c.x - half + 10;
        const bottom = c.top + L.box.h;
        const leafY = b.leaves.map((_, j) => bottom + L.leaf.first + j * L.leaf.gap - L.leaf.gap / 2);
        const end = leafY[leafY.length - 1];
        return (
          <g key={b.name}>
            <Stroke d={c.drop} delay={t} />
            <Stroke d={box(c.x - half, c.top, L.box.w, L.box.h, 4)} delay={t + 120} />
            <Label delay={t + 380} x={c.x} y={c.top + L.box.h / 2 + L.box.size * 0.36} textAnchor="middle" fontWeight="800" fontSize={L.box.size} letterSpacing="-0.6" {...display}>
              {b.name}
            </Label>
            <Stroke d={`M${stem} ${bottom}V${end}`} delay={t + 700} width={1.5} color="var(--color-ink-2)" />
            {b.leaves.map((leaf, j) => (
              <g key={leaf}>
                <Stroke d={`M${stem} ${leafY[j]}h11`} delay={t + 900 + j * 90} width={1.5} color="var(--color-ink-2)" />
                <Label delay={t + 1000 + j * 90} x={stem + 17} y={leafY[j] + L.leaf.size * 0.34} fontFamily="var(--font-display)" fontWeight="500" fontSize={L.leaf.size} fill="var(--color-ink-2)">
                  {leaf}
                </Label>
              </g>
            ))}
            {L.synthFrom.includes(i) && (
              <Stroke d={L.synth(stem, end)} delay={2300 + i * 90} width={1.5} color={marker} />
            )}
          </g>
        );
      })}

      {L.trunkToAnswer && <Stroke d={L.trunkToAnswer} delay={2200} width={1.5} color={marker} />}

      {L.mece && (
        <>
          <Label delay={2100} x={L.mece.x} y={L.mece.y} textAnchor="end" fontFamily="var(--font-hand)" fontWeight="700" fontSize="19" fill="var(--color-marker-deep)" transform={`rotate(-6 ${L.mece.x} ${L.mece.y})`}>
            MECE
          </Label>
          <Stroke d={L.mece.tick} delay={2250} width={2.6} color={marker} />
        </>
      )}

      {/* The answer */}
      <path d={box(cx - 106, L.answer.y, 212, 64, 10)} fill={marker} className="appear-now" style={{ "--d": "2700ms" }} />
      <Label delay={2850} x={cx} y={L.answer.y + 32 + L.answer.size * 0.36} textAnchor="middle" fontWeight="900" fontSize={L.answer.size} letterSpacing="-0.6" {...display}>
        Learn by doing.
      </Label>
      {L.note && (
        <>
          <Label delay={3100} x={L.note.x} y={L.note.y} fontFamily="var(--font-hand)" fontSize="18" fill="var(--color-ink-2)" transform={`rotate(-3 ${L.note.x} ${L.note.y})`}>
            that&apos;s BSAC
          </Label>
          <Stroke d={L.note.arrow} delay={3200} width={1.8} color="var(--color-ink-2)" />
        </>
      )}
    </svg>
  );
}
