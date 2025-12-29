export const formatDate = (value: string): string => {
  const parsed = new Date(value);
  return parsed.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};
