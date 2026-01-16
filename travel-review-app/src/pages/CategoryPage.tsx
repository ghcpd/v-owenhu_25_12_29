import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Tag } from 'lucide-react';
import { DestinationList, EmptyState } from '../components';
import {
  mockDestinations,
  categoryDescriptions,
} from '../data/mockDestinations';
import { useProfile } from '../context/ProfileContext';
import { Category } from '../types';

const CategoryPage: React.FC = () => {
  const { name } = useParams<{ name: string }>();
  const { isFavorite, addFavorite, removeFavorite } = useProfile();

  // Convert URL param to Category enum
  const category = useMemo((): Category | undefined => {
    if (!name) return undefined;
    const normalizedName = name.toLowerCase();
    return Object.values(Category).find(
      (cat) => cat.toLowerCase() === normalizedName
    );
  }, [name]);

  // Filter destinations by category
  const filteredDestinations = useMemo(() => {
    if (!category) return [];
    return mockDestinations.filter((dest) => dest.category.includes(category));
  }, [category]);

  const handleFavoriteToggle = (id: string) => {
    if (isFavorite(id)) {
      removeFavorite(id);
    } else {
      addFavorite(id);
    }
  };

  // Get category icon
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

  if (!category) {
    return (
      <main role="main" className="py-16">
        <EmptyState
          title="Category Not Found"
          description="The category you're looking for doesn't exist."
          actionLabel="Browse All Destinations"
          onAction={() => (window.location.href = '/search')}
        />
      </main>
    );
  }

  const description =
    categoryDescriptions[category] ||
    'Explore amazing destinations in this category.';

  return (
    <main role="main" id="main-content" className="min-h-screen bg-gray-50">
      {/* Category Header */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          {/* Back Link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary-100 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded-md"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>

          {/* Category Info */}
          <div className="mt-6 flex items-start gap-4">
            <span
              className="text-5xl"
              role="img"
              aria-label={category}
            >
              {categoryIcons[category]}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <Tag className="h-5 w-5 text-primary-200" aria-hidden="true" />
                <span className="text-sm font-medium uppercase tracking-wider text-primary-200">
                  Category
                </span>
              </div>
              <h1 className="mt-2 text-3xl font-display font-bold sm:text-4xl">
                {category}
              </h1>
              <p className="mt-3 max-w-2xl text-lg text-primary-100">
                {description}
              </p>
              <p className="mt-4 text-sm text-primary-200">
                {filteredDestinations.length} destination
                {filteredDestinations.length !== 1 ? 's' : ''} in this category
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Category Navigation */}
        <div className="mb-8">
          <h2 className="sr-only">Other Categories</h2>
          <div className="flex flex-wrap gap-2" role="navigation" aria-label="Categories">
            {Object.values(Category).map((cat) => (
              <Link
                key={cat}
                to={`/category/${cat.toLowerCase()}`}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
                  cat === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow-sm'
                }`}
                aria-current={cat === category ? 'page' : undefined}
              >
                <span aria-hidden="true">{categoryIcons[cat]}</span>
                {cat}
              </Link>
            ))}
          </div>
        </div>

        {/* Destinations Grid */}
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
            description={`We don't have any ${category.toLowerCase()} destinations yet. Check back soon!`}
            actionLabel="Browse All Destinations"
            onAction={() => (window.location.href = '/search')}
          />
        )}
      </div>
    </main>
  );
};

export default CategoryPage;
