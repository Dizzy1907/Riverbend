# Riverbend — design (current rules)

## Intent
A calm but "one more level" puzzle game. Levels get harder slowly. Failing costs a life, never progress.

## Core play
- Grid of river tiles: straight, bend, T-split, end (spring / flower).
- Tap (or focus + Enter/Space) a tile = rotate 90°. That costs 1 turn. Undo turns the last tile back; the turn stays spent. Each press takes back one more move, newest first. Restart (asks first) deals the first board again with every move back, for a life; free in relax mode.
- Goal: water from the spring(s) reaches every flower. Watered flowers bloom: the pad stays dried until the water is at its centre, then the colour grows outward from there. Water flows pixel by pixel, about a second per tile: a round front whose outline wobbles as it goes, in a bend the front swings round the inner corner, at a fork it splits, and it runs on into the next tile as soon as it touches the edge. Turning a tile turns the water in it; cut-off water drains from its upstream end. A tile keeps getting water while the tile before it still has some to pass on; turning a tile breaks its links, so the tiles right after it start draining at once. The win screen comes only when every flower has its full colour (the water speeds up if much river is still dry).
- Water flows live from where it enters each tile, so you always see what is connected.

## Rules
- **No time limit inside a level.** The only limit is turns per level.
- **Shared lives.** 5 lives across all levels. Running out of turns costs 1 life and resets the level. One life comes back every 20 minutes (device clock); a rewarded ad gives +1. At 0 lives, normal levels and the daily river wait.
- **Stars by moves:** the fewest moves (or up to 2 more) = 3, up to max(4, 60% of the spare turns) extra = 2, more = 1. Undo does not give a move back; losing a life deals the board again and restarts the count.
- **Map:** pages of full rows that fit the screen (no scrolling, no gaps); the next page opens once every level on this one is beaten.
- **Tokens:** 2 per new star above the level's best, 5 for the first daily-river win of a day, and a daily gift for the first visit of each day (3,4,5,6,7,8, then 15 on day 7 in a row; a missed day starts over). Flowers are never sold or gifted: they come only from levels.
- **Motion:** on by default, even when the device asks for reduced motion; the player turns it off in settings.
- **Sounds:** all made by the browser, no files; the pond page has its own waterfall rush with drops plopping in, and a bee buzzes past when a flower opens (at most one a second). The sound switch silences all of it.
- **Ice (winter levels from 36):** 1-2 ice blocks (a snowflake) on river tiles dealt already right; they never melt or turn. Every 4 moves each ice freezes one tile beside it that was not touched in the last 4 moves; fresh ice spreads the same way. One tap breaks fresh ice (it costs a turn, the tile does not turn). Ice is worked out from the move history, so undo, restart and saved attempts follow it. Par (3 stars) and the turn limit come from playing the level by tapping the nearest wrong tile each time, ice breaks included.
- **Gates (from level 45, on about 6 levels in 10):** a wooden hatch on a river tile holds the water back until its flower (marked with a small hatch sign) has water; that flower is always one the water reaches without the gate, and other flowers wait behind it. If the flower dries again, the gate shuts and what lies past it drains.
- **Goals:** 12 goals (stars, 3-star levels, flowers, daily streak, levels reached, pond friends), each paying tokens once when collected from the Goals list on the map.
- **Flower book:** a menu button showing the 15 bloom kinds, collected ones as flowers on water, the rest as ?.
- **My pond:** the map button opens the player's pond page (the whole screen is a lush meadow with a stone-rimmed pond: deep blue edges, turquoise middle, clusters of lily pads, bushes, ferns and pink flowers round the rim; a waterfall pours in on the left and a stream leaves under the bridge on the right, so flowers drift round and come back with the waterfall; animals are frame-animated and each behaves its own way; the store is a pop-up): every collected bloom on a pad, plus what they bought in the store (frog 15, dragonfly 20, duck 30, turtle 40, koi 50, bridge 80, bench 25, stone lantern 35, fireflies 45, fountain 60, heron 70; each bought once; the pond follows the clock: warm at dawn and dusk, dark at night with the lantern and fireflies glowing (?hour=22 to preview)).
- **The next level opens only with a star.** A beaten level stays beaten; best stars per level are kept.
- **Relax mode:** no turn limit, no lives used, no stars, opens no new levels. Its own lavender look.
- **Daily river:** one 5×5 river per day from the local date; always scored; win streak counted (🔥).
- **Help by ad:** tip (blinks a tile to turn), +5 moves when 3 or fewer turns are left, +1 life when out.

## Difficulty curve
- Levels come from the level number (seed): same level for everyone, endless.
- Generator: grow a river tree from the spring over 55–85% of the board (now and then all of it); leaves = flowers; off-river squares become obstacles or stray pieces; then scramble rotations.
- Board: 3×3 (1–8), 4×4 (9–20), 5×5 (21–35), 6×6 (36–55), 7×7 (56+). Spare turns: max(4, 10 − ⌊level/8⌋).
- New things one at a time: obstacles from 4, stray pieces from 10, locked tiles from 15, two springs from 25. Each gets a tip pop-up the first time.

## Look & feel
- Pixel art painted on canvas (24×24 tiles); seasons recolour the grass by board size (daily river by month).
- Text in Jersey 10 (readable in long text, has the Turkish letters), title in Pixelify Sans (both stored inside the page, so they work offline). Tips are short lines, one thought each.
- Behind everything: a sky over a tree-lined far shore (for the clouds and the sparrow), and a calm pixel pond the board floats on (lily pads, fish shadows, ripples; autumn leaves, winter ice), a different one per level.
- Stepped, sprite-like motion. A settings menu (gear, top corner) holds sound, animation (starts from the system reduced-motion setting) and relax mode.
- Soft browser-made sounds and phone buzz, one switch.
- Languages: English, Türkçe, Español, Deutsch, Français, Português. Picked from the device, changeable in settings; all text lives in one table (STR) in index.html.

## Constraints
- Single `index.html`, plain JS, no build step for the web page.
- Progress in `localStorage` (`riverbend.*` keys).
- Android app in `app/` (Capacitor 8 + AdMob, Google test IDs until release); `npm run build` runs the tests first.

## Non-goals
Accounts, leaderboards, servers, hand-made levels, 3D models, the bridge tile (rivers crossing without joining).

## Anti-goals
Anything that feels rushed: timers inside a level, losing beaten levels.
Note: the original anti-goal "energy waits" was knowingly traded for shared lives with a refill timer (owner's choice); relax mode stays free of it.

## Check
In-page `?test`, or `npm test` in `app/`: every level is solvable within its turn limit, plus rules for lives, stars, streak, undo, hints and rewards.
