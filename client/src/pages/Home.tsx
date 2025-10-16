import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import TopicsGrid from "@/components/TopicsGrid";
import TopicDetail from "@/components/TopicDetail";
import { topicsData } from "@/lib/topicData";

type View = "hero" | "grid" | "detail";

export default function Home() {
  const [view, setView] = useState<View>("hero");
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const handleExplore = () => {
    setView("grid");
  };

  const handleTopicSelect = (topicId: string) => {
    setSelectedTopic(topicId);
    setView("detail");
  };

  const handleBack = () => {
    setView("grid");
    setSelectedTopic(null);
  };

  return (
    <div className="min-h-screen">
      {view === "hero" && <HeroSection onExplore={handleExplore} />}
      
      {view === "grid" && <TopicsGrid onTopicSelect={handleTopicSelect} />}
      
      {view === "detail" && selectedTopic && (
        <TopicDetail
          {...topicsData[selectedTopic]}
          onBack={handleBack}
        />
      )}
    </div>
  );
}
