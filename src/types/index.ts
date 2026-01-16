export enum Category {
  Beaches = 'Beaches',
  Mountains = 'Mountains',
  Cities = 'Cities',
  Adventure = 'Adventure',
  Culture = 'Culture',
  Food = 'Food',
  Historical = 'Historical',
  Nature = 'Nature',
}

export interface Destination {
  id: string;
  name: string;
  location: string;
  description: string;
  coverImage: string;
  category: Category[];
  reviewCount: number;
  averageRating: number;
}

export interface Review {
  id: string;
  destinationId: string;
  reviewerName: string;
  rating: number;
  date: string;
  comment: string;
}

export interface UserProfile {
  favorites: string[];
  reviews: Review[];
}

export type SortBy = 'relevance' | 'rating' | 'recent';

export interface FilterOptions {
  categories: Category[];
  minRating: number;
  regions: string[];
}
