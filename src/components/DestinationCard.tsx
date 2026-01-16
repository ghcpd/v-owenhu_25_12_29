import { Heart, MapPin, Star } from 'lucide-react';
import { memo } from 'react';
import { Link } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { Category, Destination } from '../types';

interface Props {
  destination: Destination;
  compact?: boolean;
}

export const DestinationCard = memo(({ destination, compact = false }: Props) => {
  const { toggleFavorite, isFavorite } = useProfile();
  const favorite = isFavorite(destination.id);

  return (
    <article className="card-surface overflow-hidden rounded-2xl shadow-card transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-48 w-full overflow-hidden">
        <img
          src={`${destination.coverImage}?auto=format&fit=crop&w=900&q=80`}
          alt={destination.name}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <button
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
          onClick={() => toggleFavorite(destination.id)}
          className="absolute right-3 top-3 rounded-full bg-white/90 p-2 shadow focus-outline"
        >
          <Heart className={`h-5 w-5 ${favorite ? 'fill-red-500 stroke-red-500' : 'stroke-slate-700'}`} />
        </button>
        <div className="absolute left-3 top-3 rounded-full bg-primary-600/90 px-3 py-1 text-xs font-semibold text-white">
          {destination.category[0]}
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 leading-tight">{destination.name}</h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-slate-600">
              <MapPin className="h-4 w-4 text-primary-600" />
              <span>{destination.location}</span>
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-primary-50 px-3 py-1 text-sm font-semibold text-primary-700">
            <Star className="h-4 w-4 fill-primary-600 text-primary-600" />
            <span>{destination.averageRating.toFixed(1)}</span>
          </div>
        </div>

        {!compact && <p className="text-sm text-slate-600 line-clamp-2">{destination.description}</p>}

        <div className="flex flex-wrap gap-2">
          {destination.category.slice(0, 3).map((cat: Category) => (
            <span key={cat} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
              {cat}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-1 text-xs text-slate-500">
          <span>{destination.reviewCount} reviews</span>
          <Link to={`/destination/${destination.id}`} className="text-primary-700 font-semibold focus-outline">
            View details
          </Link>
        </div>
      </div>
    </article>
  );
});

DestinationCard.displayName = 'DestinationCard';
