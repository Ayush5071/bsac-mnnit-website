import Closing from "@/components/Closing";
import Header from "@/components/Header";
import InkObserver from "@/components/InkObserver";
import { ArrowUpRight } from "@/components/Icons";
import { Circled, Tick } from "@/components/Marks";
import HubCards from "@/components/roadmaps/HubCards";
import { DRIVE_FOLDER, roadmapCards } from "@/lib/roadmaps";

export const metadata = {
  title: "Roadmaps · BSAC, MNNIT Allahabad",
  description:
    "The BSAC roadmaps: The Data Playbook, the Pixel Champ interview question bank, ROW and ORDER SQL practice, and the COALESCE SQL guide. Track your progress as you go.",
};

const HOW = [
  ["Pick a roadmap", "Four guides, from placement tracks to SQL drills."],
  ["Tick it off", "Mark topics, questions and problems done as you finish them."],
  ["Save for later", "Star anything you want to come back to."],
  ["Pick up where you left off", "Progress stays in your browser. No sign-up needed."],
];

export default function RoadmapsHub() {
  const cards = roadmapCards();
  const total = cards.reduce((n, c) => n + c.total, 0);
  return (
    <>
      <a
        href="#roadmaps"
        className="sr-only z-[60] rounded bg-ink px-4 py-2 text-chalk focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to the roadmaps
      </a>
      <Header />
      <main>
        <section className="paper relative border-b-2 border-ink pt-[var(--header-h)]">
          <div className="mx-auto max-w-[1320px] px-4 pb-16 pt-10 sm:px-6 lg:px-10 lg:pb-20 lg:pt-14">
            <p className="lift-now font-cond text-[15px] font-bold uppercase tracking-[0.2em] text-marker-deep" style={{ "--d": "0ms" }}>
              BSAC · The Ultimate Guide
            </p>
            <h1 className="display lift-now mt-4 max-w-[14ch] text-[clamp(3rem,8vw,6.8rem)]" style={{ "--d": "100ms" }}>
              Learn it in <Circled now delay={900}>order.</Circled>
            </h1>
            <p className="lift-now mt-7 max-w-[56ch] text-[clamp(1.05rem,1.35vw,1.2rem)] leading-relaxed text-ink-2" style={{ "--d": "240ms" }}>
              Four roadmaps put together by the club, rebuilt as pages you can work through:{" "}
              <strong className="tnum font-bold text-ink">{total.toLocaleString("en-IN")}</strong> topics, questions and problems, each with
              its resource, answer or solution one click away.
            </p>

            <ol className="mt-14 grid gap-x-8 border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-4" data-ink>
              {HOW.map(([title, line], i) => (
                <li key={title} className="flex gap-3 border-b border-rule py-5">
                  <Tick delay={200 + i * 160} className="mt-1 h-5 w-6 shrink-0" />
                  <span>
                    <span className="block font-display text-[1.15rem] font-extrabold tracking-tight">{title}</span>
                    <span className="mt-1 block text-[0.95rem] leading-snug text-ink-2">{line}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="roadmaps" className="paper border-b-2 border-ink">
          <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
            <HubCards cards={cards} />
            <a
              href={DRIVE_FOLDER}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-ink no-underline"
            >
              <span className="mark-hover">Prefer the PDFs? Open the Drive folder</span>
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </section>
      </main>
      <Closing />
      <InkObserver />
    </>
  );
}
