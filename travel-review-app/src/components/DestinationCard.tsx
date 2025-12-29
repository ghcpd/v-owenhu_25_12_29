import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Heart } from 'lucide-react';
import { DestinationCardProps } from '../types';
import StarRating from './StarRating';

const DestinationCard: React.FC<DestinationCardProps> = memo(({
  destination,
  onFavoriteToggle,
  isFavorite = false,
}) => {
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onFavoriteToggle) {
      onFavoriteToggle(destination.id);
    }
  };

  const handleFavoriteKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      if (onFavoriteToggle) {
        onFavoriteToggle(destination.id);
      }
    }
  };

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition-all hover:shadow-xl animate-fade-in">
      <Link
        to={`/destination/${destination.id}`}
        className="block focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset rounded-xl"
        aria-label={`View details for ${destination.name}`}
      >
        {/* Image Container */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={destination.coverImage}
            alt={destination.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          {/* Gradient Overlay */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
            aria-hidden="true"
          />
          {/* Category Tags */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1">
            {destination.category.slice(0, 2).map((cat) => (
              <span
                key={cat}
                className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-gray-700 backdrop-blur-sm"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-4">
          {/* Location */}
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{destination.location}</span>
          </div>

          {/* Title */}
          <h3 className="mt-1.5 text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-1">
            {destination.name}
          </h3>

          {/* Description */}
          <p className="mt-2 flex-1 text-sm text-gray-600 line-clamp-2">
            {destination.description}
          </p>

          {/* Rating and Reviews */}
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <StarRating rating={destination.averageRating} size="sm" />
              <span className="text-sm font-medium text-gray-900">
                {destination.averageRating.toFixed(1)}
              </span>
            </div>
            <span className="text-sm text-gray-500">
              {destination.reviewCount} review{destination.reviewCount !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </Link>

      {/* Favorite Button */}
      {onFavoriteToggle && (
        <button
          type="button"
          onClick={handleFavoriteClick}
          onKeyDown={handleFavoriteKeyDown}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all focus:outline-none focus:ring-2 focus:ring-white ${
            isFavorite
              ? 'bg-red-500 text-white hover:bg-red-600'
              : 'bg-white/90 text-gray-600 hover:bg-white hover:text-red-500'
          }`}
          aria-label={isFavorite ? `Remove ${destination.name} from favorites` : `Add ${destination.name} to favorites`}
          aria-pressed={isFavorite}
        >
          <Heart
            className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`}
            aria-hidden="true"
          />
        </button>
      )}
    </article>
  );
});

DestinationCard.displayName = 'DestinationCard';

export default DestinationCard;
