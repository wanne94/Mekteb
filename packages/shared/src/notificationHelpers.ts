import type { Notification, NotificationType } from './types';
import { notifications } from './data/notifications';

// ==================== NOTIFICATION HELPER FUNCTIONS ====================

/**
 * Dobavi sve notifikacije
 */
export function getAllNotifications(): Notification[] {
  return notifications;
}

/**
 * Dobavi notifikaciju po ID-u
 */
export function getNotificationById(id: string): Notification | undefined {
  return notifications.find((n) => n.id === id);
}

/**
 * Dobavi notifikacije za korisnika
 */
export function getNotificationsByRecipientId(recipientId: string): Notification[] {
  return notifications
    .filter((n) => n.recipientId === recipientId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt)); // Najnovije prvo
}

/**
 * Dobavi nepročitane notifikacije za korisnika
 */
export function getUnreadNotifications(recipientId: string): Notification[] {
  return notifications.filter(
    (n) => n.recipientId === recipientId && !n.read
  );
}

/**
 * Dobavi broj nepročitanih notifikacija
 */
export function getUnreadNotificationCount(recipientId: string): number {
  return getUnreadNotifications(recipientId).length;
}

/**
 * Dobavi notifikacije za organizaciju
 */
export function getNotificationsByOrganizationId(
  organizationId: string
): Notification[] {
  return notifications.filter((n) => n.organization_id === organizationId);
}

/**
 * Dobavi notifikacije po tipu
 */
export function getNotificationsByType(type: NotificationType): Notification[] {
  return notifications.filter((n) => n.type === type);
}

/**
 * Kreiraj novu notifikaciju
 */
export interface CreateNotificationData {
  organizationId: string;
  recipientId: string;
  type: NotificationType;
  title: string;
  message: string;
  relatedEntityType?: 'session' | 'student' | 'absence';
  relatedEntityId?: string;
}

export function createNotification(data: CreateNotificationData): Notification {
  // Generiši novi ID
  const newId = `notif_${notifications.length + 1}`;

  const newNotification: Notification = {
    id: newId,
    organization_id: data.organizationId,
    recipientId: data.recipientId,
    type: data.type,
    title: data.title,
    message: data.message,
    relatedEntityType: data.relatedEntityType,
    relatedEntityId: data.relatedEntityId,
    read: false,
    createdAt: new Date().toISOString(),
  };

  notifications.push(newNotification);
  return newNotification;
}

/**
 * Označi notifikaciju kao pročitanu
 */
export function markNotificationAsRead(id: string): Notification | null {
  const notification = notifications.find((n) => n.id === id);
  if (!notification) return null;

  notification.read = true;
  return notification;
}

/**
 * Označi sve notifikacije korisnika kao pročitane
 */
export function markAllNotificationsAsRead(recipientId: string): number {
  let count = 0;
  notifications.forEach((notif) => {
    if (notif.recipientId === recipientId && !notif.read) {
      notif.read = true;
      count++;
    }
  });
  return count;
}

/**
 * Obriši notifikaciju
 */
export function deleteNotification(id: string): boolean {
  const index = notifications.findIndex((n) => n.id === id);
  if (index === -1) return false;

  notifications.splice(index, 1);
  return true;
}

/**
 * Obriši sve pročitane notifikacije korisnika
 */
export function deleteReadNotifications(recipientId: string): number {
  const initialLength = notifications.length;
  const filtered = notifications.filter(
    (n) => !(n.recipientId === recipientId && n.read)
  );

  notifications.length = 0;
  notifications.push(...filtered);

  return initialLength - filtered.length;
}
