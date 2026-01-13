# Plan 056: Poboljsanje Kvizovi taba za DIJETE u mobile aplikaciji

## Pregled

Postojeca implementacija kvizova ima osnovnu funkcionalnost. Potrebno je dodati:
- Timer po pitanju
- TRUE_FALSE tip pitanja
- Odvojene komponente za bolju organizaciju
- Results ekran kao odvojen fajl

## TODO Lista

### 1. Azuriranje types u useQuizzes hook
- [ ] Dodati `timePerQuestion` polje u QuizDetail
- [ ] Dodati TRUE_FALSE kao tip pitanja

### 2. Kreiranje dijete komponenti folder strukture
- [ ] Kreirati folder `apps/mobile/components/dijete/`

### 3. Kreiranje QuizListItem komponente
- [ ] Kreirati `apps/mobile/components/dijete/QuizListItem.tsx`
- [ ] Status boje: PENDING (siva), IN_PROGRESS (zuta), COMPLETED (zelena)

### 4. Kreiranje QuizQuestion komponente
- [ ] Kreirati `apps/mobile/components/dijete/QuizQuestion.tsx`
- [ ] Podrska za MULTIPLE_CHOICE i TRUE_FALSE tipove
- [ ] Props: question, selectedAnswer, onAnswer

### 5. Kreiranje QuizOption komponente
- [ ] Kreirati `apps/mobile/components/dijete/QuizOption.tsx`
- [ ] Univerzalna opcija za sve tipove pitanja
- [ ] Animacije za odabir

### 6. Kreiranje QuizResults komponente
- [ ] Kreirati `apps/mobile/components/dijete/QuizResults.tsx`
- [ ] Prikaz score-a i procenta
- [ ] Lista pitanja sa tacnim/netacnim odgovorima

### 7. Kreiranje results ekrana
- [ ] Kreirati `apps/mobile/app/(app)/(tabs)/kvizovi/[id]/results.tsx`
- [ ] Azurirati _layout.tsx za novu rutu

### 8. Dodavanje Timer funkcionalnosti u [id].tsx
- [ ] Countdown timer po pitanju
- [ ] Auto-prelazak na sljedece pitanje kad istekne vrijeme
- [ ] Vizualni indikator vremena

### 9. Azuriranje [id].tsx da koristi nove komponente
- [ ] Importovati nove komponente
- [ ] Integrisati timer
- [ ] Dodati TRUE_FALSE podrsku
- [ ] Navigacija na results ekran

### 10. Export komponenti
- [ ] Kreirati index.ts za dijete komponente

## Fajlovi za kreiranje/azuriranje

**Novi fajlovi:**
- `apps/mobile/components/dijete/QuizListItem.tsx`
- `apps/mobile/components/dijete/QuizQuestion.tsx`
- `apps/mobile/components/dijete/QuizOption.tsx`
- `apps/mobile/components/dijete/QuizResults.tsx`
- `apps/mobile/components/dijete/index.ts`
- `apps/mobile/app/(app)/(tabs)/kvizovi/[id]/results.tsx`

**Azuriranje:**
- `apps/mobile/lib/hooks/useQuizzes.ts`
- `apps/mobile/app/(app)/(tabs)/kvizovi/[id].tsx`
- `apps/mobile/app/(app)/(tabs)/kvizovi/_layout.tsx`

## Napomene

- Koristiti postojece UI komponente (Card, Button, Progress, Badge)
- Pratiti postojeci stil i konvencije u kodu
- Timer koristi `timePerQuestion` iz kviza (u sekundama)
