// Mock Autentifikacijski Sistem za Mekteb Aplikaciju
// Jednostavan mock sistem za MVP - kasnije će biti zamijenjen pravim backend-om

import { mualims, parents, students } from "@mekteb/shared";

// ==================== TYPES ====================

export type UserRole = "admin" | "mualim" | "parent" | "student";

export interface MockUser {
  id: number;
  email: string;
  password: string;
  role: UserRole;
  firstName: string;
  lastName: string;
}

export interface AuthSession {
  userId: number;
  role: UserRole;
  email: string;
  firstName: string;
  lastName: string;
}

// ==================== MOCK KORISNICI ====================

// Mock korisnici sa lozinkama (za razvoj)
const mockUsers: MockUser[] = [
  // Admin
  {
    id: 1,
    email: "admin@mekteb.ba",
    password: "admin123",
    role: "admin",
    firstName: "Admin",
    lastName: "Mekteb",
  },
  // Mualimi
  {
    id: 1,
    email: "haris.softic@mekteb.ba",
    password: "mualim123",
    role: "mualim",
    firstName: "Haris",
    lastName: "Softić",
  },
  {
    id: 2,
    email: "fatima.begic@mekteb.ba",
    password: "mualim123",
    role: "mualim",
    firstName: "Fatima",
    lastName: "Begić",
  },
  {
    id: 3,
    email: "emir.hadzic@mekteb.ba",
    password: "mualim123",
    role: "mualim",
    firstName: "Emir",
    lastName: "Hadžić",
  },
  {
    id: 4,
    email: "amina.colic@mekteb.ba",
    password: "mualim123",
    role: "mualim",
    firstName: "Amina",
    lastName: "Čolić",
  },
  {
    id: 5,
    email: "ibrahim.mujic@mekteb.ba",
    password: "mualim123",
    role: "mualim",
    firstName: "Ibrahim",
    lastName: "Mujić",
  },
  // Roditelji
  {
    id: 1,
    email: "mustafa.mahmutovic@email.ba",
    password: "roditelj123",
    role: "parent",
    firstName: "Mustafa",
    lastName: "Mahmutović",
  },
  {
    id: 2,
    email: "hasan.softic@email.ba",
    password: "roditelj123",
    role: "parent",
    firstName: "Hasan",
    lastName: "Softić",
  },
  {
    id: 3,
    email: "kemal.hodzic@email.ba",
    password: "roditelj123",
    role: "parent",
    firstName: "Kemal",
    lastName: "Hodžić",
  },
  {
    id: 4,
    email: "adnan.begic@email.ba",
    password: "roditelj123",
    role: "parent",
    firstName: "Adnan",
    lastName: "Begić",
  },
  {
    id: 5,
    email: "faruk.hasic@email.ba",
    password: "roditelj123",
    role: "parent",
    firstName: "Faruk",
    lastName: "Hasić",
  },
  // Dijeca (studenti)
  {
    id: 1,
    email: "ahmed.mahmutovic@mekteb.ba",
    password: "dijete123",
    role: "student",
    firstName: "Ahmed",
    lastName: "Mahmutović",
  },
  {
    id: 2,
    email: "aisha.mahmutovic@mekteb.ba",
    password: "dijete123",
    role: "student",
    firstName: "Aisha",
    lastName: "Mahmutović",
  },
  {
    id: 6,
    email: "amar.begic@mekteb.ba",
    password: "dijete123",
    role: "student",
    firstName: "Amar",
    lastName: "Begić",
  },
];

// ==================== LOKALNI STORAGE KEY ====================

const SESSION_KEY = "mekteb_auth_session";

// ==================== LOGIN FUNKCIJA ====================

/**
 * Mock login funkcija
 * Provjerava email i lozinku i kreira sesiju
 * @param email - Email korisnika
 * @param password - Lozinka
 * @returns AuthSession ili null ako login nije uspješan
 */
