# Plan 048 - Mobile RODITELJ (Parent) Screens

## Opis
Implementacija svih RODITELJ ekrana za mobilnu aplikaciju sa Tab navigacijom, React Query hooks, i komponentama za prikaz djece, odsustva, poruka i profila.

## TODO Lista

- [x] 1. Kreirati RODITELJ types u `/apps/mobile/lib/types/index.ts`
- [x] 2. Kreirati `useParent.ts` hooks (useParent, useParentChildren, useChildDetails)
- [x] 3. Kreirati `useOdsustva.ts` hooks (useOdsustva, useCreateOdsustvo, useDeleteOdsustvo)
- [x] 4. Kreirati `ChildCard.tsx` komponenta
- [x] 5. Kreirati `OdsustvoCard.tsx` komponenta
- [x] 6. Kreirati `_layout.tsx` za RODITELJ Tab Navigator
- [x] 7. Kreirati Dashboard Screen (`index.tsx`)
- [x] 8. Kreirati Djeca Screens (layout, index, [id])
- [x] 9. Kreirati Odsustva Screens (layout, index, novo)
- [x] 10. Kreirati Poruke Screens (layout, index, nova, [id])
- [x] 11. Kreirati Profil Screen
- [x] 12. Azurirati hooks index exports
- [x] 13. Azurirati components screens index exports
- [x] 14. Azurirati App layout za role-based routing

## Napomene
- Koristiti postojece UI komponente (Button, Card, Badge, Progress, Input)
- Koristiti COLORS iz constants.ts
- Koristiti MessageCard i ProgressByStepen iz DIJETE
- Dodati testID atribute za Maestro testove

---

## Review

### Sumarija Promjena

Implementirani su svi RODITELJ (Parent) ekrani za mobilnu aplikaciju:

#### Tipovi (`/apps/mobile/lib/types/index.ts`)
- Dodani tipovi za Odsustvo, OdsustvoStatus
- Dodani tipovi za ChildDetails, ChildNote
- Dodani tipovi za MualimInfo, CreateMessageInput
- Dodani response tipovi za API pozive

#### React Query Hooks
- **useParent.ts**: useParent, useParentChildren, useChildDetails, useMualimi, useChildLessons, useChildQuizzes, useChildNotes
- **useOdsustva.ts**: useOdsustva, useOdsustvo, useCreateOdsustvo, useDeleteOdsustvo, useOdsustvaStats
- **useParentMessages.ts**: useParentMessages, useParentMessage, useMarkParentMessageRead, useSendMessage, useParentUnreadMessagesCount

#### Komponente
- **ChildCard.tsx**: ChildCard, ChildCardCompact, ChildrenEmptyState
- **OdsustvoCard.tsx**: OdsustvoCard, OdsustvoCardCompact, OdsustvoEmptyState

#### Layouts
- `/apps/mobile/app/(app)/(roditelj)/_layout.tsx` - Stack layout za RODITELJ
- `/apps/mobile/app/(app)/(roditelj)/(tabs)/_layout.tsx` - Tab Navigator (5 tabova)
- `/apps/mobile/app/(app)/(roditelj)/(tabs)/djeca/_layout.tsx` - Stack za djeca screens
- `/apps/mobile/app/(app)/(roditelj)/(tabs)/odsustva/_layout.tsx` - Stack za odsustva screens
- `/apps/mobile/app/(app)/(roditelj)/(tabs)/poruke/_layout.tsx` - Stack za poruke screens

#### Screens
- **Dashboard**: index.tsx - Welcome, quick stats, children list, quick actions
- **Djeca**: index.tsx (lista), [id].tsx (detalji sa tabovima: lekcije, kvizovi, biljeske)
- **Odsustva**: index.tsx (lista sa filterom), novo.tsx (forma za novu najavu)
- **Poruke**: index.tsx (lista sa filterom), nova.tsx (forma za novu poruku), [id].tsx (detalji)
- **Profil**: profil.tsx - parent info, children list, settings, logout

#### Azuriranja
- Hooks index exports (`/apps/mobile/lib/hooks/index.ts`)
- Components screens index exports (`/apps/mobile/components/screens/index.ts`)
- App layout za role-based routing (`/apps/mobile/app/(app)/_layout.tsx`)

### Kreirani Fajlovi
1. `/apps/mobile/lib/hooks/useParent.ts`
2. `/apps/mobile/lib/hooks/useOdsustva.ts`
3. `/apps/mobile/lib/hooks/useParentMessages.ts`
4. `/apps/mobile/components/screens/ChildCard.tsx`
5. `/apps/mobile/components/screens/OdsustvoCard.tsx`
6. `/apps/mobile/app/(app)/(roditelj)/_layout.tsx`
7. `/apps/mobile/app/(app)/(roditelj)/(tabs)/_layout.tsx`
8. `/apps/mobile/app/(app)/(roditelj)/(tabs)/index.tsx`
9. `/apps/mobile/app/(app)/(roditelj)/(tabs)/djeca/_layout.tsx`
10. `/apps/mobile/app/(app)/(roditelj)/(tabs)/djeca/index.tsx`
11. `/apps/mobile/app/(app)/(roditelj)/(tabs)/djeca/[id].tsx`
12. `/apps/mobile/app/(app)/(roditelj)/(tabs)/odsustva/_layout.tsx`
13. `/apps/mobile/app/(app)/(roditelj)/(tabs)/odsustva/index.tsx`
14. `/apps/mobile/app/(app)/(roditelj)/(tabs)/odsustva/novo.tsx`
15. `/apps/mobile/app/(app)/(roditelj)/(tabs)/poruke/_layout.tsx`
16. `/apps/mobile/app/(app)/(roditelj)/(tabs)/poruke/index.tsx`
17. `/apps/mobile/app/(app)/(roditelj)/(tabs)/poruke/nova.tsx`
18. `/apps/mobile/app/(app)/(roditelj)/(tabs)/poruke/[id].tsx`
19. `/apps/mobile/app/(app)/(roditelj)/(tabs)/profil.tsx`

### Azurirani Fajlovi
1. `/apps/mobile/lib/types/index.ts` - Dodani RODITELJ tipovi
2. `/apps/mobile/lib/hooks/index.ts` - Dodani parent/odsustva/messages exports
3. `/apps/mobile/components/screens/index.ts` - Dodani ChildCard/OdsustvoCard exports
4. `/apps/mobile/app/(app)/_layout.tsx` - Role-based routing

### Napomene za sledece korake
- Backend API endpoints za RODITELJ trebaju biti implementirani
- Potreban DateTimePicker paket (`@react-native-community/datetimepicker`)
- Testiranje sa Maestro koristeci dodane testID atribute
