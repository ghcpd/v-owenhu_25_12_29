import React from 'react';
import { StarRatingProps } from '../types';

const StarRating: React.FC<StarRatingProps> = ({
  rating,
  maxRating = 5,
  size = 'md',
  interactive = false,
  onChange,
}) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  };

  const handleClick = (value: number) => {
    if (interactive && onChange) {
      onChange(value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, value: number) => {
    if (interactive && onChange && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onChange(value);
    }
  };

  return (
    <div
      className="flex items-center gap-0.5"
      role={interactive ? 'radiogroup' : 'img'}
      aria-label={interactive ? 'Rating selection' : `Rating: ${rating} out of ${maxRating} stars`}
    >
      {Array.from({ length: maxRating }, (_, index) => {
        const value = index + 1;
        const isFilled = value <= rating;
        const isHalfFilled = value - 0.5 === rating;

        return (
          <span
            key={index}
            role={interactive ? 'radio' : undefined}
            aria-checked={interactive ? isFilled : undefined}
            aria-label={interactive ? `${value} star${value > 1 ? 's' : ''}` : undefined}
            tabIndex={interactive ? 0 : undefined}
            onClick={() => handleClick(value)}
            onKeyDown={(e) => handleKeyDown(e, value)}
            className={`${
              interactive
                ? 'cursor-pointer hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-primary-500 rounded'
                : ''
            }`}
          >
            <svg
              className={`${sizeClasses[size]} ${
                isFilled || isHalfFilled ? 'text-accent-400' : 'text-gray-300'
              }`}
              fill={isFilled ? 'currentColor' : 'none'}
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
              aria-hidden="true"
            >
              {isHalfFilled ? (
                <defs>
                  <linearGradient id={`half-star-${index}`}>
                    <stop offset="50%" stopColor="currentColor" />
                    <stop offset="50%" stopColor="transparent" />
                  </linearGradient>
                </defs>
              ) : null}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                fill={isHalfFilled ? `url(#half-star-${index})` : isFilled ? 'currentColor' : 'none'}
                d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
              />
            </svg>
          </span>
        );
      })}
    </div>
  );
};

export default StarRating;