export function mockLogin(
  email: string,
  password: string
): AuthSession | null {
  // Pronađi korisnika po email-u i lozinci
  const user = mockUsers.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );

  if (!user) {
    return null;
  }

  // Kreiraj sesiju
  const session: AuthSession = {
    userId: user.id,
    role: user.role,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
  };

  // Sačuvaj sesiju u localStorage
  if (typeof window !== "undefined") {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }

  return session;
}

// ==================== LOGOUT FUNKCIJA ====================

/**
 * Mock logout funkcija
 * Briše sesiju iz localStorage i cookies
 */
export function mockLogout(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(SESSION_KEY);
    // Briši cookie
    document.cookie = "mekteb_auth_session=; path=/; max-age=0";
  }
}

// ==================== GET CURRENT SESSION ====================

/**
 * Dobij trenutnu sesiju iz localStorage
 * @returns AuthSession ili null ako nema aktivne sesije
 */
export function getCurrentSession(): AuthSession | null {
  if (typeof window === "undefined") {
    return null;
  }

  const sessionData = localStorage.getItem(SESSION_KEY);
  if (!sessionData) {
    return null;
  }

  try {
    return JSON.parse(sessionData) as AuthSession;
  } catch (error) {
    console.error("Error parsing session data:", error);
    return null;
  }
}

// ==================== CHECK AUTH ====================

/**
 * Provjeri da li je korisnik autentifikovan
 * @returns boolean - true ako je korisnik autentifikovan
 */
export function isAuthenticated(): boolean {
  return getCurrentSession() !== null;
}

// ==================== CHECK ROLE ====================

/**
 * Provjeri da li korisnik ima određenu ulogu
 * @param role - Uloga za provjeru
 * @returns boolean - true ako korisnik ima datu ulogu
 */
export function hasRole(role: UserRole): boolean {
  const session = getCurrentSession();
  return session?.role === role;
}

/**
 * Provjeri da li korisnik ima bilo koju od datih uloga
 * @param roles - Niz uloga za provjeru
 * @returns boolean - true ako korisnik ima bilo koju od datih uloga
 */
export function hasAnyRole(roles: UserRole[]): boolean {
  const session = getCurrentSession();
  return session ? roles.includes(session.role) : false;
}

// ==================== GET USER DATA ====================

/**
 * Dobij pun profil korisnika na osnovu trenutne sesije
 * @returns Pun profil korisnika ili null
 */
export function getCurrentUserProfile() {
  const session = getCurrentSession();
  if (!session) {
    return null;
  }

  switch (session.role) {
    case "admin":
      return {
        id: session.userId,
        email: session.email,
        firstName: session.firstName,
        lastName: session.lastName,
        role: "admin" as const,
      };

    case "mualim":
      const mualim = mualims.find((m) => m.id === session.userId);
      return mualim
        ? {
            ...mualim,
            role: "mualim" as const,
          }
        : null;

    case "parent":
      const parent = parents.find((p) => p.id === session.userId);
      return parent
        ? {
            ...parent,
            role: "parent" as const,
          }
        : null;

    case "student":
      const student = students.find((s) => s.id === session.userId);
      return student
        ? {
            ...student,
            role: "student" as const,
          }
        : null;

    default:
      return null;
  }
}

// ==================== REDIRECT HELPER ====================

/**
 * Dobij default redirect path za određenu ulogu
 * @param role - Uloga korisnika
 * @returns String - Path za redirect
 */
export function getDefaultRedirectPath(role: UserRole): string {
  switch (role) {
    case "admin":
      return "/admin";
    case "mualim":
      return "/mualim";
    case "parent":
      return "/roditelj";
    case "student":
      return "/dijete";
    default:
      return "/";
  }
}

// ==================== MOCK USER LISTA (ZA DEVELOPMENT) ====================

/**
 * Dobij listu svih mock korisnika (samo za development/debugging)
 * @returns Array<MockUser>
 */
export function getAllMockUsers(): MockUser[] {
  return mockUsers;
}
