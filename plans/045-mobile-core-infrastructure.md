# Plan 045: Mobile Core Infrastructure - Zustand Store, Constants, Utils

## Kontekst
Expo mobile aplikacija je inicijalizovana. Trebamo kreirati core infrastructure fajlove prije UI komponenti.

## TODO Lista

- [x] 1. Kreirati `lib/store/authStore.ts` - Zustand Auth Store sa user, token, role state
- [x] 2. Kreirati `lib/constants.ts` - Stepeni i helper funkcije (kopirati iz web)
- [x] 3. Kreirati `lib/utils/helpers.ts` - Format date, progress, initials
- [x] 4. Kreirati `lib/types/index.ts` - Re-export iz shared + mobile-specific tipovi
- [x] 5. Azurirati `app/_layout.tsx` - Dodati auth initialization
- [x] 6. Azurirati `app/index.tsx` - Dodati role-based redirect logiku

## Reference Fajlovi
- `/apps/web/lib/constants.ts` - Stepeni konstante
- `/packages/shared/src/types/` - TypeScript tipovi
- `/apps/mobile/lib/storage/auth.ts` - Postojeci auth storage
- `/apps/mobile/lib/api/client.ts` - Postojeci API client

---

## Review

### Kreirani Fajlovi

1. **`/apps/mobile/lib/store/authStore.ts`**
   - Zustand store za auth state management
   - Sadrzi: user, token, organizationId, role, isAuthenticated, isLoading, error
   - Actions: login, logout, checkAuth, setLoading, setError, clearError
   - Integrisan sa existing SecureStore (lib/storage/auth.ts)
   - Selector hooks: useUser, useIsAuthenticated, useUserRole, useOrganizationId

2. **`/apps/mobile/lib/constants.ts`**
   - Kopirano iz web aplikacije: STEPEN_NAMES_SHORT, STEPEN_NAMES_DETAILED, stepenNames
   - Helper funkcije: getStepenLabel, getTotalItemsForStepen, getCompletedItemsForStepen, calculateProgressPercentage
   - Mobile-specific konstante: API_ENDPOINTS, SCREENS, CACHE_KEYS, CACHE_TTL, COLORS

3. **`/apps/mobile/lib/utils/helpers.ts`**
   - Date helpers: formatDate, formatDateShort, formatTime, getRelativeTime
   - Progress helpers: calculateProgress
   - String helpers: getInitials, getFullName, truncateText, capitalizeFirst
   - Validation: isValidEmail
   - Utility: getAvatarColor, formatNumber, delay, safeJsonParse, isEmpty

4. **`/apps/mobile/lib/types/index.ts`**
   - Re-exports iz @mekteb/shared: Student, Mualim, Parent, Lesson, Message, Progress types
   - Mobile-specific tipovi: UserRole, LoginCredentials, LoginResponse
   - Profile tipovi: DijeteProfil, RoditeljProfil, ChildSummary
   - Feature tipovi: MobileLesson, QuizQuestion, QuizResult, MobileNotification
   - Form tipovi: LoginFormState, AbsenceFormState
   - Utility tipovi: CachedData, PaginationParams, PaginatedResponse

### Azurirani Fajlovi

5. **`/apps/mobile/app/_layout.tsx`**
   - Dodan import useAuthStore
   - Dodan appIsReady state za kontrolu splash screen-a
   - Auth check se poziva u useEffect prije renderovanja
   - Splash screen se skriva tek kad je auth provjera zavrsena

6. **`/apps/mobile/app/index.tsx`**
   - Koristi selektore umjesto destructuring za bolje performance
   - Role-based redirect logika: DIJETE -> tabs, RODITELJ -> tabs
   - Fallback na login ako role nije definisana

### Sljedeci Koraci
- Kreirati auth screens (login)
- Kreirati tab navigation strukture za DIJETE i RODITELJ
- Implementirati API hooks sa React Query
