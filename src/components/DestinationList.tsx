import React from 'react';
import { Destination } from '../types';
import DestinationCard from './DestinationCard';

interface DestinationListProps {
  destinations: Destination[];
  title?: string;
  columns?: 2 | 3 | 4;
}

const DestinationList: React.FC<DestinationListProps> = ({
  destinations,
  title,
  columns = 3,
}) => {
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  };

  if (destinations.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No destinations found</p>
      </div>
    );
  }

  return (
    <div>
      {title && <h2 className="text-2xl font-bold text-gray-800 mb-6">{title}</h2>}
      <div className={`grid ${gridCols[columns]} gap-6`}>
        {destinations.map((destination) => (
          <DestinationCard key={destination.id} destination={destination} />
        ))}
      </div>
    </div>
  );
};

export default DestinationList;
