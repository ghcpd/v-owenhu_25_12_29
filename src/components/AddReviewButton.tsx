interface Props {
  onClick: () => void;
}

export const AddReviewButton = ({ onClick }: Props) => (
  <button
    onClick={onClick}
    className="inline-flex items-center gap-2 rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-primary-700 focus-outline"
    aria-label="Add review"
  >
    Add review
  </button>
);
