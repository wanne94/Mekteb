// Demo podaci za OrganizationMembership
// Realistični demo podaci za prezentaciju sistema

import type { OrganizationMembership } from '../../types';

export const organizationMemberships: OrganizationMembership[] = [
  // ==================== MEKTEB GAZI HUSREV-BEG (org_1) ====================

  // Moderator
  {
    id: 'membership_20',
    user_id: 'user_20', // Mustafa Imamović
    organization_id: 'org_1',
    role: 'moderator',
    status: 'active',
    joined_at: '2024-01-10T10:00:00Z',
    metadata: {},
  },

  // Mualimi
  {
    id: 'membership_1',
    user_id: 'user_2', // Muhamed Hadžić
    organization_id: 'org_1',
    role: 'mualim',
    status: 'active',
    joined_at: '2024-01-15T10:00:00Z',
    metadata: {
      stepenIds: [2, 3, 4],
    },
  },
  {
    id: 'membership_2',
    user_id: 'user_3', // Amina Bašić
    organization_id: 'org_1',
    role: 'mualim',
    status: 'active',
    joined_at: '2024-01-16T10:00:00Z',
    metadata: {
      stepenIds: [1, 2],
    },
  },

  // Roditelji
  {
    id: 'membership_3',
    user_id: 'user_4', // Emir Kovačević
    organization_id: 'org_1',
    role: 'parent',
    status: 'active',
    joined_at: '2024-02-01T10:00:00Z',
    metadata: {
      childrenIds: ['user_9', 'user_10'], // Ahmed i Lejla
    },
  },
  {
    id: 'membership_4',
    user_id: 'user_5', // Fatima Hodžić
    organization_id: 'org_1',
    role: 'parent',
    status: 'active',
    joined_at: '2024-02-02T10:00:00Z',
    metadata: {
      childrenIds: ['user_11'], // Selma
    },
  },
  {
    id: 'membership_5',
    user_id: 'user_6', // Hasan Softić
    organization_id: 'org_1',
    role: 'parent',
    status: 'active',
    joined_at: '2024-02-03T10:00:00Z',
    metadata: {
      childrenIds: ['user_12', 'user_13'], // Emir i Sara
    },
  },
  {
    id: 'membership_6',
    user_id: 'user_7', // Adnan Begić
    organization_id: 'org_1',
    role: 'parent',
    status: 'active',
    joined_at: '2024-02-04T10:00:00Z',
    metadata: {
      childrenIds: ['user_14', 'user_15'], // Nejra i Haris
    },
  },
  {
    id: 'membership_7',
    user_id: 'user_8', // Kemal Mujić
    organization_id: 'org_1',
    role: 'parent',
    status: 'active',
    joined_at: '2024-02-05T10:00:00Z',
    metadata: {
      childrenIds: ['user_16', 'user_17'], // Lamija i Faruk
    },
  },

  // Djeca (učenici)
  {
    id: 'membership_8',
    user_id: 'user_9', // Ahmed Kovačević
    organization_id: 'org_1',
    role: 'dijete',
    status: 'active',
    joined_at: '2024-03-01T10:00:00Z',
    metadata: {
      parentId: 'user_4',
      stepen: 2,
      dateOfBirth: '2014-03-15',
      progress: { akida: 65, fikh: 70, ahlak: 75, sira: 60, kuran: 80 },
      badges: ['star', 'book'],
    },
  },
  {
    id: 'membership_9',
    user_id: 'user_10', // Lejla Kovačević
    organization_id: 'org_1',
    role: 'dijete',
    status: 'active',
    joined_at: '2024-03-01T10:30:00Z',
    metadata: {
      parentId: 'user_4',
      stepen: 1,
      dateOfBirth: '2016-07-22',
      progress: { akida: 40, fikh: 45, ahlak: 50, sira: 35, kuran: 55 },
      badges: ['book'],
    },
  },
  {
    id: 'membership_10',
    user_id: 'user_11', // Selma Hodžić
    organization_id: 'org_1',
    role: 'dijete',
    status: 'active',
    joined_at: '2024-03-02T10:00:00Z',
    metadata: {
      parentId: 'user_5',
      stepen: 3,
      dateOfBirth: '2013-02-10',
      progress: { akida: 80, fikh: 85, ahlak: 82, sira: 78, kuran: 90 },
      badges: ['star', 'trophy'],
    },
  },
  {
    id: 'membership_11',
    user_id: 'user_12', // Emir Softić
    organization_id: 'org_1',
    role: 'dijete',
    status: 'active',
    joined_at: '2024-03-03T10:00:00Z',
    metadata: {
      parentId: 'user_6',
      stepen: 2,
      dateOfBirth: '2014-09-18',
      progress: { akida: 55, fikh: 60, ahlak: 65, sira: 50, kuran: 70 },
      badges: ['book'],
    },
  },
  {
    id: 'membership_12',
    user_id: 'user_13', // Sara Softić
    organization_id: 'org_1',
    role: 'dijete',
    status: 'active',
    joined_at: '2024-03-03T10:30:00Z',
    metadata: {
      parentId: 'user_6',
      stepen: 1,
      dateOfBirth: '2016-11-25',
      progress: { akida: 35, fikh: 40, ahlak: 45, sira: 30, kuran: 50 },
      badges: [],
    },
  },
  {
    id: 'membership_13',
    user_id: 'user_14', // Nejra Begić
    organization_id: 'org_1',
    role: 'dijete',
    status: 'active',
    joined_at: '2024-03-04T10:00:00Z',
    metadata: {
      parentId: 'user_7',
      stepen: 3,
      dateOfBirth: '2013-05-30',
      progress: { akida: 75, fikh: 80, ahlak: 78, sira: 72, kuran: 85 },
      badges: ['star'],
    },
  },
  {
    id: 'membership_14',
    user_id: 'user_15', // Haris Begić
    organization_id: 'org_1',
    role: 'dijete',
    status: 'active',
    joined_at: '2024-03-04T10:30:00Z',
    metadata: {
      parentId: 'user_7',
      stepen: 1,
      dateOfBirth: '2017-01-12',
      progress: { akida: 25, fikh: 30, ahlak: 35, sira: 20, kuran: 40 },
      badges: [],
    },
  },
  {
    id: 'membership_15',
    user_id: 'user_16', // Lamija Mujić
    organization_id: 'org_1',
    role: 'dijete',
    status: 'active',
    joined_at: '2024-03-05T10:00:00Z',
    metadata: {
      parentId: 'user_8',
      stepen: 4,
      dateOfBirth: '2012-08-08',
      progress: { akida: 85, fikh: 90, ahlak: 88, sira: 82, kuran: 92 },
      badges: ['star', 'trophy', 'medal'],
    },
  },
  {
    id: 'membership_16',
    user_id: 'user_17', // Faruk Mujić
    organization_id: 'org_1',
    role: 'dijete',
    status: 'active',
    joined_at: '2024-03-05T10:30:00Z',
    metadata: {
      parentId: 'user_8',
      stepen: 2,
      dateOfBirth: '2015-04-20',
      progress: { akida: 50, fikh: 55, ahlak: 60, sira: 45, kuran: 65 },
      badges: ['book'],
    },
  },
  {
    id: 'membership_17',
    user_id: 'user_18', // Amina Čolić
    organization_id: 'org_1',
    role: 'dijete',
    status: 'active',
    joined_at: '2024-03-06T10:00:00Z',
    metadata: {
      parentId: null, // Nema povezanog roditelja u sistemu
      stepen: 1,
      dateOfBirth: '2016-06-15',
      progress: { akida: 45, fikh: 50, ahlak: 55, sira: 40, kuran: 60 },
      badges: ['book'],
    },
  },
  {
    id: 'membership_18',
    user_id: 'user_19', // Dino Hasanović
    organization_id: 'org_1',
    role: 'dijete',
    status: 'active',
    joined_at: '2024-03-06T10:30:00Z',
    metadata: {
      parentId: null, // Nema povezanog roditelja u sistemu
      stepen: 2,
      dateOfBirth: '2014-12-05',
      progress: { akida: 60, fikh: 65, ahlak: 70, sira: 55, kuran: 75 },
      badges: ['star'],
    },
  },
];

// Helper funkcije
export const getMembershipsByUserId = (userId: string): OrganizationMembership[] => {
  return organizationMemberships.filter(m => m.user_id === userId && m.status === 'active');
};

export const getMembershipsByOrganizationId = (orgId: string): OrganizationMembership[] => {
  return organizationMemberships.filter(
    m => m.organization_id === orgId && m.status === 'active'
  );
};

export const getMembershipByUserAndOrg = (
  userId: string,
  orgId: string
): OrganizationMembership | undefined => {
  return organizationMemberships.find(
    m => m.user_id === userId && m.organization_id === orgId && m.status === 'active'
  );
};

export const getUsersByRole = (
  orgId: string,
  role: 'moderator' | 'mualim' | 'parent' | 'dijete'
): OrganizationMembership[] => {
  return organizationMemberships.filter(
    m => m.organization_id === orgId && m.role === role && m.status === 'active'
  );
};
