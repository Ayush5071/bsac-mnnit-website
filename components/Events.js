import Image from "next/image";
import { events, nexaura } from "@/lib/content";
import CaseTimeline from "./CaseTimeline";
import EventCountdown from "./EventCountdown";
import EventRegister from "./EventRegister";
import { Calendar, Clock, People, Pin } from "./Icons";

const FACT_ICONS = { Team: People, Duration: Clock };

function Tape({ className }) {
  return (
    <span
      aria-hidden
      className={`absolute z-10 h-7 w-24 bg-[#fbf8ee]/75 shadow-[0_1px_2px_rgb(17_17_17/0.18)] backdrop-blur-[1px] ${className}`}
    />
  );
}

function Poster({ event, priority }) {
  return (
    <figure className="relative mx-auto w-full max-w-[520px] lg:sticky lg:top-[calc(var(--header-h)+28px)]">
      <Tape className="-top-3 left-8 -rotate-6" />
      <Tape className="-top-3 right-8 rotate-[5deg]" />
      <div className="rotate-[-0.6deg] border border-ink/15 bg-white p-2 shadow-[0_18px_40px_-22px_rgb(17_17_17/0.55)] transition-transform duration-500 ease-[var(--ease-out-expo)] hover:rotate-0">
        <Image
          src={event.poster.src}
          width={event.poster.width}
          height={event.poster.height}
          alt={`${event.name}: ${event.kind} poster for NEXAURA 2026`}
          sizes="(min-width: 1024px) 520px, 92vw"
          className="h-auto w-full"
          priority={priority}
        />
      </div>
    </figure>
  );
}

function Stamp({ icon: Icon, children }) {
  return (
    <li className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-4 py-2 font-cond text-[15px] font-bold uppercase tracking-[0.1em] text-ink">
      {Icon && <Icon className="h-4 w-4 shrink-0" />}
      {children}
    </li>
  );
}

function EventEntry({ event, index }) {
  const closesOn = event.timeline?.find((t) => t.label === "Registration closes")?.date ?? nexaura.date;
  return (
    <article id={event.id} className="border-t-2 border-ink py-16 lg:py-24" aria-labelledby={`${event.id}-title`}>
      <div className="grid items-start gap-x-14 gap-y-12 lg:grid-cols-12">
        <div className={`lg:col-span-5 lg:self-stretch ${index % 2 === 1 ? "lg:order-2" : ""}`}>
          <Poster event={event} priority={index === 0} />
        </div>

        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
            <h3 id={`${event.id}-title`} className="display text-[clamp(2.8rem,6vw,5.4rem)]">
              {event.name}
            </h3>
            <p className="font-hand text-[1.6rem] font-bold leading-none text-marker-deep">({event.kind})</p>
          </div>
          <p className="mt-6 font-display text-[clamp(1.3rem,2.1vw,1.7rem)] font-extrabold leading-snug tracking-tight">
            {event.hook}
          </p>
          <p className="mt-3 max-w-[46ch] text-[1.08rem] leading-relaxed text-ink-2">{event.summary}</p>

          <ul className="mt-8 flex flex-wrap gap-2.5" aria-label="Event details">
            <Stamp icon={Calendar}>Sat, 31 Oct</Stamp>
            <Stamp icon={Pin}>NLHC-1/2</Stamp>
            {event.facts.map((f) => (
              <Stamp key={f.label} icon={FACT_ICONS[f.label]}>
                {f.value}
              </Stamp>
            ))}
          </ul>

          {event.timeline && (
            <div className="mt-10">
              <h4 className="font-display text-lg font-extrabold tracking-tight">Road to the final</h4>
              <div className="mt-6">
                <CaseTimeline steps={event.timeline} />
              </div>
              <p className="mt-6 font-hand text-[1.2rem] text-marker-deep">{event.note}</p>
            </div>
          )}

          <div className="mt-10">
            <EventRegister event={event} closesOn={closesOn} />
          </div>

          <p className="mt-8 font-hand text-[1.35rem] leading-snug text-marker-deep">{event.chant}</p>
        </div>
      </div>
    </article>
  );
}

export default function Events() {
  return (
    <section id="events" className="paper relative border-b-2 border-ink">
      <div className="mx-auto max-w-[1320px] px-4 pt-24 sm:px-6 lg:px-10 lg:pt-32">
        <div className="grid items-end gap-10 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="display text-[clamp(2.8rem,6.4vw,6rem)]">
              Events are live.
              <span className="block text-ink-3">Register now.</span>
            </h2>
            <p className="mt-7 font-hand text-[1.5rem] leading-snug text-ink-2">
              NEXAURA {nexaura.year} · {nexaura.edition}. Three events, one day, register right here.
            </p>
          </div>
          <div className="lg:col-span-4">
            <EventCountdown />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        {events.map((e, i) => (
          <EventEntry key={e.id} event={e} index={i} />
        ))}
      </div>
    </section>
  );
}
