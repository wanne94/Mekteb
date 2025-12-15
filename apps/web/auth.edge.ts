/**
 * NextAuth.js v5 - Edge-Compatible Auth Export
 *
 * Koristi se SAMO u middleware.ts
 * Ne importira Prisma client
 */

import NextAuth from 'next-auth';
import { authConfigEdge } from './auth.config.edge';

export const { auth } = NextAuth(authConfigEdge);
