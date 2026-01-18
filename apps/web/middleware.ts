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

/**
 * Allowed origins for CORS
 * - Production web app URL
 * - Expo development URLs
 * - Mobile app custom scheme
 * - Local development
 */
const getAllowedOrigins = (): (string | RegExp)[] => {
  const origins: (string | RegExp)[] = [
    // Mobile app custom scheme
    'mekteb://',
    // Expo development
    /^exp:\/\//,
    // Local development (any localhost port)
    /^http:\/\/localhost:\d+$/,
    /^http:\/\/127\.0\.0\.1:\d+$/,
    // Android emulator
    /^http:\/\/10\.0\.2\.2:\d+$/,
  ];

  // Add production URL if configured
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;
  if (appUrl) {
    origins.push(appUrl);
  }

  // Add Vercel preview URLs
  const vercelUrl = process.env.VERCEL_URL;
  if (vercelUrl) {
    origins.push(`https://${vercelUrl}`);
  }

  return origins;
};

/**
 * Check if origin is allowed
 */
function isOriginAllowed(origin: string | null): boolean {
  if (!origin) return false;

  const allowedOrigins = getAllowedOrigins();

  return allowedOrigins.some((allowed) => {
    if (typeof allowed === 'string') {
      return origin === allowed || origin.startsWith(allowed);
    }
    return allowed.test(origin);
  });
}

/**
 * Get CORS headers for the request
 */
function getCorsHeaders(request: NextRequest): Record<string, string> {
  const origin = request.headers.get('origin');
  const isAllowed = isOriginAllowed(origin);

  // For mobile apps that don't send origin header, allow the request
  // but don't set Access-Control-Allow-Origin
  if (!origin) {
    return {
      'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
      'Access-Control-Allow-Credentials': 'true',
    };
  }

  return {
    'Access-Control-Allow-Origin': isAllowed ? origin : '',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
    'Access-Control-Allow-Credentials': 'true',
  };
}

// Custom middleware wrapper za CORS preflight handling
async function middleware(request: NextRequest) {
  const corsHeaders = getCorsHeaders(request);

  // Handle CORS preflight requests
  if (request.method === 'OPTIONS') {
    return new NextResponse(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  // Pozovi NextAuth middleware za ostale requests
  // @ts-expect-error - NextAuth v5 auth function type mismatch
  const response = await auth(request);

  // Add CORS headers to response
  if (response) {
    Object.entries(corsHeaders).forEach(([key, value]) => {
      if (value) {
        response.headers.set(key, value);
      }
    });
  }

  return response;
}

export default middleware;

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
