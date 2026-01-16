import { Destination } from '../types';
import { DestinationCard } from './DestinationCard';

interface Props {
  destinations: Destination[];
  columns?: string;
}

export const DestinationList = ({ destinations, columns = 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' }: Props) => (
  <div className={`grid ${columns} gap-6`} role="list">
    {destinations.map((destination) => (
      <DestinationCard key={destination.id} destination={destination} />
    ))}
  </div>
);
