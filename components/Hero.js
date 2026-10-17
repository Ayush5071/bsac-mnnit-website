import IssueTree from "./IssueTree";
import LiveCta from "./LiveCta";
import LiveStrip from "./LiveStrip";
import { ArrowDown } from "./Icons";
import { Circled } from "./Marks";

export default function Hero() {
  return (
    <section id="top" className="paper relative pt-[var(--header-h)]">
      <div className="mx-auto grid max-w-[1320px] items-center gap-x-10 gap-y-12 px-4 pb-14 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-12 lg:px-10 lg:pb-16 lg:pt-12">
        <div className="lg:col-span-7">
          <h1 className="display text-[clamp(2.9rem,6.3vw,5.9rem)]">
            <span className="lift-now block" style={{ "--d": "80ms" }}>
              Think strategically.
            </span>
            <span className="lift-now block" style={{ "--d": "220ms" }}>
              Analyze deeply.
            </span>
            <span className="lift-now block" style={{ "--d": "360ms" }}>
              Build <Circled now delay={1100}>practically.</Circled>
            </span>
          </h1>

          <p className="lift-now mt-9 max-w-[54ch] text-[clamp(1.05rem,1.35vw,1.2rem)] leading-relaxed text-ink-2" style={{ "--d": "520ms" }}>
            The <strong className="font-bold text-ink">Business Strategy and Analytics Club</strong> of
            the School of Management Studies, MNNIT Allahabad.
          </p>

          <div className="lift-now mt-9 flex flex-wrap items-center gap-3" style={{ "--d": "660ms" }}>
            <a
              href="#about"
              className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 font-cond text-base font-bold uppercase tracking-[0.12em] text-chalk no-underline transition-[background-color,transform] duration-200 hover:bg-ink-2 active:scale-[0.98]"
            >
              What is BSAC
              <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
            <LiveCta
              className="inline-flex items-center gap-2.5 rounded-full border-2 border-ink px-6 py-3 font-cond text-base font-bold uppercase tracking-[0.12em] text-ink no-underline transition-colors duration-200 hover:bg-marker"
              dotClassName="bg-marker"
              live="Events are live · Register"
              over="Follow BSAC for what's next"
            />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] lg:col-span-5">
          <IssueTree className="hidden h-auto w-full sm:block" />
          <IssueTree variant="compact" className="mx-auto h-auto w-full max-w-[400px] sm:hidden" />
        </div>
      </div>

      <LiveStrip />
    </section>
  );
}
