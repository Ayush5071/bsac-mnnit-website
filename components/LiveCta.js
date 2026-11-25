"use client";

import { club, nexaura } from "@/lib/content";
import { useEventPhase } from "./useEventPhase";

/**
 * "Events live · Register" while NEXAURA is upcoming or today;
 * after the event it turns into a follow link so no page copy goes stale.
 */
export default function LiveCta({ className, dotClassName, live, over }) {
  const state = useEventPhase(nexaura.date);
  const isOver = state?.phase === "over";
  return (
    <a
      href={isOver ? club.socials.instagram : "/#events"}
      className={className}
      {...(isOver ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {!isOver && <span className={`live-dot h-2 w-2 shrink-0 rounded-full ${dotClassName}`} aria-hidden />}
      {isOver ? over : live}
    </a>
  );
}
