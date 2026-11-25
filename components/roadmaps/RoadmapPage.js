import Closing from "../Closing";
import Header from "../Header";
import InkObserver from "../InkObserver";
import RoadmapHero from "./RoadmapHero";
import RoadmapView from "./RoadmapView";

/** Shared shell for every roadmap route: site header, hero, the interactive roadmap, footer. */
export default function RoadmapPage({ roadmap, stats, intro }) {
  return (
    <>
      <a
        href="#start"
        className="sr-only z-[60] rounded bg-ink px-4 py-2 text-chalk focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to the roadmap
      </a>
      <Header />
      <main>
        <RoadmapHero roadmap={roadmap} stats={stats}>
          {intro}
        </RoadmapHero>
        <div className="paper border-b-2 border-ink">
          <RoadmapView
            slug={roadmap.slug}
            name={roadmap.name}
            kind={roadmap.kind}
            data={roadmap.data}
            reader={roadmap.reader}
          />
        </div>
      </main>
      <Closing />
      <InkObserver />
    </>
  );
}
