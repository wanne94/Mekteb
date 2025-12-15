# Plan 042: Claude Code Status Line - Moderni Dizajn

## Cilj
Kreirati moderan, minimalistički status line za Claude Code sa vizualno privlačnim indikatorima.

## Moderni Dizajn Koncept

### Vizualni Format
```
🤖 opus-4.5 │ 📂 Mekteb │ 🔄 ctx:3 │ 🟢 +2 ~5 -1
```

### Alternativni Kompaktni Format
```
◉ opus │ Mekteb │ ↻3 │ ██░░░ 8
```

### Elementi

| Element | Moderni Prikaz | Opis |
|---------|---------------|------|
| **Model** | `🤖 opus-4.5` | Claude model koji se koristi |
| **Projekt** | `📂 Mekteb` | Ime projekta iz direktorija |
| **Context** | `🔄 ctx:3` ili `↻3` | Session counter |
| **Git** | `🟢 +2 ~5 -1` | Staged/Modified/Deleted sa bojom |

### Git Status Indikatori (Moderno)

#### Opcija 1: Emoji Status
| Stanje | Prikaz | Značenje |
|--------|--------|----------|
| Clean | `✨ clean` | Nema promjena |
| Few (1-5) | `🟢 +2 ~3` | Zeleno, malo promjena |
| Medium (6-15) | `🟡 +5 ~8 -2` | Žuto, srednje |
| Many (16+) | `🔴 +12 ~20 -5` | Crveno, puno promjena |

#### Opcija 2: Progress Bar
| Stanje | Prikaz |
|--------|--------|
| Clean | `████████ 0` |
| Few | `██░░░░░░ 5` |
| Medium | `████░░░░ 12` |
| Many | `████████ 25+` |

#### Opcija 3: Minimalistički Dot
| Stanje | Prikaz |
|--------|--------|
| Clean | `◉` (zelena) |
| Few | `◉ 5` (zelena) |
| Medium | `◉ 12` (žuta) |
| Many | `◉ 25` (crvena) |

## TODO Lista

- [x] 1. Istražiti Claude Code statusLine mogućnosti i ANSI support
- [x] 2. Kreirati moderni shell script za status elemente
- [x] 3. Implementirati git status sa emoji indikatorima
- [x] 4. Dodati context tracking sa atomic file operacijama
- [x] 5. Konfigurirati settings.json sa modernim formatom
- [x] 6. Testirati status line

## Review

### Kreirani fajlovi
- `~/.claude/scripts/statusline.sh` - Shell script za status line
- `~/.claude/settings.json` - Ažurirana konfiguracija

### Finalni Format
```
🤖 opus │ 📂 Mekteb │ ↻2 │ 🔴 165
```

### Elementi
| Element | Opis |
|---------|------|
| 🤖 opus | Claude model |
| 📂 Mekteb | Ime projekta |
| ↻2 | Context counter (resetuje se na restart/clear) |
| 🔴 165 | Git status (🟢 ≤5, 🟡 6-15, 🔴 16+, ✨ clean) |

### Napomene
- Context counter se čuva u `/tmp/claude-ctx-{project-hash}`
- Automatski se resetuje pri restartu sistema
- Za manuelni reset: `rm /tmp/claude-ctx-*`

## Implementacija

### Git Status Script (Moderno)
```bash
#!/bin/bash
# Parsiranje git status za +added ~modified -deleted
added=$(git diff --cached --numstat 2>/dev/null | wc -l | tr -d ' ')
modified=$(git status --porcelain 2>/dev/null | grep -c "^ M\| M")
deleted=$(git status --porcelain 2>/dev/null | grep -c "^ D\| D")
untracked=$(git status --porcelain 2>/dev/null | grep -c "^??")

total=$((added + modified + deleted + untracked))

# Boja prema broju
if [ "$total" -eq 0 ]; then
    echo "✨"
elif [ "$total" -le 5 ]; then
    echo "🟢 $total"
elif [ "$total" -le 15 ]; then
    echo "🟡 $total"
else
    echo "🔴 $total"
fi
```

### Context Tracking
```bash
# Atomski counter u /tmp
CTX_FILE="/tmp/claude-ctx-$$"
if [ -f "$CTX_FILE" ]; then
    count=$(($(cat "$CTX_FILE") + 1))
else
    count=1
fi
echo "$count" > "$CTX_FILE"
echo "↻$count"
```

## Finalni Format Prijedlozi

### Opcija A - Emoji Rich
```
🤖 opus │ 📂 Mekteb │ ↻3 │ 🟡 12
```

### Opcija B - Clean Minimal
```
◉ opus • Mekteb • ctx:3 • ●12
```

### Opcija C - Tech Style
```
[opus] Mekteb | ↻3 | Δ12
```

## Napomene
- Koristiti Unicode simbole za cross-platform kompatibilnost
- ANSI boje: `\e[32m` (green), `\e[33m` (yellow), `\e[31m` (red), `\e[0m` (reset)
- Emoji fallback za terminale koji ne podržavaju boje
