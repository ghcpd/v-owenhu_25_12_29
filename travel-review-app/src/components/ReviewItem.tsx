import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Trash2 } from 'lucide-react';
import { ReviewItemProps } from '../types';
import StarRating from './StarRating';
import { formatDate } from '../utils/formatDate';

const ReviewItem: React.FC<ReviewItemProps> = ({
  review,
  onDelete,
  showDestination = false,
  destinationName,
}) => {
  const handleDelete = () => {
    if (onDelete) {
      onDelete(review.id);
    }
  };

  return (
    <article className="group rounded-lg border border-gray-200 bg-white p-5 transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          {/* Destination link (if shown) */}
          {showDestination && destinationName && (
            <Link
              to={`/destination/${review.destinationId}`}
              className="mb-2 inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700 hover:underline focus:outline-none focus:ring-2 focus:ring-primary-500 rounded"
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {destinationName}
            </Link>
          )}

          {/* Reviewer info and rating */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Avatar */}
            <div
              className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-600 font-semibold"
              aria-hidden="true"
            >
              {review.reviewerName.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-medium text-gray-900">{review.reviewerName}</p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <time dateTime={review.date}>{formatDate(review.date)}</time>
              </div>
            </div>
          </div>

          {/* Rating */}
          <div className="mt-3 flex items-center gap-2">
            <StarRating rating={review.rating} size="sm" />
            <span className="text-sm font-medium text-gray-700">
              {review.rating}.0
            </span>
          </div>

          {/* Comment */}
          <p className="mt-3 text-gray-600 leading-relaxed">{review.comment}</p>
        </div>

        {/* Delete button (only shown if onDelete is provided) */}
        {onDelete && (
          <button
            type="button"
            onClick={handleDelete}
            className="p-2 text-gray-400 hover:text-red-500 rounded-full hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-red-500"
            aria-label={`Delete review by ${review.reviewerName}`}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </article>
  );
};

export default ReviewItem;
