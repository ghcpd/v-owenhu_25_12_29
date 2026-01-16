import { Review } from '../types';

/**
 * Calculate the average rating from a list of reviews
 * @param reviews - Array of reviews
 * @returns Average rating rounded to 1 decimal place
 */
export function calculateAverageRating(reviews: Review[]): number {
  if (reviews.length === 0) {
    return 0;
  }

  const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
  const average = sum / reviews.length;
  
  return Math.round(average * 10) / 10;
}

/**
 * Calculate rating distribution from reviews
 * @param reviews - Array of reviews
 * @returns Object with count for each rating (1-5)
 */
export function calculateRatingDistribution(
  reviews: Review[]
): Record<number, number> {
  const distribution: Record<number, number> = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
  };

  reviews.forEach((review) => {
    if (review.rating >= 1 && review.rating <= 5) {
      distribution[review.rating]++;
    }
  });

  return distribution;
}

/**
 * Calculate rating percentage distribution
 * @param reviews - Array of reviews
 * @returns Object with percentage for each rating (1-5)
 */
export function calculateRatingPercentages(
  reviews: Review[]
): Record<number, number> {
  const distribution = calculateRatingDistribution(reviews);
  const total = reviews.length;

  if (total === 0) {
    return { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  }

  return {
    1: Math.round((distribution[1] / total) * 100),
    2: Math.round((distribution[2] / total) * 100),
    3: Math.round((distribution[3] / total) * 100),
    4: Math.round((distribution[4] / total) * 100),
    5: Math.round((distribution[5] / total) * 100),
  };
}

export default calculateAverageRating;
