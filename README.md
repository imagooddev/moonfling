# Moonfling

**Play it: [moon.fly.dev](https://moon.fly.dev)**

Fling the logo off the on-ramp, then tap to boost up. Catch coins for speed, dodge the asteroids, and see how far across the solar system it gets, from the Moon to Voyager 1. A few things in it are not explained anywhere.

A fan-made game for MoonPay's prompt competition, built by prompting Claude Code. Not affiliated with MoonPay.

## What is here

- `web/index.html` is the whole game: one page, one canvas, no packages, no images, no game engine. Earth's coastlines, the planets and the sounds are drawn or made in code.
- `web/og.jpg` is the picture a link to the game shows.
- `server.ts` serves that page and that picture, and nothing else.
- `test/server.test.ts` checks the server: what it serves, what it refuses, and that the page calls nowhere else.

## Run it

Node 24 or later, which runs the TypeScript as it is. There is nothing to install.

```bash
npm start
```

Then open `http://localhost:8080`.

```bash
npm test
```

## How it plays

- Drag the logo back along the ramp and let go.
- Tap, click or press space for a kick upward. Forward speed only comes from what you catch.
- Coins give speed, and catching them in quick succession gives more.
- A red marker on the right edge means an asteroid is about to arrive at that height.
- The run ends on an asteroid or when the speed runs out. The result is a score card you can copy or share.

Distances are each body's mean distance from the Sun less Earth's 1 AU, squeezed to fit a run. The Moon is at its real 384,400 km.

## Changing it

The numbers that set the difficulty are in one object, `T`, near the top of the script in `web/index.html`, with a comment on each. The page also leaves a few handles on `window.moonfling` for checking it from outside: `state()`, `reset()`, `launch(power)`, `pilot(skill)` for a stand-in player, and `sim(power, skill, seed)`, which plays a whole flight at once and says how it ended. The difficulty was set by running `sim` over a few thousand flights.

## Hosting

`Dockerfile` and `fly.toml` put it on Fly.io as one small machine that stops when nobody is visiting. Any host that can run Node 24 will do, and the page also works opened straight from disk.

## Licence

MIT, see `LICENSE`. That covers the code. MoonPay's name and logo are MoonPay's, and the coin names and symbols belong to their projects. They are used here as a fan's nod and nothing more.
