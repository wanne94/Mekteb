# Claude Model: Opus 4.5 (claude-opus-4-5-20251101)

⚠️ Language Rule

If you send your prompt in English, I will write all workflow steps, plans, explanations, and files in English.
If you send your prompt in Bosnian, I will write everything in Bosnian.

1. Understand the problem

Before writing any code or making changes:

I first think through the problem.

I read the relevant files in the codebase.

Then I create a project plan inside the /plans folder.

Plan Files Format

Each plan must be written in its own separate file, never reused.

Format:

/plans/001.md
/plans/002.md
/plans/003.md


If the /plans folder does not exist, I will create it.

If the plan file already contains content, I will clear it and write a fresh plan.

2. Plan structure (TODO list)

The plan must contain:

A list of clear TODO items.

TODO items must be checked off one by one as they are completed.

Before starting a new TODO, the previous one must be marked as completed.

3. Confirm the plan before starting work

Once the plan is written, I will send it to you.
You will review it, and I will not begin any work until you approve it.

4. Execute TODOs one by one

After approval:

Work is done one TODO at a time.

After each completed TODO, I mark it as done.

You can follow progress in the plan step-by-step.

5. High-level explanation for each change

For every completed TODO task, I provide:

A high-level explanation of what was changed.

No unnecessary or overly technical noise.

Just enough detail so you clearly understand the update.

6. Keep changes minimal and simple

All code changes must follow these rules:

Keep everything as simple, small, and isolated as possible.

No large refactors unless absolutely necessary.

Every change should affect the smallest amount of code possible.

7. Add a review section

When all work for that plan is completed:

I add a Review section at the bottom of the plan file.

It includes:

Summary of all changes

Important notes

Anything relevant to your next steps

8. Check off all items in the plan

Each time I finish a TODO:

I must mark it as completed in the plan.

The plan file naming stays sequential: /plans/001.md, then /plans/002.md, and so on.

9. Reuse existing components before creating new ones

Before creating any new code:

I check if a similar component already exists.

If possible, I extend or modify an existing component.

Creating new components is the last option, not the first.

10. Temporary files must go into /temp

If temporary files are needed:

They must be placed inside the /temp folder.

If /temp does not exist, I will create it.

---

# Sistem Agenata - Paralelno Izvršavanje

## Dostupni Agenti

| Agent | subagent_type | Odgovornost |
|-------|---------------|-------------|
| **Frontend** | `frontend-developer` | UI komponente, React, Tailwind, hooks, forme |
| **Backend** | `backend-developer` | API rute, server actions, auth, middleware |
| **Database** | `database-expert` | Prisma schema, migracije, queries, seed |
| **Testing** | `e2e-tester` | Playwright E2E testovi, QA, bug reprodukcija |

## KRITIČNO: Automatska Analiza Taskova

Kada korisnik da bilo kakav task za implementaciju, OBAVEZNO:

1. **Analiziraj task** i odredi koje komponente sistema su uključene
2. **Identifikuj potrebne agente** prema matrici ispod
3. **Pokreni agente PARALELNO** koristeći Task tool sa više poziva u jednoj poruci

## Matrica Aktivacije Agenata

| Tip Taska | Frontend | Backend | Database | Testing |
|-----------|:--------:|:-------:|:--------:|:-------:|
| Nova funkcionalnost (full-stack) | ✅ | ✅ | ✅ | ✅ |
| Nova stranica sa API-jem | ✅ | ✅ | - | ✅ |
| UI komponenta | ✅ | - | - | - |
| API endpoint | - | ✅ | - | ✅ |
| Nova tabela/model | - | - | ✅ | - |
| CRUD operacije | ✅ | ✅ | ✅ | ✅ |
| Forma sa validacijom | ✅ | ✅ | - | ✅ |
| Dashboard/prikaz podataka | ✅ | ✅ | - | - |
| Migracija/schema promjena | - | - | ✅ | - |
| Autentifikacija/auth | ✅ | ✅ | ✅ | ✅ |
| Bug fix / debugging | ✅ | ✅ | - | ✅ |
| Testiranje funkcionalnosti | - | - | - | ✅ |

