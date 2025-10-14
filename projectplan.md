# Plan: Vercel Deployment Setup za Mekteb Aplikaciju

## Pregled zadatka
Podešavanje projekta za automatski deployment na Vercel platformu kada se radi push na GitHub repozitorij. Cilj je da svaki push na `main` branch automatski pokrene deployment na Vercel.

## TODO Lista

### 1. Kreirati vercel.json konfiguraciju
**Status:** ⏸️ Pending
**Opis:** Kreirati `vercel.json` fajl u root-u projekta sa optimalnim postavkama za Next.js 15 aplikaciju. Ovo će omogućiti fine-tuning deployment procesa.

**Detalji:**
- Definisati build command i output directory
- Podesiti redirects i rewrites ako je potrebno
- Konfiguracija headers za optimizaciju performansi
- SPA fallback routing konfiguracija

---

### 2. Kreirati .env.example template fajl
**Status:** ⏸️ Pending
**Opis:** Kreirati `.env.example` fajl kao template za buduće environment variables. Iako trenutno nema env varijabli, dobra je praksa imati ovaj fajl za buduće potrebe.

**Detalji:**
- Template za database URLs (za buduće potrebe)
- Placeholder komentari za različite tipove varijabli
- Dokumentacija koja se environment varijabla koristi gdje

---

### 3. Ažurirati README.md sa detaljnim Vercel instrukcijama
**Status:** ⏸️ Pending
**Opis:** Proširiti postojeću Vercel deployment sekciju u README.md sa step-by-step instrukcijama za povezivanje projekta sa Vercel-om i podešavanje automatskog deploya.

**Detalji:**
- Korak po korak proces povezivanja GitHub repozitorija sa Vercel-om
- Screenshot ili opis Vercel dashboard-a
- Kako dodati environment variables na Vercel-u (za buduće potrebe)
- Troubleshooting sekcija
- Link ka live deployment-u (placeholder)

---

### 4. Kreirati .gitignore pravila za Vercel
**Status:** ⏸️ Pending
**Opis:** Provjeriti da li `.gitignore` fajl ima sve potrebne Vercel-specifične ignore pravila.

**Detalji:**
- Vercel .vercel folder
- Environment fajlovi
- Build output folderi

---

### 5. Testirati lokalni production build
**Status:** ⏸️ Pending
**Opis:** Prije deploya na Vercel, testirati da production build radi kako treba lokalno.

**Detalji:**
- Pokrenuti `npm run build`
- Pokrenuti `npm run start`
- Testirati sve stranice i funkcionalnosti
- Provjeriti da nema build errors ili warnings

---

### 6. Kreirati GitHub Actions workflow (opciono)
**Status:** ⏸️ Pending
**Opis:** Opciono kreirati GitHub Actions workflow za automatske provjere prije deploya (lint, type-check, build test).

**Detalji:**
- `.github/workflows/ci.yml` fajl
- Pokrenuti lint provjeru
- Pokrenuti type-check
- Pokrenuti build test
- Run samo na pull requests

---

### 7. Dokumentovati Vercel deployment proces
**Status:** ⏸️ Pending
**Opis:** Kreirati dokumentaciju sa svim koracima koje treba da prati korisnik za prvi deployment na Vercel.

**Detalji:**
- Dodati sekciju u README sa kompletnim procesom
- Dodati troubleshooting tips
- Dokumentovati kako raditi rollback ako nešto pođe po zlu
- Dodati informacije o preview deployments za pull requests

---

## Napomene

**Vercel Features koje ćemo koristiti:**
- 🔄 Automatski deployment sa GitHub push-om
- 🌿 Preview deployments za svaki branch/PR
- 📊 Analytics i monitoring
- ⚡ Edge Network za brze load timove
- 🔒 Automatski HTTPS

**Prednosti Vercel platforme za Next.js:**
- Native Next.js optimizacija
- Instant cache invalidation
- Edge Functions support
- Real-time collaboration
- Zero-config deployments

---

## Review sekcija
(Biće popunjeno nakon završetka svih zadataka)

**Datum kreiranja:** 14.10.2025
**Status:** 🚧 U pripremi
**Cilj:** Omogućiti automatski deployment na Vercel sa svakim GitHub push-om
