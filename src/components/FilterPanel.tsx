import React from 'react';
import { Category } from '../types';
import CategoryPill from './CategoryPill';

interface FilterPanelProps {
  selectedCategories: Category[];
  onCategoryToggle: (category: Category) => void;
  minRating: number;
  onMinRatingChange: (rating: number) => void;
  onReset: () => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({
  selectedCategories,
  onCategoryToggle,
  minRating,
  onMinRatingChange,
  onReset,
}) => {
  const categories = Object.values(Category);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Filters</h3>
        <button
          onClick={onReset}
          className="text-sm text-primary-600 hover:text-primary-700 font-medium"
        >
          Reset
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Categories</h4>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <CategoryPill
                key={category}
                category={category}
                isActive={selectedCategories.includes(category)}
                onClick={() => onCategoryToggle(category)}
              />
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">
            Minimum Rating: {minRating}+
          </h4>
          <input
            type="range"
            min="0"
            max="5"
            step="1"
            value={minRating}
            onChange={(e) => onMinRatingChange(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
            aria-label="Minimum rating filter"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Any</span>
            <span>5★</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
