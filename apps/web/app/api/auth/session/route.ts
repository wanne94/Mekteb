/**
 * Authentication Session API Route
 *
 * GET /api/auth/session - Get current user session
 * Koristi NextAuth v5 auth() funkciju
 */

import { NextResponse } from 'next/server';
import { auth } from '../../../../auth';

export async function GET() {
  try {
    const session = await auth();

    // Uvijek vraćaj 200 - prazan objekat ako nema sesije
    // Ovo je ispravno ponašanje za NextAuth SessionProvider
    return NextResponse.json(session ?? {});
  } catch {
    // Čak i na grešku, vraćaj prazan objekat sa 200
    return NextResponse.json({});
  }
}
