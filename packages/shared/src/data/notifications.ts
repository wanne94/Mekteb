import type { Notification } from '../types';

// ==================== NOTIFICATIONS ====================

export const notifications: Notification[] = [
  {
    id: 'notif_1',
    organization_id: 'org_2',
    recipientId: 'user_2', // Mualim 2
    type: 'absence_report',
    title: 'Nova prijava izostanka',
    message: 'Roditelj je prijavio izostanak za učenika Selma Hasanović na dan 2025-11-02. Razlog: Dijete je bolesno, ima temperaturu.',
    relatedEntityType: 'absence',
    relatedEntityId: 'absence_1',
    read: true,
    createdAt: '2025-11-01T18:30:00',
  },
  {
    id: 'notif_2',
    organization_id: 'org_1',
    recipientId: 'user_1', // Mualim 1
    type: 'absence_report',
    title: 'Nova prijava izostanka',
    message: 'Roditelj je prijavio izostanak za učenika Amina Kolar na dan 2025-11-09. Razlog: Porodični put',
    relatedEntityType: 'absence',
    relatedEntityId: 'absence_2',
    read: false,
    createdAt: '2025-11-02T10:00:00',
  },
  {
    id: 'notif_3',
    organization_id: 'org_1',
    recipientId: 'user_1', // Mualim 1
    type: 'absence_report',
    title: 'Nova prijava izostanka',
    message: 'Roditelj je prijavio izostanak za učenika Tarik Imamović na dan 2025-11-16. Razlog: Doktorski pregled',
    relatedEntityType: 'absence',
    relatedEntityId: 'absence_3',
    read: false,
    createdAt: '2025-11-02T14:20:00',
  },
  {
    id: 'notif_4',
    organization_id: 'org_2',
    recipientId: 'user_2', // Mualim 2
    type: 'attendance_update',
    title: 'Ažurirani podaci o prisustvu',
    message: 'Za čas Razred C - Stepen 2 na dan 2025-11-02: 2 prisutna, 1 opravdan izostanak',
    relatedEntityType: 'session',
    relatedEntityId: 'session_3',
    read: false,
    createdAt: '2025-11-02T09:11:00',
  },
];
