import React, { useMemo, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import DestinationHeader from '../components/DestinationHeader';
import ReviewItem from '../components/ReviewItem';
import AddReviewButton from '../components/AddReviewButton';
import { mockDestinations, mockReviews } from '../data/mockDestinations';
import { useProfile } from '../context/ProfileContext';
import { Review } from '../types';
import { calculateAverageRating } from '../utils/calculateAverageRating';

type SortOption = 'date' | 'rating';

const DestinationDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getUserReviews, isFavorite, addFavorite, removeFavorite } = useProfile();
  const [sortBy, setSortBy] = useState<SortOption>('date');

  const destination = useMemo(() => {
    return mockDestinations.find((d) => d.id === id);
  }, [id]);

  const allReviews = useMemo(() => {
    const mockDestinationReviews = mockReviews.filter((r) => r.destinationId === id);
    const userReviews = getUserReviews(id);
    return [...userReviews, ...mockDestinationReviews];
  }, [id, getUserReviews]);

  const sortedReviews = useMemo(() => {
    const sorted = [...allReviews];
    if (sortBy === 'date') {
      sorted.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    return sorted;
  }, [allReviews, sortBy]);

  const averageRating = useMemo(() => {
    return calculateAverageRating(allReviews);
  }, [allReviews]);

  if (!destination) {
    return <Navigate to="/" replace />;
  }

  const favorited = isFavorite(destination.id);

  const handleFavoriteToggle = () => {
    if (favorited) {
      removeFavorite(destination.id);
    } else {
      addFavorite(destination.id);
    }
  };

  return (
    <main role="main">
      <DestinationHeader destination={destination} />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-4 mb-2">
                <div className="flex items-center">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-6 h-6 ${
                          i < Math.round(averageRating) ? 'fill-current' : 'fill-gray-300'
                        }`}
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="ml-3 text-2xl font-bold text-gray-800">
                    {averageRating > 0 ? averageRating.toFixed(1) : 'New'}
                  </span>
                </div>
                <span className="text-gray-600">
                  ({allReviews.length} {allReviews.length === 1 ? 'review' : 'reviews'})
                </span>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleFavoriteToggle}
                className="px-6 py-3 border-2 border-primary-600 text-primary-600 rounded-full font-semibold hover:bg-primary-50 transition-colors flex items-center gap-2 min-w-[44px] min-h-[44px]"
                aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
              >
                <svg
                  className={`w-5 h-5 ${favorited ? 'fill-current' : 'fill-none'}`}
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                {favorited ? 'Saved' : 'Save'}
              </button>
              <AddReviewButton destinationId={destination.id} destinationName={destination.name} />
            </div>
          </div>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">About</h2>
            <p className="text-gray-700 leading-relaxed text-lg">{destination.description}</p>
          </section>

          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                Reviews ({allReviews.length})
              </h2>
              <div className="flex items-center gap-2">
                <label htmlFor="sort-select" className="text-sm text-gray-600">
                  Sort by:
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="date">Most Recent</option>
                  <option value="rating">Highest Rating</option>
                </select>
              </div>
            </div>

            {sortedReviews.length > 0 ? (
              <div className="space-y-4">
                {sortedReviews.map((review) => (
                  <ReviewItem key={review.id} review={review} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <p className="text-gray-600">No reviews yet. Be the first to review!</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

export default DestinationDetailPage;
