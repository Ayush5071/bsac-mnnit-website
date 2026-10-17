import { disciplines, goals } from "@/lib/content";
import Glyph from "./Glyphs";

const ROWS = [44, 112, 180, 248, 316];

function BridgeDiagram() {
  return (
    <svg viewBox="0 0 640 360" className="h-auto w-full overflow-visible" role="img" aria-labelledby="bridge-title" data-ink>
      <title id="bridge-title">
        Engineering, technology, analytics, business and management converge in BSAC and come
        out as decision-makers.
      </title>
      {disciplines.map((d, i) => (
        <g key={d}>
          <text
            x="148"
            y={ROWS[i] + 7}
            textAnchor="end"
            fontFamily="var(--font-display)"
            fontWeight="800"
            fontSize="24"
            letterSpacing="-0.3"
            fill="var(--color-ink)"
            className="pen-fade"
            style={{ "--d": `${i * 90}ms` }}
          >
            {d}
          </text>
          <circle cx="166" cy={ROWS[i]} r="5" fill="var(--color-ink)" className="pen-fade" style={{ "--d": `${i * 90 + 100}ms` }} />
          <path
            d={`M172 ${ROWS[i]} C 290 ${ROWS[i]}, 300 180, 384 180`}
            pathLength="1"
            className="pen"
            style={{ "--d": `${300 + i * 110}ms` }}
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="2.25"
            strokeLinecap="round"
          />
        </g>
      ))}
      <circle cx="434" cy="180" r="50" fill="var(--color-ink)" className="pen-fade" style={{ "--d": "900ms" }} />
      <text x="434" y="189" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="900" fontSize="26" letterSpacing="-0.6" fill="var(--color-marker)" className="pen-fade" style={{ "--d": "1000ms" }}>
        BSAC
      </text>
      <path d="M490 180h120" pathLength="1" className="pen" style={{ "--d": "1150ms" }} stroke="var(--color-ink)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M598 168l14 12-14 12" pathLength="1" className="pen" style={{ "--d": "1500ms" }} stroke="var(--color-ink)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <text x="552" y="160" textAnchor="middle" fontFamily="var(--font-hand)" fontWeight="700" fontSize="21" fill="var(--color-ink)" className="pen-fade" style={{ "--d": "1500ms" }} transform="rotate(-4 552 160)">
        decision-
      </text>
      <text x="552" y="222" textAnchor="middle" fontFamily="var(--font-hand)" fontWeight="700" fontSize="21" fill="var(--color-ink)" className="pen-fade" style={{ "--d": "1600ms" }} transform="rotate(-4 552 222)">
        makers
      </text>
    </svg>
  );
}

// BSAC × School of Management Studies, on a full orange field.
export default function Bridge() {
  return (
    <section id="sms" className="relative border-b-2 border-ink bg-marker text-ink">
      <div className="mx-auto max-w-[1320px] px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
        <div className="grid items-center gap-x-12 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="display text-[clamp(2.6rem,5.4vw,5rem)]">
              Tomorrow&apos;s problems won&apos;t respect disciplinary boundaries.
            </h2>
            <p className="mt-7 max-w-[30ch] -rotate-1 font-hand text-[1.5rem] font-bold leading-snug">
              SMS teaches it. BSAC takes it beyond the classroom.
            </p>
          </div>
          <div className="lg:col-span-6">
            <BridgeDiagram />
          </div>
        </div>

        <ul
          className="mt-20 grid border-t-2 border-ink sm:grid-cols-2 lg:mt-24 lg:grid-cols-4"
          data-ink
          style={{ "--color-marker": "var(--color-paper)" }}
        >
          {goals.map((g) => (
            <li key={g.id} className="flex flex-col gap-3 border-b-2 border-ink py-8 sm:pr-8 lg:border-b-0 lg:border-r-2 lg:px-8 lg:first:pl-0 lg:last:border-r-0">
              <Glyph name={g.id} className="mb-2 h-12 w-12 text-ink" />
              <h3 className="font-display text-[1.45rem] font-black leading-tight tracking-[-0.02em]">{g.title}</h3>
              <p className="font-hand text-[1.2rem] leading-snug">{g.line}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
