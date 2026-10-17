import { pillars } from "@/lib/content";
import Glyph from "./Glyphs";

const POSITION = {
  strategy: "Think × Business",
  analytics: "Think × Technology",
  industry: "Build × Business",
  technology: "Build × Technology",
};

function AxisLabel({ children, className }) {
  return (
    <span
      className={`absolute z-20 hidden bg-paper px-2.5 py-1 font-cond text-[13px] font-bold uppercase tracking-[0.18em] text-ink md:block ${className}`}
    >
      {children}
    </span>
  );
}

export default function Pillars() {
  return (
    <section id="pillars" className="paper relative border-b-2 border-ink">
      <div className="mx-auto max-w-[1320px] px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 className="display text-[clamp(2.4rem,5vw,4.6rem)] lg:col-span-9">
            Where business meets technology. Where curiosity becomes capability.
          </h2>

        </div>

        <div className="relative mt-16 md:mt-20" data-ink>
          {/* The 2x2 cross. BSAC sits where the axes meet. */}
          <div aria-hidden className="pointer-events-none absolute inset-0 z-10 hidden md:block">
            <span className="axis-y absolute bottom-0 left-1/2 top-0 w-[2px] -translate-x-1/2 bg-ink" />
            <span className="axis-x absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 bg-ink" />
            <svg viewBox="0 0 120 120" className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 overflow-visible">
              <circle cx="60" cy="60" r="44" fill="var(--color-ink)" className="pen-fade" style={{ "--d": "700ms" }} />
              <circle cx="60" cy="60" r="52" fill="none" stroke="var(--color-marker)" strokeWidth="3" pathLength="1" className="pen" style={{ "--d": "900ms" }} />
              <text x="60" y="68" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="900" fontSize="24" letterSpacing="-0.5" fill="var(--color-chalk)" className="pen-fade" style={{ "--d": "800ms" }}>
                BSAC
              </text>
            </svg>
          </div>
          <AxisLabel className="left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">Think</AxisLabel>
          <AxisLabel className="bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">Build</AxisLabel>
          <AxisLabel className="left-0 top-1/2 -translate-y-1/2">Business</AxisLabel>
          <AxisLabel className="right-0 top-1/2 -translate-y-1/2">Technology</AxisLabel>

          <ul className="grid border-y-2 border-ink md:grid-cols-2 md:border-0">
            {pillars.map((p, i) => (
              <li
                key={p.id}
                className="group relative border-b border-rule transition-colors duration-300 last:border-0 hover:bg-marker/12 focus-within:bg-marker/12 md:border-0"
              >
                <article
                  className={`flex h-full flex-col gap-5 py-10 md:px-10 md:py-14 lg:px-16 lg:py-16 ${
                    i % 2 === 0 ? "md:pr-20 lg:pr-24" : "md:pl-20 lg:pl-24"
                  }`}
                  tabIndex={0}
                  aria-labelledby={`pillar-${p.id}`}
                >
                  <div className="flex items-end justify-between gap-6">
                    <h3 id={`pillar-${p.id}`} className="display text-[clamp(2.4rem,4vw,3.6rem)]">
                      {p.name}
                    </h3>
                    <Glyph name={p.id} className="h-14 w-14 shrink-0 text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-6 group-hover:scale-110 md:h-16 md:w-16" />
                  </div>
                  <p className="font-display text-xl font-extrabold tracking-tight">{p.title}</p>
                  <p className="-mt-3 font-hand text-base text-marker-deep md:hidden">{POSITION[p.id]}</p>
                  <p className="max-w-[34ch] text-[1.05rem] leading-relaxed text-ink-2">{p.line}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
