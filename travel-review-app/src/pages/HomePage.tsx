import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp } from 'lucide-react';
import {
  Hero,
  DestinationList,
  CategoryPill,
  ReviewItem,
} from '../components';
import {
  mockDestinations,
  getFeaturedDestinations,
  getRecentReviews,
  getDestinationById,
} from '../data/mockDestinations';
import { useProfile } from '../context/ProfileContext';
import { Category } from '../types';

const HomePage: React.FC = () => {
  const { isFavorite, addFavorite, removeFavorite } = useProfile();

  const featuredDestinations = useMemo(() => getFeaturedDestinations(), []);
  const popularDestinations = useMemo(
    () => mockDestinations.slice(0, 8),
    []
  );
  const recentReviews = useMemo(() => getRecentReviews(5), []);
  const allCategories = useMemo(() => Object.values(Category), []);

  const handleFavoriteToggle = (id: string) => {
    if (isFavorite(id)) {
      removeFavorite(id);
    } else {
      addFavorite(id);
    }
  };

  return (
    <main role="main" id="main-content">
      {/* Hero Section */}
      <Hero featuredDestinations={featuredDestinations} />

      {/* Categories Section */}
      <section
        className="bg-gray-50 py-12"
        aria-labelledby="categories-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2
              id="categories-heading"
              className="text-2xl font-display font-bold text-gray-900 sm:text-3xl"
            >
              Explore by Category
            </h2>
            <p className="mt-2 text-gray-600">
              Find your perfect destination based on your travel style
            </p>
          </div>
          <div
            className="mt-8 flex flex-wrap justify-center gap-3"
            role="list"
            aria-label="Categories"
          >
            {allCategories.map((category) => (
              <Link
                key={category}
                to={`/category/${category.toLowerCase()}`}
                className="focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded-full"
                role="listitem"
              >
                <CategoryPill category={category} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations Section */}
      <section
        className="py-16"
        aria-labelledby="popular-destinations-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-primary-600">
                <TrendingUp className="h-5 w-5" aria-hidden="true" />
                <span className="text-sm font-medium uppercase tracking-wider">
                  Trending Now
                </span>
              </div>
              <h2
                id="popular-destinations-heading"
                className="mt-2 text-2xl font-display font-bold text-gray-900 sm:text-3xl"
              >
                Popular Destinations
              </h2>
            </div>
            <Link
              to="/search"
              className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded-md px-2 py-1"
            >
              View all
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8">
            <DestinationList
              destinations={popularDestinations}
              onFavoriteToggle={handleFavoriteToggle}
              isFavorite={isFavorite}
              columns={4}
            />
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link
              to="/search"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded-md px-4 py-2"
            >
              View all destinations
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Recently Reviewed Section */}
      <section
        className="bg-gray-50 py-16"
        aria-labelledby="recent-reviews-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Section Header */}
            <div className="lg:col-span-1">
              <h2
                id="recent-reviews-heading"
                className="text-2xl font-display font-bold text-gray-900 sm:text-3xl"
              >
                Recently Reviewed
              </h2>
              <p className="mt-4 text-gray-600">
                See what fellow travelers are saying about their recent
                adventures around the world.
              </p>
              <Link
                to="/profile"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-primary-700 transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              >
                Write a Review
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Reviews List */}
            <div className="lg:col-span-2">
              <div className="space-y-4" role="list" aria-label="Recent reviews">
                {recentReviews.map((review) => {
                  const destination = getDestinationById(review.destinationId);
                  return (
                    <div key={review.id} role="listitem">
                      <ReviewItem
                        review={review}
                        showDestination
                        destinationName={destination?.name}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-primary-600 py-16" aria-labelledby="cta-heading">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2
            id="cta-heading"
            className="text-2xl font-display font-bold text-white sm:text-3xl"
          >
            Ready for Your Next Adventure?
          </h2>
          <p className="mt-4 text-lg text-primary-100">
            Join thousands of travelers sharing their experiences and
            discovering new destinations.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/search"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-primary-600 shadow-lg hover:bg-primary-50 transition-all focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600"
            >
              Explore Destinations
            </Link>
            <Link
              to="/profile"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/30 px-8 py-4 text-base font-semibold text-white hover:bg-white/10 transition-all focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600"
            >
              Share Your Story
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
