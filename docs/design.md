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

## Chapter 3: the FSEGT exam (added 2026-12-23)
**Why:** the three friends play together online, each as her own character.
**Goal:** pass an exam as a team by sharing answers without the prof noticing.
**Not in this version:** online play for chapters 1 and 2, voice or text chat, more than three players.
**Would make it a failure:** a friend who drops out ends the game for the others; a player with nothing to do.

### Approaches
1. **Exam only, browsers connected directly (chosen)** - no server to run or pay for, the game stays one page.
2. Whole game online - every walk and mini-game rebuilt for three players.
3. Our own game server - hosting and upkeep for a three-player mini-game.

### Rules (`src/10-exam.js`, no drawing, tested by `node tools/test-exam.js`)
- 10 questions, 3 minutes. Each girl starts knowing 3 or 4 different answers.
- Hold Write: a known answer is safe, copying a friend's note is risky. Passing a note is risky for a moment.
- Risky while the prof sees you fills suspicion. Full = 1 warning. 3 warnings = paper taken; that girl can still distract the prof.
- Fatma talks to the prof (sees nobody), Wafa hides every paper (nobody can be caught), Emna sees the prof's next moves and reads 2 answers.
- Mark = answers written by all three, out of 20. Two or more papers taken = conseil de discipline;
  14+ = mention tres bien; 10+ = passable; less = rattrapage.

### Online (`src/11-net.js`)
- The room's creator runs the exam and sends its state 12 times a second; friends send only their buttons.
- Browsers find each other through the free public PeerJS server, then talk directly (WebRTC). Only girl names and game moves are sent.
- Empty seat, or 5 seconds of silence = the computer plays her. A friend can rejoin with the same code.
- If the creator leaves, the room closes.
- Known limit: the public relay did not answer when tested (2026-12-23), so two players on strict networks (some mobile data, some campus Wi-Fi) may fail to connect. Fix if needed: our own relay account in `ICE`, `src/11-net.js`.

### Screens (`src/12-fsegt.js`)
Title > alone / create / join > room (code, pick a girl) > exam > result > same room again.
