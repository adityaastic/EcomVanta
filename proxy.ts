import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getSiteContent } from '@/lib/cms';
import { DEFAULT_SEO_CONFIG } from '@/lib/seoTypes';
import {
  APEX_HOST,
  CANONICAL_HOST,
  CANONICAL_ORIGIN,
  CANONICAL_SERVICE_REDIRECTS,
} from '@/lib/seoRedirects';

export function proxy(request: NextRequest) {
  const { pathname, search, searchParams } = request.nextUrl;

  // Always skip Next.js internals and API routes
  if (pathname.startsWith('/_next') || pathname.startsWith('/api')) {
    return NextResponse.next();
  }

  // Extract real host and protocol (supporting Vercel / Cloudflare / reverse proxies)
  const rawHost = (
    request.headers.get('x-forwarded-host') ||
    request.headers.get('host') ||
    request.nextUrl.host ||
    ''
  )
    .split(',')[0]
    .trim()
    .toLowerCase();
  const hostname = rawHost.split(':')[0];

  const rawProto = (
    request.headers.get('x-forwarded-proto') ||
    request.nextUrl.protocol.replace(':', '') ||
    'https'
  )
    .split(',')[0]
    .trim()
    .toLowerCase();

  const isApexHost = hostname === APEX_HOST;
  const isWwwHost = hostname === CANONICAL_HOST;
  const isProductionDomain = isApexHost || isWwwHost;
  const needsDomainRedirect = isApexHost || (isWwwHost && rawProto === 'http');

  const normalizedPath =
    pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;

  // Determine path-level redirects (skipping static file extensions and admin routes)
  let pathRedirectDestination: string | null = null;
  let pathRedirectStatus: 301 | 302 = 301;

  if (!pathname.startsWith('/admin') && !pathname.includes('.')) {
    // 1. Hardcoded canonical duplicate-URL consolidations (SEO-05, SEO-06, SEO-07)
    if (Object.prototype.hasOwnProperty.call(CANONICAL_SERVICE_REDIRECTS, normalizedPath)) {
      pathRedirectDestination = CANONICAL_SERVICE_REDIRECTS[normalizedPath];
      pathRedirectStatus = 301;
    } else {
      try {
        const content = getSiteContent();
        const cfg = content.seoConfig || DEFAULT_SEO_CONFIG;
        const redirects = cfg.redirects || DEFAULT_SEO_CONFIG.redirects || [];

        // 2. Explicit Redirect Manager rules (with loop protection up to 3 hops)
        const matchedRule = redirects.find(
          (r) => r.enabled && (r.source === normalizedPath || r.source === pathname)
        );

        if (matchedRule && matchedRule.destination && matchedRule.destination !== normalizedPath) {
          let finalDestination = matchedRule.destination.trim();
          pathRedirectStatus = matchedRule.type === 302 ? 302 : 301;

          const visited = new Set<string>([normalizedPath]);
          for (let i = 0; i < 3; i++) {
            if (visited.has(finalDestination)) break;
            visited.add(finalDestination);
            if (Object.prototype.hasOwnProperty.call(CANONICAL_SERVICE_REDIRECTS, finalDestination)) {
              finalDestination = CANONICAL_SERVICE_REDIRECTS[finalDestination];
              continue;
            }
            const nextHop = redirects.find((r) => r.enabled && r.source === finalDestination);
            if (nextHop && nextHop.destination && !visited.has(nextHop.destination)) {
              finalDestination = nextHop.destination.trim();
            } else {
              break;
            }
          }

          if (finalDestination !== normalizedPath) {
            pathRedirectDestination = finalDestination;
          }
        }

        // 3. Automatic blog slug change redirects (previousSlugs)
        if (!pathRedirectDestination && normalizedPath.startsWith('/blogs/')) {
          const requestedSlug = normalizedPath.replace(/^\/blogs\//, '');
          const movedBlog = (content.blogs || []).find(
            (b) =>
              b.slug !== requestedSlug &&
              Array.isArray(b.previousSlugs) &&
              b.previousSlugs.includes(requestedSlug)
          );
          if (movedBlog && movedBlog.slug) {
            pathRedirectDestination = `/blogs/${movedBlog.slug}`;
            pathRedirectStatus = 301;
          }
        }
      } catch {
        // Fall through safely if CMS content fails to load
      }
    }
  }

  // Perform single-hop redirect when domain canonicalization and/or path redirect applies
  if (needsDomainRedirect || pathRedirectDestination) {
    const baseOrigin = isProductionDomain ? CANONICAL_ORIGIN : request.nextUrl.origin;
    let targetUrl: URL;

    if (pathRedirectDestination) {
      if (/^https?:\/\//i.test(pathRedirectDestination)) {
        targetUrl = new URL(pathRedirectDestination);
      } else {
        targetUrl = new URL(pathRedirectDestination, baseOrigin);
      }
    } else {
      targetUrl = new URL(pathname, baseOrigin);
    }

    // Preserve incoming query parameters unless destination explicitly provides its own
    if (search && !targetUrl.search) {
      targetUrl.search = search;
    }

    // Enforce canonical https://www.ecomvanta.in if destination points to apex/http production host
    if (
      targetUrl.hostname.toLowerCase() === APEX_HOST ||
      (targetUrl.hostname.toLowerCase() === CANONICAL_HOST && targetUrl.protocol === 'http:')
    ) {
      targetUrl.protocol = 'https:';
      targetUrl.hostname = CANONICAL_HOST;
      targetUrl.port = '';
    }

    const status: 301 | 302 = needsDomainRedirect && !pathRedirectDestination ? 301 : pathRedirectStatus;
    return NextResponse.redirect(targetUrl, status);
  }

  // Skip remaining page-level checks for static files with extensions
  if (pathname.includes('.')) {
    return NextResponse.next();
  }

  // Always protect admin routes from search indexing
  if (pathname.startsWith('/admin')) {
    const res = NextResponse.next();
    res.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return res;
  }

  try {
    const content = getSiteContent();
    const cfg = content.seoConfig || DEFAULT_SEO_CONFIG;

    // Apply X-Robots-Tag for global noindex or pagination/filtered URL controls
    const response = NextResponse.next();
    if (cfg.globalNoindex) {
      response.headers.set('X-Robots-Tag', 'noindex, nofollow');
      return response;
    }

    const pageParam = searchParams.get('page');
    const hasFilterParams = Array.from(searchParams.keys()).some(
      (k) => k !== 'page' && k !== 'preview'
    );

    if (cfg.paginationControl?.noindexPaginated && pageParam && pageParam !== '1') {
      response.headers.set('X-Robots-Tag', 'noindex, follow');
    } else if (cfg.paginationControl?.noindexFiltered && hasFilterParams) {
      response.headers.set('X-Robots-Tag', 'noindex, follow');
    }

    return response;
  } catch {
    return NextResponse.next();
  }
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
