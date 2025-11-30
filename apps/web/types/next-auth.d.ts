/**
 * NextAuth.js Type Definitions
 *
 * Extend NextAuth types sa custom fields
 */

import { DefaultSession } from 'next-auth';
import type { GlobalRole } from '../lib/generated/prisma';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      globalRole: GlobalRole;
      memberships: Array<{
        id: string;
        role: string;
        organizationId: string;
        organization: {
          id: string;
          name: string;
          slug: string;
        };
      }>;
    } & DefaultSession['user'];
  }

  interface User {
    id: string;
    globalRole?: GlobalRole;
    memberships?: Array<{
      id: string;
      role: string;
      organizationId: string;
      organization: {
        id: string;
        name: string;
        slug: string;
      };
    }>;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string;
    globalRole: GlobalRole;
    memberships: Array<{
      id: string;
      role: string;
      organizationId: string;
      organization: {
        id: string;
        name: string;
        slug: string;
      };
    }>;
  }
}
