"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Close } from "./Icons";
import { useEventPhase } from "./useEventPhase";

// Registration lives inline under each event: the Google Form opens
// right here, with a new-tab fallback for when Google asks for sign-in.
export default function EventRegister({ event, closesOn }) {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const panel = useRef(null);
  const state = useEventPhase(closesOn);
  const closed = state?.phase === "over";

  useEffect(() => {
    if (open && panel.current) {
      panel.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [open]);

  if (closed) {
    return (
      <div className="flex flex-wrap items-center gap-4 border-2 border-ink px-5 py-4">
        <p className="font-cond text-base font-bold uppercase tracking-[0.12em]">Registration closed</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={`form-${event.id}`}
          className="group inline-flex items-center gap-2.5 rounded-full bg-marker px-6 py-3.5 font-cond text-base font-bold uppercase tracking-[0.12em] text-ink transition-[background-color,color,transform] duration-200 hover:bg-ink hover:text-chalk active:scale-[0.98]"
        >
          {open ? (
            <>
              Close form
              <Close className="h-4 w-4" />
            </>
          ) : (
            <>
              Register for {event.name}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </>
          )}
        </button>
        <a
          href={event.short}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-2 py-3 font-cond text-base font-bold uppercase tracking-[0.12em] text-ink no-underline"
        >
          <span className="mark-hover">Open form in new tab</span>
          <ArrowUpRight className="h-4 w-4" />
          <span className="sr-only">(opens Google Forms)</span>
        </a>
      </div>

      <div
        id={`form-${event.id}`}
        ref={panel}
        className={`grid transition-[grid-template-rows,opacity,margin] duration-500 ease-[var(--ease-out-expo)] ${
          open ? "mt-6 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
        style={{ scrollMarginTop: "calc(var(--header-h) + 16px)" }}
      >
        <div className="min-h-0 overflow-hidden">
          {open && (
            <div className="border-2 border-ink bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink bg-paper px-4 py-3">
                <p className="font-cond text-sm font-bold uppercase tracking-[0.12em]">
                  {event.name} · Registration
                </p>
                <p className="text-sm text-ink-2">
                  Form not loading? Google may ask you to sign in.{" "}
                  <a href={event.short} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline">
                    Open it in a new tab
                  </a>
                  .
                </p>
              </div>
              <div className="relative">
                {!loaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-white" aria-hidden>
                    <p className="font-hand text-xl text-ink-2">loading the form…</p>
                  </div>
                )}
                <iframe
                  src={event.form.embed}
                  title={`${event.name} registration form`}
                  className="block h-[min(1100px,82vh)] w-full"
                  loading="lazy"
                  onLoad={() => setLoaded(true)}
                >
                  Loading…
                </iframe>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
