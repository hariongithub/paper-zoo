# Paper Zoo

Adaptive reading, math, and chess practice for a grade-schooler, made for iPad.
Up to 6 children can play on one iPad, each with their own progress.
Every step folds one piece of a mystery origami animal.

- `index.html`: the app, the reading content, and the grown-ups page
- `more.js`: more stories and questions, tagged with Texas Grade 2 (TEKS) skill codes, plus hands-on ideas
- `math.js`: math problem makers
- `lessons.js`: step-by-step multiplication and division lessons, and a fact workout
- `fractions.js`: fraction questions for Grades 1 to 4, and 4 fraction lessons
- `chess.js`: chess rules, board, and puzzles (each checked with Stockfish)
- `little.js`: Little Kid mode for ages 3-4 (spoken games, no reading)

- `timer.js`: daily time limit, break screen, Learn first, and the grown-up check
- `little-play.js`: open-ended play and more Find games for little ones
- `blocks.js`: block pictures for little ones, in 4 levels (add a picture by adding a line)
- `shlokas.js`, `shloka-data.js`: Hanuman Chalisa and short shlokas (off until a grown-up turns them on)
- `move.js`: family voice recordings and moving a player to another device
- `play.js`: memory match, fox and owl, patterns, pawn race
- `make.js`: recipes, crafts, and dress-up
- `look.js`: My look (icon styles and background colors), progress bars, and the Today strip

- `voice/`, `voice-list.js`: recorded lines, one clip per sentence
- `tools/`: how the clips are made (`voice_lines.js` lists every fixed line, `make_voice.py` records them)

The voice is Kokoro (Apache 2.0), an open text-to-speech model, run once ahead of time. Nothing is sent to a voice service.
After changing any text, list the lines and record the new ones. Lines without a clip use the device's own voice.

Progress stays in the browser on the device. Nothing is sent anywhere.
When you change any `.js` file, raise the `?v=` number near the end of `index.html`.
