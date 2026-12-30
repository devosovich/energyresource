/**
 * Google tag IDs, read from `VITE_*` environment variables at build time (see README.md). Empty = off.
 * Separate from site.ts, because the build config imports that file before these variables exist.
 */
export const GOOGLE = {
  /** Google Analytics 4: G-XXXXXXXXXX. */
  tagId: import.meta.env.VITE_GOOGLE_TAG_ID ?? '',
  /** Google Ads: AW-XXXXXXXXXX. */
  adsId: import.meta.env.VITE_GOOGLE_ADS_ID ?? '',
};
