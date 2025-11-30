import { prisma } from "../prisma";
import type { UserAccount } from "../generated/prisma";

/**
 * Get user by ID
 */
export async function getUserById(userId: string): Promise<UserAccount | null> {
  try {
    const user = await prisma.userAccount.findUnique({
      where: { id: userId },
    });
    return user;
  } catch (error) {
    throw error;
  }
}

/**
 * Get user by email
 */
export async function getUserByEmail(email: string): Promise<UserAccount | null> {
  try {
    const user = await prisma.userAccount.findUnique({
      where: { email },
    });
    return user;
  } catch (error) {
    throw error;
  }
}

/**
 * Update user
 */
export async function updateUser(
  userId: string,
  data: {
    firstName?: string;
    lastName?: string;
    phone?: string;
    avatarUrl?: string;
  }
): Promise<UserAccount> {
  try {
    const user = await prisma.userAccount.update({
      where: { id: userId },
      data,
    });
    return user;
  } catch (error) {
    throw error;
  }
}

/**
 * Get all users (for admin purposes)
 */
export async function getAllUsers(): Promise<UserAccount[]> {
  try {
    const users = await prisma.userAccount.findMany({
      orderBy: { createdAt: "desc" },
    });
    return users;
  } catch (error) {
    throw error;
  }
}

/**
 * Get user with memberships (includes organization info)
 */
export async function getUserWithMemberships(userId: string) {
  try {
    const user = await prisma.userAccount.findUnique({
      where: { id: userId },
      include: {
        memberships: {
          include: {
            organization: true,
          },
        },
        students: true,
        mualims: true,
        parents: true,
      },
    });
    return user;
  } catch (error) {
    throw error;
  }
}

/**
 * Get mualim by userId
 */
export async function getMualimByUserId(userId: string, organizationId?: string) {
  try {
    const where: { userId: string; organizationId?: string } = { userId };
    if (organizationId) {
      where.organizationId = organizationId;
    }

    const mualim = await prisma.mualim.findFirst({
      where,
    });
    return mualim;
  } catch (error) {
    throw error;
  }
}
