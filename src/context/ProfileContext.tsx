import React, { createContext, useContext, ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Review } from '../types';

interface ProfileContextType {
  favorites: string[];
  reviews: Review[];
  addFavorite: (destinationId: string) => void;
  removeFavorite: (destinationId: string) => void;
  isFavorite: (destinationId: string) => boolean;
  addReview: (review: Review) => void;
  getUserReviews: (destinationId?: string) => Review[];
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

interface ProfileProviderProps {
  children: ReactNode;
}

export const ProfileProvider: React.FC<ProfileProviderProps> = ({ children }) => {
  const [favorites, setFavorites] = useLocalStorage<string[]>('travel-favorites', []);
  const [reviews, setReviews] = useLocalStorage<Review[]>('travel-reviews', []);

  const addFavorite = (destinationId: string) => {
    if (!favorites.includes(destinationId)) {
      setFavorites([...favorites, destinationId]);
    }
  };

  const removeFavorite = (destinationId: string) => {
    setFavorites(favorites.filter(id => id !== destinationId));
  };

  const isFavorite = (destinationId: string): boolean => {
    return favorites.includes(destinationId);
  };

  const addReview = (review: Review) => {
    setReviews([review, ...reviews]);
  };

  const getUserReviews = (destinationId?: string): Review[] => {
    if (destinationId) {
      return reviews.filter(review => review.destinationId === destinationId);
    }
    return reviews;
  };

  const value: ProfileContextType = {
    favorites,
    reviews,
    addFavorite,
    removeFavorite,
    isFavorite,
    addReview,
    getUserReviews,
  };

  return (
    <ProfileContext.Provider value={value}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = (): ProfileContextType => {
  const context = useContext(ProfileContext);
  if (context === undefined) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};
