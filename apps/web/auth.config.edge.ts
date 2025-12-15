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
      const publicRoutes = ['/login', '/api/auth', '/o-nama', '/predmeti', '/nivoi'];
      const isHomePage = nextUrl.pathname === '/';
      const isPublicRoute = isHomePage || publicRoutes.some((route) =>
        nextUrl.pathname.startsWith(route)
      );

      // API routes (skip middleware)
      const isApiRoute = nextUrl.pathname.startsWith('/api');

      // Static files (including video)
      const isStaticFile = nextUrl.pathname.match(/\.(ico|png|jpg|jpeg|svg|css|js|mov|mp4|webm|gif|webp)$/);

      if (isStaticFile || isApiRoute) {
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
