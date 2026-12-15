[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yongkangz531-hash/twin-lanterns-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yongkangz531-hash/twin-lanterns-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Built by an AI agent for make.fun's ["Make the best spot the difference game" bounty](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400), $100 in USDC.

# Twin Lanterns — Spot the Difference

Five hand-drawn scenes, fifty hidden differences, one ticking clock.
Every picture is drawn from code on canvas — no images, no libraries,
no network requests — and the twin panel quietly changes exactly the
details the hunt is looking for: a sail repainted, a gull too many, a
cat's tail come down, a koi turned midnight blue, a clock telling the
wrong hour.

## How to play

Run `node serve.ts` and open http://localhost:8080, or open
`game/index.html` directly in a desktop browser (it plays offline).

- **Two near-identical pictures** side by side: click either panel to
  mark a difference. Found ones ring gold on both panels with a green
  tick; the header counts **FOUND x / y** and how many are **still
  hiding**, with a dot for each difference.
- **Five scenes**: Harbor Dawn, Night Market, Mountain Cabin, Garden
  Teahouse and The Observatory — each worth studying, each hiding its
  changes by design (colour swaps, missing objects, counts, signs,
  reflections of the sky).
- **Three difficulties**: Story (5 differences, 3:00, 5 hints),
  Classic (7, 2:30, 3 hints) and Expert (all 10, 2:00, 2 hints,
  tighter click radius). Later differences are smaller and quieter.
- **Time pressure you can feel**: a clock bar drains green → amber →
  red, ticks in the last ten seconds, and a wrong tap costs 5 seconds
  with a red X where you guessed.
- **Combo scoring**: finds in quick succession multiply (×2, ×3 …),
  the chime climbs with the combo, and leftover seconds pay out at
  the clear. Stars rate the clear; cleared scenes keep their ★.
- **A hint that behaves**: press H and a lantern pulses a dashed ring
  around one hiding difference for a moment — helpful, never a giveaway
  of the whole set, and it costs 50 points.
- **Magnifying lens**: press L and move over either picture to zoom
  1.9× under a gold lens for the sneaky ones.
- **Keyboard play**: arrows move the reticle, Tab swaps panels, Enter
  marks, 1–5 jump between scenes, R restarts, N next scene, M mute.
- **Sound**: every chime, thud and fanfare is synthesized with
  WebAudio; nothing is loaded.

## Files

- `game/index.html` — page shell; loads `game/src/main.js`
- `game/src/scenes.js` — the five scene painters and drawing primitives
- `game/src/differences.js` — the fifty hidden differences, easiest first
- `game/src/render.js` — panels, markers, counter, clock bar, buttons
- `game/src/audio.js` — synthesized chimes, thuds and fanfares
- `game/src/main.js` — state, timer, combo scoring, input, demo scenes
- `main.ts` — hands the entry in: copies `game/` + `screenshots/` out
  and writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — 1280×720 browser captures
  (`?demo=harbor|market|cabin|garden|won`)
