// Testni korisnici iz seed podataka
export const TEST_USERS = {
  moderator: {
    email: 'moderator.dzemat@mekteb.app',
    password: 'moderator123',
    name: 'Hasan Kosović',
    role: 'MODERATOR',
    orgSlug: 'dzemat-kosovskih-bosnjaka',
  },
  mualim: {
    email: 'ahmed.mualim@mekteb.app',
    password: 'mualim123',
    name: 'Ahmed Spahić',
    role: 'MUALIM',
    orgSlug: 'dzemat-kosovskih-bosnjaka',
  },
  roditelj: {
    email: 'mustafa.parent@mekteb.app',
    password: 'roditelj123',
    name: 'Mustafa Mahmutović',
    role: 'PARENT',
    orgSlug: 'dzemat-kosovskih-bosnjaka',
  },
  dijete: {
    email: 'amir.student@mekteb.app',
    password: 'student123',
    name: 'Amir Mahmutović',
    role: 'DIJETE',
    orgSlug: 'dzemat-kosovskih-bosnjaka',
  },
} as const;

export type TestUserRole = keyof typeof TEST_USERS;
export type TestUser = (typeof TEST_USERS)[TestUserRole];
