---
name: hand-drawn-sketch
description: Draw hand-drawn, pen-and-paper style illustrations in code (SVG with rough.js and a hand-line routine) and animate them stroke by stroke in a plain web page, with no image files and no image generator. Use whenever the user asks for a sketch, doodle, journal or sketchbook look, a hand-drawn illustration, icon set or map, "draw this" for a web page or a slide, an illustrated flow, journey or timeline, a drawing that draws itself, or wants a web illustration to stop looking like clip art, even if they do not say "hand-drawn". Also use to revise, re-time or film (MP4, GIF) such a piece. Holds a working drawing kit, the order to decide things in (real reference first, stills before motion), a one-clock animation engine that makes every frame checkable, and a complete worked example.
---

# Hand-drawn sketch

A way to make illustrations that look drawn by a person with one pen, entirely in code, and to make them draw themselves. The method is general. The look of each bundled example (its pen, colours and handwriting) belongs to that example and is not carried into other projects.

## What the skill is: a sketch style, used in different combinations

The skill is the hand-drawn illustration style: one pen, loose lines, real proportions. Everything else is an optional part that a piece may or may not use.

Do not assume any optional part. Decide with the user at the planning stage which ones this piece uses.

| Part | Use it when | Leave it out when |
|---|---|---|
| **The sketch style** (the pen, looseness, references) | Always. This is the skill. | Never. |
| Drawing itself stroke by stroke | The piece is shown on a screen and the making is part of the charm. | It is a still illustration for a slide, a document or print. |
| A path joining the drawings | The drawings are steps in an order or places on a journey. | The drawings are a set, a scene, or a single object. |
| Words that are written as the drawings appear | Words say what the drawings cannot. | The drawings tell it by themselves. |
| Marker under the words | The colours carry a meaning the reader needs. | Otherwise. Not a default. |
| A view that moves | The composition is too wide for a narrow screen, or the story moves from place to place. | Everything fits in view at once. |
| Scenery (a skyline, a window, a shop) | It tells where or when. | It is only filling space. |
| Labels on the drawings | A reader may not recognise the thing. | It is obvious. |

Combinations this covers, among others: one spot illustration; a set of small illustrations in one hand for a page or a deck; a set of icons in one family; a still scene; a flow of steps joined by a path (the bundled teacup: short hops of path, a few words under each stop, no marker; the bundled coffee flow: one unbroken path, a sentence that grows above the drawings, a window as scenery, a moving view on a narrow screen); a journey with skylines and marker under the words.

**Starting point by size.**

- A still illustration, or a set of small ones: start from `assets/still/starter-still.html` (one object, two layouts, built on the shared kit `assets/kit.js`), with `assets/still/french-pastry.html` as the full example. Read the sections "Stills" and "Icon sets" of `references/techniques.md`.
- A set of icons: start from `assets/icons/icon-set.html`.
- One object that draws itself: start from `assets/starter.html`.
- An animated piece with several drawings: read `references/building-a-full-piece.md` and start from the complete working piece in `assets/composition/`. Keep the pen and the clock, keep only the optional parts this piece uses, and replace the drawings, colours, handwriting and words. When the piece needs one unbroken path, a sentence that grows, or a view that moves along a strip, take those parts from `assets/flow/morning-coffee-flow.html`.

## Where the technical detail is

- `assets/kit.js`: all the drawing helpers in one file (`sketchKit(svg,{ink,paper,soft,seed})`), each with a comment saying what it does. Use it for anything new. Pass your own `soft` (the grey of hatching) with your own ink and paper; its default is a warm grey that suits warm paper only.
- `assets/fonts/`: three bundled handwriting fonts with `fonts.css` and their licences. Show them to the user side by side and let them choose.
- `references/techniques.md`: how each thing is actually done, with the numbers that worked. It covers the sketch style (references, the pen, looseness, building objects, round forms, fills and colour, small marks), each optional part (scenery, a path, words and fonts, growing text and marker, a moving view), stills and icon sets, animation (stroke timing, the clock, pacing), and finishing (fitting, exporting SVG files, checking and filming). Read the parts your piece uses before drawing or animating anything.
- `references/building-a-full-piece.md`: the plan to agree first, the map of the bundled piece, the build order, the mistakes to check for.
- `references/lessons.md`: what was tried and rejected on earlier pieces, so it is not proposed again.
- `examples/`: the teacup's last frame at laptop and phone size, a contact sheet of its whole film, the annotated teacup still, the coffee flow's last frame at both sizes, the French pastry still at both sizes, and the icon set. This is the standard to reach.

