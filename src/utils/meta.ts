import { BUSINESS_RATING } from '../data/business';

/**
 * Builds a meta title/description for area service pages, rotating through a
 * handful of variants so 1,038 near-identical leaf pages don't all read as
 * one boilerplate template in search results. Variant selection is a stable
 * hash of `seedKey` (the page's area/town/service slug), so the same page
 * always gets the same title/description across builds.
 *
 * Max-length proof for the default description tail (worst case with postcode):
 *   tail = "EA-registered end of tenancy clearance in Princes Risborough. HP27. Same-day. Free quote."
 *        = 87 chars
 *   budget = 155 - 87 - 2 = 66 chars
 *   total  = 66 + 2 + 87 = 155 ✓
 */

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

const TITLE_VARIANTS: Array<(service: string, town: string, postcode: string | null) => string> = [
  (service, town, postcode) =>
    postcode ? `${service} in ${town} (${postcode}) | WasteWize` : `${service} in ${town} | WasteWize`,
  (service, town) => `${service} in ${town} — Same-Day | WasteWize`,
  (service, town) => `${service} in ${town} — Free Quote | WasteWize`,
  (service, town) => `${service} in ${town} — EA Registered | WasteWize`,
  (service, town) => `${service} in ${town} — 5★ Rated | WasteWize`,
];

export function buildAreaTitle(
  service: string,
  town: string,
  postcode: string | null,
  seedKey: string,
): string {
  const base = `${service} in ${town} | WasteWize`;
  const variant = TITLE_VARIANTS[hashString(seedKey) % TITLE_VARIANTS.length](service, town, postcode);
  return variant.length <= 60 ? variant : base;
}

const DESC_TAIL_VARIANTS: Array<(service: string, town: string, postcode: string | null) => string> = [
  (service, town, postcode) =>
    postcode
      ? `EA-registered ${service} in ${town}. ${postcode}. Same-day. Free quote.`
      : `EA-registered ${service} in ${town}. Same-day. Free quote.`,
  (service, town, postcode) =>
    postcode
      ? `EA-registered ${service} in ${town}. ${postcode}. Rated 5★, ${BUSINESS_RATING.reviewCount} reviews.`
      : `EA-registered ${service} in ${town}. Rated 5★, ${BUSINESS_RATING.reviewCount} reviews.`,
  (service, town, postcode) =>
    postcode
      ? `EA-registered ${service} in ${town}. ${postcode}. Fixed price, same-day.`
      : `EA-registered ${service} in ${town}. Fixed price, same-day.`,
  (service, town, postcode) =>
    postcode
      ? `EA-registered ${service} in ${town}. ${postcode}. Free quote in 2 hours.`
      : `EA-registered ${service} in ${town}. Free quote in 2 hours.`,
];

export function buildAreaMeta(
  service: string,
  town: string,
  postcode: string | null,
  localDescription: string | null,
  seedKey: string,
): string {
  const tail = DESC_TAIL_VARIANTS[hashString(seedKey) % DESC_TAIL_VARIANTS.length](service, town, postcode);

  const budget = 155 - tail.length - 2;

  if (localDescription && budget >= 20) {
    let snippet = localDescription.slice(0, budget).trimEnd();
    snippet = snippet.replace(/[,;:\-—]+$/, '').trimEnd();
    return `${snippet}. ${tail}`;
  }

  return tail;
}
