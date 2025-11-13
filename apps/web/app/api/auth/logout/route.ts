/**
 * Authentication Logout API Route
 *
 * POST /api/auth/logout - Clear user session
 */

import { NextRequest, NextResponse } from 'next/server';
import { logger } from '../../../../lib/utils/logger';

export async function POST(request: NextRequest) {
  try {
    logger.info('User logged out');

    // Vrati response sa instrukcijom da se obriše cookie
    const response = NextResponse.json({ success: true });

    // Setuj cookie sa max-age=0 da ga obrišemo
    response.cookies.set('mekteb_auth_session', '', {
      path: '/',
      maxAge: 0,
    });

    return response;
  } catch (error) {
    logger.error('Logout error:', error);
    return NextResponse.json(
      { error: 'Greška prilikom odjave' },
      { status: 500 }
    );
  }
}
