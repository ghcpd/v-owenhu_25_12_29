import React, { useState, useMemo, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowUpDown, MessageSquare } from 'lucide-react';
import {
  DestinationHeader,
  ReviewItem,
  Modal,
  ReviewForm,
  EmptyState,
  LoadingSpinner,
} from '../components';
import {
  getDestinationById,
  getReviewsByDestinationId,
} from '../data/mockDestinations';
import { useProfile } from '../context/ProfileContext';
import { Review, ReviewFormData, SortOption } from '../types';

const DestinationDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { isFavorite, addFavorite, removeFavorite, addReview, getUserReviews } =
    useProfile();
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>(SortOption.RECENT);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, [id]);

  const destination = useMemo(
    () => (id ? getDestinationById(id) : undefined),
    [id]
  );

  const userReviews = getUserReviews();
  const allReviews = useMemo(() => {
    if (!id) return [];
    const mockReviewsForDest = getReviewsByDestinationId(id);
    const userReviewsForDest = userReviews.filter(
      (r) => r.destinationId === id
    );
    return [...userReviewsForDest, ...mockReviewsForDest];
  }, [id, userReviews]);

  const sortedReviews = useMemo(() => {
    const reviews = [...allReviews];
    switch (sortBy) {
      case SortOption.RATING:
        return reviews.sort((a, b) => b.rating - a.rating);
      case SortOption.RECENT:
        return reviews.sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );
      case SortOption.NAME:
        return reviews.sort((a, b) =>
          a.reviewerName.localeCompare(b.reviewerName)
        );
      default:
        return reviews;
    }
  }, [allReviews, sortBy]);

  const handleFavoriteToggle = () => {
    if (!id) return;
    if (isFavorite(id)) {
      removeFavorite(id);
    } else {
      addFavorite(id);
    }
  };

  const handleReviewSubmit = (data: ReviewFormData) => {
    if (!id) return;
    const newReview: Omit<Review, 'id'> = {
      ...data,
      destinationId: id,
      date: new Date().toISOString().split('T')[0],
    };
    addReview(newReview);
    setIsReviewModalOpen(false);
  };

  // Calculate updated stats
  const averageRating = useMemo(() => {
    if (sortedReviews.length === 0) return destination?.averageRating ?? 0;
    const sum = sortedReviews.reduce((acc, r) => acc + r.rating, 0);
    return Number((sum / sortedReviews.length).toFixed(1));
  }, [sortedReviews, destination]);

  if (isLoading) {
    return (
      <main role="main" className="flex min-h-[60vh] items-center justify-center">
        <LoadingSpinner size="lg" />
      </main>
    );
  }

  if (!destination) {
    return (
      <main role="main" className="py-16">
        <EmptyState
          title="Destination Not Found"
          description="The destination you're looking for doesn't exist or has been removed."
          actionLabel="Browse Destinations"
          onAction={() => (window.location.href = '/')}
        />
      </main>
    );
  }

  const updatedDestination = {
    ...destination,
    averageRating,
    reviewCount: sortedReviews.length,
  };

  return (
    <main role="main" id="main-content">
      {/* Destination Header */}
      <DestinationHeader
        destination={updatedDestination}
        onAddReview={() => setIsReviewModalOpen(true)}
        isFavorite={id ? isFavorite(id) : false}
        onFavoriteToggle={handleFavoriteToggle}
      />

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          {/* About Section */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-semibold text-gray-900">About</h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              {destination.description}
            </p>

            {/* Quick Stats */}
            <div className="mt-8 rounded-lg bg-gray-50 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">
                At a Glance
              </h3>
              <dl className="mt-4 space-y-4">
                <div className="flex justify-between">
                  <dt className="text-gray-600">Location</dt>
                  <dd className="font-medium text-gray-900">
                    {destination.location}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Categories</dt>
                  <dd className="font-medium text-gray-900">
                    {destination.category.join(', ')}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Total Reviews</dt>
                  <dd className="font-medium text-gray-900">
                    {sortedReviews.length}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Average Rating</dt>
                  <dd className="font-medium text-gray-900">
                    {averageRating} / 5
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-gray-400" aria-hidden="true" />
                <h2 className="text-xl font-semibold text-gray-900">
                  Reviews ({sortedReviews.length})
                </h2>
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-2">
                <ArrowUpDown className="h-4 w-4 text-gray-400" aria-hidden="true" />
                <label htmlFor="sort-reviews" className="sr-only">
                  Sort reviews
                </label>
                <select
                  id="sort-reviews"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                >
                  <option value={SortOption.RECENT}>Most Recent</option>
                  <option value={SortOption.RATING}>Highest Rated</option>
                  <option value={SortOption.NAME}>By Name</option>
                </select>
              </div>
            </div>

            {/* Reviews List */}
            <div className="mt-6 space-y-4" role="list" aria-label="Reviews">
              {sortedReviews.length > 0 ? (
                sortedReviews.map((review) => (
                  <div key={review.id} role="listitem">
                    <ReviewItem review={review} />
                  </div>
                ))
              ) : (
                <EmptyState
                  title="No Reviews Yet"
                  description="Be the first to share your experience at this destination!"
                  actionLabel="Write a Review"
                  onAction={() => setIsReviewModalOpen(true)}
                  icon={
                    <MessageSquare
                      className="h-10 w-10 text-gray-400"
                      aria-hidden="true"
                    />
                  }
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Review Modal */}
      <Modal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        title="Write a Review"
      >
        <ReviewForm
          onSubmit={handleReviewSubmit}
          onCancel={() => setIsReviewModalOpen(false)}
          destinationName={destination.name}
        />
      </Modal>
    </main>
  );
};

export default DestinationDetailPage;
