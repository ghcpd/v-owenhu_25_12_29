import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, ArrowLeft } from 'lucide-react';
import { Destination } from '../types';

interface DestinationHeaderProps {
  destination: Destination;
  onAddReview: () => void;
  isFavorite: boolean;
  onFavoriteToggle: () => void;
}

const DestinationHeader: React.FC<DestinationHeaderProps> = ({
  destination,
  onAddReview,
  isFavorite,
  onFavoriteToggle,
}) => {
  return (
    <div className="relative">
      {/* Cover Image */}
      <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden">
        <img
          src={destination.coverImage}
          alt={destination.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        {/* Back Button */}
        <Link
          to="/"
          className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-gray-700 backdrop-blur-sm hover:bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-white"
          aria-label="Go back to homepage"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Back</span>
        </Link>

        {/* Favorite Button */}
        <button
          type="button"
          onClick={onFavoriteToggle}
          className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-sm transition-all focus:outline-none focus:ring-2 focus:ring-white ${
            isFavorite
              ? 'bg-red-500 text-white hover:bg-red-600'
              : 'bg-white/90 text-gray-700 hover:bg-white'
          }`}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          aria-pressed={isFavorite}
        >
          <svg
            className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`}
            fill={isFavorite ? 'currentColor' : 'none'}
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>

        {/* Content Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="mx-auto max-w-7xl">
            {/* Categories */}
            <div className="flex flex-wrap gap-2 mb-3">
              {destination.category.map((cat) => (
                <Link
                  key={cat}
                  to={`/category/${cat.toLowerCase()}`}
                  className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-sm hover:bg-white/30 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
                >
                  {cat}
                </Link>
              ))}
            </div>

            {/* Title and Location */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold">
              {destination.name}
            </h1>
            <div className="mt-2 flex items-center gap-2 text-white/90">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>{destination.location}</span>
            </div>

            {/* Stats */}
            <div className="mt-4 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-accent-400 text-accent-400" aria-hidden="true" />
                  <span className="text-xl font-bold">
                    {destination.averageRating.toFixed(1)}
                  </span>
                </div>
                <span className="text-white/80">
                  ({destination.reviewCount} reviews)
                </span>
              </div>
              <button
                type="button"
                onClick={onAddReview}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-primary-600 shadow-lg hover:bg-primary-50 transition-all focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Write a Review
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationHeader;
