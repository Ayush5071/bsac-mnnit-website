"use client";

import { dayOf, useEventPhase } from "./useEventPhase";

const fmt = (iso) => {
  const [, m, d] = iso.split("-").map(Number);
  return `${d} ${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1]}`;
};

// Evenly spaced milestones; the "today" pen mark sits between them.
export default function CaseTimeline({ steps }) {
  const state = useEventPhase(steps[steps.length - 1].date);
  const days = steps.map((s) => dayOf(s.date));
  const n = steps.length - 1;

  let pos = null;
  if (state) {
    const t = state.today;
    if (t <= days[0]) pos = 0;
    else if (t >= days[n]) pos = 100;
    else {
      const i = days.findIndex((d, k) => t >= d && t < days[k + 1]);
      pos = ((i + (t - days[i]) / (days[i + 1] - days[i])) / n) * 100;
    }
  }

  return (
    <div className="pt-2">
      <div className="relative mx-[12.5%] h-10">
        <div className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-rule" />
        {pos !== null && (
          <div
            className="absolute top-1/2 h-[3px] -translate-y-1/2 bg-ink transition-[width] duration-700"
            style={{ width: `${pos}%` }}
          />
        )}
        {steps.map((s, i) => {
          const passed = state && state.today >= days[i];
          const look = i === n ? "h-5 w-5 bg-marker" : passed ? "h-4 w-4 bg-ink" : "h-4 w-4 bg-paper";
          return (
            <span
              key={s.date}
              className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink ${look}`}
              style={{ left: `${(i / n) * 100}%` }}
            />
          );
        })}
        {pos !== null && pos > 0 && pos < 100 && (
          <span className="absolute -top-6 -translate-x-1/2 text-center" style={{ left: `${pos}%` }}>
            <span className="block font-hand text-base font-bold leading-none text-marker-deep">today</span>
            <svg viewBox="0 0 12 10" className="mx-auto mt-0.5 h-2.5 w-3" aria-hidden>
              <path d="M1 1h10L6 9z" fill="var(--color-marker)" />
            </svg>
          </span>
        )}
      </div>
      <ol className="grid grid-cols-4 gap-2 text-center">
        {steps.map((s) => (
          <li key={s.date}>
            <p className="tnum font-display text-[1.05rem] font-extrabold tracking-tight">{fmt(s.date)}</p>
            <p className="mt-0.5 text-[0.82rem] leading-snug text-ink-2">{s.label}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
