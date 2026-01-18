// Demo podaci za organizacije (mektebe)
// Realistična demo organizacija za prezentaciju sistema

import type { Organization } from '../../types';

export const organizations: Organization[] = [
  {
    id: 'org_1',
    name: 'Mekteb Gazi Husrev-beg',
    slug: 'mekteb-gazi-husrev-beg',
    city: 'Sarajevo',
    country: 'Bosnia and Herzegovina',
    address: 'Sarači 8, 71000 Sarajevo',
    phone: '+387 33 532 144',
    email: 'info@mekteb-ghb.ba',
    logo: '/images/organizations/ghb-logo.png',
    website: 'https://mekteb-ghb.ba',
    status: 'active',
    settings: {
      language: 'bs',
      timezone: 'Europe/Sarajevo',
      academic_year_start: '2024-09-01',
    },
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },
  {
    id: 'org_2',
    name: 'Mekteb Behram-begova džamija',
    slug: 'behram-beg-tuzla',
    city: 'Tuzla',
    country: 'Bosnia and Herzegovina',
    address: 'Behram-begova 1, 75000 Tuzla',
    phone: '+387 35 123 456',
    email: 'info@mekteb-tuzla.ba',
    logo: '/images/organizations/tuzla-logo.png',
    website: 'https://mekteb-tuzla.ba',
    status: 'active',
    settings: {
      language: 'bs',
      timezone: 'Europe/Sarajevo',
      academic_year_start: '2024-09-01',
    },
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },
  {
    id: 'org_3',
    name: 'Mekteb Karađozbegova džamija',
    slug: 'karadjoz-beg-mostar',
    city: 'Mostar',
    country: 'Bosnia and Herzegovina',
    address: 'Karađozbegova 1, 88000 Mostar',
    phone: '+387 36 123 456',
    email: 'info@mekteb-mostar.ba',
    logo: '/images/organizations/mostar-logo.png',
    website: 'https://mekteb-mostar.ba',
    status: 'active',
    settings: {
      language: 'bs',
      timezone: 'Europe/Sarajevo',
      academic_year_start: '2024-09-01',
    },
    created_at: '2024-01-15T10:00:00Z',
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
