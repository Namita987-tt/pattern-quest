# Pattern Quest — PRD

## Original problem statement
User shared a single-file HTML brain-training game "Pattern Quest" (dark purple design, 12 puzzles across 4 categories, localStorage progress) and asked to build it.

## User choices
- Turn it into a full web app
- Progress saved on each player's device only (no accounts)
- No leaderboard
- Original 12 puzzles + more written by agent
- Keep the existing dark purple look
- Keep it simple, fun, educational; every puzzle has a correct answer + clear explanation; works on mobile & desktop; no paid APIs/AI/accounts/complex backend

## Architecture
- React frontend only (CRA + craco). No backend usage (template FastAPI untouched).
- `src/data/puzzles.js` — 24 puzzles, 6 levels x 4 categories
- `src/hooks/useGameState.js` — localStorage state (key `patternQuest.v2`, migrates `patternQuest.v1`), cross-tab sync
- `src/components/game/*` — TopBar, HomeScreen, HeroArt, GameScreen, ProgressBar, QuestionCard, PuzzleDisplay, AnswerOptions, Feedback, GameSidebar, CompleteScreen, HowToModal
- `src/App.css` — ported original design

## Implemented (Dec 2026)
- Home, How-to modal, game, results screens; 24 validated puzzles with explanations
- One try per puzzle, +10 points, best score, level-up notes every 4 puzzles
- Logic clues shown in a clue box; missing-number puzzles as 3x3 grids
- Keyboard shortcuts A–D / 1–4, Enter for next
- Mobile-friendly layout, hover effects only on hover devices
- Restart confirmation, old v1 save migration, multi-tab sync

## Iteration 2 (Dec 2026)
- Hint button per puzzle (H key); correct answer with hint = 5 pts instead of 10; hint state persists
- Puzzle packs: Space Explorer & Ocean Adventure (8 puzzles each), unlocked after finishing the main quest; per-pack progress & best score; pack picker on home + "Try another pack" on results
- Confetti (canvas-confetti) + synthesized chime on level unlock and quest finish; sound toggle in top bar (persisted)
- Answer review on results screen with your answer, correct answer, hint badge, explanation, "Show only missed" filter
- Storage key patternQuest.v3 (migrates v2/v1, picks the legacy save with most progress)

## Iteration 3 (Dec 2026)
- Daily puzzle: generated from the date, one per local day across 4 types, one try, streak + best streak, countdown to the next puzzle (key patternQuest.daily)
- Achievement badges: 11 badges kept in patternQuest.badges, a badge shelf on home, a "Badge earned" toast
- Visual tweak: "Your brain's new playground" label moved slightly up

## Backlog
- P1: Modal focus trap (accessibility)
- P2: Warn when browser storage is unavailable
- P2: Merge concurrent answers across two open tabs
