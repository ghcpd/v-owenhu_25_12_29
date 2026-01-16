import React, { useState, useMemo } from 'react';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import DestinationList from '../components/DestinationList';
import EmptyState from '../components/EmptyState';
import { mockDestinations } from '../data/mockDestinations';
import { Category, SortBy } from '../types';
import { useDebounce } from '../hooks/useDebounce';

const SearchPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState<SortBy>('relevance');

  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  const handleCategoryToggle = (category: Category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleReset = () => {
    setSelectedCategories([]);
    setMinRating(0);
  };

  const filteredDestinations = useMemo(() => {
    let results = mockDestinations;

    if (debouncedSearchQuery) {
      const query = debouncedSearchQuery.toLowerCase();
      results = results.filter(
        (dest) =>
          dest.name.toLowerCase().includes(query) ||
          dest.location.toLowerCase().includes(query) ||
          dest.description.toLowerCase().includes(query)
      );
    }

    if (selectedCategories.length > 0) {
      results = results.filter((dest) =>
        dest.category.some((cat) => selectedCategories.includes(cat))
      );
    }

    if (minRating > 0) {
      results = results.filter((dest) => dest.averageRating >= minRating);
    }

    const sorted = [...results];
    if (sortBy === 'rating') {
      sorted.sort((a, b) => b.averageRating - a.averageRating);
    } else if (sortBy === 'recent') {
      sorted.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return sorted;
  }, [debouncedSearchQuery, selectedCategories, minRating, sortBy]);

  return (
    <main className="container mx-auto px-4 py-8" role="main">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Search Destinations</h1>
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search by name, location, or description..."
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <FilterPanel
            selectedCategories={selectedCategories}
            onCategoryToggle={handleCategoryToggle}
            minRating={minRating}
            onMinRatingChange={setMinRating}
            onReset={handleReset}
          />
        </aside>

        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-6">
            <p className="text-gray-600">
              Found <span className="font-semibold">{filteredDestinations.length}</span>{' '}
              {filteredDestinations.length === 1 ? 'destination' : 'destinations'}
            </p>
            <div className="flex items-center gap-2">
              <label htmlFor="sort-by" className="text-sm text-gray-600">
                Sort by:
              </label>
              <select
                id="sort-by"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortBy)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="relevance">Relevance</option>
                <option value="rating">Highest Rating</option>
                <option value="recent">Most Reviewed</option>
              </select>
            </div>
          </div>

          {filteredDestinations.length > 0 ? (
            <DestinationList destinations={filteredDestinations} columns={3} />
          ) : (
            <EmptyState
              icon="search"
              title="No destinations found"
              message="Try adjusting your search criteria or filters to find what you're looking for."
            />
          )}
        </div>
      </div>
    </main>
  );
};

export default SearchPage;
