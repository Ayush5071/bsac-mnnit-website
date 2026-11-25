import { team, webTeam } from "@/lib/content";
import { ArrowUpRight, LinkedIn } from "./Icons";

// Each monogram gets its own hand-drawn ring, varied by index so no two match.
const RINGS = [
  "M52 8C30 4 8 18 7 38c-1 20 18 34 38 33 22-1 31-16 31-33C76 18 60 6 40 8",
  "M14 22C24 6 52 2 66 18c13 15 8 42-14 50-22 9-44-2-46-24C5 30 14 16 30 10",
  "M40 6C18 6 6 24 8 42c2 18 20 30 38 28 20-2 30-18 28-36C72 16 56 4 34 8",
  "M62 14C48 2 20 4 10 24 0 44 14 68 38 70c24 2 38-14 36-34-1-14-10-24-22-28",
  "M22 12C38 2 66 8 72 30c6 22-8 40-30 41C20 72 6 56 8 38 9 26 16 16 30 10",
  "M48 6C24 4 6 20 8 40c2 18 18 32 38 30 18-2 30-16 30-34C76 18 62 8 42 8",
  "M12 30C14 12 36 2 56 10c18 8 22 30 12 46-10 16-34 18-48 6C6 54 6 40 14 28",
];

function initials(name) {
  const parts = name.split(" ");
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function Member({ m, i }) {
  return (
    <li className="border-b border-rule">
      <a
        href={m.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-5 py-5 text-ink no-underline transition-colors duration-200 hover:bg-paper-2/70 sm:px-2"
      >
        <span className="relative flex h-16 w-16 shrink-0 items-center justify-center">
          <svg viewBox="0 0 80 80" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
            <path
              d={RINGS[i % RINGS.length]}
              pathLength="1"
              className="pen"
              style={{ "--d": `${120 + i * 110}ms` }}
              fill="none"
              stroke="var(--color-marker)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-display text-xl font-black tracking-[-0.04em]">{initials(m.name)}</span>
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-[clamp(1.35rem,2.2vw,1.8rem)] font-extrabold leading-tight tracking-[-0.025em]">
            {m.name}
          </span>
          <span className="mt-1 inline-flex items-center gap-1.5 font-cond text-sm font-bold uppercase tracking-[0.14em] text-ink-2 transition-colors group-hover:text-ink">
            <LinkedIn className="h-4 w-4" />
            LinkedIn
            <span className="sr-only">profile of {m.name} (opens in a new tab)</span>
          </span>
        </span>
        <ArrowUpRight className="h-6 w-6 shrink-0 text-ink-3 transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
      </a>
    </li>
  );
}

export default function Team() {
  return (
    <section id="team" className="paper relative border-b-2 border-ink">
      <div className="mx-auto max-w-[1320px] px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-12">
            <h2 className="display text-[clamp(2.4rem,5vw,4.6rem)]">The people behind BSAC</h2>
            <p className="mt-5 font-hand text-[1.5rem] leading-snug text-marker-deep">
              Built by students. Driven by initiative. United by ambition.
            </p>
          </div>
        </div>

        <ul className="mt-16 grid border-t-2 border-ink md:grid-cols-2 md:gap-x-12" data-ink>
          {team.map((m, i) => (
            <Member key={m.name} m={m} i={i} />
          ))}
        </ul>

        <div id="web-team" className="mt-20 grid gap-x-12 gap-y-6 scroll-mt-[calc(var(--header-h)+24px)] md:grid-cols-12">
          <div className="md:col-span-5">
            <h3 className="display text-[clamp(2rem,3.6vw,3rem)]">Web Team</h3>
            <p className="mt-3 font-hand text-[1.3rem] leading-snug text-marker-deep">The people who build and run this website.</p>
          </div>
          <ul className="grid border-t-2 border-ink md:col-span-7" data-ink>
            {webTeam.map((m, i) => (
              <Member key={m.name} m={m} i={i + 3} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
