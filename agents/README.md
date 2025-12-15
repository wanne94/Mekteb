# Agents System / Sistem Agenata

Ovaj folder sadrži izvještaje agenata koji rade na projektu.

## Dostupni Agenti

| Agent | subagent_type | Odgovornost |
|-------|---------------|-------------|
| Frontend | `frontend-developer` | UI, komponente, stilovi, hooks |
| Backend | `backend-developer` | API, server actions, auth |
| Database | `database-expert` | Prisma, migracije, queries |
| Testing | `e2e-tester` | Playwright E2E testovi, QA |

## Struktura Izvještaja

Svaki agent kreira izvještaj u formatu:
```
/agents/[AGENT]-[DATUM]-[OPIS].md
```

Primjer: `frontend-2024-01-15-nova-forma.md`

## Workflow

1. Korisnik daje task za implementaciju
2. Claude analizira task i određuje potrebne agente
3. Agenti se pokreću PARALELNO (Task tool sa run_in_background=true)
4. Svaki agent kreira izvještaj sa:
   - Šta je urađeno
   - Koje datoteke su promijenjene
   - Potencijalni problemi
5. Rezultati se prikupe sa AgentOutputTool
6. Promjene se integriraju

## Šablon Izvještaja

```markdown
# [Agent] Izvještaj - [Datum]

## Task
_Opis zadatka_

## Promjene
- [ ] Fajl 1 - opis
- [ ] Fajl 2 - opis

## Kod
_Ključni dijelovi koda_

## Testiranje
_Kako testirati promjene_

## Napomene
_Bilo kakve važne informacije_

## Status
- [ ] U toku
- [ ] Završeno - čeka pregled
- [ ] Odobreno od Architect-a
```
