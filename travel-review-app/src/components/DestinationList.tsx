import React from 'react';
import { Destination } from '../types';
import DestinationCard from './DestinationCard';

interface DestinationListProps {
  destinations: Destination[];
  onFavoriteToggle?: (id: string) => void;
  isFavorite?: (id: string) => boolean;
  emptyMessage?: string;
  columns?: 2 | 3 | 4;
}

const DestinationList: React.FC<DestinationListProps> = ({
  destinations,
  onFavoriteToggle,
  isFavorite,
  emptyMessage = 'No destinations found',
  columns = 3,
}) => {
  const gridClasses = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  };

  if (destinations.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-gray-500">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div
      className={`grid gap-6 ${gridClasses[columns]}`}
      role="list"
      aria-label="Destinations list"
    >
      {destinations.map((destination) => (
        <div key={destination.id} role="listitem">
          <DestinationCard
            destination={destination}
            onFavoriteToggle={onFavoriteToggle}
            isFavorite={isFavorite ? isFavorite(destination.id) : false}
          />
        </div>
      ))}
    </div>
  );
};

export default DestinationList;
