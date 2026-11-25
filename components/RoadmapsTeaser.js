import Link from "next/link";
import { roadmapCards } from "@/lib/roadmaps";
import { ArrowRight } from "./Icons";
import { Underlined } from "./Marks";
import HubCards from "./roadmaps/HubCards";

export default function RoadmapsTeaser() {
  const cards = roadmapCards();
  return (
    <section id="roadmaps" className="paper relative border-b-2 border-ink">
      <div className="mx-auto max-w-[1320px] px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
        <div className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-12">
          <h2 className="display text-[clamp(2.6rem,5.6vw,5.2rem)] lg:col-span-8">
            Roadmaps to learn it <Underlined>in order.</Underlined>
          </h2>
          <p className="max-w-[40ch] font-hand text-[1.4rem] leading-snug text-marker-deep lg:col-span-4 lg:justify-self-end">
            tick things off as you go. your progress saves in your browser
          </p>
        </div>

        <div className="mt-14">
          <HubCards cards={cards} compact />
        </div>

        <Link
          href="/roadmaps"
          className="group mt-12 inline-block font-display text-xl font-extrabold tracking-tight text-ink no-underline"
        >
          <span className="mark-hover">See all roadmaps</span>{" "}
          <ArrowRight className="inline h-5 w-5 align-[-0.2em] transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
