import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import {
  extractOrgSlugFromPath,
  extractRoleFromPath,
  isPublicRoute,
  isSuperAdminRoute,
  isOrganizationRoute,
  validateTenantAccess,
  parseSession,
  mapUrlRoleToDataRole,
} from './lib/tenant/utils';
import { userIsSuperAdmin } from '@mekteb/shared';

// Middleware funkcija
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ==================== PUBLIC ROUTES ====================
  // Dozvoli pristup javnim rutama bez provjere
  if (isPublicRoute(pathname)) {
    return NextResponse.next();
  }

  // ==================== SESSION CHECK ====================
  // Provjeri da li postoji sesija u cookies
  const sessionCookie = request.cookies.get('mekteb_auth_session');

  if (!sessionCookie) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Parse session
  const session = parseSession(sessionCookie.value);
  if (!session || !session.userId) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  try {
    // ==================== SUPER ADMIN ROUTES ====================
    if (isSuperAdminRoute(pathname)) {
      // Only super admins can access /super-admin/* routes
      if (!userIsSuperAdmin(session.userId)) {
        // Redirect to their default organization
        return NextResponse.redirect(new URL('/choose-organization', request.url));
      }

      // Super admin has access - continue
      return NextResponse.next();
    }

    // ==================== ORGANIZATION ROUTES ====================
    if (isOrganizationRoute(pathname)) {
      // Extract organization slug and role from path
      const orgSlug = extractOrgSlugFromPath(pathname);
      const routeRole = extractRoleFromPath(pathname);

      if (!orgSlug) {
        return NextResponse.redirect(new URL('/choose-organization', request.url));
      }

      // Map URL role to data role (e.g., "roditelj" -> "parent")
      const dataRole = routeRole ? mapUrlRoleToDataRole(routeRole) : undefined;

      // Validate tenant access using the data role
      const accessError = validateTenantAccess(session.userId, orgSlug, dataRole);

      if (accessError) {
        console.error(`Tenant access denied: ${accessError}`);
        // Redirect to choose organization page
        return NextResponse.redirect(new URL('/choose-organization', request.url));
      }

      // Access granted - continue
      // Add tenant context to headers for server components
      const response = NextResponse.next();
      response.headers.set('x-tenant-org-slug', orgSlug);
      response.headers.set('x-tenant-user-id', session.userId);
      if (routeRole) {
        response.headers.set('x-tenant-role', routeRole);
      }

      return response;
    }

    // ==================== LEGACY ROUTES (BACKWARD COMPATIBILITY) ====================
    // Handle old routes like /admin, /mualim, /roditelj, /dijete
    // Redirect them to choose organization page
    const legacyRoutes = ['/admin', '/mualim', '/roditelj', '/dijete'];
    if (legacyRoutes.some(route => pathname.startsWith(route))) {
      return NextResponse.redirect(new URL('/choose-organization', request.url));
    }

    // ==================== DEFAULT ====================
    // Unknown route - allow but warn
    console.warn(`Unknown route pattern: ${pathname}`);
    return NextResponse.next();
  } catch (error) {
    // Ako postoji greška, redirectuj na login
    console.error('Middleware error:', error);
    return NextResponse.redirect(new URL('/login', request.url));
  }
}

// Konfiguracija: definiši koje rute middleware treba da prati
export const config = {
  matcher: [
    /*
     * Match all request paths except for static files and API routes
     */
    '/((?!api|_next/static|_next/image|images|favicon\\.ico|.*\\.(?:jpg|jpeg|png|gif|svg|ico|webp|mov|mp4|webm|txt)).*)',
  ],
};
