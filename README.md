# Moonfling

Fling the logo off the on-ramp, then tap to boost up: catch coins for speed, miss the asteroids, catch the one red roadster for the biggest boost, and see how far across the solar system it gets, from the Moon to Voyager 1.

A fan-made game for MoonPay's prompt competition. Not affiliated with MoonPay.

- `web/index.html` is the whole game: one canvas, no packages, no requests to anywhere else.
- `server.ts` serves that page and its share picture, and nothing else.
- Distances are each body's mean distance from the Sun less Earth's 1 AU; the Moon is 384,400 km.

Run it with `npm start` (Node 24) and open `http://localhost:8080`. `npm test` checks the server.
