import React, { useState, useMemo } from 'react';
import { useProfile } from '../context/ProfileContext';
import DestinationList from '../components/DestinationList';
import ReviewItem from '../components/ReviewItem';
import EmptyState from '../components/EmptyState';
import { mockDestinations } from '../data/mockDestinations';

type TabType = 'reviews' | 'favorites';

const ProfilePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('reviews');
  const { favorites, getUserReviews } = useProfile();

  const userReviews = getUserReviews();

  const favoriteDestinations = useMemo(() => {
    return mockDestinations.filter((dest) => favorites.includes(dest.id));
  }, [favorites]);

  return (
    <main className="container mx-auto px-4 py-8" role="main">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">My Profile</h1>

        <div className="mb-8" role="tablist">
          <div className="flex border-b border-gray-200">
            <button
              role="tab"
              aria-selected={activeTab === 'reviews'}
              aria-controls="reviews-panel"
              onClick={() => setActiveTab('reviews')}
              className={`px-6 py-3 font-medium transition-colors border-b-2 min-w-[44px] min-h-[44px] ${
                activeTab === 'reviews'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              My Reviews ({userReviews.length})
            </button>
            <button
              role="tab"
              aria-selected={activeTab === 'favorites'}
              aria-controls="favorites-panel"
              onClick={() => setActiveTab('favorites')}
              className={`px-6 py-3 font-medium transition-colors border-b-2 min-w-[44px] min-h-[44px] ${
                activeTab === 'favorites'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              Favorites ({favoriteDestinations.length})
            </button>
          </div>
        </div>

        <div>
          {activeTab === 'reviews' && (
            <div id="reviews-panel" role="tabpanel" aria-labelledby="reviews-tab">
              {userReviews.length > 0 ? (
                <div className="space-y-6">
                  {userReviews.map((review) => {
                    const destination = mockDestinations.find(
                      (d) => d.id === review.destinationId
                    );
                    return (
                      <div key={review.id}>
                        {destination && (
                          <div className="mb-2">
                            <a
                              href={`/destination/${destination.id}`}
                              className="text-lg font-semibold text-primary-600 hover:text-primary-700"
                            >
                              {destination.name}, {destination.location}
                            </a>
                          </div>
                        )}
                        <ReviewItem review={review} />
                      </div>
                    );
                  })}
                </div>
              ) : (
                <EmptyState
                  icon="review"
                  title="No reviews yet"
                  message="Start exploring destinations and share your travel experiences with the community!"
                />
              )}
            </div>
          )}

          {activeTab === 'favorites' && (
            <div id="favorites-panel" role="tabpanel" aria-labelledby="favorites-tab">
              {favoriteDestinations.length > 0 ? (
                <DestinationList destinations={favoriteDestinations} columns={3} />
              ) : (
                <EmptyState
                  icon="heart"
                  title="No favorites yet"
                  message="Save your favorite destinations to easily find them later!"
                />
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default ProfilePage;
