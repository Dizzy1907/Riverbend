# Riverbend — design (short)

## Intent
A calm but "one more level" puzzle game. Levels get harder each time. Failing costs a heart, never progress.

## Core play
- Grid of river tiles: straight, bend, T-split, end (spring / flower).
- Tap a tile = rotate 90°. That costs 1 turn.
- Goal: one river connects the spring to every flower. Watered flowers bloom.
- Water flows live as you rotate, so you always see what is connected.

## Rules
- **No time limit.** Ever. Only limit = turns per level.
- **Hearts = stars.** Each level starts with 3 hearts. Run out of turns → lose 1 heart, level resets.
  Win with N hearts left → N stars. Lose all 3 → retry same level with 3 fresh hearts.
- **No going back.** A beaten level stays beaten. Best stars per level are kept.
- Level map: replay any beaten level to chase 3 stars. Next unbeaten level is open; later ones locked.

## Difficulty curve
- Levels are generated from the level number (seed) → same level for everyone, endless.
- Generator: build a random spanning tree on the grid from the spring, leaves = flowers, then scramble rotations.
- Harder per level: grid 3×3 → 7×7, more flowers/splits, fewer spare turns
  (turn limit = minimum turns needed + slack; slack shrinks as levels rise, floor of 4: one wrong clockwise tap can cost up to 4 turns).

## Look & feel
- Flat 2D, soft palette (sage, sand, water blue), rounded shapes drawn in SVG/canvas. No image files.
- Small touches: tile turn eases, water fills along path, flower bloom pop.
- Sound: skipped for v1 (calm silence); can add soft water sound later.

## Approaches (picked: 1)
1. **One HTML file, plain JS, 2D** — picked. No install, runs on phone + PC, publishable as a link. Simple art.
2. three.js 3D — nicer models, ~3× code, slower on old phones. Deferred: art upgrade later if wanted.
3. Godot — real app/store build, heavy setup. Not needed now.

## Constraints
- Single `index.html`, no dependencies, no build step.
- Progress saved in browser `localStorage` (level reached + best stars per level).
- Works with mouse and touch; tiles big enough to tap on phone.

## Non-goals (v1)
Accounts, leaderboards, ads, sound, hand-made levels, 3D models, hint system.

## Anti-goals
Anything that feels rushed or punishing: timers, losing beaten levels, energy waits.

## Left to builder
Exact colors, animation timing, slack formula numbers, map layout.

## Check
Self-check in page (`?test`): every generated level 1–50 is solvable within its turn limit.
