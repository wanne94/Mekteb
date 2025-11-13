/**
 * Prisma Client Singleton
 *
 * Ovaj fajl kreira singleton instancu Prisma Client-a kako bi se izbjeglo
 * kreiranje multiple konekcija ka bazi tokom development hot reloading-a.
 *
 * @see https://www.prisma.io/docs/guides/database/troubleshooting-orm/help-articles/nextjs-prisma-client-dev-practices
 */

import { PrismaClient } from './generated/prisma';

/**
 * PrismaClient je attached na `global` objekat u development okruženju
 * kako bi se sačuvao kroz module reloads tokom HMR (Hot Module Replacement).
 */
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

/**
 * Prisma Client sa logging konfigracijom
 */
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === 'development'
        ? ['query', 'error', 'warn']
        : ['error'],
  });

/**
 * U development modu, čuvamo Prisma Client instancu u global objektu
 * kako bi se spriječilo kreiranje novih konekcija pri svakom hot reload-u.
 */
if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

/**
 * Disconnect funkcija za graceful shutdown
 */
export async function disconnectPrisma() {
  await prisma.$disconnect();
}

/**
 * Health check funkcija - testira da li je konekcija ka bazi aktivna
 */
export async function checkDatabaseConnection(): Promise<boolean> {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch (error) {
    console.error('Database connection failed:', error);
    return false;
  }
}

export default prisma;
