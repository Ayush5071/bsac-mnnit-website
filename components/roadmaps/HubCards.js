"use client";

import Link from "next/link";
import { ArrowRight } from "../Icons";
import { useAllProgress } from "./progress";

function countDone(entry, total) {
  if (!entry?.done) return 0;
  return Math.min(Object.keys(entry.done).length, total);
}

/** The four roadmaps as cards, each showing the visitor's saved progress. */
export default function HubCards({ cards, compact = false }) {
  const all = useAllProgress();
  return (
    <ul className={`grid gap-5 ${compact ? "md:grid-cols-2" : "md:grid-cols-2"}`}>
      {cards.map((c, i) => {
        const done = countDone(all[c.slug], c.total);
        const p = c.total ? done / c.total : 0;
        const started = done > 0;
        return (
          <li key={c.slug}>
            <Link
              href={`/roadmaps/${c.slug}`}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border-2 border-ink bg-paper text-ink no-underline shadow-[0_0_0_0_rgb(17_17_17)] transition-[transform,box-shadow] duration-300 ease-[var(--ease-out-expo)] hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_rgb(17_17_17)]"
            >
              <div className="flex items-start justify-between gap-4 px-6 pt-6 sm:px-7 sm:pt-7">
                <span className="tnum display text-[3.4rem] text-ink/15 transition-colors group-hover:text-marker">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-2 rounded-full border-[1.5px] border-ink px-3 py-1 font-cond text-[12.5px] font-bold uppercase tracking-[0.14em]">
                  {c.kicker}
                </span>
              </div>
              <div className="flex-1 px-6 pb-6 sm:px-7">
                <h3 className="display mt-2 text-[clamp(2.2rem,4vw,3.2rem)]">{c.name}</h3>
                <p className="mt-2 font-hand text-[1.25rem] leading-snug text-marker-deep">{c.tagline}</p>
                {!compact && <p className="mt-4 max-w-[52ch] text-[1rem] leading-relaxed text-ink-2">{c.summary}</p>}
                <p className="mt-5 font-cond text-[14px] font-bold uppercase tracking-[0.14em] text-ink-3">
                  <span className="tnum text-ink">{c.total}</span> {c.unit} · <span className="tnum text-ink">{c.sections}</span> sections ·{" "}
                  <span className="tnum text-ink">{c.groups}</span> chapters
                </p>
              </div>
              <div className="flex items-center gap-4 border-t-2 border-ink px-6 py-4 sm:px-7">
                <span className="min-w-0 flex-1">
                  <span className="relative block h-2 overflow-hidden rounded-full bg-ink/10">
                    <span
                      className="absolute inset-y-0 left-0 rounded-full bg-marker transition-[width] duration-700 ease-[var(--ease-out-expo)]"
                      style={{ width: `${Math.round(p * 100)}%` }}
                    />
                  </span>
                  <span className="tnum mt-1.5 block font-cond text-[13px] font-bold uppercase tracking-[0.12em] text-ink-3">
                    {started ? `${done} of ${c.total} done · ${Math.round(p * 100)}%` : "Not started yet"}
                  </span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-4 py-2 font-cond text-[14px] font-bold uppercase tracking-[0.12em] text-chalk transition-colors group-hover:bg-marker group-hover:text-ink">
                  {started ? "Continue" : "Start"}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
