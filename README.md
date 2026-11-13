# Saklı Köşe — Hidden Object V1

A hidden-object game that teaches English vocabulary to Turkish speakers. Read the English word, find the object in one of twelve illustrated rooms, hear the word pronounced and see its Turkish meaning. Replays use different, designer-approved hiding positions.

Built on the existing JavaScript/SVG prototype: the original reading room, normalized coordinates, hint system, scoring rules, placement solver, and level-design tool are retained and extended. This is a **web project, not a Unity project**; no Unity Editor setup is required.

![The original reading room](assets/reading-room.svg)

## Play

- Choose an unlocked room. Only Level 1 is unlocked on a fresh browser.
- Tap or click an object matching the checklist. A checkmark, brief animation and optional sound confirm the find.
- Found objects cannot count twice. A wrong tap produces a small effect and costs 20 points.
- Hints highlight a remaining target without collecting it. Each costs 50 points.
- Find every target to complete the level and unlock the next one.
- The completion panel shows objects found, time, mistakes, hints used and score. Continue with **Sonraki Level**, replay with **Tekrar Oyna**, or return using **Level Seçimi**. Level 6 has no next-level action.

Navigation is in Turkish. Every target has English and Turkish names in data, a bilingual checklist, and a brief nonblocking bilingual found notification. Scoring starts at **1000**, has a floor of **0**, and awards a single **500-point completion bonus**. Time does not affect score. There is no forced time limit in V1.

## English learning (the main goal)

- **English first:** the checklist leads with the English word; the Turkish meaning is smaller underneath.
- **Gradual recall:** rooms 1–3 always show the Turkish meaning. From room 4 on it is hidden (`· · ·`) and revealed when the object is found, so the player has to read the English word (`revealTurkish` in `difficultyCurve`).
- **Pronunciation:** finding an object speaks its English name (when sound is on); tapping any word speaks it again. Android uses the device's text-to-speech engine through a small native plugin (`android/.../SpeechPlugin.java`); browsers use the Web Speech API (`src/audio/speech.js`). Offline, nothing is recorded or sent.
- **Word card:** a found object shows a card with its picture, English word and Turkish meaning.
- **Room summary:** the completion screen lists the room's words, each tappable.
- **Word Book (Kelime Defteri):** on the room list; collects every word from completed rooms (120 distinct words in total). Some words recur in later rooms on purpose, as review.

## Twelve themed environments

| Level | Room | Targets | Hints | Challenge |
| --- | --- | ---: | ---: | --- |
| 1 | Okuma odası | 8 | 3 | Rahat |
| 2 | Büyücünün çalışma odası | 9 | 3 | Kolay |
| 3 | Simyacının laboratuvarı | 10 | 3 | Orta |
| 4 | Perili Viktorya odası | 11 | 2 | Dikkatli |
| 5 | Uzay gemisi | 12 | 2 | Zor |
| 6 | Büyülü koleksiyoncunun odası | 12 | 1 | Usta |
| 7 | Korsan gemisi kamarası | 12 | 2 | Usta |
| 8 | Dağ kulübesi | 12 | 2 | Usta |
| 9 | Firavun mezarı | 12 | 2 | Uzman |
| 10 | Batık gemi | 12 | 1 | Uzman |
| 11 | Oyuncakçı atölyesi | 12 | 1 | Efsane |
| 12 | Eski gözlemevi | 12 | 1 | Efsane |

Levels 7–12 are a second act: hints reset to 2 and shrink again, while clutter keeps rising and objects keep getting slightly smaller. Their targets are listed in `src/levels/room-designs.js`; sprites live in `src/ui/expansion-sprites.js`.

Level 1 retains the furnished cozy study with enlarged introductory targets. The wizard room has an arched night window, lectern, desk and trunks; the laboratory has pipes, benches, vessels and a trolley; the Victorian room centers on a fireplace, mirror, upholstered seating and a grandfather clock; the spaceship uses a panoramic viewport, consoles, pilot seat and cargo; the collector room combines a large map, globe, display niches and curiosity table. These are separate authored compositions, not recolored shelf templates.

All artwork is original geometric SVG, with no downloaded assets. It is stylized prototype art, not production painted artwork. Background decorations are baked into one SVG per room, not hundreds of interactive elements. Web Audio cues are synthesized locally.

### Target pools (English — Turkish)

