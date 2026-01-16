import { useMemo, useState } from 'react';
import { FilterPanel } from '../components/FilterPanel';
import { SearchBar } from '../components/SearchBar';
import { SearchResults } from '../components/SearchResults';
import { destinations } from '../data/mockDestinations';
import { useDebounce } from '../hooks/useDebounce';
import { Category, Destination, FilterState, Region, SortOption } from '../types';

const defaultFilter: FilterState = {
  searchTerm: '',
  categories: [],
  rating: null,
  region: null,
  sortBy: SortOption.Relevance,
};

const SearchPage = () => {
  const [filter, setFilter] = useState<FilterState>(defaultFilter);
  const debouncedSearch = useDebounce(filter.searchTerm, 300);

  const handleFilterChange = (update: Partial<FilterState>) => setFilter((prev) => ({ ...prev, ...update }));

  const filteredResults: Destination[] = useMemo(() => {
    let result = destinations.filter((destination) => {
      const term = debouncedSearch.toLowerCase();
      const matchesSearch = !term ||
        destination.name.toLowerCase().includes(term) ||
        destination.location.toLowerCase().includes(term) ||
        destination.description.toLowerCase().includes(term);

      const matchesCategory = !filter.categories.length || filter.categories.some((cat) => destination.category.includes(cat as Category));
      const matchesRating = filter.rating === null || destination.averageRating >= filter.rating;
      const matchesRegion = !filter.region || destination.region === filter.region;

      return matchesSearch && matchesCategory && matchesRating && matchesRegion;
    });

    if (filter.sortBy === SortOption.Rating) {
      result = result.sort((a, b) => b.averageRating - a.averageRating);
    } else if (filter.sortBy === SortOption.Recent) {
      result = result.sort((a, b) => b.reviewCount - a.reviewCount);
    } else if (filter.sortBy === SortOption.Relevance) {
      const term = debouncedSearch.toLowerCase();
      result = result.sort((a, b) => {
        const aName = a.name.toLowerCase();
        const bName = b.name.toLowerCase();
        const aScore = term ? (aName.includes(term) ? 2 : 0) + (a.description.toLowerCase().includes(term) ? 1 : 0) : 0;
        const bScore = term ? (bName.includes(term) ? 2 : 0) + (b.description.toLowerCase().includes(term) ? 1 : 0) : 0;
        return bScore - aScore;
      });
    }

    return result;
  }, [debouncedSearch, filter.categories, filter.rating, filter.region, filter.sortBy]);

  return (
    <div className="space-y-6">
      <div className="card-surface flex flex-col gap-4 rounded-3xl border border-slate-100 bg-white p-6 shadow-card">
        <div className="flex flex-col gap-3">
          <div>
            <h1 className="section-heading">Search destinations</h1>
            <p className="section-subtitle">Filter by category, rating, and region to find your next responsible trip.</p>
          </div>
          <SearchBar value={filter.searchTerm} onChange={(value) => handleFilterChange({ searchTerm: value })} />
        </div>
        <FilterPanel filter={filter} onFilterChange={handleFilterChange} />
      </div>

      <SearchResults results={filteredResults} />
    </div>
  );
};

export default SearchPage;
