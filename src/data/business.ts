// Single source of truth for the AggregateRating used across every page's
// LocalBusiness JSON-LD block. Update here when the review count/score changes.
export const BUSINESS_RATING = {
  '@type': 'AggregateRating',
  ratingValue: '5.0',
  reviewCount: '23',
  bestRating: '5',
  worstRating: '1',
};
