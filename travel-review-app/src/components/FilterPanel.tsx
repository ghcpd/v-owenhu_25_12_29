import React from 'react';
import { Filter, X } from 'lucide-react';
import { Category, FilterPanelProps, SortOption } from '../types';
import CategoryPill from './CategoryPill';
import StarRating from './StarRating';

interface ExtendedFilterPanelProps extends FilterPanelProps {
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onReset?: () => void;
}

const FilterPanel: React.FC<ExtendedFilterPanelProps> = ({
  filters,
  onFilterChange,
  sortBy,
  onSortChange,
  onReset,
}) => {
  const allCategories = Object.values(Category);

  const toggleCategory = (category: Category) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    onFilterChange({ ...filters, categories: newCategories });
  };

  const handleRatingChange = (rating: number) => {
    onFilterChange({ ...filters, minRating: rating });
  };

  const hasActiveFilters =
    filters.categories.length > 0 || filters.minRating > 0 || filters.region !== '';

  return (
    <div className="space-y-6">
      {/* Header with Reset */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-gray-500" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
        </div>
        {hasActiveFilters && onReset && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            Reset
          </button>
        )}
      </div>

      {/* Sort Options */}
      <div>
        <label
          htmlFor="sort-select"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Sort by
        </label>
        <select
          id="sort-select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
        >
          <option value={SortOption.RELEVANCE}>Relevance</option>
          <option value={SortOption.RATING}>Highest Rated</option>
          <option value={SortOption.RECENT}>Most Reviews</option>
          <option value={SortOption.NAME}>Name (A-Z)</option>
        </select>
      </div>

      {/* Category Filter */}
      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-3">Categories</h3>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {allCategories.map((category) => (
            <CategoryPill
              key={category}
              category={category}
              isSelected={filters.categories.includes(category)}
              onClick={toggleCategory}
            />
          ))}
        </div>
      </div>

      {/* Minimum Rating Filter */}
      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-3">
          Minimum Rating
        </h3>
        <div className="flex items-center gap-4">
          <StarRating
            rating={filters.minRating}
            interactive
            onChange={handleRatingChange}
            size="lg"
          />
          <span className="text-sm text-gray-600">
            {filters.minRating > 0
              ? `${filters.minRating}+ stars`
              : 'Any rating'}
          </span>
        </div>
        {filters.minRating > 0 && (
          <button
            type="button"
            onClick={() => handleRatingChange(0)}
            className="mt-2 text-sm text-primary-600 hover:text-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded"
          >
            Clear rating filter
          </button>
        )}
      </div>

      {/* Region Filter */}
      <div>
        <label
          htmlFor="region-input"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Region
        </label>
        <input
          id="region-input"
          type="text"
          value={filters.region}
          onChange={(e) =>
            onFilterChange({ ...filters, region: e.target.value })
          }
          placeholder="e.g., Asia, Europe..."
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
        />
      </div>

      {/* Active Filters Summary */}
      {hasActiveFilters && (
        <div className="rounded-lg bg-primary-50 p-4">
          <p className="text-sm font-medium text-primary-800">
            Active filters:
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {filters.categories.map((cat) => (
              <span
                key={cat}
                className="inline-flex items-center gap-1 rounded-full bg-primary-100 px-3 py-1 text-xs font-medium text-primary-700"
              >
                {cat}
                <button
                  type="button"
                  onClick={() => toggleCategory(cat)}
                  className="hover:text-primary-900 focus:outline-none"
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
                  onClick={() => handleRatingChange(0)}
                  className="hover:text-primary-900 focus:outline-none"
                  aria-label="Remove rating filter"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              </span>
            )}
            {filters.region && (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary-100 px-3 py-1 text-xs font-medium text-primary-700">
                {filters.region}
                <button
                  type="button"
                  onClick={() => onFilterChange({ ...filters, region: '' })}
                  className="hover:text-primary-900 focus:outline-none"
                  aria-label="Remove region filter"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterPanel;
