import { useMemo, useState } from 'react';
import { Category, Destination, Review } from '../types';
import { destinations, reviews } from '../data/mockDestinations';
import { CategoryPill } from '../components/CategoryPill';
import { DestinationList } from '../components/DestinationList';
import { Hero } from '../components/Hero';
import { ReviewItem } from '../components/ReviewItem';

const POPULAR_COUNT = 8;

const uniqueCategories = Array.from(new Set(destinations.flatMap((d) => d.category)));

const HomePage = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category | string>('All');

  const filteredDestinations: Destination[] = useMemo(() => {
    if (selectedCategory === 'All') return destinations.slice(0, POPULAR_COUNT);
    return destinations.filter((d) => d.category.includes(selectedCategory as Category)).slice(0, POPULAR_COUNT);
  }, [selectedCategory]);

  const recentReviews: Review[] = useMemo(() => reviews.slice(0, 6), []);

  return (
    <div className="space-y-10">
      <Hero />

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="section-heading">Popular destinations</h2>
            <p className="section-subtitle">Handpicked, low-impact escapes loved by the community.</p>
          </div>
        </div>
        <DestinationList destinations={filteredDestinations} />
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h2 className="section-heading">Categories</h2>
            <p className="section-subtitle">Find beaches, mountain treks, cultural slow cities, and more.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <CategoryPill category="All" selected={selectedCategory === 'All'} onSelect={setSelectedCategory} />
            {uniqueCategories.map((cat) => (
              <CategoryPill key={cat} category={cat} selected={selectedCategory === cat} onSelect={setSelectedCategory} />
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="section-heading">Recently reviewed</h2>
            <p className="section-subtitle">Latest field notes from mindful travelers.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {recentReviews.map((review) => (
            <ReviewItem key={review.id} review={review} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