- **Level 1:** Key — Anahtar; Glasses — Gözlük; Book — Kitap; Cup — Kupa; Alarm Clock — Çalar Saat; Feather — Tüy; Scissors — Makas; Star Ornament — Yıldız Süsü.
- **Level 2:** Crystal — Kristal; Potion — İksir; Quill — Tüy Kalem; Scroll — Parşömen; Magic Key — Büyülü Anahtar; Wand — Sihirli Değnek; Moon Charm — Ay Tılsımı; Grimoire — Büyü Kitabı; Ritual Bell — Ritüel Çanı.
- **Level 3:** Flask — Deney Şişesi; Balance — Terazi; Herb — Şifalı Ot; Mortar — Havan; Tongs — Maşa; Specimen Jar — Numune Kavanozu; Lab Notes — Deney Defteri; Funnel — Huni; Hourglass — Kum Saati; Crystal — Kristal.
- **Level 4:** Pocket Watch — Cep Saati; Old Key — Eski Anahtar; Candle — Mum; Porcelain Doll — Porselen Bebek; Photograph — Fotoğraf; Brooch — Broş; Hand Fan — Yelpaze; Hand Mirror — El Aynası; Music Box — Müzik Kutusu; Sealed Letter — Mühürlü Mektup; Scissors — Makas.
- **Level 5:** Helmet — Kask; Energy Cell — Enerji Hücresi; Wrench — İngiliz Anahtarı; Data Chip — Veri Çipi; Robot Head — Robot Kafası; Tablet — Tablet; Copper Coil — Bakır Bobin; Scanner — Tarayıcı; Antenna — Anten; Space Glove — Uzay Eldiveni; Canister — Tüp; Satellite Model — Uydu Maketi.
- **Level 6:** Compass — Pusula; Ancient Coin — Antik Sikke; Ceremonial Mask — Tören Maskesi; Crystal Skull — Kristal Kafatası; Telescope — Teleskop; Scarab — Bokböceği Tılsımı; Stone Idol — Taş İdol; Astrolabe — Usturlap; Elixir Vial — İksir Şişesi; Winding Key — Kurma Anahtarı; Treasure Map — Hazine Haritası; Hourglass — Kum Saati.

Each room currently uses its whole authored pool (8–12 targets); random subset selection is not enabled. Most targets are unique to their room; a few related objects recur across themes.

### Difficulty and safe surfaces

Later rooms combine more decorations, progressively smaller (still visible) illustrations, similar materials/colors and fewer hints. All target hit areas remain at least 44px. This is authored difficulty, not a claim of player-tested calibration. The original study keeps its scene-specific positions; the other rooms use named surfaces such as desks, seats, sills, trunks and floor areas. Random placement selects these authored points only. Background art is below targets, so decoration cannot completely cover a target.

Stable internal IDs remain unchanged to preserve saved unlocks: kitchen → wizard, greenhouse → alchemy, atelier → Victorian, attic → spaceship, archive → collector. These legacy IDs are not the visible themes.

### Difficulty (free placement and decoys)

Objects are no longer limited to a fixed grid of hiding spots. Each room lists the surfaces where things can rest (shelves, table tops, chests, rugs, floor) in `src/levels/room-surfaces.js`; every run picks random points on those surfaces with a random tilt, then validates 44px touch targets at a 336px-wide scene. Look-alike decoys from other rooms are scattered as well (Level 1: none, Level 12: 14). They are not on the list, and tapping one counts as a wrong tap. Later rooms also blend objects slightly into the room, and rooms 10–12 show silhouettes in the checklist until an object is found. The curve lives in `difficultyCurve` in the same file.

## Controls and pause

| Input | Action |
| --- | --- |
| Touch / mouse click | Select an object or UI action |
| İpucu | Highlight an uncollected object |
| Duraklat or Escape while playing | Pause |
| Devam Et or Escape in the pause panel | Resume |
| Yeniden Başlat | Reset the current run and randomize positions |
| Level Seçimi / Odalar | Return to the room selection screen |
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
    collection-rooms.js      Adapts authored room data to the existing engine
    room-designs.js          Themes, bilingual pools, surfaces and difficulty
  ui/
    level-select.js          Unlocks and best-results screen
    game-view.js             Checklist, stats and dialogs
    scene.js                 Artwork, hitboxes and effects
    sprites.js               Shared target illustration interface
    themed-sprites.js        Original theme-specific target illustrations
    v1.css                   Selection, navigation and V1 layout
  styles.css                 Existing game layout and animation
  audio/sound.js             Optional synthesized effects
  dev/level-designer.js      Development-only coordinate tool
scripts/
  serve.mjs                  Local HTTP server and environment flag
  generate-rooms.mjs         Reproducible source of the five new SVGs
tests/                      Node regression and V1 tests
```

## Android app (Google Play)

The game ships to Android as a Capacitor 8 app (`android/`, package `com.tuncgames.saklikose`, target API 36, offline, no permissions). Build, signing and emulator test results: [docs/ANDROID_YAYIN.md](docs/ANDROID_YAYIN.md). Store texts, graphics, privacy policy and Play Console answers: [docs/store/](docs/store/). Publishing steps: [PLAY_CONSOLE_ADIMLARI.md](PLAY_CONSOLE_ADIMLARI.md). On Android the system back button pauses a level, closes dialogs and exits from the room list; leaving the app pauses the run and suspends audio.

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

**20 automated tests** cover the original mechanics plus:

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

Future work may include mobile packaging/distribution, production artwork, optional target-pool sampling and additional accessibility testing. V1 intentionally has no advertising, analytics, login, IAP, backend or cloud save.

`.gitignore` excludes dependencies, builds, caches, environment files and local backups. Only source, authored runtime assets and tests belong in Git.

## ART ASSETS NEEDED

For a production-quality hidden-object art direction: six hand-painted room backgrounds matching the authored themes; matching target sprites with consistent perspective, lighting and material treatment; richer theme-specific decorative props; and a final visual pass on every safe position. The current geometric SVGs are playable original prototype illustrations. Swapping artwork requires reviewing surface coordinates and contrast, not rewriting game rules. No Unity Editor steps are required.
