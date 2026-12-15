# EMBER LOOKOUT — 60 differences, 6 harbour scenes, one lying cat

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/goodghost1/best-spot-the-difference-game-20261215-0400-entry/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/goodghost1/best-spot-the-difference-game-20261215-0400-entry/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Mara keeps the harbour light. Sable, her cat, changes ten things in every
scene and then sits there looking innocent — her mood gives her away as the
REMAINING counter falls: smug, nervous, caught. Hunt 60 differences across
6 hand-drawn harbour scenes (harbour dawn, night market, inside the light,
fish dock, lantern festival, storm night) before each scene's lantern timer
dies. Click a change in either picture to ring it on both; a wrong click
costs 5 seconds and breaks your streak. Three hints per run swing Mara's
lantern toward a hiding change for -150. Streaks pay up to double, leftover
time pays 5 a second, and every find names what Sable did. Accuracy and
wrong clicks are tracked live beside the total, and every scene is dressed
with an ambient detail layer — embers, bunting, sky lanterns, distant
birds, grain and vignette — identical in both pictures, so the hunt stays
fair while the harbour glows.

## Play

Static files, no network, keyboard and mouse. Serve the folder and open the
game:

```
node serve.ts        # then open http://localhost:8080
```

Click either picture to mark a difference. H hint, P pause, R retry scene,
N next scene, M mute, ? help. Arrows + Enter hunt by keyboard, Tab switches
the picture your cursor rings.

## Layout

- `game/js/scenes-harbour.js` — harbour dawn and fish dock, 10 changes each
- `game/js/scenes-town.js` — night market and lantern festival
- `game/js/scenes-keeper.js` — lighthouse interior and storm night finale
- `game/js/props.js` — lanterns, boats, gulls, crates, Mara and Sable
- `game/js/detail.js` — seeded ambient density, identical in both pictures
- `game/js/state.js` — rules: timers, streaks, hints, wrong-click penalty
- `game/js/render.js` — HUD counters, both pictures, found rings, stamps
- `game/js/input.js`, `audio.js`, `autopilot.js`, `main.js` — controls, chimes, screenshot staging, loop
- `main.ts` hands `game/` and `screenshots/` in with the dossier

## Local verification

Screenshots are staged by the game's own autopilot (`?shot=cover` and
friends) and rendered in headless Chromium at 1280x720; each shows the two
pictures side by side, numbered rings on found differences, several still
unfound, and the FOUND / REMAINING / SCORE / TIME / HINTS counters.
