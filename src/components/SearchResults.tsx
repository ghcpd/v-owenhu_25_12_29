import { Destination } from '../types';
import { DestinationCard } from './DestinationCard';
import { EmptyState } from './EmptyState';

interface Props {
  results: Destination[];
}

export const SearchResults = ({ results }: Props) => {
  if (!results.length) {
    return <EmptyState title="No results" description="Try adjusting filters or searching a different region." />;
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {results.map((destination) => (
        <DestinationCard key={destination.id} destination={destination} />
      ))}
    </div>
  );
};
