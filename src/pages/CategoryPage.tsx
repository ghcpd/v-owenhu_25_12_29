import React, { useMemo } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import DestinationList from '../components/DestinationList';
import { mockDestinations } from '../data/mockDestinations';
import { Category } from '../types';

const CategoryPage: React.FC = () => {
  const { categoryName } = useParams<{ categoryName: string }>();

  const isValidCategory = categoryName && Object.values(Category).includes(categoryName as Category);

  const categoryDestinations = useMemo(() => {
    if (!categoryName) return [];
    return mockDestinations.filter((dest) =>
      dest.category.includes(categoryName as Category)
    );
  }, [categoryName]);

  if (!isValidCategory) {
    return <Navigate to="/" replace />;
  }

  const categoryDescriptions: Record<Category, string> = {
    [Category.Beaches]: 'Discover pristine coastlines, crystal-clear waters, and sandy shores perfect for relaxation and water activities.',
    [Category.Mountains]: 'Explore majestic peaks, scenic trails, and breathtaking alpine landscapes that challenge and inspire.',
    [Category.Cities]: 'Experience vibrant urban centers with rich culture, iconic landmarks, and diverse culinary scenes.',
    [Category.Adventure]: 'Embark on thrilling experiences and adrenaline-pumping activities in stunning natural settings.',
    [Category.Culture]: 'Immerse yourself in local traditions, historic sites, and authentic cultural experiences.',
    [Category.Food]: 'Savor world-class cuisine, local delicacies, and unforgettable gastronomic journeys.',
    [Category.Historical]: 'Journey through time at ancient ruins, historic monuments, and UNESCO World Heritage sites.',
    [Category.Nature]: 'Connect with the natural world in pristine wilderness areas and stunning natural landscapes.',
  };

  return (
    <main className="container mx-auto px-4 py-8" role="main">
      <div className="mb-12">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">{categoryName}</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            {categoryDescriptions[categoryName as Category]}
          </p>
        </div>
      </div>

      {categoryDestinations.length > 0 ? (
        <>
          <div className="mb-6">
            <p className="text-gray-600">
              Showing <span className="font-semibold">{categoryDestinations.length}</span>{' '}
              {categoryDestinations.length === 1 ? 'destination' : 'destinations'}
            </p>
          </div>
          <DestinationList destinations={categoryDestinations} columns={3} />
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No destinations found in this category</p>
        </div>
      )}
    </main>
  );
};

export default CategoryPage;
