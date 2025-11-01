// Mock data za organizacije (mektebe)

import type { Organization } from '../../types';

export const organizations: Organization[] = [
  {
    id: 'org_1',
    name: 'Džemat Kosovskih Bošnjaka',
    slug: 'dzemat-kosovskih-bosnjaka',
    city: 'Prizren',
    country: 'Kosovo',
    address: 'Ul. Fehmi Lladrovci, Prizren',
    phone: '+383 44 123 456',
    email: 'info@dzkb.org',
    logo: '/images/organizations/dzemat-kosovskih-bosnjaka.jpg',
    website: 'https://dzkb.org',
    status: 'active',
    settings: {
      language: 'bs',
      timezone: 'Europe/Belgrade',
      academic_year_start: '2024-09-01',
    },
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },
  {
    id: 'org_2',
    name: 'Mekteb A',
    slug: 'mekteb-a',
    city: 'Sarajevo',
    country: 'Bosnia and Herzegovina',
    address: 'Ul. Kralja Tomislava 12, Sarajevo',
    phone: '+387 33 456 789',
    email: 'info@mekteba.ba',
    logo: undefined,
    status: 'active',
    settings: {
      language: 'bs',
      timezone: 'Europe/Sarajevo',
      academic_year_start: '2024-09-01',
    },
    created_at: '2024-02-20T12:00:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },
  {
    id: 'org_3',
    name: 'Mekteb B',
    slug: 'mekteb-b',
    city: 'Tuzla',
    country: 'Bosnia and Herzegovina',
    address: 'Ul. Maršala Tita 45, Tuzla',
    phone: '+387 35 789 012',
    email: 'info@mektebb.ba',
    logo: undefined,
    status: 'active',
    settings: {
      language: 'bs',
      timezone: 'Europe/Sarajevo',
      academic_year_start: '2024-09-01',
    },
    created_at: '2024-03-10T14:00:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },
];

// Helper funkcije
export const getOrganizationById = (id: string): Organization | undefined => {
  return organizations.find(org => org.id === id);
};

export const getOrganizationBySlug = (slug: string): Organization | undefined => {
  return organizations.find(org => org.slug === slug);
};

export const getActiveOrganizations = (): Organization[] => {
  return organizations.filter(org => org.status === 'active');
};
