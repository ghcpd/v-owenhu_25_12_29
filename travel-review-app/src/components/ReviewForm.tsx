import React, { useState } from 'react';
import { ReviewFormData, Rating } from '../types';
import StarRating from './StarRating';

interface ReviewFormProps {
  onSubmit: (data: ReviewFormData) => void;
  onCancel: () => void;
  destinationName: string;
}

const ReviewForm: React.FC<ReviewFormProps> = ({
  onSubmit,
  onCancel,
  destinationName,
}) => {
  const [formData, setFormData] = useState<ReviewFormData>({
    reviewerName: '',
    rating: Rating.FIVE,
    comment: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ReviewFormData, string>>>({});

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ReviewFormData, string>> = {};

    if (!formData.reviewerName.trim()) {
      newErrors.reviewerName = 'Name is required';
    }

    if (formData.rating < 1 || formData.rating > 5) {
      newErrors.rating = 'Please select a rating';
    }

    if (!formData.comment.trim()) {
      newErrors.comment = 'Review comment is required';
    } else if (formData.comment.length < 10) {
      newErrors.comment = 'Review must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" onKeyDown={handleKeyDown}>
      <p className="text-sm text-gray-600">
        Share your experience at <strong>{destinationName}</strong>
      </p>

      {/* Name Input */}
      <div>
        <label
          htmlFor="reviewer-name"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Your Name <span className="text-red-500">*</span>
        </label>
        <input
          id="reviewer-name"
          type="text"
          value={formData.reviewerName}
          onChange={(e) =>
            setFormData({ ...formData, reviewerName: e.target.value })
          }
          placeholder="Enter your name"
          className={`w-full rounded-lg border px-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 ${
            errors.reviewerName
              ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20'
              : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500/20'
          }`}
          aria-invalid={!!errors.reviewerName}
          aria-describedby={errors.reviewerName ? 'name-error' : undefined}
        />
        {errors.reviewerName && (
          <p id="name-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.reviewerName}
          </p>
        )}
      </div>

      {/* Rating */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Rating <span className="text-red-500">*</span>
        </label>
        <div className="flex items-center gap-3">
          <StarRating
            rating={formData.rating}
            interactive
            onChange={(rating) => setFormData({ ...formData, rating: rating as Rating })}
            size="lg"
          />
          <span className="text-sm text-gray-600">
            {formData.rating} star{formData.rating !== 1 ? 's' : ''}
          </span>
        </div>
        {errors.rating && (
          <p className="mt-1 text-sm text-red-600" role="alert">
            {errors.rating}
          </p>
        )}
      </div>

      {/* Comment */}
      <div>
        <label
          htmlFor="review-comment"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Your Review <span className="text-red-500">*</span>
        </label>
        <textarea
          id="review-comment"
          value={formData.comment}
          onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
          placeholder="Share your travel experience..."
          rows={4}
          className={`w-full rounded-lg border px-4 py-3 text-gray-900 placeholder-gray-500 resize-none focus:outline-none focus:ring-2 ${
            errors.comment
              ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20'
              : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500/20'
          }`}
          aria-invalid={!!errors.comment}
          aria-describedby={errors.comment ? 'comment-error' : undefined}
        />
        {errors.comment && (
          <p id="comment-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.comment}
          </p>
        )}
        <p className="mt-1 text-xs text-gray-500">
          {formData.comment.length} / 500 characters
        </p>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-5 py-2.5 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
        >
          Submit Review
        </button>
      </div>

      <p className="text-xs text-gray-500 text-center">
        Press <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-xs">Ctrl</kbd> +{' '}
        <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-xs">Enter</kbd> to submit
      </p>
    </form>
  );
};

export default ReviewForm;
