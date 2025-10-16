import { Radio, Atom, Brain } from "lucide-react";
import TopicCard from "./TopicCard";

interface TopicsGridProps {
  onTopicSelect: (topicId: string) => void;
}

export default function TopicsGrid({ onTopicSelect }: TopicsGridProps) {
  const topics = [
    {
      id: "6g",
      icon: Radio,
      title: "6G Networks",
      subtitle: "Future of Internet",
      description: "Experience unprecedented speeds and ultra-low latency with the next generation of wireless technology.",
      gradientFrom: "from-primary",
      gradientTo: "to-chart-2",
    },
    {
      id: "quantum",
      icon: Atom,
      title: "Quantum Computing",
      subtitle: "Computing Revolution",
      description: "Harness the power of quantum mechanics to solve complex problems beyond classical computers.",
      gradientFrom: "from-chart-2",
      gradientTo: "to-primary",
    },
    {
      id: "neural",
      icon: Brain,
      title: "Neural Interfaces",
      subtitle: "Brain-Computer Interface",
      description: "Connect minds directly to machines, enabling seamless control through thought alone.",
      gradientFrom: "from-primary",
      gradientTo: "to-chart-3",
    },
  ];

  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4 text-foreground">
            Choose Your Technology
          </h2>
          <p className="text-foreground/75 text-lg max-w-2xl mx-auto">
            Select a topic to dive deep into the innovations that will define our future
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {topics.map((topic) => (
            <TopicCard
              key={topic.id}
              icon={topic.icon}
              title={topic.title}
              subtitle={topic.subtitle}
              description={topic.description}
              gradientFrom={topic.gradientFrom}
              gradientTo={topic.gradientTo}
              onClick={() => onTopicSelect(topic.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
