import { SERVICES_DATABASE } from './serviceData';

export const CANONICAL_HOST = 'www.ecomvanta.in';
export const APEX_HOST = 'ecomvanta.in';
export const CANONICAL_ORIGIN = `https://${CANONICAL_HOST}`;

/**
 * Permanent 301 redirects consolidating near-duplicate service routes into their
 * recommended canonical primary URLs (SEO-05, SEO-06, SEO-07).
 */
export const CANONICAL_SERVICE_REDIRECTS: Record<string, string> = {
  '/rating-and-review-management-services': '/ecommerce-rating-and-review-management-services',
  '/whatsapp-integration': '/whatsapp-integration-services',
  '/marketing-whatsapp-sms-voice': '/sms-voice-call-whatsapp-marketing-services',
};

export const DEPRECATED_SERVICE_SLUGS = new Set<string>(
  Object.keys(CANONICAL_SERVICE_REDIRECTS).map((path) => path.replace(/^\/+/, ''))
);

/**
 * Validates that a dynamic [serviceSlug] matches an approved service route.
 * Rejects unknown slugs, deprecated duplicate slugs, and file-like paths so
 * nonexistent URLs return a genuine HTTP 404 instead of a generic template.
 */
export function isApprovedServiceSlug(
  slug: string | undefined | null,
  cmsServices?: Record<string, unknown> | null
): boolean {
  if (!slug || typeof slug !== 'string') return false;
  const trimmed = slug.trim();
  if (!trimmed || trimmed.includes('.') || trimmed.includes('/')) return false;
  if (DEPRECATED_SERVICE_SLUGS.has(trimmed)) return false;

  if (Object.prototype.hasOwnProperty.call(SERVICES_DATABASE, trimmed)) {
    return true;
  }
  if (cmsServices && Object.prototype.hasOwnProperty.call(cmsServices, trimmed)) {
    return true;
  }
  return false;
}
