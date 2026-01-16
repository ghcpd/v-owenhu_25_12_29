export const calculateAverageRating = (ratings: number[]): number => {
  if (!ratings.length) return 0;
  const sum = ratings.reduce((total, current) => total + current, 0);
  return parseFloat((sum / ratings.length).toFixed(2));
};