## The standard, and how to check your own work against it

Before showing the user anything, look at your stills next to the images in `examples/` and answer honestly:

1. **Proportions.** Would a stranger name each object in two seconds? Put your still beside the photograph, still open in the browser, and compare: does it match? (The photograph is looked at, never saved into the piece.)
2. **One hand.** Does every line look made by the same pen? Any clean computer line, perfect circle or straight edge left that is not there on purpose?
3. **Looseness.** Do lines overshoot, wander and double, are shapes uneven and left open? Put it beside `examples/teacup-last-frame-laptop.png`: if yours looks more careful, loosen it.
4. **Weight.** Near edges heavier than far ones; scenery lighter than objects; the two halves of a composition balanced.
5. **Arrangement.** Tilted and staggered, not in a rigid row; things close to what they belong with; no empty stretch with no reason.
6. **Colour.** Each colour means one thing and appears once per drawing.
7. **Nothing unexplained.** For each element: why is it here? If there is no answer, remove it.
8. **Every frame.** In the contact sheet at both sizes: nothing cut off, nothing early, no idle stretch, nothing overlapping.
9. **A set.** Which icon or drawing is heaviest, which is tidiest, which is weakest? Bring each back to the others. Does every one still read at 48 px?

If any answer is no, fix it before the user sees it. Then say what you checked and what you could not.

## What this is good for, and what it is not

Good for simple, recognisable objects and places drawn loosely: a cup, a book, a laptop, a landmark, a skyline, a path, a paper plane, and food or other round forms with two or three strong features (a strawberry tart). The agent traces a photograph by eye into coordinates, so the result is a doodle with the right proportions, not a rendering.

Not good for faces, hands, likenesses of people, fine detail, or anything where accuracy matters. Say so before starting, and offer a different route.

## The order of work

Each step exists because skipping it cost a rejected round.

1. **Settle the idea in words and options first.** Offer lettered options side by side and let the user choose. The options include the look: the paper, the ink, and what each colour will mean. When they bring their own idea mid-way, build it.
2. **Find a real reference for every object.** Look at actual photographs (image search by eye in the browser) and note the proportions, the angle and the two or three features that make the thing recognisable. Drawings traced from photographs are the strongest; the ones drawn from imagination are the weakest. If no reference can be found, say so and mark the drawing as provisional.
3. **Draw stills.** One file, fixed units, the whole composition designed as its last frame. Show stills at laptop and phone size: 1280 wide, and 375 wide at scale 2. Do not animate anything yet: animation built on an unsettled picture is thrown away.
4. **Look at every still yourself before the user does**, at both sizes. Positions worked out by arithmetic are often wrong on screen (words off the page, labels colliding, a caption cut by the edge).
5. **Animate only after the user approves the stills.** Use the one-clock engine below.
6. **Check the animation as frozen moments**, about every half second, at both sizes. Say plainly that you did not watch it in motion if you could not; the pace is the user's to judge, so give them a film or the live page.
7. **Package and film for delivery** only when asked.

## The style rules that make it work

