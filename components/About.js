import { rooms } from "@/lib/content";
import { SketchArrow, Tick, Underlined } from "./Marks";

export default function About() {
  return (
    <section id="about" className="paper relative border-b-2 border-ink">
      <div className="mx-auto grid max-w-[1320px] items-center gap-x-12 gap-y-14 px-4 py-24 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-32">
        <div className="lg:col-span-6">
          <h2 className="display text-[clamp(2.6rem,5.4vw,5rem)]">
            The best learning happens when knowledge is <Underlined>put into practice.</Underlined>
          </h2>
          <div className="mt-10 flex items-start gap-3" data-ink>
            <p className="max-w-[30ch] -rotate-2 font-hand text-[1.4rem] leading-snug text-ink-2">
              strategy, consulting, analytics, AI/ML &amp; innovation, learned by doing
            </p>
            <SketchArrow delay={300} className="mt-2 hidden h-12 w-20 shrink-0 lg:block" />
          </div>
        </div>

        <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-6" data-ink>
          {rooms.map((r, i) => (
            <li key={r} className="flex items-center gap-4 border-b border-rule py-5 first:border-t-2 first:border-t-ink sm:[&:nth-child(2)]:border-t-2 sm:[&:nth-child(2)]:border-t-ink">
              <Tick delay={200 + i * 140} className="h-6 w-7 shrink-0" />
              <span className="font-display text-[1.35rem] font-extrabold tracking-[-0.02em] text-ink">{r}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
