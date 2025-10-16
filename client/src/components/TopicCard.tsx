import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, LucideIcon } from "lucide-react";

interface TopicCardProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  description: string;
  gradientFrom: string;
  gradientTo: string;
  onClick: () => void;
}

export default function TopicCard({
  icon: Icon,
  title,
  subtitle,
  description,
  gradientFrom,
  gradientTo,
  onClick,
}: TopicCardProps) {
  return (
    <Card 
      className="group relative overflow-hidden border-card-border hover-elevate active-elevate-2 transition-all duration-300 cursor-pointer"
      onClick={onClick}
      data-testid={`card-topic-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${gradientFrom} ${gradientTo} opacity-5 group-hover:opacity-10 transition-opacity`} />
      
      <div className="relative p-8">
        <div className="mb-6">
          <div className={`inline-flex p-4 rounded-lg bg-gradient-to-br ${gradientFrom} ${gradientTo} opacity-20`}>
            <Icon className="h-8 w-8 text-foreground" strokeWidth={2.5} />
          </div>
        </div>
        
        <h3 className="text-2xl font-bold font-display mb-2 text-foreground">
          {title}
        </h3>
        
        <p className="text-sm text-primary font-medium mb-4">
          {subtitle}
        </p>
        
        <p className="text-foreground/70 leading-relaxed mb-6">
          {description}
        </p>
        
        <Button 
          variant="ghost" 
          className="group/btn p-0 h-auto font-semibold text-primary hover:bg-transparent"
          data-testid={`button-learn-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          Learn More
          <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" strokeWidth={2} />
        </Button>
      </div>
    </Card>
  );
}
