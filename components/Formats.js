import { formats } from "@/lib/content";
import Glyph from "./Glyphs";
import { ArrowRight } from "./Icons";
import { Highlight } from "./Marks";

export default function Formats() {
  return (
    <section id="what-we-do" className="paper relative border-b-2 border-ink">
      <div className="mx-auto max-w-[1320px] px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
        <h2 className="display max-w-[16ch] text-[clamp(2.6rem,5.6vw,5.2rem)]">
          From ideas to <Highlight>execution.</Highlight>
        </h2>

        <ul className="mt-16 grid border-t-2 border-ink md:grid-cols-2 md:gap-x-12" data-ink>
          {formats.map((f) => (
            <li key={f.id} className="group border-b border-rule transition-colors duration-300 hover:bg-paper-2/70">
              <div className="flex items-center gap-6 py-8 md:py-10 lg:px-3">
                <Glyph
                  name={f.id}
                  className="h-14 w-14 shrink-0 text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-6 group-hover:scale-110 md:h-16 md:w-16"
                />
                <div>
                  <h3 className="font-display text-[clamp(1.5rem,2.3vw,2.1rem)] font-black leading-[1.04] tracking-[-0.03em]">
                    {f.name}
                  </h3>
                  <p className="mt-2 font-hand text-[1.25rem] leading-snug text-marker-deep">{f.line}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <a
          href="#events"
          className="group mt-12 inline-block font-display text-xl font-extrabold tracking-tight text-ink no-underline"
        >
          <span className="mark-hover">See them live at NEXAURA 2026</span>{" "}
          <ArrowRight className="inline h-5 w-5 align-[-0.2em] transition-transform duration-200 group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
}
