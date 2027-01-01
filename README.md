# Interactive Light Series

Interactive Three.js light shows by Visual Senses. Each page has a series switcher at the top centre to move between shows, with the Visual Senses logo top-left (`logo.svg` in the repo root).

| # | Show | Path |
|---|------|------|
| 01 | **Fountain Court**: splash-pad fountain with choreographed jets, LEDs and mist | `/` |
| 02 | **Light Tunnel**: glide through an endless, winding tunnel of LED arches | `/light-tunnel/` |
| 03 | **Projection Grove**: psychedelic projection mapping on a night grove of trees | `/projection-grove/` |
| 04 | **Lantern Drift**: glowing cut-pattern lanterns that drift, collide and throw light across the floor | `/lantern-drift/` |

Live at **https://vsenses55.github.io/fountain-court/**

---

## 01 · Fountain Court

An interactive splash-pad fountain: a 7×7 floor grid of jets plus an outer ring of arcing jets, choreographed shows with pauses between them, LED lighting in blues, purples, pinks and greens, glowing mist, splash crowns, and realistic ripples on a wet reflective floor.

**Controls**

- Drag to orbit 360°, scroll or pinch to zoom
- Tap the plaza to fire the jets in a ripple from where you tap
- **Show**: jump to any of the 8 shows; **Loop** repeats the current one
- **Light**: switch LED palettes
- **Mist** / **Sound**: toggle fog effects and water sound
- **Orbit / Low / Top**: camera presets

## 02 · Light Tunnel

An endless tunnel of LED arches on the same backdrop, with the same bloom, mist and wet reflective path as Fountain Court. Arches recycle from behind you to the far end, so the tunnel never runs out.

**Controls**

- Drag to look around
- Hover over the lights (or tap on a phone) to throw off sparks and send a ripple of light across the arches
- **Show**: 8 light shows (Color Wash, Chase, Arc Sweep, Spiral, Twinkle, Heartbeat, Split, Rainbow Road); **Loop** repeats the current one. Opens on Spiral with Loop on.
- **Light**: **Cycle** (default) rotates through every palette (Tunnel, Fountain Court, Ocean, Aurora, Candy, Ember), crossfading to the next every 20 s, or every 8 bars while music is synced. Pick a palette to hold it; pick Cycle to start rotating again. (The "Tunnel" palette is sampled from the reference video.)
- **Speed**: Medium / Fast (also scroll, or hold W / S or ↑ / ↓ to speed up or slow down)
- **View** (sub-nav under the series switcher): Above (follow the route from high above and behind; drag to adjust the angle) or Inside (third person: follow your avatar through the tunnel; drag to swing around and see the front. Medium = walk, Fast = jog). Opens in Above.
- **Fly** (or F, Inside view only; greyed out in Above): take off from walking and fly mid-tunnel a little faster, weaving and banking into the bends with a spark trail off your hands and feet, using Mixamo's flying clip. Press again to land and carry on walking. Switching back to Above lands you.
- Sparks (motes drifting off the arches in the colour of their LED) and mist are always on
- **Sound**: an ambient pad that changes chord with each show
- **Music**: sync the show to a track. **Tab** captures a shared browser tab's audio (YouTube, SoundCloud…; desktop Chrome / Edge, tick "Share tab audio"), **File** plays an audio file (or drag one onto the page). **✕** stops syncing. In File mode a player appears above the dock: play / pause (P), scrubber, repeat, and volume / mute (M).
  While synced, each beat sends a wave of light racing down the tunnel, throws sparks off the arches and gives a little surge forward; with Loop off, shows change every 8 bars. Tab needs the page served over https (GitHub Pages) or `localhost`.

## 03 · Projection Grove

Three big, bushy procedural trees at night (curved tapering limbs, bark, and about 30,000 leaf sprigs), with low shrubs and leaf litter. Three hidden projectors throw live, generative imagery onto the grove, with fog, drifting motes and a glowing light pool at the center. Seven looks crossfade in sequence: Liquid Light, Fountain Ripples, Sap Rising, Living Lichen, Kaleidoscope, Op-Art Sweep and Arcade Invasion (a retro pixel-alien formation marching across the canopies). Fountain Ripples, Kaleidoscope and Arcade Invasion play on the trees and leaves only, leaving the ground dark.

**Controls**

- Drag to orbit, scroll or pinch to zoom
- **Look**: jump to any of the 7 looks (or ← / →); **Loop** holds the current one (or Space)
- **Orbit**: slow automatic camera orbit
- **Mist**: fog / haze
- **Music**: sync the show to a beat. **Mic** listens to music in the room, **Tab** captures a shared browser tab's audio (YouTube, SoundCloud…; desktop Chrome / Edge, tick "Share tab audio"), **File** plays an audio file (or drag one onto the page), **Tap** sets the tempo by tapping along (or press T). **✕** stops syncing. In File mode a player appears above the dock: play / pause (P), a scrubber with elapsed and total time, repeat, and volume / mute (M).
  While synced, each kick sends a ring of light out from the pool through the trees, the projections pulse, sap surges, louder passages run faster, and looks change every 8 bars. Mic and Tab need the page served over https (GitHub Pages) or `localhost`.

---

## 04 · Lantern Drift

Eight glowing icosahedron lanterns with swirl cutouts, moved by real physics (Rapier). They gather, bump and spin, and each one projects its own cutout pattern onto the floor and the other lanterns. A knock makes a lantern flare.

**Controls**

- Move the cursor to push the lanterns; grab one to drag or throw it
- Drag empty space to orbit
- **Light**: Ember, Ultraviolet, Fountain, Aurora
- **Gravity**: Float (weightless) or Drop (they fall and roll on the floor)
- **Orbit**: slow automatic camera orbit; **Scatter** knocks them all apart
- Add `#stats` to the address to see the frame rate and drawing size

Drawing is capped at 60 frames a second, and the resolution steps down by itself on slower machines.

---

## Files

```
index.html               Fountain Court (site home)
light-tunnel/index.html  Light Tunnel
light-tunnel/avatar.glb  the walking avatar (Avaturn model, loaded by the Walk view)
light-tunnel/avatar-anims.json  walk, jog + flying motion (Mixamo clips retargeted to the avatar's skeleton)
projection-grove/index.html  Projection Grove
lantern-drift/index.html  Lantern Drift
.nojekyll                tells GitHub Pages to serve the files as-is
```

Each page is a single self-contained HTML file. Three.js r160 (and the Rapier physics engine, for Lantern Drift) loads from the jsDelivr CDN through an import map, so there is no build step.

## Running it locally

Opening an `index.html` directly works for each show. To test the switcher links between shows, serve the folder:

```
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Hosting on GitHub Pages

Repo **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**. The site will be at `https://vsenses55.github.io/fountain-court/`, with the tunnel at `/fountain-court/light-tunnel/`.

## Adding another show

Add a folder such as `next-show/index.html`, then add a pill for it to the `.series` block in each page. Use `<span>` for the current page and `<a href="…">` for the others.

The menu's hover stretch lives in `menu.js` (repo root), loaded by each page right after the `.series` block: `<script src="../menu.js"></script>`. `STRETCH` and `DAMPING` at the top set how far pills widen and how much they bounce.
