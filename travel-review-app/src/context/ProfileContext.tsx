import React, { createContext, useContext, useCallback, useMemo } from 'react';
import { ProfileContextType, UserProfile, Review } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Initial profile state
const initialProfile: UserProfile = {
  favorites: [],
  reviews: [],
};

// Create context with undefined default
const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

// Provider component
interface ProfileProviderProps {
  children: React.ReactNode;
}

export const ProfileProvider: React.FC<ProfileProviderProps> = ({ children }) => {
  const [profile, setProfile] = useLocalStorage<UserProfile>(
    'travel-review-profile',
    initialProfile
  );

  // Add a destination to favorites
  const addFavorite = useCallback((destinationId: string) => {
    setProfile((prev) => {
      if (prev.favorites.includes(destinationId)) {
        return prev;
      }
      return {
        ...prev,
        favorites: [...prev.favorites, destinationId],
      };
    });
  }, [setProfile]);

  // Remove a destination from favorites
  const removeFavorite = useCallback((destinationId: string) => {
    setProfile((prev) => ({
      ...prev,
      favorites: prev.favorites.filter((id) => id !== destinationId),
    }));
  }, [setProfile]);

  // Check if a destination is a favorite
  const isFavorite = useCallback(
    (destinationId: string): boolean => {
      return profile.favorites.includes(destinationId);
    },
    [profile.favorites]
  );

  // Add a new review
  const addReview = useCallback((reviewData: Omit<Review, 'id'>) => {
    const newReview: Review = {
      ...reviewData,
      id: `user-review-${Date.now()}`,
    };
    setProfile((prev) => ({
      ...prev,
      reviews: [newReview, ...prev.reviews],
    }));
  }, [setProfile]);

  // Delete a review
  const deleteReview = useCallback((reviewId: string) => {
    setProfile((prev) => ({
      ...prev,
      reviews: prev.reviews.filter((review) => review.id !== reviewId),
    }));
  }, [setProfile]);

  // Get all user reviews
  const getUserReviews = useCallback((): Review[] => {
    return profile.reviews;
  }, [profile.reviews]);

  // Memoize context value to prevent unnecessary re-renders
  const contextValue = useMemo<ProfileContextType>(
    () => ({
      profile,
      addFavorite,
      removeFavorite,
      isFavorite,
      addReview,
      deleteReview,
      getUserReviews,
    }),
    [
      profile,
      addFavorite,
      removeFavorite,
      isFavorite,
      addReview,
      deleteReview,
      getUserReviews,
    ]
  );

  return (
    <ProfileContext.Provider value={contextValue}>
      {children}
    </ProfileContext.Provider>
  );
};

// Custom hook to use the profile context
export const useProfile = (): ProfileContextType => {
  const context = useContext(ProfileContext);
  if (context === undefined) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};

export default ProfileContext;
