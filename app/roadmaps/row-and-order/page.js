import RoadmapPage from "@/components/roadmaps/RoadmapPage";
import SchemaReference from "@/components/roadmaps/SchemaReference";
import { getRoadmap } from "@/lib/roadmaps";

const roadmap = getRoadmap("row-and-order");

export const metadata = {
  title: "ROW and ORDER: The SQL Practice Book · BSAC Roadmaps",
  description: roadmap.summary,
};

export default function Page() {
  const [leetcode, ...parts] = roadmap.data.sections;
  const lc = leetcode.groups.flatMap((g) => g.items);
  const stats = [
    { label: "LeetCode questions", value: leetcode.groups.reduce((n, g) => n + g.items.length, 0) },
    { label: "Solved scenarios", value: parts.reduce((n, s) => n + s.groups.reduce((m, g) => m + g.items.length, 0), 0) },
    { label: "Thematic tracks", value: parts.reduce((n, s) => n + s.groups.length, 0) },
    { label: "Easy · Med · Hard", value: ["easy", "medium", "hard"].map((d) => lc.filter((i) => i.d === d).length).join("·") },
  ];
  return <RoadmapPage roadmap={roadmap} stats={stats} intro={<SchemaReference schema={roadmap.data.schema} />} />;
}
