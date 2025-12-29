import { Heart, MapPin, Star } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { Destination } from '../types';
import { AddReviewButton } from './AddReviewButton';

interface Props {
  destination: Destination;
  onAddReview: () => void;
}

export const DestinationHeader = ({ destination, onAddReview }: Props) => {
  const { toggleFavorite, isFavorite } = useProfile();
  const favorite = isFavorite(destination.id);

  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-card border border-slate-100">
      <div className="relative h-64 w-full md:h-80">
        <img
          src={`${destination.coverImage}?auto=format&fit=crop&w=1200&q=80`}
          alt={destination.name}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" aria-hidden />
        <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-4 text-white md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex flex-wrap gap-2">
              {destination.category.map((cat) => (
                <span key={cat} className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
                  {cat}
                </span>
              ))}
            </div>
            <h1 className="mt-2 text-3xl font-semibold leading-tight drop-shadow-lg">{destination.name}</h1>
            <p className="flex items-center gap-2 text-sm text-white/90">
              <MapPin className="h-4 w-4" />
              {destination.location}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-primary-700 shadow">
              <Star className="h-4 w-4 text-primary-600 fill-primary-600" />
              <span>{destination.averageRating.toFixed(1)}</span>
              <span className="text-slate-600">· {destination.reviewCount} reviews</span>
            </div>
            <button
              aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
              onClick={() => toggleFavorite(destination.id)}
              className="rounded-full bg-white/90 p-2 text-primary-700 shadow focus-outline"
            >
              <Heart className={`h-5 w-5 ${favorite ? 'fill-red-500 stroke-red-500' : 'stroke-primary-700'}`} />
            </button>
            <AddReviewButton onClick={onAddReview} />
          </div>
        </div>
      </div>
    </div>
  );
};
