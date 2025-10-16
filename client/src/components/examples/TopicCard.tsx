import TopicCard from '../TopicCard';
import { Radio } from 'lucide-react';

export default function TopicCardExample() {
  return (
    <div className="p-8 max-w-md">
      <TopicCard
        icon={Radio}
        title="6G Networks"
        subtitle="Future of Internet"
        description="Experience unprecedented speeds and ultra-low latency with the next generation of wireless technology."
        gradientFrom="from-primary"
        gradientTo="to-chart-2"
        onClick={() => console.log('6G clicked')}
      />
    </div>
  );
}
