// Single source of truth for the AggregateRating used across every page's
// LocalBusiness JSON-LD block. Update here when the review count/score changes.
export const BUSINESS_RATING = {
  '@type': 'AggregateRating',
  ratingValue: '5.0',
  reviewCount: '23',
  bestRating: '5',
  worstRating: '1',
};

// Complete LocalBusiness entity for pages that reference the business.
// Google's review-snippet validator requires `name` (and wants address/image)
// on the same node as aggregateRating — a bare @id stub is treated as an
// invalid item. Spread this after "@context" in each page's JSON-LD block.
// Business inbox — enquiry forms (FormSubmit) deliver here; mailto links use it too.
export const CONTACT_EMAIL = 'wastewizeuk@gmail.com';

export const BUSINESS_ENTITY = {
  '@type': 'LocalBusiness',
  '@id': 'https://wastewize.co.uk/#business',
  name: 'WasteWize UK',
  image: 'https://wastewize.co.uk/Wastewize-logo.webp',
  url: 'https://wastewize.co.uk',
  telephone: '+447498363345',
  priceRange: '££',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '37B Euro Storage Compound, 2B Canal Way, Ladbroke Grove',
    addressLocality: 'London',
    postalCode: 'W10 5AY',
    addressCountry: 'GB',
  },
  aggregateRating: BUSINESS_RATING,
};
