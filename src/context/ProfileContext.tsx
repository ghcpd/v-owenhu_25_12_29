import { ReactNode, createContext, useCallback, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ProfileState, Review } from '../types';

interface ProfileContextValue extends ProfileState {
  toggleFavorite: (destinationId: string) => void;
  isFavorite: (destinationId: string) => boolean;
  addReview: (review: Review) => void;
}

const ProfileContext = createContext<ProfileContextValue | undefined>(undefined);

interface ProviderProps {
  children: ReactNode;
}

const STORAGE_KEY = 'eco-travel-profile';

export const ProfileProvider = ({ children }: ProviderProps) => {
  const [state, setState] = useLocalStorage<ProfileState>(STORAGE_KEY, {
    favorites: [],
    userReviews: [],
  });

  const toggleFavorite = useCallback((destinationId: string) => {
    setState((prev) => {
      const exists = prev.favorites.includes(destinationId);
      const favorites = exists
        ? prev.favorites.filter((id) => id !== destinationId)
        : [...prev.favorites, destinationId];
      return { ...prev, favorites };
    });
  }, []);

  const isFavorite = (destinationId: string) => state.favorites.includes(destinationId);

  const addReview = useCallback((review: Review) => {
    setState((prev) => ({ ...prev, userReviews: [review, ...prev.userReviews] }));
  }, []);

  const value = useMemo(
    () => ({ ...state, toggleFavorite, isFavorite, addReview }),
    [state, toggleFavorite, addReview]
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
};

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within ProfileProvider');
  }
  return context;
};
