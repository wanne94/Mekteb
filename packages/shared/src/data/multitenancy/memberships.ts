// Mock data za OrganizationMembership

import type { OrganizationMembership } from '../../types';

export const organizationMemberships: OrganizationMembership[] = [
  // DŽEMAT KOSOVSKIH BOŠNJAKA (org_1)

  // Moderator
  {
    id: 'membership_1',
    user_id: 'user_2',
    organization_id: 'org_1',
    role: 'moderator',
    status: 'active',
    joined_at: '2024-01-15T10:00:00Z',
  },

  // Mualimi
  {
    id: 'membership_2',
    user_id: 'user_3',
    organization_id: 'org_1',
    role: 'mualim',
    status: 'active',
    joined_at: '2024-01-16T10:00:00Z',
    metadata: {
      stepenIds: [1, 2],
    },
  },
  {
    id: 'membership_3',
    user_id: 'user_4',
    organization_id: 'org_1',
    role: 'mualim',
    status: 'active',
    joined_at: '2024-01-16T11:00:00Z',
    metadata: {
      stepenIds: [3, 4, 5],
    },
  },

  // Roditelji
  {
    id: 'membership_4',
    user_id: 'user_5',
    organization_id: 'org_1',
    role: 'parent',
    status: 'active',
    joined_at: '2024-01-17T10:00:00Z',
    metadata: {
      childrenIds: ['user_10', 'user_11'],
    },
  },
  {
    id: 'membership_5',
    user_id: 'user_6',
    organization_id: 'org_1',
    role: 'parent',
    status: 'active',
    joined_at: '2024-01-17T11:00:00Z',
    metadata: {
      childrenIds: ['user_12', 'user_13'],
    },
  },
  {
    id: 'membership_6',
    user_id: 'user_7',
    organization_id: 'org_1',
    role: 'parent',
    status: 'active',
    joined_at: '2024-01-17T12:00:00Z',
    metadata: {
      childrenIds: ['user_14'],
    },
  },
  {
    id: 'membership_7',
    user_id: 'user_8',
    organization_id: 'org_1',
    role: 'parent',
    status: 'active',
    joined_at: '2024-01-17T13:00:00Z',
    metadata: {
      childrenIds: ['user_15', 'user_16'],
    },
  },
  {
    id: 'membership_8',
    user_id: 'user_9',
    organization_id: 'org_1',
    role: 'parent',
    status: 'active',
    joined_at: '2024-01-17T14:00:00Z',
    metadata: {
      childrenIds: ['user_17', 'user_18', 'user_19'],
    },
  },

  // Djeca (studenti)
  {
    id: 'membership_9',
    user_id: 'user_10',
    organization_id: 'org_1',
    role: 'student',
    status: 'active',
    joined_at: '2024-01-18T10:00:00Z',
    metadata: {
      parentId: 'user_5',
      stepen: 1,
      dateOfBirth: '2015-03-15',
      progress: {
        akida: 75,
        fikh: 80,
        ahlak: 85,
        sira: 70,
        kuran: 90,
      },
      badges: ['star', 'book'],
    },
  },
  {
    id: 'membership_10',
    user_id: 'user_11',
    organization_id: 'org_1',
    role: 'student',
    status: 'active',
    joined_at: '2024-01-18T10:30:00Z',
    metadata: {
      parentId: 'user_5',
      stepen: 2,
      dateOfBirth: '2013-07-20',
      progress: {
        akida: 85,
        fikh: 90,
        ahlak: 88,
        sira: 82,
        kuran: 95,
      },
      badges: ['star', 'trophy'],
    },
  },
  {
    id: 'membership_11',
    user_id: 'user_12',
    organization_id: 'org_1',
    role: 'student',
    status: 'active',
    joined_at: '2024-01-18T11:00:00Z',
    metadata: {
      parentId: 'user_6',
      stepen: 1,
      dateOfBirth: '2015-05-10',
      progress: {
        akida: 70,
        fikh: 75,
        ahlak: 80,
        sira: 65,
        kuran: 85,
      },
      badges: ['book'],
    },
  },
  {
    id: 'membership_12',
    user_id: 'user_13',
    organization_id: 'org_1',
    role: 'student',
    status: 'active',
    joined_at: '2024-01-18T11:30:00Z',
    metadata: {
      parentId: 'user_6',
      stepen: 2,
      dateOfBirth: '2013-09-25',
      progress: {
        akida: 80,
        fikh: 85,
        ahlak: 90,
        sira: 75,
        kuran: 92,
      },
      badges: ['star'],
    },
  },
  {
    id: 'membership_13',
    user_id: 'user_14',
    organization_id: 'org_1',
    role: 'student',
    status: 'active',
    joined_at: '2024-01-18T12:00:00Z',
    metadata: {
      parentId: 'user_7',
      stepen: 3,
      dateOfBirth: '2012-01-12',
      progress: {
        akida: 90,
        fikh: 88,
        ahlak: 92,
        sira: 85,
        kuran: 95,
      },
      badges: ['star', 'trophy', 'medal'],
    },
  },
  {
    id: 'membership_14',
    user_id: 'user_15',
    organization_id: 'org_1',
    role: 'student',
    status: 'active',
    joined_at: '2024-01-18T12:30:00Z',
    metadata: {
      parentId: 'user_8',
      stepen: 3,
      dateOfBirth: '2012-04-18',
      progress: {
        akida: 88,
        fikh: 90,
        ahlak: 85,
        sira: 80,
        kuran: 93,
      },
      badges: ['trophy'],
    },
  },
  {
    id: 'membership_15',
    user_id: 'user_16',
    organization_id: 'org_1',
    role: 'student',
    status: 'active',
    joined_at: '2024-01-18T13:00:00Z',
    metadata: {
      parentId: 'user_8',
      stepen: 4,
      dateOfBirth: '2011-06-22',
      progress: {
        akida: 92,
        fikh: 95,
        ahlak: 90,
        sira: 88,
        kuran: 97,
      },
      badges: ['star', 'trophy', 'medal', 'crown'],
    },
  },
  {
    id: 'membership_16',
    user_id: 'user_17',
    organization_id: 'org_1',
    role: 'student',
    status: 'active',
    joined_at: '2024-01-18T13:30:00Z',
    metadata: {
      parentId: 'user_9',
      stepen: 4,
      dateOfBirth: '2011-08-30',
      progress: {
        akida: 85,
        fikh: 87,
        ahlak: 88,
        sira: 82,
        kuran: 90,
      },
      badges: ['star', 'medal'],
    },
  },
  {
    id: 'membership_17',
    user_id: 'user_18',
    organization_id: 'org_1',
    role: 'student',
    status: 'active',
    joined_at: '2024-01-18T14:00:00Z',
    metadata: {
      parentId: 'user_9',
      stepen: 5,
      dateOfBirth: '2010-10-05',
      progress: {
        akida: 95,
        fikh: 92,
        ahlak: 93,
        sira: 90,
        kuran: 98,
      },
      badges: ['star', 'trophy', 'medal', 'crown'],
    },
  },
  {
    id: 'membership_18',
    user_id: 'user_19',
    organization_id: 'org_1',
    role: 'student',
    status: 'active',
    joined_at: '2024-01-18T14:30:00Z',
    metadata: {
      parentId: 'user_9',
      stepen: 5,
      dateOfBirth: '2010-12-15',
      progress: {
        akida: 90,
        fikh: 88,
        ahlak: 91,
        sira: 85,
        kuran: 94,
      },
      badges: ['star', 'trophy'],
    },
  },

  // MEKTEB A (org_2)

  // Moderator
  {
    id: 'membership_19',
    user_id: 'user_20',
    organization_id: 'org_2',
    role: 'moderator',
    status: 'active',
    joined_at: '2024-02-20T12:00:00Z',
  },

  // Mualimi
  {
    id: 'membership_20',
    user_id: 'user_21',
    organization_id: 'org_2',
    role: 'mualim',
    status: 'active',
    joined_at: '2024-02-21T10:00:00Z',
    metadata: {
      stepenIds: [1, 2, 3],
    },
  },
  {
    id: 'membership_21',
    user_id: 'user_22',
    organization_id: 'org_2',
    role: 'mualim',
    status: 'active',
    joined_at: '2024-02-21T11:00:00Z',
    metadata: {
      stepenIds: [4, 5],
    },
  },

  // Roditelji
  {
    id: 'membership_22',
    user_id: 'user_23',
    organization_id: 'org_2',
    role: 'parent',
    status: 'active',
    joined_at: '2024-02-22T10:00:00Z',
    metadata: {
      childrenIds: ['user_27', 'user_28'],
    },
  },
  {
    id: 'membership_23',
    user_id: 'user_24',
    organization_id: 'org_2',
    role: 'parent',
    status: 'active',
    joined_at: '2024-02-22T11:00:00Z',
    metadata: {
      childrenIds: ['user_29', 'user_30'],
    },
  },
  {
    id: 'membership_24',
    user_id: 'user_25',
    organization_id: 'org_2',
    role: 'parent',
    status: 'active',
    joined_at: '2024-02-22T12:00:00Z',
    metadata: {
      childrenIds: ['user_31', 'user_32'],
    },
  },
  {
    id: 'membership_25',
    user_id: 'user_26',
    organization_id: 'org_2',
    role: 'parent',
    status: 'active',
    joined_at: '2024-02-22T13:00:00Z',
    metadata: {
      childrenIds: ['user_33', 'user_34'],
    },
  },

  // Djeca (studenti)
  {
    id: 'membership_26',
    user_id: 'user_27',
    organization_id: 'org_2',
    role: 'student',
    status: 'active',
    joined_at: '2024-02-23T10:00:00Z',
    metadata: {
      parentId: 'user_23',
      stepen: 1,
      dateOfBirth: '2015-02-10',
      progress: {
        akida: 78,
        fikh: 82,
        ahlak: 80,
        sira: 75,
        kuran: 88,
      },
      badges: ['star'],
    },
  },
  {
    id: 'membership_27',
    user_id: 'user_28',
    organization_id: 'org_2',
    role: 'student',
    status: 'active',
    joined_at: '2024-02-23T10:30:00Z',
    metadata: {
      parentId: 'user_23',
      stepen: 2,
      dateOfBirth: '2013-08-20',
      progress: {
        akida: 85,
        fikh: 88,
        ahlak: 90,
        sira: 82,
        kuran: 92,
      },
      badges: ['star', 'book'],
    },
  },
  {
    id: 'membership_28',
    user_id: 'user_29',
    organization_id: 'org_2',
    role: 'student',
    status: 'active',
    joined_at: '2024-02-23T11:00:00Z',
    metadata: {
      parentId: 'user_24',
      stepen: 2,
      dateOfBirth: '2013-11-15',
      progress: {
        akida: 80,
        fikh: 85,
        ahlak: 83,
        sira: 78,
        kuran: 90,
      },
      badges: ['book'],
    },
  },
  {
    id: 'membership_29',
    user_id: 'user_30',
    organization_id: 'org_2',
    role: 'student',
    status: 'active',
    joined_at: '2024-02-23T11:30:00Z',
    metadata: {
      parentId: 'user_24',
      stepen: 3,
      dateOfBirth: '2012-03-22',
      progress: {
        akida: 88,
        fikh: 90,
        ahlak: 87,
        sira: 85,
        kuran: 93,
      },
      badges: ['star', 'trophy'],
    },
  },
  {
    id: 'membership_30',
    user_id: 'user_31',
    organization_id: 'org_2',
    role: 'student',
    status: 'active',
    joined_at: '2024-02-23T12:00:00Z',
    metadata: {
      parentId: 'user_25',
      stepen: 3,
      dateOfBirth: '2012-05-18',
      progress: {
        akida: 82,
        fikh: 85,
        ahlak: 88,
        sira: 80,
        kuran: 91,
      },
      badges: ['star'],
    },
  },
  {
    id: 'membership_31',
    user_id: 'user_32',
    organization_id: 'org_2',
    role: 'student',
    status: 'active',
    joined_at: '2024-02-23T12:30:00Z',
    metadata: {
      parentId: 'user_25',
      stepen: 4,
      dateOfBirth: '2011-07-25',
      progress: {
        akida: 90,
        fikh: 92,
        ahlak: 89,
        sira: 87,
        kuran: 95,
      },
      badges: ['star', 'trophy', 'medal'],
    },
  },
  {
    id: 'membership_32',
    user_id: 'user_33',
    organization_id: 'org_2',
    role: 'student',
    status: 'active',
    joined_at: '2024-02-23T13:00:00Z',
    metadata: {
      parentId: 'user_26',
      stepen: 4,
      dateOfBirth: '2011-09-30',
      progress: {
        akida: 87,
        fikh: 89,
        ahlak: 91,
        sira: 83,
        kuran: 93,
      },
      badges: ['star', 'medal'],
    },
  },
  {
    id: 'membership_33',
    user_id: 'user_34',
    organization_id: 'org_2',
    role: 'student',
    status: 'active',
    joined_at: '2024-02-23T13:30:00Z',
    metadata: {
      parentId: 'user_26',
      stepen: 5,
      dateOfBirth: '2010-11-12',
      progress: {
        akida: 93,
        fikh: 95,
        ahlak: 92,
        sira: 90,
        kuran: 97,
      },
      badges: ['star', 'trophy', 'medal', 'crown'],
    },
  },

  // MEKTEB B (org_3)

  // Moderator
  {
    id: 'membership_34',
    user_id: 'user_35',
    organization_id: 'org_3',
    role: 'moderator',
    status: 'active',
    joined_at: '2024-03-10T14:00:00Z',
  },

  // Mualim
  {
    id: 'membership_35',
    user_id: 'user_36',
    organization_id: 'org_3',
    role: 'mualim',
    status: 'active',
    joined_at: '2024-03-11T10:00:00Z',
    metadata: {
      stepenIds: [1, 2, 3, 4, 5],
    },
  },

  // Roditelji
  {
    id: 'membership_36',
    user_id: 'user_37',
    organization_id: 'org_3',
    role: 'parent',
    status: 'active',
    joined_at: '2024-03-12T10:00:00Z',
    metadata: {
      childrenIds: ['user_40', 'user_41'],
    },
  },
  {
    id: 'membership_37',
    user_id: 'user_38',
    organization_id: 'org_3',
    role: 'parent',
    status: 'active',
    joined_at: '2024-03-12T11:00:00Z',
    metadata: {
      childrenIds: ['user_42', 'user_43'],
    },
  },
  {
    id: 'membership_38',
    user_id: 'user_39',
    organization_id: 'org_3',
    role: 'parent',
    status: 'active',
    joined_at: '2024-03-12T12:00:00Z',
    metadata: {
      childrenIds: ['user_44', 'user_45'],
    },
  },

  // Djeca (studenti)
  {
    id: 'membership_39',
    user_id: 'user_40',
    organization_id: 'org_3',
    role: 'student',
    status: 'active',
    joined_at: '2024-03-13T10:00:00Z',
    metadata: {
      parentId: 'user_37',
      stepen: 1,
      dateOfBirth: '2015-04-12',
      progress: {
        akida: 72,
        fikh: 78,
        ahlak: 75,
        sira: 70,
        kuran: 85,
      },
      badges: ['book'],
    },
  },
  {
    id: 'membership_40',
    user_id: 'user_41',
    organization_id: 'org_3',
    role: 'student',
    status: 'active',
    joined_at: '2024-03-13T10:30:00Z',
    metadata: {
      parentId: 'user_37',
      stepen: 2,
      dateOfBirth: '2013-06-18',
      progress: {
        akida: 83,
        fikh: 87,
        ahlak: 85,
        sira: 80,
        kuran: 90,
      },
      badges: ['star', 'book'],
    },
  },
  {
    id: 'membership_41',
    user_id: 'user_42',
    organization_id: 'org_3',
    role: 'student',
    status: 'active',
    joined_at: '2024-03-13T11:00:00Z',
    metadata: {
      parentId: 'user_38',
      stepen: 3,
      dateOfBirth: '2012-02-25',
      progress: {
        akida: 86,
        fikh: 89,
        ahlak: 87,
        sira: 82,
        kuran: 92,
      },
      badges: ['star', 'trophy'],
    },
  },
  {
    id: 'membership_42',
    user_id: 'user_43',
    organization_id: 'org_3',
    role: 'student',
    status: 'active',
    joined_at: '2024-03-13T11:30:00Z',
    metadata: {
      parentId: 'user_38',
      stepen: 3,
      dateOfBirth: '2012-08-10',
      progress: {
        akida: 84,
        fikh: 86,
        ahlak: 89,
        sira: 81,
        kuran: 91,
      },
      badges: ['star'],
    },
  },
  {
    id: 'membership_43',
    user_id: 'user_44',
    organization_id: 'org_3',
    role: 'student',
    status: 'active',
    joined_at: '2024-03-13T12:00:00Z',
    metadata: {
      parentId: 'user_39',
      stepen: 4,
      dateOfBirth: '2011-10-22',
      progress: {
        akida: 89,
        fikh: 91,
        ahlak: 90,
        sira: 86,
        kuran: 94,
      },
      badges: ['star', 'trophy', 'medal'],
    },
  },
  {
    id: 'membership_44',
    user_id: 'user_45',
    organization_id: 'org_3',
    role: 'student',
    status: 'active',
    joined_at: '2024-03-13T12:30:00Z',
    metadata: {
      parentId: 'user_39',
      stepen: 5,
      dateOfBirth: '2010-12-30',
      progress: {
        akida: 92,
        fikh: 94,
        ahlak: 93,
        sira: 88,
        kuran: 96,
      },
      badges: ['star', 'trophy', 'medal', 'crown'],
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
  role: 'moderator' | 'mualim' | 'parent' | 'student'
): OrganizationMembership[] => {
  return organizationMemberships.filter(
    m => m.organization_id === orgId && m.role === role && m.status === 'active'
  );
};
