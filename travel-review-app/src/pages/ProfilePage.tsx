import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Heart, MessageSquare } from 'lucide-react';
import {
  ProfileTabs,
  ReviewItem,
  DestinationList,
  EmptyState,
} from '../components';
import { useProfile } from '../context/ProfileContext';
import { mockDestinations, getDestinationById } from '../data/mockDestinations';
import { ProfileTab, Destination } from '../types';

const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const {
    profile,
    getUserReviews,
    deleteReview,
    isFavorite,
    addFavorite,
    removeFavorite,
  } = useProfile();
  const [activeTab, setActiveTab] = useState<ProfileTab>(ProfileTab.MY_REVIEWS);

  const userReviews = useMemo(() => getUserReviews(), [getUserReviews]);

  const favoriteDestinations = useMemo((): Destination[] => {
    return profile.favorites
      .map((id) => mockDestinations.find((d) => d.id === id))
      .filter((d): d is Destination => d !== undefined);
  }, [profile.favorites]);

  const handleDeleteReview = (reviewId: string) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      deleteReview(reviewId);
    }
  };

  const handleFavoriteToggle = (id: string) => {
    if (isFavorite(id)) {
      removeFavorite(id);
    } else {
      addFavorite(id);
    }
  };

  return (
    <main role="main" id="main-content" className="min-h-screen bg-gray-50">
      {/* Profile Header */}
      <div className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center sm:flex-row sm:items-start gap-6">
            {/* Avatar */}
            <div
              className="flex h-24 w-24 items-center justify-center rounded-full bg-primary-100"
              aria-hidden="true"
            >
              <User className="h-12 w-12 text-primary-600" />
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-2xl font-display font-bold text-gray-900 sm:text-3xl">
                My Profile
              </h1>
              <p className="mt-2 text-gray-600">
                Manage your reviews and favorite destinations
              </p>

              {/* Stats */}
              <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-6">
                <div className="flex items-center gap-2">
                  <MessageSquare
                    className="h-5 w-5 text-primary-600"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-gray-600">
                    <span className="font-semibold text-gray-900">
                      {userReviews.length}
                    </span>{' '}
                    review{userReviews.length !== 1 ? 's' : ''}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Heart
                    className="h-5 w-5 text-red-500"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-gray-600">
                    <span className="font-semibold text-gray-900">
                      {favoriteDestinations.length}
                    </span>{' '}
                    favorite{favoriteDestinations.length !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-8">
            <ProfileTabs
              activeTab={activeTab}
              onTabChange={setActiveTab}
              reviewCount={userReviews.length}
              favoriteCount={favoriteDestinations.length}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* My Reviews Tab */}
        {activeTab === ProfileTab.MY_REVIEWS && (
          <div
            role="tabpanel"
            id="my-reviews-panel"
            aria-labelledby="my-reviews-tab"
          >
            {userReviews.length > 0 ? (
              <div className="space-y-4">
                {userReviews.map((review) => {
                  const destination = getDestinationById(review.destinationId);
                  return (
                    <ReviewItem
                      key={review.id}
                      review={review}
                      showDestination
                      destinationName={destination?.name}
                      onDelete={handleDeleteReview}
                    />
                  );
                })}
              </div>
            ) : (
              <EmptyState
                title="No Reviews Yet"
                description="You haven't written any reviews yet. Start sharing your travel experiences!"
                actionLabel="Explore Destinations"
                onAction={() => navigate('/search')}
                icon={
                  <MessageSquare
                    className="h-10 w-10 text-gray-400"
                    aria-hidden="true"
                  />
                }
              />
            )}
          </div>
        )}

        {/* Favorites Tab */}
        {activeTab === ProfileTab.FAVORITES && (
          <div
            role="tabpanel"
            id="favorites-panel"
            aria-labelledby="favorites-tab"
          >
            {favoriteDestinations.length > 0 ? (
              <DestinationList
                destinations={favoriteDestinations}
                onFavoriteToggle={handleFavoriteToggle}
                isFavorite={isFavorite}
                columns={3}
              />
            ) : (
              <EmptyState
                title="No Favorites Yet"
                description="You haven't saved any destinations to your favorites. Start exploring!"
                actionLabel="Discover Destinations"
                onAction={() => navigate('/')}
                icon={
                  <Heart
                    className="h-10 w-10 text-gray-400"
                    aria-hidden="true"
                  />
                }
              />
            )}
          </div>
        )}
      </div>
    </main>
  );
};

export default ProfilePage;
