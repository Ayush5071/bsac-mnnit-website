import RoadmapPage from "@/components/roadmaps/RoadmapPage";
import { countGroups, getRoadmap } from "@/lib/roadmaps";

const roadmap = getRoadmap("coalesce");

export const metadata = {
  title: "COALESCE: The Ultimate SQL Guide · BSAC Roadmaps",
  description: roadmap.summary,
};

export default function Page() {
  const items = roadmap.data.sections.flatMap((s) => s.groups.flatMap((g) => g.items));
  const stats = [
    { label: "Chapters", value: roadmap.data.sections.length },
    { label: "Sections", value: countGroups(roadmap.data) },
    { label: "Practice questions", value: items.filter((i) => i.kind === "q").length },
    { label: "Pages", value: 132 },
  ];
  return <RoadmapPage roadmap={roadmap} stats={stats} />;
}