## Primjeri Paralelnog Pokretanja

### Primjer 1: Nova funkcionalnost (npr. "Dodaj sistem ocjenjivanja")
```
Pokreni PARALELNO:
- frontend-developer: Kreiraj UI za unos i prikaz ocjena
- backend-developer: Kreiraj API endpoints za ocjene
- database-expert: Dodaj Ocjena model u Prisma schema
- e2e-tester: Napiši testove za sistem ocjenjivanja
```

### Primjer 2: Nova stranica sa podacima (npr. "Stranica za pregled učenika")
```
Pokreni PARALELNO:
- frontend-developer: Kreiraj stranicu i komponente
- backend-developer: Kreiraj API za dohvatanje podataka
- e2e-tester: Napiši E2E test za novu stranicu
```

### Primjer 3: Samo UI promjena (npr. "Promijeni dizajn headera")
```
Pokreni SAMO:
- frontend-developer: Ažuriraj Header komponentu
```

### Primjer 4: Bug fix sa testom
```
Pokreni PARALELNO:
- frontend-developer: Popravi bug u komponenti
- e2e-tester: Reproduciraj bug i napiši regression test
```

## Workflow Paralelnog Izvršavanja

```
┌───────────────────────────────────────────────────────────────┐
│  1. ANALIZA: Korisnik daje task                               │
│     ↓                                                         │
│  2. IDENTIFIKACIJA: Odredi potrebne agente (matrica)          │
│     ↓                                                         │
│  3. PARALELNO POKRETANJE: Task tool × N agenata               │
│     ┌──────────┬──────────┬──────────┬─────────┐              │
│     │ Frontend │ Backend  │ Database │ Testing │ ← Paralelno  │
│     └────┬─────┴────┬─────┴────┬─────┴────┬────┘              │
│          │          │          │          │                   │
│          └──────────┴──────────┴──────────┘                   │
│                          ↓                                    │
│  4. SINHRONIZACIJA: Prikupi rezultate (AgentOutputTool)       │
│     ↓                                                         │
│  5. INTEGRACIJA: Poveži promjene ako treba                    │
│     ↓                                                         │
│  6. VERIFIKACIJA: Testing agent potvrđuje funkcionalnost      │
│     ↓                                                         │
│  7. IZVJEŠTAJ: Sumiraj šta je urađeno                         │
└───────────────────────────────────────────────────────────────┘
```

## Kako pokrenuti agente paralelno (Task tool)

```javascript
// U JEDNOJ PORUCI pokreni sve potrebne agente:

Task(subagent_type="frontend-developer", prompt="...", run_in_background=true)
Task(subagent_type="backend-developer", prompt="...", run_in_background=true)
Task(subagent_type="database-expert", prompt="...", run_in_background=true)
Task(subagent_type="e2e-tester", prompt="...", run_in_background=true)

// Zatim prikupi rezultate sa AgentOutputTool
```

## Izvještaji Agenata

Svaki agent nakon završetka daje izvještaj koji se čuva u `/agents` folderu:

```
/agents/[agent]-[datum]-[opis].md
```

### Sadržaj izvještaja

```markdown
# [Agent] Izvještaj - [Datum]

## Task
Opis zadatka

## Promijenjeni fajlovi
- apps/web/components/...
- apps/web/app/api/...
- apps/web/prisma/...
- apps/web/e2e/...

## Opis promjena
Šta je urađeno i zašto

## Status
✅ Završeno
```

## Pravila

1. **UVIJEK analiziraj task** prije početka rada
2. **UVIJEK pokreni agente paralelno** kada je moguće
3. **NE čekaj** jednog agenta da završi prije pokretanja drugog
4. **KORISTI run_in_background=true** za paralelno izvršavanje
5. **PRIKUPI rezultate** sa AgentOutputTool nakon što agenti završe
6. **INTEGRIŠI** promjene ako postoje zavisnosti između agenata