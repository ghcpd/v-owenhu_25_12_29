import { Star } from 'lucide-react';
import { Review } from '../types';
import { formatDate } from '../utils/formatDate';

interface Props {
  review: Review;
}

export const ReviewItem = ({ review }: Props) => (
  <article className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
    <div className="flex items-center justify-between gap-2">
      <div>
        <p className="text-sm font-semibold text-slate-900">{review.reviewerName}</p>
        <p className="text-xs text-slate-500">{formatDate(review.date)}</p>
      </div>
      <div className="flex items-center gap-1 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
        <Star className="h-4 w-4 fill-primary-600 text-primary-600" />
        <span>{review.rating.toFixed(1)}</span>
      </div>
    </div>
    <p className="mt-2 text-sm text-slate-700 leading-relaxed">{review.comment}</p>
  </article>
);
