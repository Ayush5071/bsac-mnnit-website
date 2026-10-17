"use client";

import { nexaura } from "@/lib/content";
import { useEventPhase } from "./useEventPhase";

export default function EventCountdown() {
  const state = useEventPhase(nexaura.date);
  const big =
    !state ? "31" : state.phase === "upcoming" ? String(state.days) : state.phase === "today" ? "Today" : "Done";
  const small =
    !state
      ? "October"
      : state.phase === "upcoming"
        ? `day${state.days === 1 ? "" : "s"} to go`
        : state.phase === "today"
          ? "it's on, see you there"
          : "thank you for coming";

  return (
    <div className="flex items-center gap-6 border-y-2 border-ink py-6 lg:justify-end lg:border-0 lg:py-0">
      <div className="relative">
        <svg aria-hidden viewBox="0 0 200 200" className="absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] overflow-visible">
          <path
            d="M150 22C112 2 52 6 28 46 4 86 16 150 64 174c48 24 112 8 128-44 14-46-12-96-64-108-30-7-58 0-78 14"
            fill="none"
            stroke="var(--color-marker)"
            strokeWidth="5"
            strokeLinecap="round"
            pathLength="1"
            className="draw-now"
            style={{ "--d": "300ms" }}
          />
        </svg>
        <p className="tnum relative px-3 font-display text-[clamp(4.5rem,9vw,7rem)] font-black leading-none tracking-[-0.05em]">
          {big}
        </p>
      </div>
      <div>
        <p className="font-hand text-[1.6rem] font-bold leading-tight text-ink">{small}</p>
        <p className="mt-2 font-cond text-[15px] font-semibold uppercase tracking-[0.12em] text-ink-2">
          {nexaura.dateLabel}
          <br />
          {nexaura.venue}
        </p>
      </div>
    </div>
  );
}
