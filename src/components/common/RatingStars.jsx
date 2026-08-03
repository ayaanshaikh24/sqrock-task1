import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

export default function RatingStars({ rating, reviews, size = 'sm' }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.4;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  const starSizeClass = size === 'lg' ? 'text-lg' : 'text-xs';

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center text-amber-400">
        {[...Array(fullStars)].map((_, i) => (
          <FaStar key={`full-${i}`} className={starSizeClass} />
        ))}
        {hasHalfStar && <FaStarHalfAlt className={starSizeClass} />}
        {[...Array(emptyStars)].map((_, i) => (
          <FaRegStar key={`empty-${i}`} className={`${starSizeClass} text-gray-600`} />
        ))}
      </div>
      <span className="text-xs font-semibold text-white/90">{rating}</span>
      {reviews !== undefined && (
        <span className="text-xs text-gray-400">({reviews})</span>
      )}
    </div>
  );
}
