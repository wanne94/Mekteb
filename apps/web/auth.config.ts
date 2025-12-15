/**
 * NextAuth.js Configuration
 *
 * OAuth 2.0 & OIDC autentifikacija za Mekteb sistem
 * Podržava multiple providers i credentials (email/password)
 */

import type { NextAuthConfig } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { prisma } from './lib/prisma';

export const authConfig = {
  providers: [
    // Credentials provider (email/password) - JEDINI AKTIVAN PROVIDER
    Credentials({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email i password su obavezni');
        }

        const email = credentials.email as string;
        const password = credentials.password as string;

        // Pronađi korisnika u bazi
        const user = await prisma.userAccount.findUnique({
          where: { email },
          include: {
            memberships: {
              include: {
                organization: true,
              },
            },
          },
        });

        if (!user) {
          throw new Error('Pogrešan email ili password');
        }

        // Provjeri password
        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

        if (!isPasswordValid) {
          throw new Error('Pogrešan email ili password');
        }

        // Provjeri status korisnika
        if (user.status !== 'ACTIVE') {
          throw new Error('Korisnički nalog je suspendovan');
        }

        // Vrati korisnika sa membership podacima
        return {
          id: user.id,
          email: user.email,
          name: `${user.firstName} ${user.lastName}`,
          image: user.avatarUrl,
          globalRole: user.globalRole,
          memberships: user.memberships,
        };
      },
    }),
  ],

  pages: {
    signIn: '/login',
    error: '/login',
  },

  callbacks: {
    async signIn({ user }) {
      // Samo Credentials provider - validacija već obavljena u authorize()
      return true;
    },

    async jwt({ token, user, trigger, session }) {
      // Initial sign in
      if (user) {
        token.id = user.id;
        token.globalRole = user.globalRole;
        token.memberships = user.memberships;
      }

      // Handle session update
      if (trigger === 'update' && session) {
        token = { ...token, ...session.user };
      }

      return token;
    },

    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.globalRole = token.globalRole as "SUPER_ADMIN" | "USER";
        session.user.memberships = token.memberships as {
          id: string;
          role: string;
          organizationId: string;
          organization: {
            id: string;
            name: string;
            slug: string;
          };
        }[];
      }

      return session;
    },
  },

  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 dana
  },

  debug: process.env.NODE_ENV === 'development',

  trustHost: true,
} satisfies NextAuthConfig;
