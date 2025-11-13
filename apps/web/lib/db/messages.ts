/**
 * Message Database Queries
 */

import { prisma } from '../prisma';
import { createError } from '../utils/errors';
import type { Message } from '../generated/prisma';

export interface CreateMessageInput {
  organizationId: string;
  fromUserId: string;
  toUserId: string;
  title: string;
  content: string;
}

export interface GetMessagesFilter {
  organizationId: string;
  userId?: string;
  fromUserId?: string;
  toUserId?: string;
  read?: boolean;
}

/**
 * Dohvati poruke sa filterima
 */
export async function getMessages(
  filter: GetMessagesFilter
): Promise<Message[]> {
  const where: {
    organizationId: string;
    fromUserId?: string;
    toUserId?: string;
    read?: boolean;
    OR?: Array<{ fromUserId: string } | { toUserId: string }>;
  } = {
    organizationId: filter.organizationId,
  };

  if (filter.userId) {
    // Ako je userId specifikovan, dohvati poruke gdje je korisnik sender ili receiver
    where.OR = [{ fromUserId: filter.userId }, { toUserId: filter.userId }];
  } else {
    if (filter.fromUserId) {
      where.fromUserId = filter.fromUserId;
    }
    if (filter.toUserId) {
      where.toUserId = filter.toUserId;
    }
  }

  if (filter.read !== undefined) {
    where.read = filter.read;
  }

  return prisma.message.findMany({
    where,
    include: {
      fromUser: true,
      toUser: true,
    },
    orderBy: { createdAt: 'desc' },
  });
}

/**
 * Dohvati poruku po ID-u
 */
export async function getMessageById(
  id: string,
  organizationId: string
): Promise<Message | null> {
  return prisma.message.findFirst({
    where: {
      id,
      organizationId,
    },
    include: {
      fromUser: true,
      toUser: true,
    },
  });
}

/**
 * Kreiraj novu poruku
 */
export async function createMessage(
  data: CreateMessageInput
): Promise<Message> {
  return prisma.message.create({
    data,
  });
}

/**
 * Označi poruku kao pročitanu
 */
export async function markMessageAsRead(
  id: string,
  organizationId: string
): Promise<Message> {
  const existing = await getMessageById(id, organizationId);
  if (!existing) {
    throw createError.notFound('Poruka', id);
  }

  return prisma.message.update({
    where: { id },
    data: { read: true },
  });
}

/**
 * Obriši poruku
 */
export async function deleteMessage(
  id: string,
  organizationId: string
): Promise<void> {
  const existing = await getMessageById(id, organizationId);
  if (!existing) {
    throw createError.notFound('Poruka', id);
  }

  await prisma.message.delete({
    where: { id },
  });
}

/**
 * Dohvati broj nepročitanih poruka za korisnika
 */
export async function getUnreadMessageCount(
  userId: string,
  organizationId: string
): Promise<number> {
  return prisma.message.count({
    where: {
      organizationId,
      toUserId: userId,
      read: false,
    },
  });
}
