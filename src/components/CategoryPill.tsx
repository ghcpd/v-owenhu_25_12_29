import React from 'react';
import { Link } from 'react-router-dom';
import { Category } from '../types';

interface CategoryPillProps {
  category: Category;
  isActive?: boolean;
  onClick?: () => void;
}

const CategoryPill: React.FC<CategoryPillProps> = ({ category, isActive = false, onClick }) => {
  if (onClick) {
    return (
      <button
        onClick={onClick}
        className={`px-4 py-2 rounded-full font-medium transition-all min-w-[44px] min-h-[44px] ${
          isActive
            ? 'bg-primary-600 text-white shadow-md'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
      >
        {category}
      </button>
    );
  }

  return (
    <Link
      to={`/category/${category}`}
      className="px-4 py-2 rounded-full font-medium bg-gray-100 text-gray-700 hover:bg-primary-100 hover:text-primary-700 transition-all min-w-[44px] min-h-[44px] inline-block text-center"
    >
      {category}
    </Link>
  );
};

export default CategoryPill;
