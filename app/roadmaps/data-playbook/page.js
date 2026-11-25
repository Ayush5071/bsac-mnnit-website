import PlaybookCompare from "@/components/roadmaps/PlaybookCompare";
import RoadmapPage from "@/components/roadmaps/RoadmapPage";
import { countItems, getRoadmap } from "@/lib/roadmaps";

const roadmap = getRoadmap("data-playbook");

export const metadata = {
  title: "The Data Playbook · BSAC Roadmaps",
  description: roadmap.summary,
};

export default function Page() {
  const items = roadmap.data.sections.flatMap((s) => s.groups.flatMap((g) => g.items));
  const stats = [
    { label: "Topics", value: countItems(roadmap.data) },
    { label: "Tracks", value: roadmap.data.sections.length - 1 },
    { label: "Must learn", value: items.filter((i) => i.pr === "must").length },
    { label: "Linked resources", value: items.reduce((n, i) => n + i.links.length, 0) },
  ];
  return <RoadmapPage roadmap={roadmap} stats={stats} intro={<PlaybookCompare compare={roadmap.data.compare} />} />;
}
