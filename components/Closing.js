import Image from "next/image";
import { club, nav } from "@/lib/content";
import { ArrowUpRight, Instagram, LinkedIn, Tree } from "./Icons";
import { Circled } from "./Marks";

const WORDS = ["Learn.", "Challenge.", "Collaborate.", "Build.", "Lead."];

const SOCIALS = [
  { href: club.socials.instagram, label: "Instagram", handle: "@bsac.mnnit", icon: Instagram },
  { href: club.socials.linkedin, label: "LinkedIn", handle: "BSAC MNNIT", icon: LinkedIn },
  { href: club.socials.linktree, label: "All links", handle: "linktr.ee/bsaclub.mnnit", icon: Tree },
];

export default function Closing() {
  return (
    <footer className="paper relative" id="connect">
      <div className="mx-auto max-w-[1320px] px-4 pb-10 pt-24 sm:px-6 lg:px-10 lg:pt-32">
        <p className="display text-[clamp(2.6rem,8vw,6rem)]">
          {WORDS.map((w, i) => (
            <span key={w} className={i % 2 ? "text-ink-3" : ""}>
              {w}{" "}
            </span>
          ))}
        </p>
        <p className="display mt-6 text-[clamp(2.6rem,8vw,6rem)]">
          This is <Circled>BSAC.</Circled>
        </p>

        <div className="mt-20 grid gap-12 border-t-2 border-ink pt-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image src="/brand/logo-ink.png" alt="BSA. Business Strategy and Analytics Club, MNNIT" width={471} height={254} className="h-20 w-auto" />
            <p className="mt-6 max-w-[36ch] text-[0.98rem] leading-relaxed text-ink-2">
              A student-driven initiative under the {club.school}, Motilal Nehru National Institute
              of Technology Allahabad, Prayagraj.
            </p>
          </div>

          <ul className="grid gap-0 lg:col-span-5">
            {SOCIALS.map(({ href, label, handle, icon: Icon }) => (
              <li key={label} className="border-b border-rule first:border-t">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-4 text-ink no-underline"
                >
                  <Icon className="h-6 w-6 shrink-0" />
                  <span className="flex-1">
                    <span className="block font-display text-lg font-extrabold tracking-tight">{label}</span>
                    <span className="block text-sm text-ink-2">{handle}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-ink-3 transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>

          <nav aria-label="Footer" className="lg:col-span-3">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 font-cond text-[15px] font-semibold uppercase tracking-[0.14em] lg:grid-cols-1">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="mark-hover text-ink no-underline">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-6 text-sm text-ink-3">
          <p>© {"2026"} Business Strategy and Analytics Club, MNNIT Allahabad</p>
          <a
            href="https://www.linkedin.com/in/ayushtiwarimnnit/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-hand text-lg text-ink-2 no-underline"
            data-ink
          >
            Created with
            <svg viewBox="0 0 32 28" className="h-5 w-6 overflow-visible transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:scale-125" role="img" aria-label="love">
              <path
                d="M16 26C9 20 3 15 3 9c0-4 3-6.5 6.5-6.5 3 0 5 1.8 6.5 4.5 1.5-2.7 3.5-4.5 6.5-4.5C26 2.5 29 5 29 9c0 6-6 11-13 17Z"
                pathLength="1"
                className="pen"
                fill="var(--color-marker)"
                fillOpacity="0.9"
                stroke="var(--color-marker-deep)"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
            by <span className="mark-hover font-bold text-ink">Ayush Tiwari</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
