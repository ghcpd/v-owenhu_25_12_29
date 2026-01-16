import React from 'react';
import { Link } from 'react-router-dom';
import { Destination } from '../types';
import { useProfile } from '../context/ProfileContext';

interface DestinationCardProps {
  destination: Destination;
}

const DestinationCard: React.FC<DestinationCardProps> = React.memo(({ destination }) => {
  const { isFavorite, addFavorite, removeFavorite } = useProfile();
  const favorited = isFavorite(destination.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (favorited) {
      removeFavorite(destination.id);
    } else {
      addFavorite(destination.id);
    }
  };

  return (
    <Link
      to={`/destination/${destination.id}`}
      className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-1"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={destination.coverImage}
          alt={destination.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          loading="lazy"
        />
        <button
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
          aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
        >
          <svg
            className={`w-5 h-5 ${favorited ? 'fill-red-500' : 'fill-gray-300'}`}
            viewBox="0 0 24 24"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>
        <div className="absolute bottom-3 left-3 flex gap-2 flex-wrap">
          {destination.category.slice(0, 2).map((cat) => (
            <span
              key={cat}
              className="px-2 py-1 bg-white/90 text-xs font-medium rounded-full text-gray-700"
            >
              {cat}
            </span>
          ))}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-xl font-semibold text-gray-800 mb-1 group-hover:text-primary-600 transition-colors">
          {destination.name}
        </h3>
        <p className="text-sm text-gray-600 mb-3 flex items-center">
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
              clipRule="evenodd"
            />
          </svg>
          {destination.location}
        </p>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{destination.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.round(destination.averageRating) ? 'fill-current' : 'fill-gray-300'
                  }`}
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="ml-2 text-sm text-gray-600">
              {destination.averageRating > 0 ? destination.averageRating.toFixed(1) : 'New'}
            </span>
          </div>
          <span className="text-sm text-gray-500">{destination.reviewCount} reviews</span>
        </div>
      </div>
    </Link>
  );
});

DestinationCard.displayName = 'DestinationCard';

export default DestinationCard;
