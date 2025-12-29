import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { DestinationList } from '../components/DestinationList';
import { EmptyState } from '../components/EmptyState';
import { destinations } from '../data/mockDestinations';
import { Category } from '../types';

const CategoryPage = () => {
  const { name } = useParams();
  const categoryName = name as Category;
  const [sort, setSort] = useState<'rating' | 'reviews'>('rating');

  const filtered = useMemo(() => {
    const list = destinations.filter((destination) => destination.category.includes(categoryName));
    return [...list].sort((a, b) => (sort === 'rating' ? b.averageRating - a.averageRating : b.reviewCount - a.reviewCount));
  }, [categoryName, sort]);

  if (!categoryName || !filtered.length) {
    return <EmptyState title="Category not found" description="Try another category." />;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="section-heading">{categoryName}</h1>
          <p className="section-subtitle">Destinations curated for the {categoryName.toLowerCase()} lovers.</p>
        </div>
        <div className="flex items-center gap-3">
          <label className="text-sm font-semibold text-slate-700">
            Sort
            <select
              className="ml-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm focus-outline"
              value={sort}
              onChange={(e) => setSort(e.target.value as 'rating' | 'reviews')}
              aria-label="Sort category results"
            >
              <option value="rating">Rating</option>
              <option value="reviews">Most reviewed</option>
            </select>
          </label>
          <span className="rounded-full bg-primary-50 px-4 py-2 text-sm font-semibold text-primary-700">{filtered.length} places</span>
        </div>
      </div>
      <DestinationList destinations={filtered} />
    </div>
  );
};

export default CategoryPage;
