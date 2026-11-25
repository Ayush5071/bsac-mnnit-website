import RoadmapPage from "@/components/roadmaps/RoadmapPage";
import { countGroups, countItems, getRoadmap } from "@/lib/roadmaps";

const roadmap = getRoadmap("pixel-champ");

export const metadata = {
  title: "Pixel Champ Interview Question Bank · BSAC Roadmaps",
  description: roadmap.summary,
};

export default function Page() {
  const items = roadmap.data.sections.flatMap((s) => s.groups.flatMap((g) => g.items));
  const stats = [
    { label: "Questions", value: countItems(roadmap.data) },
    { label: "Technical domains", value: countGroups(roadmap.data) },
    { label: "High priority", value: items.filter((i) => i.pr === 3).length },
    { label: "Major parts", value: roadmap.data.sections.length },
  ];
  return <RoadmapPage roadmap={roadmap} stats={stats} />;
}
