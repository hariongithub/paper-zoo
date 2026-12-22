# Paper Zoo

Adaptive reading, math, and chess practice for a grade-schooler, made for iPad.
Up to 6 children can play on one iPad, each with their own progress.
Every step folds one piece of a mystery origami animal.

- `index.html`: the app, the reading content, and the grown-ups page
- `math.js`: math problem makers
- `chess.js`: chess rules, board, and puzzles (each checked with Stockfish)

Progress stays in the browser on the device. Nothing is sent anywhere.
When you change `math.js` or `chess.js`, raise the `?v=` number near the end of `index.html`.
