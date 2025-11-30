// Unified Session Management - Mekteb Aplikacija
// DEPRECATED: Koristi useAuth hook umjesto ovog fajla
// Ovaj fajl je zadržan samo za backwards compatibility

// ==================== TYPES ====================

export type UserRole = "moderator" | "mualim" | "parent" | "dijete";

export interface AuthSession {
  userId: string; // Multi-tenancy ID format (user_1, user_2, etc.)
  organizationId: string; // Organization ID (org_1, org_2, etc.)
  organizationSlug: string; // Organization slug (dzemat-kosovskih-bosnjaka, etc.)
  role: UserRole;
  email: string;
  firstName: string;
  lastName: string;
}

// ==================== COOKIE KEY ====================

const SESSION_COOKIE_NAME = "mekteb_auth_session";

// ==================== HELPER: GET COOKIE ====================

/**
 * Čita cookie vrijednost po imenu
 */
function getCookie(name: string): string | null {
  if (typeof document === "undefined") {
    return null;
  }

  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);

  if (parts.length === 2) {
    return parts.pop()?.split(';').shift() || null;
  }

  return null;
}

// ==================== HELPER: SET COOKIE ====================

/**
 * Postavlja cookie vrijednost
 */
function setCookie(name: string, value: string, maxAge: number = 86400): void {
  if (typeof document === "undefined") {
    return;
  }

  document.cookie = `${name}=${value}; path=/; max-age=${maxAge}`;
}

// ==================== HELPER: DELETE COOKIE ====================

/**
 * Briše cookie
 */
function deleteCookie(name: string): void {
  if (typeof document === "undefined") {
    return;
  }

  document.cookie = `${name}=; path=/; max-age=0`;
}

// ==================== GET CURRENT SESSION ====================

/**
 * DEPRECATED: Koristi useAuth hook umjesto ove funkcije
 * Dobij trenutnu sesiju iz cookie-a
 * @returns AuthSession ili null ako nema aktivne sesije
 */
export function getCurrentSession(): AuthSession | null {
  const sessionData = getCookie(SESSION_COOKIE_NAME);

  if (!sessionData) {
    return null;
  }

  try {
    const parsed = JSON.parse(decodeURIComponent(sessionData)) as Partial<AuthSession>;

    // Validacija da sesija ima sve potrebne podatke
    if (!parsed.userId || !parsed.organizationId || !parsed.role) {
      console.error("Invalid session data - missing required fields");
      return null;
    }

    // Konstruiši punu sesiju sa podacima iz cookie-a (bez getUserById mock funkcije)
    const session: AuthSession = {
      userId: parsed.userId,
      organizationId: parsed.organizationId,
      organizationSlug: parsed.organizationSlug || "",
      role: parsed.role as UserRole,
      email: parsed.email || "",
      firstName: parsed.firstName || "",
      lastName: parsed.lastName || "",
    };

    return session;
  } catch (error) {
    console.error("Error parsing session data:", error);
    return null;
  }
}

// ==================== CREATE SESSION ====================

/**
 * DEPRECATED: Koristi NextAuth signIn umjesto ove funkcije
 * Kreira novu sesiju (poziva se samo iz login stranice obično)
 * @param userId - User ID
 * @param organizationId - Organization ID
 * @param organizationSlug - Organization slug
 * @param role - User role
 * @param email - User email
 * @param firstName - User first name
 * @param lastName - User last name
 */
export function createSession(
  userId: string,
  organizationId: string,
  organizationSlug: string,
  role: UserRole,
  email: string = "",
  firstName: string = "",
  lastName: string = ""
): AuthSession | null {
  const sessionData = {
    userId,
    organizationId,
    organizationSlug,
    role,
    email,
    firstName,
    lastName,
  };

  setCookie(SESSION_COOKIE_NAME, JSON.stringify(sessionData));

  // Vrati punu sesiju
  return {
    userId,
    organizationId,
    organizationSlug,
    role,
    email,
    firstName,
    lastName,
  };
}

// ==================== LOGOUT ====================

/**
 * Logout - briše sesiju
 */
export function logout(): void {
  deleteCookie(SESSION_COOKIE_NAME);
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
 * DEPRECATED: Koristi useAuth hook umjesto ove funkcije
 * Dobij pun profil korisnika na osnovu trenutne sesije
 * @returns Parcijalni profil korisnika ili null
 */
export function getCurrentUserProfile(): { userId: string; email: string; firstName: string; lastName: string } | null {
  const session = getCurrentSession();

  if (!session) {
    return null;
  }

  return {
    userId: session.userId,
    email: session.email,
    firstName: session.firstName,
    lastName: session.lastName,
  };
}

// ==================== PERMISSION CHECKS ====================

/**
 * Provjeri da li trenutni korisnik može vidjeti profil mualima
 * @returns boolean - true ako korisnik ima dozvolu
 */
export function canViewMualimProfile(): boolean {
  const session = getCurrentSession();
  if (!session) return false;

  // Moderator može vidjeti sve profile unutar svoje organizacije
  if (session.role === "moderator") return true;

  // TODO: Dodati dodatne provjere kada imamo mualim podatke sa organization_id

  return false;
}

/**
 * Provjeri da li trenutni korisnik može vidjeti profil roditelja
 * @returns boolean - true ako korisnik ima dozvolu
 */
export function canViewParentProfile(): boolean {
  const session = getCurrentSession();
  if (!session) return false;

  // Moderator može vidjeti sve profile unutar svoje organizacije
  if (session.role === "moderator") return true;

  // TODO: Dodati dodatne provjere kada imamo parent podatke sa organization_id

  return false;
}

/**
 * Provjeri da li trenutni korisnik može vidjeti profil učenika
 * @returns boolean - true ako korisnik ima dozvolu
 */
export function canViewStudentProfile(): boolean {
  const session = getCurrentSession();
  if (!session) return false;

  // Moderator može vidjeti sve profile unutar svoje organizacije
  if (session.role === "moderator") return true;

  // TODO: Implementirati dodatne provjere:
  // - Mualim može vidjeti profile svojih učenika (iz iste organizacije)
  // - Roditelj može vidjeti profile svoje djece (iz iste organizacije)
  // - Dijete može vidjeti samo svoj profil

  return false;
}

// ==================== GET ORGANIZATION ====================

/**
 * Dobij organization_id iz trenutne sesije
 * @returns string | null - organization ID ili null ako nema sesije
 */
export function getCurrentOrganizationId(): string | null {
  const session = getCurrentSession();
  return session?.organizationId || null;
}

/**
 * Dobij organization_slug iz trenutne sesije
 * @returns string | null - organization slug ili null ako nema sesije
 */
export function getCurrentOrganizationSlug(): string | null {
  const session = getCurrentSession();
  return session?.organizationSlug || null;
}

// ==================== BACKWARDS COMPATIBILITY ====================

/**
 * LEGACY: Mapira novi string user ID na legacy number format
 * OVO JE PRIVREMENO - koristiti samo dok ne prebacimo sve na string ID-ove
 * @deprecated Koristiti directno session.userId
 */
export function getLegacyUserId(): number {
  const session = getCurrentSession();
  if (!session) return 0;

  // Ekstraktuj broj iz user_X formata
  const match = session.userId.match(/user_(\d+)/);
  if (match && match[1]) {
    return parseInt(match[1], 10);
  }

  // Fallback - pokuša parsirati cijeli string
  const parsed = parseInt(session.userId, 10);
  return isNaN(parsed) ? 0 : parsed;
}
