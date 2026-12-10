# AGENTS.md

Wspólne instrukcje dla agentów AI (Codex, Claude Code i innych). `CLAUDE.md` importuje ten plik, więc trzymaj zasady tutaj.

Przy każdym zadaniu związanym z kodem najpierw załaduj skill `ponytail` (poziom full) i trzymaj się jego zasad.

## Projekt

Statyczna strona (PWA) z kamerami na żywo z Beskidów. Bez kroku budowania:
`index.html`, `app.css`, `app.js`, `service-worker.js`, `manifest.json`.

- Kamery: tablica `CAMERAS` na górze `app.js` (`cats`: jedna lub więcej z `bike` / `snow`, albo `['weather']`; `region` jak w filtrach albo `''`). Kolejność tablicy = sortowanie „Popularne”.
- Podgląd lokalny: `python3 -m http.server 8765`
- Lint: `npx @biomejs/biome check app.js app.css service-worker.js manifest.json`
- Bez frameworków, bez zależności runtime, bez śledzenia i reklam.

## Skille (ECC)

Skille leżą w `.agents/skills/` (Codex czyta je stamtąd). `.claude/skills` to dowiązanie do tego samego katalogu dla Claude Code.
Pochodzą z [ECC](https://github.com/affaan-m/ECC) (licencja MIT, `.agents/skills/ECC-LICENSE`), commit `4adeee6`, wersja 2.2.3.

| Skill | Kiedy |
|---|---|
| `ponytail` (+ `-audit`, `-review`, `-debt`) | najmniejsza pełna zmiana; zasady obowiązkowe, nie z ECC |
| `coding-standards` | ogólne zasady jakości kodu |
| `frontend-patterns` | wzorce frontendu i wydajność UI |
| `accessibility` | WCAG 2.2 AA, klawiatura, czytniki ekranu |
| `seo` | meta, dane strukturalne, sitemap, Core Web Vitals |
| `security-review` | dane wejściowe, linki zewnętrzne, CSP |
| `browser-qa` | weryfikacja UI w przeglądarce po zmianie |
| `e2e-testing` | testy Playwright |
| `verification-loop` | sprawdzenie pracy przed uznaniem jej za skończoną |
| `git-workflow` | branche, commity, historia |

Aktualizacja: skopiuj nowsze wersje katalogów z `skills/` lub `.agents/skills/` repo ECC i zmień commit powyżej.
