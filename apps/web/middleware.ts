/**
 * NextAuth.js Middleware
 *
 * Zaštita ruta i redirekcija na login stranicu
 * za neautentifikovane korisnike
 */

import { auth } from './auth';
import { NextResponse } from 'next/server';

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;

  // Public routes (dostupne svima)
  const publicRoutes = ['/login', '/api/auth', '/o-nama', '/predmeti', '/nivoi'];
  const isHomePage = nextUrl.pathname === '/';
  const isPublicRoute = isHomePage || publicRoutes.some((route) =>
    nextUrl.pathname.startsWith(route)
  );

  // API routes (skip middleware)
  const isApiRoute = nextUrl.pathname.startsWith('/api');

  // Static files
  const isStaticFile = nextUrl.pathname.match(/\.(ico|png|jpg|jpeg|svg|css|js)$/);

  if (isStaticFile || isApiRoute) {
    return NextResponse.next();
  }

  // Redirect to login if not authenticated and trying to access protected route
  if (!isLoggedIn && !isPublicRoute) {
    const loginUrl = new URL('/login', nextUrl.origin);
    loginUrl.searchParams.set('callbackUrl', nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Dozvoljavamo pristup /login stranici čak i kada je korisnik ulogovan
  // Ovo omogućava promjenu korisnika bez prethodnog logout-a

  return NextResponse.next();
});

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
