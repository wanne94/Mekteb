/**
 * NextAuth.js Middleware
 *
 * Zaštita ruta i redirekcija na login stranicu
 * za neautentifikovane korisnike
 *
 * VAŽNO: Koristi auth.edge.ts umjesto auth.ts da bi izbjegao
 * Prisma client u Edge Runtime (limit 1MB za Vercel free plan)
 */

import { auth } from './auth.edge';

export default auth;

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
