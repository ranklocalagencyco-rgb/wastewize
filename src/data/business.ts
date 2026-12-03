// Google review figures shown as visible text (ReviewsWidget, area meta
// descriptions). Not emitted as aggregateRating in JSON-LD: Google does not
// show review stars for a business's own reviews of itself on LocalBusiness
// markup. Update reviewCount here when the Google Business Profile count changes.
export const BUSINESS_RATING = {
  '@type': 'AggregateRating',
  ratingValue: '5.0',
  reviewCount: '37',
  bestRating: '5',
  worstRating: '1',
};

// Business inbox — enquiry forms (FormSubmit) deliver here; mailto links use it too.
export const CONTACT_EMAIL = 'wastewizeuk@gmail.com';

// Complete LocalBusiness entity for pages that reference the business.
// Spread this after "@context" in each page's JSON-LD block.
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
};
