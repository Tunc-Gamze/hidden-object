# Saklı Köşe — Hidden Object V1

A small, complete hidden-object game for desktop and mobile browsers. Explore six illustrated rooms, find the objects in your checklist, and unlock the next room. Replays use different, designer-approved hiding positions.

Built on the existing JavaScript/SVG prototype: the original reading room, normalized coordinates, hint system, scoring rules, placement solver, and level-design tool are retained and extended. This is a **web project, not a Unity project**; no Unity Editor setup is required.

![The original reading room](assets/reading-room.svg)

## Play

- Choose an unlocked room. Only Level 1 is unlocked on a fresh browser.
- Tap or click an object matching the checklist. A checkmark, brief animation and optional sound confirm the find.
- Found objects cannot count twice. A wrong tap produces a small effect and costs 20 points.
- Hints highlight a remaining target without collecting it. Each costs 50 points.
- Find every target to complete the level and unlock the next one.
- The completion panel shows objects found, time, mistakes, hints used and score. Continue with **Sonraki Level**, replay with **Tekrar Oyna**, or return using **Level Seçimi**. Level 6 has no next-level action.

The interface is in Turkish. Scoring starts at **1000**, has a floor of **0**, and awards a single **500-point completion bonus**. Time does not affect score. There is no forced time limit in V1.

## Six rooms

| Level | Room | Targets | Hints | Challenge |
| --- | --- | ---: | ---: | --- |
| 1 | Okuma odası / Reading room | 8 | 3 | Original room and introductory search |
| 2 | Kır mutfağı / Country kitchen | 9 | 3 | New target and shelf positions |
| 3 | Kış bahçesi / Conservatory | 10 | 3 | More objects and safe alternatives |
| 4 | Sanat atölyesi / Art studio | 11 | 2 | More visual clutter, fewer hints |
| 5 | Tavan arası / Attic | 12 | 2 | Full target collection, denser shelves |
| 6 | Merak dolabı / Curiosity cabinet | 12 | 1 | Densest scene and widest position pool |

All scene and object artwork is original SVG. The five new rooms share reusable illustration primitives with distinct palettes, framing and prop arrangements. Synthesized sound cues use Web Audio; there are no downloaded audio assets or external fonts.

## Controls and pause

| Input | Action |
| --- | --- |
| Touch / mouse click | Select an object or UI action |
| İpucu | Highlight an uncollected object |
| Duraklat or Escape while playing | Pause |
| Devam Et or Escape in the pause panel | Resume |
| Yeniden Başlat | Reset the current run and randomize positions |
| Level Seçimi / Odalar | Return to the six-room selection screen |
| Tab and Enter/Space | Navigate and activate buttons with a keyboard |
| Ses: Açık / Kapalı | Change the saved sound preference |

Pause blocks target and hint input and freezes elapsed time. Returning from pause excludes the paused duration. Switching to a hidden browser tab automatically pauses an active run; returning does not automatically resume. Completed runs accept no target input. Restart resets time, score, mistakes, hints and found objects.

## Local save

`localStorage` key: `sakli-kose.progress.v1`.

The versioned record contains the highest unlocked level (capped at 6), completed level IDs, best result per level, and sound preference. A better score wins; equal scores prefer a faster completion. An unfinished run is not saved. Progress is local to the current browser and origin: `localhost` and `127.0.0.1` have separate records.

Malformed/unsupported saves safely start fresh. Unavailable storage does not prevent playing; failed writes show an in-session-only notice. Clearing site data removes saved progress. There is no account, cloud sync or backend.

## Random object placement

The immutable level catalog is separate from `GameSession.objects`, the resolved objects for one play session. Each object's `possiblePositions` contains normalized **0–1** coordinates for its center. Its original `x/y` is a validated fallback. Artwork, hitbox, hint and success feedback all use the same resolved coordinate.

```js
{
  id: 'key', name: 'Anahtar', sprite: 'key',
  x: .778, y: .803,
  possiblePositions: [
    { x: .778, y: .803 },
    { x: .72, y: .53 },
  ],
  width: .052, height: .05,
  hit: { width: .075, height: .075 },
  rotation: -22,
}
```

The solver shuffles candidate positions, tracks occupied bounds and uses bounded backtracking. It first seeks a layout where every object moves, then relaxes that constraint if necessary. A validated baseline is the finite fallback; an invalid baseline raises a level-data error instead of silently producing an unsolvable room.

Bounds account for rotated artwork, proportional hitboxes and minimum **44 × 44 CSS-pixel** targets at the smallest supported scene width (279px, corresponding to a 320px viewport with page gutters). Larger viewports preserve the same logical coordinates. Resizing never rerolls the scene. New rooms use safe shelf/worktop slots, with prop decorations placed between the target slots.

The catalog/session split leaves room for selecting a subset of a larger object pool in a future version. V1 uses every object configured for the chosen level.

## Technologies and architecture

