import Link from "next/link";
import { roadmaps } from "@/lib/roadmaps";
import { ArrowLeft, ArrowUpRight, FileText } from "../Icons";
import { Highlight } from "../Marks";

export default function RoadmapHero({ roadmap, stats, children }) {
  const index = roadmaps.findIndex((r) => r.slug === roadmap.slug);
  return (
    <section className="paper relative pt-[var(--header-h)]">
      <div className="mx-auto max-w-[1320px] px-4 pb-14 pt-8 sm:px-6 lg:px-10 lg:pb-16 lg:pt-10">
        <nav aria-label="Breadcrumb" className="lift-now" style={{ "--d": "0ms" }}>
          <ol className="flex flex-wrap items-center gap-2 font-cond text-[14px] font-bold uppercase tracking-[0.14em] text-ink-3">
            <li>
              <Link href="/" className="mark-hover text-ink-3 no-underline hover:text-ink">
                BSAC
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/roadmaps" className="mark-hover text-ink-3 no-underline hover:text-ink">
                Roadmaps
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="text-ink" aria-current="page">
              {roadmap.name}
            </li>
          </ol>
        </nav>

        <div className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="lift-now font-cond text-[15px] font-bold uppercase tracking-[0.2em] text-marker-deep" style={{ "--d": "60ms" }}>
              Roadmap {String(index + 1).padStart(2, "0")} · {roadmap.kicker}
            </p>
            <h1 className="display lift-now mt-3 text-[clamp(3rem,8vw,6.6rem)]" style={{ "--d": "120ms" }}>
              {roadmap.name}
            </h1>
            <p className="lift-now mt-5 font-hand text-[clamp(1.35rem,2.2vw,1.75rem)] leading-snug text-ink-2" style={{ "--d": "220ms" }}>
              <Highlight>{roadmap.tagline}</Highlight>
            </p>
            <p className="lift-now mt-6 max-w-[60ch] text-[1.08rem] leading-relaxed text-ink-2" style={{ "--d": "300ms" }}>
              {roadmap.summary}
            </p>
            <div className="lift-now mt-8 flex flex-wrap gap-3" style={{ "--d": "380ms" }}>
              <a
                href="#start"
                className="inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 font-cond text-base font-bold uppercase tracking-[0.12em] text-chalk no-underline transition-colors hover:bg-ink-2"
              >
                Start learning
              </a>
              {roadmap.reader && (
                <a
                  href={roadmap.reader}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border-2 border-ink px-6 py-3 font-cond text-base font-bold uppercase tracking-[0.12em] text-ink no-underline transition-colors hover:bg-marker"
                >
                  <FileText className="h-5 w-5" />
                  Read the full guide
                </a>
              )}
              <a
                href={roadmap.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border-2 border-ink px-6 py-3 font-cond text-base font-bold uppercase tracking-[0.12em] text-ink no-underline transition-colors hover:bg-marker"
              >
                Original PDF
                <ArrowUpRight className="h-4 w-4" />
                <span className="sr-only">(opens Google Drive in a new tab)</span>
              </a>
            </div>
          </div>

          <dl className="grid grid-cols-2 self-end border-t-2 border-ink lg:col-span-4 lg:grid-cols-1" data-ink>
            {stats.map((s, i) => (
              <div key={s.label} className={`border-b border-rule py-4 ${i % 2 === 0 ? "pr-4 lg:pr-0" : "pl-4 lg:pl-0"}`}>
                <dt className="font-cond text-[13px] font-bold uppercase tracking-[0.18em] text-ink-3">{s.label}</dt>
                <dd className="tnum display mt-1 text-[clamp(2rem,3.6vw,2.8rem)]">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {children}

        <Link
          href="/roadmaps"
          className="group mt-12 inline-flex items-center gap-2 font-cond text-[15px] font-bold uppercase tracking-[0.14em] text-ink-2 no-underline hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          All roadmaps
        </Link>
      </div>
      <span id="start" className="block scroll-mt-[var(--header-h)]" />
    </section>
  );
}
