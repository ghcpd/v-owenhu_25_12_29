import React, { useState, useMemo, useCallback } from 'react';
import { Search as SearchIcon, SlidersHorizontal, X } from 'lucide-react';
import {
  SearchBar,
  FilterPanel,
  DestinationList,
  EmptyState,
} from '../components';
import { mockDestinations } from '../data/mockDestinations';
import { useProfile } from '../context/ProfileContext';
import { useDebounce } from '../hooks/useDebounce';
import { FilterOptions, SortOption } from '../types';

const SearchPage: React.FC = () => {
  const { isFavorite, addFavorite, removeFavorite } = useProfile();
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    categories: [],
    minRating: 0,
    region: '',
  });
  const [sortBy, setSortBy] = useState<SortOption>(SortOption.RELEVANCE);

  // Debounce search query
  const debouncedQuery = useDebounce(searchQuery, 300);

  // Filter and sort destinations
  const filteredDestinations = useMemo(() => {
    let results = [...mockDestinations];

    // Search query filter
    if (debouncedQuery) {
      const query = debouncedQuery.toLowerCase();
      results = results.filter(
        (dest) =>
          dest.name.toLowerCase().includes(query) ||
          dest.location.toLowerCase().includes(query) ||
          dest.description.toLowerCase().includes(query) ||
          dest.category.some((cat) => cat.toLowerCase().includes(query))
      );
    }

    // Category filter
    if (filters.categories.length > 0) {
      results = results.filter((dest) =>
        filters.categories.some((cat) => dest.category.includes(cat))
      );
    }

    // Minimum rating filter
    if (filters.minRating > 0) {
      results = results.filter((dest) => dest.averageRating >= filters.minRating);
    }

    // Region filter
    if (filters.region) {
      const region = filters.region.toLowerCase();
      results = results.filter((dest) =>
        dest.location.toLowerCase().includes(region)
      );
    }

    // Sort
    switch (sortBy) {
      case SortOption.RATING:
        results.sort((a, b) => b.averageRating - a.averageRating);
        break;
      case SortOption.RECENT:
        results.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case SortOption.NAME:
        results.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // Relevance: prioritize matches in name
        if (debouncedQuery) {
          const query = debouncedQuery.toLowerCase();
          results.sort((a, b) => {
            const aNameMatch = a.name.toLowerCase().includes(query) ? 1 : 0;
            const bNameMatch = b.name.toLowerCase().includes(query) ? 1 : 0;
            return bNameMatch - aNameMatch || b.averageRating - a.averageRating;
          });
        }
    }

    return results;
  }, [debouncedQuery, filters, sortBy]);

  const handleFavoriteToggle = useCallback(
    (id: string) => {
      if (isFavorite(id)) {
        removeFavorite(id);
      } else {
        addFavorite(id);
      }
    },
    [isFavorite, addFavorite, removeFavorite]
  );

  const resetFilters = () => {
    setFilters({
      categories: [],
      minRating: 0,
      region: '',
    });
    setSortBy(SortOption.RELEVANCE);
    setSearchQuery('');
  };

  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.minRating > 0 ||
    filters.region !== '' ||
    searchQuery !== '';

  return (
    <main role="main" id="main-content" className="min-h-screen bg-gray-50">
      {/* Search Header */}
      <div className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-display font-bold text-gray-900 sm:text-3xl">
            Search Destinations
          </h1>
          <p className="mt-2 text-gray-600">
            Find your perfect destination from our collection of {mockDestinations.length} amazing places
          </p>

          {/* Search Bar */}
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex-1">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search by name, location, or category..."
              />
            </div>
            <button
              type="button"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
                isFilterOpen || hasActiveFilters
                  ? 'bg-primary-600 text-white hover:bg-primary-700'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              aria-expanded={isFilterOpen}
              aria-controls="filter-panel"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              <span>Filters</span>
              {hasActiveFilters && (
                <span className="ml-1 rounded-full bg-white/20 px-2 py-0.5 text-xs">
                  Active
                </span>
              )}
            </button>
          </div>

          {/* Active Filters Summary */}
          {hasActiveFilters && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-sm text-gray-500">Active filters:</span>
              {searchQuery && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary-100 px-3 py-1 text-xs font-medium text-primary-700">
                  Search: "{searchQuery}"
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="hover:text-primary-900"
                    aria-label="Clear search"
                  >
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                </span>
              )}
              {filters.categories.map((cat) => (
                <span
                  key={cat}
                  className="inline-flex items-center gap-1 rounded-full bg-primary-100 px-3 py-1 text-xs font-medium text-primary-700"
                >
                  {cat}
                  <button
                    type="button"
                    onClick={() =>
                      setFilters({
                        ...filters,
                        categories: filters.categories.filter((c) => c !== cat),
                      })
                    }
                    className="hover:text-primary-900"
                    aria-label={`Remove ${cat} filter`}
                  >
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                </span>
              ))}
              {filters.minRating > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary-100 px-3 py-1 text-xs font-medium text-primary-700">
                  {filters.minRating}+ stars
                  <button
                    type="button"
                    onClick={() => setFilters({ ...filters, minRating: 0 })}
                    className="hover:text-primary-900"
                    aria-label="Remove rating filter"
                  >
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                </span>
              )}
              {filters.region && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary-100 px-3 py-1 text-xs font-medium text-primary-700">
                  Region: {filters.region}
                  <button
                    type="button"
                    onClick={() => setFilters({ ...filters, region: '' })}
                    className="hover:text-primary-900"
                    aria-label="Remove region filter"
                  >
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                </span>
              )}
              <button
                type="button"
                onClick={resetFilters}
                className="text-sm font-medium text-primary-600 hover:text-primary-700"
              >
                Clear all
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Filter Panel (Sidebar) */}
          <aside
            id="filter-panel"
            className={`lg:col-span-1 ${
              isFilterOpen ? 'block' : 'hidden lg:block'
            }`}
            aria-label="Filter options"
          >
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <FilterPanel
                filters={filters}
                onFilterChange={setFilters}
                sortBy={sortBy}
                onSortChange={setSortBy}
                onReset={resetFilters}
              />
            </div>
          </aside>

          {/* Results */}
          <div className="lg:col-span-3">
            {/* Results Count */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-gray-600">
                <span className="font-semibold text-gray-900">
                  {filteredDestinations.length}
                </span>{' '}
                destination{filteredDestinations.length !== 1 ? 's' : ''} found
              </p>
            </div>

            {/* Results Grid */}
            {filteredDestinations.length > 0 ? (
              <DestinationList
                destinations={filteredDestinations}
                onFavoriteToggle={handleFavoriteToggle}
                isFavorite={isFavorite}
                columns={3}
              />
            ) : (
              <EmptyState
                title="No Destinations Found"
                description="Try adjusting your search or filters to find what you're looking for."
                actionLabel="Clear Filters"
                onAction={resetFilters}
                icon={
                  <SearchIcon
                    className="h-10 w-10 text-gray-400"
                    aria-hidden="true"
                  />
                }
              />
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default SearchPage;
