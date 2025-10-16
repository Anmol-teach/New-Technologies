import TopicDetail from '../TopicDetail';
import { Radio } from 'lucide-react';

export default function TopicDetailExample() {
  return (
    <TopicDetail
      icon={Radio}
      title="6G Networks"
      subtitle="Future of Internet"
      overview="The sixth generation of wireless technology promises to revolutionize connectivity with unprecedented speeds, near-zero latency, and the ability to support billions of connected devices simultaneously."
      sections={[
        {
          title: "Revolutionary Speed",
          content: "6G networks are expected to deliver speeds up to 100 times faster than 5G, enabling instant downloads and seamless streaming of immersive content."
        },
        {
          title: "Global Connectivity",
          content: "With satellite integration and advanced coverage, 6G aims to provide universal internet access, even in the most remote locations on Earth."
        }
      ]}
      features={[
        { title: "Terabit Speeds", description: "Download entire movies in milliseconds" },
        { title: "AI Integration", description: "Built-in artificial intelligence capabilities" },
        { title: "Holographic Calls", description: "Real-time 3D communication experiences" }
      ]}
      gradientFrom="from-primary"
      gradientTo="to-chart-2"
      onBack={() => console.log('Back clicked')}
    />
  );
}
