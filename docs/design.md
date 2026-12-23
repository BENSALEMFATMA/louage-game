# Louage! - design (2026-12-23)

**Why:** an anime-style game starring the team's three characters, soaked in Tunisian daily life.
**Goal:** a complete, replayable three-stop browser game for computer and phone.
**Not in this version:** Kairouan, El Jem, Djerba, Tozeur; drawn walk frames; online features.
**Would make it a failure:** dead ends, postcard-only Tunisia, characters redrawn off-model.

## Approaches
1. **Plain canvas, one HTML file (chosen)** - opens with a double-click, easy to share, no installs.
2. Phaser - more ready-made parts, but needs a library shipped alongside for little gain here.
3. Godot/Unity - best for a big game, but needs an install and an export step.

## Flow
Title > phone call > Medina (walk) > Lablebi mini-game > Station (fill 5 seats) > Drive >
Sidi Bou Said (walk) > Bambalouni mini-game > find the right door > Wedding (3 endings).

- The TGM train is not running, which is why a louage goes to Sidi Bou Said.
- Fatma (striped shirt, `lina` in the code) bargains, Wafa (hijab, bag, `salma`) cooks and snacks, Emna (glasses, `nour`) reads maps and clues.
  Names can be changed on the title screen.
- No dead ends: a poor round costs score, never progress.
- Score = "baraka", which picks the ending.

## Build
`src/*.js` in name order + `assets/*.webp` > `tools/build.py` > `index.html` (self-contained).
Order: sprites, engine, medina, lablebi, station, drive, Sidi Bou Said, bambalouni, wedding, playtest.
Check: resize, touch, keyboard only, muted audio, blocked storage, losing every mini-game.

## Chapter 2: Zaghouan (added 2026-12-23)
Lella Khadija wants real ka'ak warka > red-stripe drive past the aqueduct > Zaghouan (walk) >
pick 8 nesri roses > distil nesri water > trade it for ka'ak warka > rebuild the aqueduct (3 pipe puzzles) >
Water Temple finale (3 endings). Starts from the title screen or after the wedding; scored separately.
Lives in `src/09-zaghouan.js`; `S.ch === 2` switches the drive and the flower counter.
Playthrough check: load `tools/bot.js`, then `bot(true|false, 1|2)`.
