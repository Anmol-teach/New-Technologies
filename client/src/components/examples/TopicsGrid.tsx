import TopicsGrid from '../TopicsGrid';

export default function TopicsGridExample() {
  return (
    <TopicsGrid onTopicSelect={(id) => console.log('Selected topic:', id)} />
  );
}
