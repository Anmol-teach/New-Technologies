import { ArrowLeft, LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TopicSection {
  title: string;
  content: string;
}

interface TopicFeature {
  title: string;
  description: string;
}

interface TopicDetailProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  overview: string;
  sections: TopicSection[];
  features: TopicFeature[];
  gradientFrom: string;
  gradientTo: string;
  onBack: () => void;
}

export default function TopicDetail({
  icon: Icon,
  title,
  subtitle,
  overview,
  sections,
  features,
  gradientFrom,
  gradientTo,
  onBack,
}: TopicDetailProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className={`relative bg-gradient-to-br ${gradientFrom} ${gradientTo} bg-opacity-10 border-b`}>
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-5xl mx-auto px-6 py-12">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-8 group"
            data-testid="button-back"
          >
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" strokeWidth={2} />
            Back to Topics
          </Button>
          
          <div className="flex items-start gap-6 mb-6">
            <div className={`p-4 rounded-xl bg-gradient-to-br ${gradientFrom} ${gradientTo} opacity-30`}>
              <Icon className="h-12 w-12 text-foreground" strokeWidth={2.5} />
            </div>
            
            <div>
              <h1 className="text-4xl md:text-5xl font-bold font-display mb-2 text-foreground">
                {title}
              </h1>
              <p className="text-lg text-primary font-medium">
                {subtitle}
              </p>
            </div>
          </div>
          
          <p className="text-lg text-foreground/80 leading-relaxed max-w-3xl">
            {overview}
          </p>
        </div>
      </div>
      
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="p-6">
              <h3 className="font-semibold text-lg mb-2 text-foreground">
                {feature.title}
              </h3>
              <p className="text-foreground/70 text-sm leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
        
        <div className="space-y-12">
          {sections.map((section, index) => (
            <div key={index}>
              <h2 className="text-3xl font-bold font-display mb-4 text-foreground">
                {section.title}
              </h2>
              <p className="text-foreground/75 leading-relaxed text-lg">
                {section.content}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 p-8 bg-gradient-to-br from-primary/5 to-chart-2/5 rounded-lg border">
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="secondary">Future Impact</Badge>
          </div>
          <h3 className="text-2xl font-bold font-display mb-4 text-foreground">
            Shaping Tomorrow's World
          </h3>
          <p className="text-foreground/75 leading-relaxed">
            This technology represents a fundamental shift in how we interact with the world around us, promising to unlock new possibilities and solve challenges we face today.
          </p>
        </div>
      </div>
    </div>
  );
}
