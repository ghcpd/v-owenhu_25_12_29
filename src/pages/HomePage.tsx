import React, { useMemo } from 'react';
import Hero from '../components/Hero';
import DestinationList from '../components/DestinationList';
import CategoryPill from '../components/CategoryPill';
import ReviewItem from '../components/ReviewItem';
import { mockDestinations, mockReviews } from '../data/mockDestinations';
import { Category } from '../types';

const HomePage: React.FC = () => {
  const popularDestinations = useMemo(() => {
    return mockDestinations
      .sort((a, b) => b.reviewCount - a.reviewCount)
      .slice(0, 6);
  }, []);

  const recentlyReviewed = useMemo(() => {
    const sortedReviews = [...mockReviews]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 6);
    
    return sortedReviews;
  }, []);

  const categories = Object.values(Category);

  return (
    <main role="main">
      <Hero />

      <div className="container mx-auto px-4 py-12 space-y-16">
        <section>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Popular Destinations</h2>
          <DestinationList destinations={popularDestinations} columns={3} />
        </section>

        <section>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Browse by Category</h2>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <CategoryPill key={category} category={category} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Recently Reviewed</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentlyReviewed.map((review) => {
              const destination = mockDestinations.find(d => d.id === review.destinationId);
              return (
                <div key={review.id}>
                  {destination && (
                    <div className="mb-2">
                      <a
                        href={`/destination/${destination.id}`}
                        className="text-sm font-medium text-primary-600 hover:text-primary-700"
                      >
                        {destination.name}, {destination.location}
                      </a>
                    </div>
                  )}
                  <ReviewItem review={review} />
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
};

export default HomePage;
