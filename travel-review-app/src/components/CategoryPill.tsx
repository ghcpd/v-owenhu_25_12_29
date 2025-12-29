import React from 'react';
import { Category, CategoryPillProps } from '../types';

const CategoryPill: React.FC<CategoryPillProps> = ({
  category,
  isSelected = false,
  onClick,
}) => {
  const categoryIcons: Record<Category, string> = {
    [Category.BEACHES]: '🏖️',
    [Category.MOUNTAINS]: '⛰️',
    [Category.CITIES]: '🏙️',
    [Category.ADVENTURE]: '🎯',
    [Category.CULTURE]: '🎭',
    [Category.FOOD]: '🍜',
    [Category.HISTORICAL]: '🏛️',
    [Category.NATURE]: '🌿',
  };

  const handleClick = () => {
    if (onClick) {
      onClick(category);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === 'Enter' || e.key === ' ') && onClick) {
      e.preventDefault();
      onClick(category);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
        isSelected
          ? 'bg-primary-600 text-white shadow-md hover:bg-primary-700'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-gray-900'
      }`}
      aria-pressed={isSelected}
      role="button"
    >
      <span aria-hidden="true">{categoryIcons[category]}</span>
      <span>{category}</span>
    </button>
  );
};

export default CategoryPill;
