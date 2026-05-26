import Link from 'next/link';
import Hero from './(Sections)/hero/page.jsx';
import Story from '@/components/Story.jsx';
import FeaturedJerseys from '@/components/FeaturedJerseys.jsx';
import CustomerReviews from '@/components/CustomerReviews.jsx';

export default function HomePage() {
  return (
    <div>
      <Hero />
      {/* football score */}
      <Story />
      <FeaturedJerseys />
      <CustomerReviews />
    </div>
  );
}