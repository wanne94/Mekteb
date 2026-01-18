/**
 * NextAuth.js Middleware
 *
 * Zaštita ruta i redirekcija na login stranicu
 * za neautentifikovane korisnike
 *
 * VAŽNO: Koristi auth.edge.ts umjesto auth.ts da bi izbjegao
 * Prisma client u Edge Runtime (limit 1MB za Vercel free plan)
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { auth } from './auth.edge';

// CORS headers za preflight requests
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
};

// Custom middleware wrapper za CORS preflight handling
async function middleware(request: NextRequest) {
  // Handle CORS preflight requests
  if (request.method === 'OPTIONS') {
    return new NextResponse(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  // Pozovi NextAuth middleware za ostale requests
  // @ts-expect-error - NextAuth v5 auth function type mismatch
  return auth(request);
}

export default middleware;

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
