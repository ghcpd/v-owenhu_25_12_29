import React from 'react';
import { Destination } from '../types';

interface DestinationHeaderProps {
  destination: Destination;
}

const DestinationHeader: React.FC<DestinationHeaderProps> = ({ destination }) => {
  return (
    <div className="relative h-64 md:h-96 mb-8">
      <img
        src={destination.coverImage}
        alt={destination.name}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
        <div className="container mx-auto">
          <div className="flex flex-wrap gap-2 mb-3">
            {destination.category.map((cat) => (
              <span
                key={cat}
                className="px-3 py-1 bg-white/90 text-sm font-medium rounded-full text-gray-700"
              >
                {cat}
              </span>
            ))}
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">{destination.name}</h1>
          <p className="text-lg md:text-xl text-white/90 flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                clipRule="evenodd"
              />
            </svg>
            {destination.location}
          </p>
        </div>
      </div>
    </div>
  );
};

export default DestinationHeader;
