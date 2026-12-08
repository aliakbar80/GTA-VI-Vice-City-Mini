# Vice City Mini — Afterglow

A playable, browser-based 3D micro-slice of a neon coastal boulevard, built with Next.js, React Three Fiber, Three.js, Rapier and Zustand. The city, vehicle, pedestrians, traffic and rain are procedural, so no external model downloads are required.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build, run `npm run build` and `npm start`.

## Controls

- **W / S** — move / accelerate and reverse
- **A / D** — turn on foot / steer in a car
- **Shift** — run
- **Space** — brake while driving
- **E** — enter or leave the nearby Vapid Torero
- **Mouse** — orbit the third-person camera (click the scene to capture the mouse)
- **Esc** — pause and open live graphics / weather settings

Touch controls are shown on narrow/mobile screens. The HUD cycles sunset, night and rain without reloading. Pause settings also let you select high, balanced or low rendering quality. The sound toggle enables a small synthesized city-air ambience via Web Audio.

## Project layout

- `components/environment` — procedural street, building facades, palms, street furniture, rain and a GLSL puddle shader
- `components/player` — character motion, third-person camera and pedestrian/traffic behaviors
- `components/vehicles` — sports car body, lighting, materials and wheel animation
- `components/game` — renderer, Rapier collision world, environment lighting and post-processing
- `components/ui` — responsive HUD, minimap, controls, pause/settings and loading screen
- `stores` — Zustand game state
