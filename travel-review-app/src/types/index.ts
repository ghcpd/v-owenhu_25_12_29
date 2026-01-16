// Enum for destination categories
export enum Category {
  BEACHES = 'Beaches',
  MOUNTAINS = 'Mountains',
  CITIES = 'Cities',
  ADVENTURE = 'Adventure',
  CULTURE = 'Culture',
  FOOD = 'Food',
  HISTORICAL = 'Historical',
  NATURE = 'Nature',
}

// Enum for rating scale
export enum Rating {
  ONE = 1,
  TWO = 2,
  THREE = 3,
  FOUR = 4,
  FIVE = 5,
}

// Enum for sort options
export enum SortOption {
  RELEVANCE = 'relevance',
  RATING = 'rating',
  RECENT = 'recent',
  NAME = 'name',
}

// Enum for profile tabs
export enum ProfileTab {
  MY_REVIEWS = 'my-reviews',
  FAVORITES = 'favorites',
}

// Destination interface
export interface Destination {
  id: string;
  name: string;
  location: string;
  description: string;
  coverImage: string;
  category: Category[];
  reviewCount: number;
  averageRating: number;
  featured?: boolean;
}

// Review interface
export interface Review {
  id: string;
  destinationId: string;
  reviewerName: string;
  rating: Rating;
  date: string;
  comment: string;
}

// User profile interface
export interface UserProfile {
  favorites: string[];
  reviews: Review[];
}

// Filter options interface
export interface FilterOptions {
  categories: Category[];
  minRating: number;
  region: string;
}

// Search state interface
export interface SearchState {
  query: string;
  filters: FilterOptions;
  sortBy: SortOption;
}

// Component prop interfaces
export interface DestinationCardProps {
  destination: Destination;
  onFavoriteToggle?: (id: string) => void;
  isFavorite?: boolean;
}

export interface ReviewItemProps {
  review: Review;
  onDelete?: (id: string) => void;
  showDestination?: boolean;
  destinationName?: string;
}

export interface CategoryPillProps {
  category: Category;
  isSelected?: boolean;
  onClick?: (category: Category) => void;
}

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export interface FilterPanelProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
}

export interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onChange?: (rating: number) => void;
}

export interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

// Context types
export interface ProfileContextType {
  profile: UserProfile;
  addFavorite: (destinationId: string) => void;
  removeFavorite: (destinationId: string) => void;
  isFavorite: (destinationId: string) => boolean;
  addReview: (review: Omit<Review, 'id'>) => void;
  deleteReview: (reviewId: string) => void;
  getUserReviews: () => Review[];
}

// Utility types
export type PartialDestination = Partial<Destination>;
export type DestinationWithoutId = Omit<Destination, 'id'>;
export type ReviewFormData = Pick<Review, 'rating' | 'comment' | 'reviewerName'>;
