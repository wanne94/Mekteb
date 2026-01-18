/**
 * NextAuth.js Edge-Compatible Configuration
 *
 * Ovaj fajl sadrži samo konfiguraciju koja je kompatibilna sa Edge Runtime.
 * NE importira Prisma client koji nije kompatibilan sa Edge.
 * Koristi se u middleware.ts za provjeru autentifikacije.
 */

import type { NextAuthConfig } from 'next-auth';

export const authConfigEdge: NextAuthConfig = {
  providers: [], // Providers se ne koriste u middleware

  pages: {
    signIn: '/login',
    error: '/login',
  },

  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;

      // Public routes (dostupne svima)
      const publicRoutes = ['/login', '/o-nama', '/predmeti', '/nivoi'];
      const isHomePage = nextUrl.pathname === '/';
      const isPublicRoute = isHomePage || publicRoutes.some((route) =>
        nextUrl.pathname.startsWith(route)
      );

      // Public API routes (auth, mobile login, health check)
      const publicApiRoutes = [
        '/api/auth',           // NextAuth handlers
        '/api/mobile/auth/login', // Mobile login
        '/api/health',         // Health check
        '/api/public',         // Public endpoints
      ];
      const isPublicApiRoute = publicApiRoutes.some((route) =>
        nextUrl.pathname.startsWith(route)
      );

      // API routes that require auth (handled by API middleware, not edge)
      const isApiRoute = nextUrl.pathname.startsWith('/api');

      // Static files (including video)
      const isStaticFile = nextUrl.pathname.match(/\.(ico|png|jpg|jpeg|svg|css|js|mov|mp4|webm|gif|webp)$/);

      // Static files always pass
      if (isStaticFile) {
        return true;
      }

      // Public API routes pass without auth
      if (isPublicApiRoute) {
        return true;
      }

      // Protected API routes - let them through to be handled by route-level auth
      // This allows the API routes to return proper JSON errors instead of redirects
      if (isApiRoute) {
        return true;
      }

      // Allow access if public route or logged in
      if (isPublicRoute || isLoggedIn) {
        return true;
      }

      // Redirect to login
      return false;
    },
  },

  session: {
    strategy: 'jwt',
  },

  trustHost: true,
};
