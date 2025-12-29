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

export enum Region {
  NorthAmerica = 'North America',
  SouthAmerica = 'South America',
  Europe = 'Europe',
  Africa = 'Africa',
  Asia = 'Asia',
  Oceania = 'Oceania',
}

export enum SortOption {
  Relevance = 'Relevance',
  Rating = 'Rating',
  Recent = 'Recent',
}

export interface Destination {
  id: string;
  name: string;
  location: string;
  region: Region;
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

export interface ProfileState {
  favorites: string[];
  userReviews: Review[];
}

export interface FilterState {
  searchTerm: string;
  categories: Category[];
  rating: number | null;
  region: Region | null;
  sortBy: SortOption;
}
