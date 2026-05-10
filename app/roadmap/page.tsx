import PageHeader from "@/components/PageHeader";
import Roadmap from "@/components/landing/Roadmap";
import Modules from "@/components/landing/Modules";

export const metadata = {
  title: "English Roadmap — FluentAI",
  description: "Beginner to Professional learning path with daily tasks and weekly goals.",
};

export default function RoadmapPage() {
  return (
    <>
      <PageHeader
        eyebrow="Roadmap"
        title="A 5-level path to confident English"
        sub="Each level builds vocabulary, grammar, speaking, listening, writing, and pronunciation step by step."
      />
      <Roadmap />
      <Modules />
    </>
  );
}