- **One pen for everything.** Every line, in drawings, scenery, paths and marker, goes through the same hand-line routine. Mixing clean outlines, sketchy lines and soft colour washes makes a piece look strange. (The bundled teacup breaks this once, on purpose: two of its stops show the computer's own perfect line, in blue, because that contrast is its subject.)
- **Loose, not tidy.** Correct proportions with careful lines still look neat. Build looseness in on purpose (unequal sides, shapes left open, restated lines, fewer details); the section "Looseness, and its upper limit" of `references/techniques.md` says how.
- **Words and marker only when needed.** Words are optional, and marker under words is a further option; neither is the default. Ask which the user wants.
- **Doodle, not illustration.** Fewer lines, drawn loosely. An "imitation sketch" with lots of careful detail reads as clip art.
- **Imperfection on purpose.** Lines wander, run past their corners, and are gone over twice in the middle. Dashes are uneven. Objects sit at a slight tilt, not in a row.
- **Colour as a rule, never as decoration.** Almost everything is ink on paper. Each colour means one thing and appears once per drawing. If you cannot say what a colour means, remove it.
- **Everything is placed for a reason.** A label belongs on or in the thing it names (written on the book's side, curved round the base, on the sheet), not wherever there is room.
- **Remove before adding.** Most improvements are removals. If you cannot say why an element is there, expect "why do we need that?"
- **A handwriting font the user chooses**, from options shown side by side. A thin paper-coloured edge round the letters stops lines behind a word cutting through it.
- **No text that explains how to use the page**, and no extra buttons.

## The kit

The same pen is in every starting point. `assets/kit.js` is for anything new: the still starter, the icons and the bundled composition load it. Three older files carry their own copy of the helpers and do not load the kit: `assets/starter.html` (it needs only `rough.js` and the `fonts` folder beside it), `assets/still/french-pastry.html` and `assets/flow/morning-coffee-flow.html`. Some of their names differ from the kit's: the pastry's `loop(cx,cy,rx,ry,w,o)` is the kit's `ring`, and `blank(d)` in the pastry and `blank(d,seed)` in the coffee flow are the kit's `blankPath`. The coffee flow's `loop` and `hat` are the kit's. Read those two for how a full piece is composed, but take helper calls from the kit. What the kit gives you:

| Piece | What it does |
|---|---|
| `hand(d, width, opts)` | Draws any SVG path as a hand would: it wanders, overshoots its ends, and heavier lines get a second shorter pass. This is the pen; use it for every visible line. |
| `hand` takes ONE continuous path | Several `M` pieces in one call are joined into a scribble. Call it once per stroke, or use `rc.path` for a bundle of separate strokes. |
| Paper patch, hatching, loops | General paper patches (`blank`, `blankPath`) and hatching (`shade`, `hatch`, `hat`) for a list of points or for any path, a hand-drawn loop for round things (`loop`, `ring`), scribbled colour (`scrib`). |
| `edges(points, seed, opts)` | Straight edges for a building, a frame or a card: paper first, then each edge as its own doubled line that runs a little past its corner. |
| `bowed(a, b, k)`, `seg`, `lerp`, `grp` | A slightly bent edge between two points; a straight segment; a point between two points; a group with position, tilt and scale. |
| `poly(points)`, `ell(cx, cy, rx, ry, a0, a1, n)` | One path through a list of points; a list of points round an ellipse, for a paper patch or a fill under a loop. |
| `strokes(node, st, opts)` | Cuts what was just drawn into single pen strokes and gives each a start and a length, in drawing order. |
| `rnd(seed)` | Random numbers that repeat exactly, so the drawing is identical on every load and in every frame. Never use `Math.random()`. |
| The clock (`items`, `put`, `draw`, `frame`) | Lives in the piece, not in the kit: a small one in `assets/starter.html`, the full one (with `beat` for words) in the bundled composition. Described below. |

Working habits inside the kit:

- Describe an object by its corners (`a`, `b`, `c`, `d` in the object's own small coordinate space) and derive everything else with `lerp`, so the perspective stays consistent. Place it with `grp(parent, x, y, scale, tilt)`.
- Lay `blank()` before the outline of anything that overlaps something else.
- Keep comments on their own lines. Many statements share a line in this style, and a `//` comment at the end of a line silently swallows the code after it. This caused two real bugs.
- For rough.js fills (scribbled colour, hatching) use `rc.path` or `rc.polygon` with `fillStyle:'zigzag'` or `'hachure'` and `stroke:'none'`, and always pass a `seed`.

## The clock: one number drives everything

Every visible thing is computed from the time in seconds: how much of each stroke is drawn, how far a path has got, what part of the picture is in view, how much of a word is written. Do not use CSS transitions or timers for anything that matters.

Why this is worth the discipline:

- Any moment can be frozen (`?t=7.5`, or `document.querySelector('.stage')._t(7.5)`) and looked at. This is the only reliable way to check an animation, because a hidden browser pane does not run animations and screenshots taken mid-transition are wrong.
- A film can be made frame by frame, exactly as designed.
- The same piece can be driven by time, by scrolling or by clicks without rebuilding.

How to time it:

- Build the running order with `draw(group, seconds)` and short rests. **One thing at a time**; two things moving at once compete for the eye.
- **Uneven pace.** Scenery, travel and connecting pieces go quickly; the things the piece is about keep their time, and each is held a moment before the next.
- **When words accompany drawings, the pen draws first and the words land as it finishes.** Words first make the drawing redundant: the reader already understands before the drawing begins.
- **Text only grows.** Nothing already written moves or disappears, the way a hand writes. A highlighter stroke that grows must continue from where it stopped, so base its wobble on position along the line, not on a per-stroke random sequence.
- **Each stop needs its own job and its own words.** If one caption could sit under every stop, or the last stop only repeats the one before it, change the words or give that stop something of its own to do.
- Advance the clock by small capped steps per frame, so a hidden tab pauses and resumes where it stopped.
- Behaviour that works well: it plays once when it comes into view; a tap while it plays finishes it; a tap afterwards replays it; with reduced motion it shows the finished picture. It keeps playing if the visitor scrolls on.

For views that move (a camera), ease between rectangles of the drawing, one set for wide screens and one for narrow, and frame every narrow-screen view to the same shape so the block can be exactly as tall as its content. Size the block from the width of its own element, not the window. `references/building-a-full-piece.md` says where each of these lives in the bundled piece.

## Checking and filming

The two scripts need Node 22 or later and Google Chrome (the path in each script is the macOS one; change it on other systems). Films also need ffmpeg.

- `node scripts/shot.mjs <url> <width> <height> <scale> <out.png> ["js to run first"]` takes one still in headless Chrome. It prints two lines: the value of the JS (a bare `1` when none is given), then `no page errors` or the errors. Use it when the browser pane will not redraw.
- `node scripts/film.mjs <url> <width> <height> <scale> <frames-folder> [fps] [hold]` steps the page's own clock through `_t(seconds)`, saves every frame, and then ffmpeg joins them:
  `ffmpeg -framerate 30 -i <frames-folder>/f%04d.png -vf "scale=1920:-2:flags=lanczos" -c:v libx264 -pix_fmt yuv420p -crf 17 -movflags +faststart out.mp4`
- Both need the page to expose `._t(seconds)` on the `.stage` element returning `{end}`; every bundled page does. Pull a few frames back out of the film and look at them before sending it.

## Working with the user on this

- Small rounds: fix exactly what they named, show it the same turn.
- Short complaints have precise causes (a gap that looked too large turned out to be spare height plus a page margin). Find the cause and name it.
- When they ask "which is better?", recommend one, build it as the default, and keep the alternatives one address switch away (`?speed=1`, `?view=move`), because people decide by looking.
- Say what each change cost and what you could not verify.
- A remark about one drawing stays with that drawing. Do not turn it into a rule for the whole piece.

## The worked example

`assets/composition/how-a-drawing-is-made.html` is a complete animated piece about the method itself: one teacup in six stops along a dashed path (a photograph, a few points, the computer's line, the hand's line, shade and colour, final touches). `assets/composition/readme-still.html` shows the same cup once, large, with the computer's line left visible under the ink and a label on each layer. Both draw the cup with `assets/composition/teacup.js`.

It is a template for structure and technique. Its teacup, colours, handwriting and wording belong to it: replace them, do not reuse them. `references/building-a-full-piece.md` is the guide to building a piece of that size from it.

`assets/flow/morning-coffee-flow.html` is a second animated piece: making morning coffee as five objects along one unbroken dotted path, under a sentence that grows as each is drawn. It holds the working code for the parts the teacup leaves out.
