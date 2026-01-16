import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { DestinationHeader } from '../components/DestinationHeader';
import { EmptyState } from '../components/EmptyState';
import { ReviewItem } from '../components/ReviewItem';
import { destinations, reviews as baseReviews } from '../data/mockDestinations';
import { useProfile } from '../context/ProfileContext';
import { Review, SortOption } from '../types';
import { calculateAverageRating } from '../utils/calculateAverageRating';

const DestinationDetailPage = () => {
  const { id } = useParams();
  const destination = destinations.find((d) => d.id === id);
  const { addReview, userReviews } = useProfile();
  const [sortBy, setSortBy] = useState<SortOption>(SortOption.Recent);
  const [form, setForm] = useState({ reviewerName: '', rating: 5, comment: '' });
  const [message, setMessage] = useState<string | null>(null);

  const destinationReviews: Review[] = useMemo(() => {
    const matchedUserReviews = userReviews.filter((review) => review.destinationId === id);
    return [...matchedUserReviews, ...baseReviews.filter((review) => review.destinationId === id)];
  }, [id, userReviews]);

  const sortedReviews = useMemo(() => {
    const sorted = [...destinationReviews];
    if (sortBy === SortOption.Rating) {
      return sorted.sort((a, b) => b.rating - a.rating);
    }
    return sorted.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [destinationReviews, sortBy]);

  if (!destination) {
    return <EmptyState title="Destination not found" description="Try exploring other destinations." />;
  }

  const handleSubmit = () => {
    if (!form.reviewerName.trim() || !form.comment.trim()) {
      setMessage('Name and comment are required.');
      return;
    }
    const newReview: Review = {
      id: `user-${Date.now()}`,
      destinationId: destination.id,
      reviewerName: form.reviewerName.trim(),
      rating: Number(form.rating),
      date: new Date().toISOString(),
      comment: form.comment.trim(),
    };
    addReview(newReview);
    setForm({ reviewerName: '', rating: 5, comment: '' });
    setMessage('Review submitted and saved locally.');
  };

  const avgRating = calculateAverageRating(destinationReviews.map((review) => review.rating)) || destination.averageRating;

  return (
    <div className="space-y-8">
      <DestinationHeader destination={{ ...destination, averageRating: avgRating, reviewCount: destinationReviews.length }} onAddReview={handleSubmit} />

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="card-surface rounded-2xl p-5 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div>
              <h2 className="section-heading">About this place</h2>
              <p className="section-subtitle">Low-impact highlights, guidelines, and what to expect.</p>
            </div>
            <div className="rounded-full bg-primary-50 px-4 py-2 text-sm font-semibold text-primary-700">{destination.region}</div>
          </div>
          <p className="mt-3 text-slate-700 leading-relaxed">{destination.description}</p>
        </div>

        <div className="card-surface rounded-2xl p-5 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">Add your review</h3>
          <div className="mt-3 space-y-3">
            <label className="block text-sm font-semibold text-slate-700">
              Name
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus-outline"
                value={form.reviewerName}
                onChange={(e) => setForm((prev) => ({ ...prev, reviewerName: e.target.value }))}
                aria-label="Your name"
              />
            </label>
            <label className="block text-sm font-semibold text-slate-700">
              Rating
              <input
                type="range"
                min={1}
                max={5}
                step={0.5}
                value={form.rating}
                onChange={(e) => setForm((prev) => ({ ...prev, rating: Number(e.target.value) }))}
                aria-label="Rating"
                className="w-full"
              />
              <span className="text-xs text-slate-500">{form.rating.toFixed(1)}</span>
            </label>
            <label className="block text-sm font-semibold text-slate-700">
              Comment
              <textarea
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus-outline"
                rows={4}
                value={form.comment}
                onChange={(e) => setForm((prev) => ({ ...prev, comment: e.target.value }))}
                aria-label="Review comment"
              />
            </label>
            <button
              onClick={handleSubmit}
              className="w-full rounded-xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-primary-700 focus-outline"
            >
              Submit review
            </button>
            {message && <p className="text-xs text-primary-700">{message}</p>}
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <h2 className="section-heading">Reviews</h2>
            <p className="section-subtitle">Sorted by {sortBy === SortOption.Rating ? 'rating' : 'recent'}.</p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <label className="text-slate-700" htmlFor="sort">Sort by</label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm focus-outline"
            >
              <option value={SortOption.Recent}>Recent</option>
              <option value={SortOption.Rating}>Rating</option>
            </select>
          </div>
        </div>
        {sortedReviews.length ? (
          <div className="grid gap-3 md:grid-cols-2">
            {sortedReviews.map((review) => (
              <ReviewItem key={`${review.id}-${review.date}`} review={review} />
            ))}
          </div>
        ) : (
          <EmptyState title="No reviews yet" description="Be the first to share your experience." />
        )}
      </section>
    </div>
  );
};

export default DestinationDetailPage;
