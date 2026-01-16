import { ChangeEvent } from 'react';
import { Category, FilterState, Region, SortOption } from '../types';

interface Props {
  filter: FilterState;
  onFilterChange: (update: Partial<FilterState>) => void;
}

const ratingSteps = [5, 4.5, 4, 3.5];

export const FilterPanel = ({ filter, onFilterChange }: Props) => {
  const toggleCategory = (value: Category) => {
    const exists = filter.categories.includes(value);
    const categories = exists
      ? filter.categories.filter((cat) => cat !== value)
      : [...filter.categories, value];
    onFilterChange({ categories });
  };

  const handleRating = (value: number | null) => {
    onFilterChange({ rating: value });
  };

  const handleRegion = (event: ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value as Region | '';
    onFilterChange({ region: value ? (value as Region) : null });
  };

  const handleSort = (event: ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({ sortBy: event.target.value as SortOption });
  };

  return (
    <div className="card-surface rounded-2xl p-4 shadow-sm" aria-label="Filters">
      <div className="space-y-4">
        <div>
          <p className="text-sm font-semibold text-slate-800">Categories</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {Object.values(Category).map((cat) => (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                className={`rounded-full px-3 py-1 text-xs font-semibold focus-outline ${
                  filter.categories.includes(cat)
                    ? 'bg-primary-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
                aria-pressed={filter.categories.includes(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-800">Minimum rating</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              onClick={() => handleRating(null)}
              className={`rounded-full px-3 py-1 text-xs font-semibold focus-outline ${
                filter.rating === null ? 'bg-primary-50 text-primary-700' : 'bg-slate-100 text-slate-700'
              }`}
            >
              Any
            </button>
            {ratingSteps.map((step) => (
              <button
                key={step}
                onClick={() => handleRating(step)}
                className={`rounded-full px-3 py-1 text-xs font-semibold focus-outline ${
                  filter.rating === step ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
                aria-pressed={filter.rating === step}
              >
                {step.toFixed(1)}+
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="text-sm font-semibold text-slate-800">
            Region
            <select
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm focus-outline"
              value={filter.region ?? ''}
              onChange={handleRegion}
              aria-label="Filter by region"
            >
              <option value="">All regions</option>
              {Object.values(Region).map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm font-semibold text-slate-800">
            Sort by
            <select
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm focus-outline"
              value={filter.sortBy}
              onChange={handleSort}
              aria-label="Sort results"
            >
              {Object.values(SortOption).map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </div>
  );
};