- HTML, CSS, native JavaScript ES modules and SVG
- Web Audio for four optional cues: found, wrong tap, completion and UI
- `localStorage` behind a defensive save adapter
- Node.js built-in HTTP server, filesystem APIs and test runner
- No runtime or development package dependencies

`GameSession` owns **Playing**, **Paused** and **Completed** states, scoring, time and hints. `placement.js` owns layout generation. UI modules render scenes, selection and dialogs; `main.js` coordinates lifecycle, loads and navigation. Leaving a level cancels its update/completion timers and invalidates pending load callbacks. Save and audio services are separate from the game rules.

```text
assets/                      Six room SVGs
src/
  main.js                    Application lifecycle and navigation
  game/
    session.js               Run state, pause, score, time and hints
    config.js                Central scoring defaults
    placement.js             Bounded collision-safe placement
    progress.js              Versioned local save and unlocking
  levels/
    index.js                 Ordered six-level registry
    reading-room.js          Preserved Level 1 configuration
    collection-rooms.js      Reusable definitions for Levels 2–6
  ui/
    level-select.js          Unlocks and best-results screen
    game-view.js             Checklist, stats and dialogs
    scene.js                 Artwork, hitboxes and effects
    sprites.js               Shared target illustrations
    v1.css                   Selection, navigation and V1 layout
  styles.css                 Existing game layout and animation
  audio/sound.js             Optional synthesized effects
  dev/level-designer.js      Development-only coordinate tool
scripts/
  serve.mjs                  Local HTTP server and environment flag
  generate-rooms.mjs         Reproducible source of the five new SVGs
 tests/                      Node regression and V1 tests
```

## Run locally

Requires **Node.js 20+**. From the project directory:

```sh
npm run dev
```

Open **http://localhost:5173/**. No `npm install` is necessary. On Windows, use `npm.cmd run dev` if PowerShell blocks `npm.ps1`. Stop with Ctrl+C.

```sh
npm start        # Normal mode; development tools are unavailable
npm test         # Run the test suite
```

There is no bundler or separate build step. The Node server generates `/runtime-config.js`. For a different static host, supply that module with `export const development = false;` and exclude `src/dev/`. Current root-relative paths expect hosting at the origin root; a GitHub Pages repository subpath requires adapting asset/module URLs first. This repository is ready to share as source, not an automatically deployed website.

To inspect on a physical phone, use the computer's LAN address at port 5173 on the same network, with local firewall access enabled. The included server is for local development. SVG assets are already checked in; `node scripts/generate-rooms.mjs` regenerates the new-room artwork after editing the generator.

## Level-design tool

Run the development server and open:

- `http://localhost:5173/?design=1` — original room
- `http://localhost:5173/?design=1&level=archive` — a specific room by ID

Available IDs: `reading-room`, `kitchen`, `greenhouse`, `atelier`, `attic`, `archive`.

Click any scene point to see its percentage coordinates. Choose **Level verisi (0–1)** to copy `{ x: 0.4250, y: 0.6820 }` directly into `possiblePositions`, or **Yüzde (0–100)** to copy `{ x: 42.50, y: 68.20 }` as a design note. Clipboard failure leaves selectable text for manual copying. Design input never collects targets or saves completion. The tool is not loaded on normal URLs, and normal server mode denies its module even if `?design=1` is supplied.

## Testing and QA

**18 automated tests** cover the original mechanics plus:

- All six rooms can complete; every asset and target sprite exists.
- 100 consecutive layouts per room, checked at 279, 294, 366, 720 and 1080px scene widths.
- Original-room 200-layout regression, replay movement, nonmutation of level data, safe fallback and impossible layouts.
- Duplicate finds, one-time completion bonus, score floor, hint accounting and hint coordinates.
- Pause input rejection, multiple pause/resume intervals and clean restart.
- Unlock sequence, persistence through a new store instance, best result selection, sound preference and no Level 7.
- Corrupt/unavailable saves and unavailable audio support.

Browser QA used a separate local origin to preserve user progress. All six rooms were completed in order; completion results, next-level navigation and saved progress/sound after reload were verified. The final room hides Next Level. A 320px viewport test verified no horizontal overflow or hitbox overlap; its pause/restart moved all 12 objects and cleared state. Hints matched current object coordinates.

Before a mobile release, test on physical Android/iOS devices for finger accuracy, audio output, orientation changes and browser lifecycle behavior. Browser viewport testing is not a substitute for physical-device QA.

## Mobile target and scope

V1 supports mobile portrait browsers with responsive scenes, minimum 44px touch targets, scrollable pages and modal dialogs. Controls sit outside the scene. Mouse and touch use the same click path; reduced-motion preferences are respected. This is not an APK, IPA, Unity build, offline PWA or store release.

Future work may include a mobile packaging/distribution decision, more varied scenes, localization, optional target-pool sampling and additional accessibility testing. V1 intentionally has no advertising, analytics, login, IAP, backend or cloud save.

`.gitignore` excludes dependencies, builds, caches, environment files and local backups. Only source, authored runtime assets and tests belong in Git.
