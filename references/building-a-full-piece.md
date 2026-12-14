# Building a full animated piece

This is for a composition of several drawings that draw themselves, about 10 to 20 seconds long. The path, the words, the marker, the moving view, the scenery and the labels are each optional (see the table in SKILL.md); agree which ones this piece uses before anything else, and delete the others from the copy. Do not start a piece of this size from the one-object starter. Start from the complete working piece in `assets/composition/` and rebuild it part by part.

## What is in `assets/composition/`

- `how-a-drawing-is-made.html`: the whole teacup piece. Six stops along a dashed path show how one teacup is drawn in code: a photograph, a few points, the computer's line, the hand's line, shade and colour, final touches. Open it directly; `?t=end` shows the last frame, `?t=7.5` any moment, `?at=hand` the end of a stop, `?speed=1` a slower pace, and on a narrow screen `?view=move` a moving view.
- `teacup.js`: the drawings. `TEACUP.cup(K, parent, x, y, scale, tilt, stage, options)` draws the cup at one of its stages, `TEACUP.photo(...)` the photograph's print, `TEACUP.dashes(...)` a dashed path. With `options.st` every stroke is timed for the clock; without it the cup is a still.
- `readme-still.html`: a still built from the same `cup()`, with every layer showing and a label on each.

The two pages load `../rough.js`, `../kit.js`, `../fonts/fonts.css` and `teacup.js`. Copy those with the piece.

It is a template for structure and technique. Its teacup, colours, handwriting and wording belong to it: replace them, do not reuse them.

## The second example: `assets/flow/`

`morning-coffee-flow.html` is making morning coffee as five objects (a bag of beans, a grinder, a kettle, a pour-over, a cup) along one unbroken dotted path, with a window behind the first and one sentence that grows above them. It is one file with its own copy of the pen and the clock; it needs `../rough.js` and `../fonts/` beside it. `?t=7.5` freezes a moment and `?at=open|beans|grind|kettle|pour|end` the end of a beat.

Take from it the parts the teacup piece does not have:

| Part | Where in the file |
|---|---|
| One unbroken path in named pieces | `const TRAIL=`, the lengths `L`, the dashes, and `walk` in the running order |
| A sentence that grows | `const SENT=`, `measure`, `PLAN`, `setStep`, `stepAt` |
| Marker under the words | `runsOf`, `stroke`, `wob`; unused until a phrase in `SENT` has a colour key |
| Scenery | the window, in the group `.far` |
| Views that move along a strip | `const VIEWS=`, `boxOf`, and `look` in the running order |

Its helper names are older than the kit's in one place: its `blank(d, seed)` is the kit's `blankPath(d)`.

## The plan before any code

Write these down and agree them with the user first, as stills on a sheet, because each one is a common source of rejected rounds:

1. **The last frame.** The whole composition, finished. Design this first; every earlier moment is a part of it.
2. **The beats.** A list, in order: what is drawn, what words appear, where the view is. Six beats take about 11 seconds; eight took about 16.
3. **The places on the canvas.** Fixed units (the teacup strip is 1320 by 262; its narrow arrangement is 400 by 722). Give each drawing a position, a size and a slight tilt; keep them from lining up rigidly; keep things close to what they belong with.
4. **What connects them, if anything.** A path is one choice, for steps in an order or places on a journey; if used, it goes from drawing to drawing, not along the bottom. A set or a scene needs none.
5. **The views.** For a wide screen: everything in view, or two rests (a part, then the whole). For a narrow screen: either its own arrangement in rows, or one rectangle per beat, all the same shape.
6. **The colour rule.** What each colour means; one touch per drawing.
7. **A real reference for every drawing.**
8. **What each beat is for.** Write one line per beat saying what only that beat shows. If two lines are the same, merge the beats or change one.

Show two or three lettered arrangements side by side before settling the last frame. The teacup's were: six stops along a path; five small studies leading to one large cup; one large cup with every layer showing. The first became the piece and the third became the still.

## The parts of the file, in order

Find them by their comment headings in `how-a-drawing-is-made.html`.

| Part | Where | What to change for a new piece |
|---|---|---|
| The look | `:root` in the styles | Paper, ink and the colours, each with its meaning written in the comment above. |
| The stops | `const STOPS=` | One row per stop: its name, the words under it, its tilt, and the seconds its drawing takes. |
| The arrangements | `const LAY=` | For wide and for narrow: the canvas size, the scale, and where each stop stands. |
| The views | `const VIEWS=` | Only for a moving view: one rectangle per rest, all the same shape. |
| The pace | `const SPEED=` | One number for the whole film. |
| The scene | `scene(narrow)` | Makes the groups (path under, stops, words over), draws each, and writes the running order. Replace the calls to `TEACUP.cup` and `TEACUP.photo` with your own drawings. |
| The path | `the path` inside `scene` | One hop per pair of neighbours; change the curves to suit your positions. |
| Each drawing | `teacup.js` | Replace. One function per object; corners first, paper, then `put(hand(...))` stroke by stroke, shading, the touch of colour, small marks last. |
| The words | `the words` inside `scene` | One `text` per stop; its writing time comes from its length. |
| The running order | `the running order` inside `scene` | `draw(selector, seconds)` and `beat(i)`, which draws first and lets the words land as the pen finishes. |
| The clock | `THE CLOCK` | Keep: `put`, `frame`, `fit`. |
| Playing | `playing it` | Keep: starts in view, tap to finish or replay, reduced motion, `?t=` and `?at=`, the `_t(seconds)` hook. |

## The order to build in

1. Canvas, positions and the last frame as a still (`?t=end`), with rough placeholder shapes if needed. Show it at both sizes.
2. Real drawings, one at a time, each from its reference. Show stills.
3. The path and any labels.
4. The views for each beat, as stills (`?at=<name>`) at both sizes. Check nothing is cut by an edge and no neighbour peeks in as a sliver.
5. Only after the user approves the stills: the running order. Then freeze about every half second at both sizes and look.
6. Pace: quick for scenery and travel, unhurried for the drawings, a short hold after each. Give the user a film or the live page; the pace is theirs to judge.
7. Film for delivery only when asked.

## Things that went wrong at this size, so check for them

- A caption that fits on a laptop running off the edge of a phone.
- A label's group set to appear at the wrong moment.
- A stretch of path that draws nothing visible, leaving the screen idle.
- A `//` comment at the end of a line swallowing the next statement.
- Two reads of the same randomness giving different shapes: seed everything.
- A function called with its arguments in the wrong order, so a drawing silently loses its colours and its timing. Look at the first frame of every stop, not only the last frame.
- On narrow screens: words that wrap differently between steps, a block taller than its content, views of different shapes, a sliver of the path showing at the top of a view.
- A piece that starts twice: a visitor taps it before it has started by itself, and the automatic start then restarts it.
- Screenshots taken from a hidden browser pane being stale or blank: use `scripts/shot.mjs`.

## Which model

A piece of this size is best built on the strongest model available. The difficulty is keeping one long file consistent while many parts depend on each other, and tracing shapes by eye. Smaller changes to an existing piece need less.
