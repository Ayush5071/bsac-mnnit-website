import About from "@/components/About";
import Bridge from "@/components/Bridge";
import Closing from "@/components/Closing";
import Events from "@/components/Events";
import FocusTicker from "@/components/FocusTicker";
import Formats from "@/components/Formats";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import InkObserver from "@/components/InkObserver";
import Pillars from "@/components/Pillars";
import RoadmapsTeaser from "@/components/RoadmapsTeaser";
import Team from "@/components/Team";
import Vision from "@/components/Vision";

export default function Home() {
  return (
    <>
      <a
        href="#about"
        className="sr-only z-[60] rounded bg-ink px-4 py-2 text-chalk focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <FocusTicker />
        <About />
        <Pillars />
        <Bridge />
        <Formats />
        <Events />
        <RoadmapsTeaser />
        <Vision />
        <Team />
      </main>
      <Closing />
      <InkObserver />
    </>
  );
}
