"use client";

import { club, events, nexaura } from "@/lib/content";
import { ArrowRight } from "./Icons";
import { useEventPhase } from "./useEventPhase";

export function countdownLabel(state) {
  if (!state) return "31 Oct";
  if (state.phase === "today") return "Today";
  if (state.phase === "over") return "Concluded";
  return `${state.days} day${state.days === 1 ? "" : "s"} to go`;
}

export default function LiveStrip() {
  const state = useEventPhase(nexaura.date);
  const over = state?.phase === "over";

  if (over) {
    return (
      <div className="border-y-2 border-ink bg-paper">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-10">
          <p className="font-cond text-[15px] font-semibold uppercase tracking-[0.12em]">
            NEXAURA {nexaura.year} · {nexaura.edition} has wrapped. Thank you for showing up.
          </p>
          <a href={club.socials.instagram} className="mark-hover font-cond text-[15px] font-bold uppercase tracking-[0.12em] text-ink no-underline">
            Follow BSAC for what&apos;s next
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="border-y-2 border-ink bg-paper">
      <div className="mx-auto grid max-w-[1320px] items-stretch px-4 sm:px-6 lg:grid-cols-[auto_1fr_auto] lg:px-10">
        <div className="flex items-center gap-3 border-b border-rule py-3.5 lg:border-b-0 lg:border-r lg:pr-8">
          <span className="live-dot h-2.5 w-2.5 shrink-0 rounded-full bg-marker" aria-hidden />
          <p className="font-cond text-[15px] font-bold uppercase leading-tight tracking-[0.14em]">
            Events are live
            <span className="block font-semibold text-ink-2">
              NEXAURA {nexaura.year} · {nexaura.edition}
            </span>
          </p>
        </div>

        <ul className="flex flex-wrap items-center gap-x-6 gap-y-1 border-b border-rule py-3.5 lg:border-b-0 lg:px-8">
          {events.map((e) => (
            <li key={e.id}>
              <a href={`#${e.id}`} className="mark-hover font-display text-[17px] font-extrabold tracking-tight text-ink no-underline">
                {e.name}
              </a>
            </li>
          ))}
          <li className="font-cond text-[15px] font-semibold uppercase tracking-[0.12em] text-ink-2">
            31 Oct · NLHC-1/2
          </li>
        </ul>

        <div className="flex items-center justify-between gap-5 py-3 lg:justify-end lg:border-l lg:border-rule lg:pl-8">
          <p className="tnum font-hand text-xl font-bold leading-none text-marker-deep">
            {countdownLabel(state)}
          </p>
          <a
            href="#events"
            className="group inline-flex items-center gap-2 rounded-full bg-marker px-5 py-2.5 font-cond text-[15px] font-bold uppercase tracking-[0.12em] text-ink no-underline transition-[background-color,transform] duration-200 hover:bg-ink hover:text-chalk active:scale-[0.98]"
          >
            Register now
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
