# EMBER LOOKOUT — 120 differences, 12 scenes, 3 modes, one lying cat

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/goodghost1/best-spot-the-difference-game-20261215-0400-entry/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/goodghost1/best-spot-the-difference-game-20261215-0400-entry/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Mara keeps the harbour light. Sable, her cat, changes ten things in every
scene and then sits there looking innocent — her mood gives her away as the
REMAINING counter falls: smug, nervous, caught. Hunt **120 differences
across 12 hand-drawn harbour scenes** — harbour dawn, night market, inside
the light, fish dock, lantern festival, storm night, tide pools, the ferry,
the chandlery, regatta day, fog bell and the dawn return — before each
scene's lantern timer dies. Click a change in either picture to ring it on
both, and every find names what Sable did.

**Three modes** (keys 1/2/3 or the mode buttons, switching restarts the run):
WATCH is the full timer with 3 hints; BLITZ halves the timer, doubles every
score, leaves 1 hint and punishes wrong clicks with 10 seconds; HARDCORE
allows no hints at all, triples the score and takes 15 seconds a mistake.
Hints swing Mara's lantern toward a hiding change for -150. Finds chained
inside the 8-second combo window raise a multiplier up to **COMBO x2.0**,
leftover time pays 5 a second (times the mode multiplier), and accuracy is
tracked live beside the total. Clearing a scene earns up to 3 stars (36 in
all) and unlocks one of **Sable's 12 tells** in the casebook (G) — a
gallery of every watch, its stars, and the habit that gives her away. Your
best score is kept between visits. Every scene is dressed with an ambient
detail layer — embers, bunting, sky lanterns, distant birds, grain and
vignette — identical in both pictures, so the hunt stays fair while the
harbour glows.

## Play

Static files, no network, keyboard and mouse. Serve the folder and open the
game:

```
node serve.ts        # then open http://localhost:8080
```

Click either picture to mark a difference. 1/2/3 switch mode, H hint,
G casebook, P pause, R retry scene, N next scene, M mute, ? help. Arrows +
Enter hunt by keyboard, Tab switches the picture your cursor rings.

## Layout

- `game/js/scenes-harbour.js` — harbour dawn and fish dock, 10 changes each
- `game/js/scenes-town.js` — night market and lantern festival
- `game/js/scenes-keeper.js` — lighthouse interior and storm night
- `game/js/scenes-extra.js` — tide pools, the ferry, the chandlery, regatta
  day, fog bell and the dawn return finale
- `game/js/scenes.js` — the 12-scene roster, 120 differences, 12 tells
- `game/js/props.js` — lanterns, boats, gulls, crates, Mara and Sable
- `game/js/detail.js` — seeded ambient density, identical in both pictures
- `game/js/state.js` — rules: 3 modes, combo window, hints, stars, tells
- `game/js/render.js` — HUD counters, both pictures, found rings, casebook
- `game/js/input.js`, `audio.js`, `autopilot.js`, `main.js` — controls, chimes, screenshot staging, loop
- `main.ts` hands `game/` and `screenshots/` in with the dossier

## Local verification

Screenshots are staged by the game's own autopilot (`?shot=cover` and
friends) and rendered in headless Chromium at 1280x720; each shows the two
pictures side by side, numbered rings on found differences, several still
unfound, and the FOUND / REMAINING / SCORE / TIME / HINTS / COMBO counters.
Scene, difference, mode and tell counts are verified from the code itself
(12 scenes x 10 = 120, 3 modes, 12 tells).
