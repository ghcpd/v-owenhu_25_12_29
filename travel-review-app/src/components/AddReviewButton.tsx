import React from 'react';
import { Plus } from 'lucide-react';

interface AddReviewButtonProps {
  onClick: () => void;
  destinationName?: string;
}

const AddReviewButton: React.FC<AddReviewButtonProps> = ({
  onClick,
  destinationName,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-primary-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 active:scale-95"
      aria-label={
        destinationName
          ? `Add a review for ${destinationName}`
          : 'Add a review'
      }
    >
      <Plus className="h-5 w-5" aria-hidden="true" />
      <span>Write a Review</span>
    </button>
  );
};

export default AddReviewButton;
