// Notification types

export type NotificationType = 'absence_report' | 'attendance_update' | 'session_started' | 'session_completed';

export interface Notification {
  id: string;
  organization_id: string;
  recipientId: string;        // user_id
  type: NotificationType;
  title: string;
  message: string;
  relatedEntityType?: 'session' | 'student' | 'absence';
  relatedEntityId?: string;
  read: boolean;
  createdAt: string;
}
