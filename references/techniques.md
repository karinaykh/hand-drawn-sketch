# Techniques: how each thing is actually drawn and animated

This file explains how each technique works and why, with the numbers that worked, so it can be done again for different subjects and done better.

Where the code is:

- `assets/kit.js` holds the drawing helpers (`sketchKit(svg,{ink,paper})`). A name in `code` is a helper in the kit unless the text says it belongs to another file.
- `assets/composition/how-a-drawing-is-made.html` (called "the teacup piece" below) holds the working code of a full animated piece: the path, the words, the clock, the view. Its drawings are in `assets/composition/teacup.js`.
- `assets/flow/morning-coffee-flow.html` (called "the coffee flow" below) is a second animated piece. It has what the teacup piece leaves out: one unbroken path, a sentence that grows, scenery, and views that move. It carries its own copy of the pen and the clock.
- `assets/starter.html` is one object that draws itself. `assets/still/starter-still.html` and `assets/still/french-pastry.html` are stills. `assets/icons/icon-set.html` is a set of icons.

The numbers come from pieces made with this skill. Four are bundled: the teacup piece, the coffee flow, a strawberry tart still and a set of eight icons. One is not: a longer illustrated journey with skylines, a paper plane on its path and marker under its sentence. Where a technique has no bundled code, the text says so.

## Contents

**The sketch style**

1. References, and keeping proportions as numbers
2. The pen
3. Looseness, and its upper limit
4. Building an object
5. Round and organic forms
6. Fills and colour
7. Small marks

**The optional parts**

8. Scenery
9. A path
10. Words on drawings, and fonts
11. Growing text and marker
12. A moving view

**Stills and sets**

13. Stills
14. Icon sets

**Animation**

15. Stroke timing
16. The clock
17. Pacing

**Finishing**

18. Fitting the block
19. Putting a piece into another page
20. Export to standalone SVG files
21. Checking and filming
22. Where to push the quality further

---

# The sketch style

## 1. References, and keeping proportions as numbers

A drawing is only as good as its proportions, and proportions come from a reference, not from memory.

1. Find two or three photographs of the real thing from the angle you want (image search in the browser, looked at by eye). Wikimedia Commons is a good place to look, because its files keep stable names that can be written down. For an object lying on a desk, a three-quarter view from above reads best.
2. Search thumbnails are small and one look is not enough. Open the photograph at full size and write its proportions down as numbers: width to height, where the main features sit as fractions, how far the far edge is shifted, how much thinner the far side looks. Keep those numbers, and the name of the photograph they came from, in a comment above the drawing (see the top of `assets/composition/teacup.js`).
3. Decide what makes the thing recognisable in three features at most (the teacup: a wide round bowl on a small foot, an ear-shaped handle, a wide saucer). Draw those; leave the rest out.
4. Give the object its own small coordinate space with the base centre at `0,0`, x to the right, y down, roughly 150 units wide. Up is negative y.
5. Write the corners as points from those ratios. For a curved silhouette, trace it as one closed path of cubic curves, checking each control point against the photograph.
6. Render, look, compare with the photograph side by side (keep it open in the browser beside your still), correct. Compare again after the first render. Expect three or four passes for a curved shape. Typical faults: too symmetrical, too upright, the far side as large as the near side, lines that meet too neatly.
7. Check that the photograph shows the thing the user named. The teacup was first traced from a tall cup and read as a coffee cup; a second photograph of a wide, shallow teacup fixed it.

Convention is an acceptable reference for conventional symbols (a speech bubble, a spark). Real objects still need a photograph. Say in the comment above the drawing which of the two it was drawn from. The photograph is looked at, not copied into the piece: no image file is used.

## 2. The pen

`hand(d, width, opts)` is the pen. It is what makes a whole piece look drawn by one hand.

- `hand` samples the path `d` about every 15 units (`step`). It pushes each sample sideways by the sum of two sine waves with random phase (`amp`, default 1.3 units), so the line wanders slowly and does not jitter.
- It pushes the first and last samples along the line by `over` (default 3 units), so strokes run slightly past their corners.
- It draws the samples with `rc.curve` (rough.js, low roughness, single stroke).
- A line wider than 1.3 gets a second pass over the middle 80%, with 25% wider wander and three quarters of the width. Where the two passes overlap the line is darker and thicker, as when a pen goes over a line twice.
- Options: `stroke` colour, `amp`, `over`, `step`, `second:false` for thin or coloured lines, `r` roughness (default .35).
- `hand` takes one continuous path. It joins several `M` pieces in one call into a scribble. Call it once per stroke.
- The pen's wander comes from the kit's `seed` option (default 77) through `rnd(seed)`, so the drawing is identical on every load. Change the seed to get a different hand. Never use `Math.random()`.
- **One kit is one stream of randomness.** Every `hand` call takes the next numbers from it, so adding or removing one stroke changes the wobble of every stroke drawn after it. When a piece has several objects and one may be revised alone, give each object its own kit (`sketchKit(svg,{ink,paper,seed:21})`, a different seed each), and put strokes that are likely to change at the end of an object.

**What goes through the pen.** Every outline, inner line, ground stroke, small mark and marker stroke is a `hand` call. Three things are made another way, and they still belong to the same hand:

- straight edges of buildings and frames, which `edges(points, seed)` draws: it lays paper first, then draws each edge as its own doubled rough line with an overshoot that differs per corner (the photograph's print in the teacup piece is drawn this way);
- scribbled colour and hatching, which are rough.js fills (section 6);
- lettering, which is a font and sits outside "one pen" (section 10).

Round things are drawn with the pen too, not with `rc.ellipse` or `rc.circle` (section 5).

**Sizes are relative, not absolute.** Line weights and looseness numbers are fractions of the object's size, and the right fraction depends on how large the object is shown.

| | An object about 150 units wide, shown large | An icon in a 100-unit box |
|---|---|---|
| Outline | 1.5 to 2.5 (about 1 to 1.7% of the width) | about 3.2 (3.2% of the box) |
| Inner detail | 0.7 to 1.2 (about 0.5 to 0.8%) | about 2.1 |
| Marker | 4.5 to 7 (about 3 to 4.7%) | about 5 |
| `step` | 15, the default (10%) | about 8 |
| `amp` on the outline | 1.8 to 2.5 (about 1.2 to 1.7%) | about 1.1 |
| `over` on the outline | 4 to 6 (about 2.7 to 4%) | about 1.9 |

The left column is the assumption behind every number in sections 3 to 7. An icon is shown small, so its lines are heavier as a fraction of its size and its overshoot is smaller (section 14). For any other size, work out the fractions first and take the numbers from them.

`amp` and `over` are in the object's own units and are multiplied by its scale in `grp`. On objects scaled above 1.2, use the lower end of the range. The teacup's `cup()` takes two factors for this, `wf` for widths and `af` for looseness: the large annotated cup is drawn at scale 2.7 with `wf:.54, af:.58`, which keeps its lines about as heavy on screen as the small cups'.

Near edges are thicker than far edges (1.9 against 1.5). Scenery uses the same widths inside a group at reduced opacity, which reads as "further away" without a second style (section 8).

## 3. Looseness, and its upper limit

Correct proportions with careful lines still read as neat. A first attempt usually comes out more symmetrical and careful than it should. Looseness has to be built in on purpose, object by object:

- **Break the symmetry in the corners themselves.** Never mirror a shape. After writing the corners, move each by 3 to 6% in a different direction: one side of a cup taller, a lid slightly off centre, a base that is not level.
- **Do not close shapes.** Stop one outline 3 to 6 units short of its corner, or let two lines miss each other and cross. A handle that does not quite meet the body reads as drawn.
- **Paper stays closed.** When an outline is left open, the paper patch under it must still be the full closed shape, or things behind show through the gap.
- **Wander more on outlines.** `amp` 1.8 to 2.5 and `over` 4 to 6 on the main outline (the defaults are 1.3 and 3); keep inner detail calmer so it stays readable. These numbers are for an object about 150 units wide shown large (section 2).
- **Restate a line.** On one or two edges per object add a third, separate stroke 2 to 3 units off the first, shorter, as if the hand corrected itself.
- **Fewer lines.** Take out a third of the inner detail. A loose drawing with little detail reads better than a neat one with a lot.
- **Uneven hatching.** Vary the gap and stop some hatch lines short; let a few run past the edge. `hat` does this.
- **Denser fills carry looseness.** Loose drawings look right with confident, dense scribbled fills. Sparse, faint hatching makes a loose outline look unfinished.
- **Ground strokes off level**, each at a slightly different angle and length.

The teacup piece shows the difference directly: its third stop draws the cup from the same numbers as plain shapes (symmetrical, closed, one even width), and its fourth draws it with the pen (left side taller, open at the bottom right, one restated line). `assets/composition/readme-still.html` lays one over the other.

Check by putting the still next to `examples/teacup-last-frame-laptop.png`: if yours looks more careful than that, loosen again.

**The upper limit.** Loose stops working when it reads as wobbly. The silhouette must still be readable at phone size, with about one open corner and one restated line per object. Past that, ask the user.

**The limit at small sizes.** Looseness has a ceiling when the drawing is small: the silhouette must survive at 48 px. Overshoot plus the second pass makes knots at corners. The knots are charming when the drawing is large and become blobs when it is small. Lower `over`, or drop the second pass (`second:false`) on short strokes.

## 4. Building an object

The pattern is the same for every drawing. This is a flat object (a closed book lying on a desk) as a still, written with the kit:

```js
{const g=grp(svg,400,300,1.3,3),put=n=>g.appendChild(n);
 // corners in the object's own space: near left, near right, far right, far left
 const a=[-74,-24],b=[38,-10],c=[72,-46],d=[-40,-60];
 // paper first
 put(blank([a,b,c,d]));
 [[d,a,1.7],[a,b,1.9],[b,c,1.7],[c,d,1.5]].forEach(([p,q,w],i)=>put(hand(bowed(p,q,i%2?-1.4:1.6),w,{amp:1.8,over:4})));}
```

In a piece that draws itself, `put` also gives each stroke its turn: `put=(n,o)=>{g.appendChild(n);return strokes(n,st,o)}` with `st={t:0,speed:520}` (section 15). `assets/starter.html` builds the whole book this way.

- `grp(parent, x, y, scale, tilt)` places the object. A tilt of 2 to 4 degrees, different for each object, stops them looking arranged.
- A flat thing in perspective is a four-cornered shape: near edge long and low, far edge shorter, higher and shifted sideways. Place anything on its surface with `lerp` between the corners (a point at `u` across and `v` down is `lerp(lerp(P4,P1,v), lerp(P3,P2,v), u)`), so lines, boxes and text follow the perspective automatically.
- `bowed(p, q, k)` bends an edge by `k` units; alternate the sign round a shape so it is not a perfect polygon.
- Lay paper before the outline of anything that overlaps something else: `blank(points)` for a list of points, `blankPath(d)` for any closed path, curved or not. An icon is the exception (section 14).
- Draw in the order a person would: ground line, outline, thickness, inner detail, shading, the touch of colour last. In a piece that draws itself this is also the order on screen, so anything hidden behind a later shape shows for a moment until that shape's paper is laid. Stop hidden lines short where that would look wrong.
- Near edges are thicker than far edges (1.9 against 1.5).
- A few short grey strokes under the object sit it on a surface. Draw each with its own `hand` call, each off level and of a different length: `hand(seg(p,q),1.2,{stroke:grey,amp:.6,over:0,second:false})`. Never put several `M` pieces in one `hand` call. Icons have no ground strokes.
- Keep comments on their own lines. Many statements share a line in this style, and a `//` comment at the end of a line silently swallows the code after it.

### Recipes for common objects

Each is a description of how the object is built; the two with a file named are bundled.

| Object | How it is built |
|---|---|
| Cup on a saucer | `assets/composition/teacup.js` (and a simpler mug in `assets/still/starter-still.html`): a `loop` for the saucer and the rim, sides of unequal height, a handle that does not meet the cup, one restated line, `hat` on the shaded side and for the shadow on the saucer, tea as one `scrib`. |
| Closed book | `assets/starter.html`: top face as four corners, the same corners dropped by the thickness, three thin page-edge lines on the right side. Stack two with different offsets. |
| Open book | Two page shapes sharing a spine line; a second outline 4 to 7 units below for thickness; hatching in the gutter; ruled lines placed with `lerp`; handwriting laid on with a `matrix` transform. |
| Sheet of paper with a diagram | One four-cornered shape with a shadow sheet under it; boxes and arrows placed in `u,v` across the sheet. |
| A photograph or a card | `photo()` in `assets/composition/teacup.js`: `edges` for the frame, one scribbled tone inside it, the subject small in front, a piece of tape as a second small `edges`. |
| Laptop | Keyboard base as one four-cornered shape, screen as another hinged on its far edge; inner screen border; lines of "code" as short strokes of different lengths; one filled block of colour. |
| Cap, hat, small solid | Lay paper, outline, then a `zigzag` fill in ink revealed with a wipe. |
| Landmark silhouette | One traced closed path, `zigzag` colour fill revealed from the bottom, a darker second fill for the shaded side, two or three inner lines. |
| Round base or plaza | Two or three concentric loops, much wider than tall, tick marks, a marker band along the front. |
| Paper plane | Four short strokes over a paper-filled triangle. |
| Steam, waves | Section 7. |

## 5. Round and organic forms

- **Draw round things by hand.** Use `hand` on a closed curve whose end overlaps its start by a tenth and misses it by a few units, not `rc.ellipse` or `rc.circle`, which come out too even.
- The kit has two helpers for this. `loop(cx, cy, rx, ry, seed, o)` returns the path of such a curve; draw it with `hand(loop(...), width, {over:0})`. `ring(cx, cy, rx, ry, w, o)` does the same in one call and returns the drawn node.
- When a loop is shown large, the place where its end misses its start becomes a visible tail. Lower `miss` and `ex` (the teacup uses `{ex:.1, miss:.03}` for the large cup and `{ex:.14, miss:.06}` for the small ones).
- `ell(cx, cy, rx, ry, a0, a1, n)` gives points round an ellipse, for a paper patch or a fill under a loop: `blankPath(poly(ell(...))+'Z')`. `loop` can be turned with its `rot` option and `ell` cannot, so under a turned loop put the patch or fill in a group with a `rotate` transform.
- **Small loops need a small `step`.** `hand` samples every 15 units by default, which turns a loop under about 20 units across into a triangle. Use `step` 3 to 5 for small rounds such as joints, buttons and berries.
- **Scalloped and fluted edges** need `step` about 4.5 in `hand`; the default sampling of 15 units flattens them.
- **Food and round organic forms work.** Pick a subject with two or three strong features (a fluted shell, berries standing up, a shine).

## 6. Fills and colour

**The fills**

- A scribbled patch of colour is `scrib(d, colour, o)`: a rough.js path with `stroke:'none'`, `fillStyle:'zigzag'`, `hachureGap` (default 2.1), `fillWeight:1.7`, `hachureAngle:-40`, `roughness:1.5`.
- Shading is `fillStyle:'hachure'` with a gap of 4 to 5.5: `shade(points, seed)` for a list of points, `hatch(d, colour, o)` for any closed path. `hat(p0, p1, q0, q1, n, seed, colour)` draws uneven hatching as single pen strokes and suits a loose drawing better. Its lines run from the edge `p0`-`p1` across to the edge `q0`-`q1`, so the distance between the two edges is the length of each hatch line: edges 3 units apart give ticks that look like scratches, and 15 to 25 units apart give shading. The hatching helpers default to the kit's `soft` grey, which is warm; pass your own colour, or set `soft` when making the kit.
- **Hatch diagonally** to a face's edges. Lines straight across a face read as ladder rungs, not shading.
- **Seed every rough.js call.** rough.js uses `Math.random` whenever a call has no `seed`, so an unseeded fill changes on every load. The kit's helpers all pass one. Check by loading twice and comparing the two screenshots.
- In an animated piece a fill can arrive in two ways. Passed through `strokes` as it is, a scribble is drawn line by line, as if being scribbled in (the tea in the teacup's last two stops). With class `wipe` added to its first child, it is revealed in one sweep from the left (the tone of the photograph, where the scribble is background and should not take time).
- A stroke of marker is `hand(...)` at marker width in the colour, `second:false`, slightly rougher (`r:.6`). Give it `mix-blend-mode:multiply` so ink shows through.

**Fills that look appetising, not flat**

- Scribble the colour slightly off its outline. This is the largest single gain in looseness.
- Leave a highlight as bare paper or one paper-coloured stroke.
- Keep the hachure gap around 2.5 to 3.5, because below about 2 the fill turns into flat vector.
- Put the darker tone on one side only.
- At icon scale, use a gap of 3 to 3.6 (section 14).

**The colour rule for line drawings**

One meaning per colour, one touch per drawing, and the same colours under the matching words if there are any. The teacup piece: ink is the hand; blue is what the computer holds (the points and its own perfect line); amber is the tea.

**A subject that is mostly colour**

"One touch of colour per drawing" is for line drawings. When the subject is colourful (food, flowers), the rule becomes: one meaning per colour, each colour for one kind of thing, the full colour only on the subject, and at most a faint touch of it in the scenery. A darker tone of the same colour for a shaded side counts as the same colour. The French pastry still is the example.

## 7. Small marks

Small strokes must be as loose as the big ones. Steam drawn as even S-curves, with thin wander and no overshoot, looks tidy beside loose objects, and people notice.

Small marks (steam, sparkles, rays, motion lines, water) need the same treatment: uneven curls of different lengths and widths, more wander (`amp` 1.5), a little overshoot, and one short extra flick beside one of them. Never build them from a repeating wave such as `q7,-7 14,0 t14,0 t14,0`. The steam at the end of `cup()` in `assets/composition/teacup.js` is four separate strokes: three curls of different heights and one flick. The coffee flow's steam is the same idea in blue, its colour for water.

---

# The optional parts

Each part below is a choice made with the user at the planning stage (the table in SKILL.md).

## 8. Scenery

No bundled piece has a full skyline. Two have lighter scenery that follows the same rules: the shop behind the tart in the French pastry still, and the window with a rising sun in the coffee flow (its group `.far`, drawn first).

- A skyline is a ridge line with `hand` (width 2.6, larger `amp`), then towers from a list of `[x, width, height, kind]` drawn with `edges` (kinds such as plain, stepped, crowned, slanted), hatching on every second or third, a few window dashes, short grey water lines, and one small doodle (a ferry).
- Draw towers left to right.
- Put the whole thing in one group at 60% opacity. Scenery uses the same line widths as the objects; the opacity alone makes it read as further away.
- Scenery behind a coloured subject sits at about 50% (60% is for skylines in plain line), and has no full-strength colour.
- Make two pieces of scenery the same visual weight if they are meant to balance.

## 9. A path

- A path goes from drawing to drawing. A line along the bottom of the piece reads as a ground line, not as a journey.
- It is drawn as separate dashes, not as one dashed stroke: each dash 6 to 11.5 units long with gaps of 7 to 13.5, each its own pen stroke with its own width. `dashes(K, svg, parent, d, seed, st)` in `assets/composition/teacup.js` does this for any path `d`.
- In the teacup piece the path is one short hop per pair of neighbours: a dip from the right end of one saucer to the left end of the next, and on a narrow screen a longer swing down to the next row. Each hop is its own group (`.h0` to `.h4`) and is drawn before the stop it leads to.
- Leave enough room between drawings for the path to be seen: at least four or five dashes. A hop of two dashes reads as a stray mark.
- The coffee flow uses one unbroken path instead. `TRAIL` is the path cut into named pieces, each ending under the drawing its name says; `L[name]` is the length along the path at the end of each piece; every dash is made once and switched on when the travelled length passes it; and the running order says `walk(L.kettle, .65)` to travel to a drawing before it is drawn. A time is written at each end of the path.
- Leave out the dashes where a label stands on the path. A moving marker (a paper plane) is placed with `getPointAtLength(l)` and turned to the direction of travel; compute its fade from `l`, not with a CSS transition. These two have no bundled code.

## 10. Words on drawings, and fonts

**Words on a drawing**

- Class `hw` in the bundled pages sets the handwriting font, with `paint-order:stroke` and a paper-coloured stroke, so a line behind a word does not cut through it.
- A word is written in from left to right by changing `clip-path: inset(... right% ...)` from 100% to 0 (`put` in the teacup piece, kind `hw`).
- On a tilted surface: `transform="matrix(a,b,c,d,x,y)"` where `(a,b)` is the direction of the surface's near edge and `(c,d)` its side edge, shortened (for example `matrix(.99,.125,-.37,.65,...)` on an open book's page).
- Round a curve: a hidden `<path id>` and `<textPath href="#id">`. To sit just outside a ring, use an ellipse larger than the ring by the letter height.
- Put a label on or in the thing it names. When it has to stand beside the thing, join it with one short pen line (the labels in `assets/composition/readme-still.html`).
- Lettering is a font, outside "one pen". In a still, keep it to a word or two.
- Keep words large enough to read at phone size, and check their width there: a caption that fits under a drawing on a laptop can run off a phone screen.

**Fonts**

- Three handwriting fonts are bundled in `assets/fonts/` with `fonts.css` (Latin letters only): Gaegu, Reenie Beanie and Caveat. Reenie Beanie needs a larger size than the others (about 1.2 times) to read.
- Show the user options side by side and let them choose. Until they have chosen, say which font is a stand-in.
- Fetching any other font is a download: ask the user first, and keep its licence beside it.

## 11. Growing text and marker

**Both are optional.**

- A line of words above the drawing is a choice, not part of the method. Use one when the words say something the drawings cannot. When the drawings already tell it, leave the words out, or keep a few plain words under each drawing as the teacup piece does.
- Marker under words is a second choice on top of that. Use it only when the colours carry meaning the reader needs. Do not highlight by default.
- Ask the user which they want at the planning stage: no words, plain words, or words with marker.

**Plain words under each drawing (the teacup piece)**

- Each caption is an SVG `text` with class `hw` in its own group (`.c0` to `.c5`), with its writing time in `--d`: 0.036 s a letter.
- `beat(i)` starts the words so that they finish just after the pen (section 17).

**One sentence that grows (the coffee flow)**

The coffee flow writes one sentence above its drawings, a phrase for each. `SENT` lists the steps, each adding only at the end; `measure()` lays every step out once; `PLAN` gives each new word its start and length; `setStep` and `stepAt` show the words for a time. Its sentence is plain. The marker code is there too (`runsOf`, `stroke`, `wob`), and it draws nothing until a phrase in `SENT` is given a colour key (`c` for coffee, `w` for water).

- Each word is an inline-block span; punctuation sits inside its word. A visually hidden paragraph holds the finished sentence for screen readers.
- Lay out every step once at the current width and record where each word stands. Set the paragraph's minimum height from the finished sentence, so nothing below moves.
- Give each new word a start and a length from its number of letters (0.036 s a letter), then the marker.
- Marked words that follow each other in one colour with no punctuation between them are one clause; one clause on one line is one stroke of marker. Draw the stroke in two passes whose wobble is taken from positions along the line, so when a clause grows the new stroke begins exactly where the old one ended.
- **Phrases that must not break.** Words in a phrase wrap separately, which can strand "a" at a line end and break its marker. Use a non-breaking space inside a phrase that must stay together.
- Text only grows. If text must rearrange (avoid it): what leaves fades first, what stays slides, then new words are written.

## 12. A moving view

- The view is the SVG's `viewBox`, eased from one rectangle of the canvas to another (`ez`, ease in and out).
- In the teacup piece the view moves only on a narrow screen with `?view=move`: `VIEWS` holds one rectangle per row, all the same shape, and `frame()` eases between them while the path swings down to the next row. The stage's height is the width times the shape of one view.
- In the coffee flow the view moves by default on a narrow screen. `VIEWS` gives each named moment a wide rectangle and a narrow one; the wide one is the whole strip every time, and the three narrow ones have one shape with two drawings in each. `boxOf` fits a rectangle to the stage, and `look('kettle', .65, true)` moves the view while the path travels.
- Wide screens: rest on a part, pull back to the whole once, stay. Narrow screens: one view per beat.
- **Same shape, or fit it.** When every view has the stage's shape, the rectangle can be used as the `viewBox` directly, as the teacup piece does. When views differ in shape, fit each rectangle into the stage first, as the coffee flow's `boxOf` does: widen or heighten it to the stage's proportions, hang a wider one from the top (so it sits directly under any words) and centre a taller one.
- **A "part" on a wide screen.** A rectangle narrower than the stage is widened to fit, so in a wide strip a part silently becomes the whole. Resting on a part only works if the part has roughly the stage's shape. A wide view that shows everything from the start, with no camera move, is a good answer for a strip; the teacup piece does this.
- **A strip of five or more objects on a narrow screen.** Plan the narrow views before placing anything: decide which objects share a view (two per view works), make every view the same shape, and space the objects so each view's edges fall in open paper and no neighbour shows as a sliver. Then choose canvas positions to fit those rectangles. Or give the narrow screen its own arrangement in rows with no moving view, which keeps every drawing visible at the end.
- Move the view while the path travels, not while the pen draws.
- Check each view for something cut by an edge and for a sliver of a neighbour showing.

---

# Stills and sets

## 13. Stills

A still needs none of the animation code. Start from `assets/still/starter-still.html` (one object, built on the kit). `assets/still/french-pastry.html` is the full example, a complete still: a strawberry tart as the subject with a faint hint of a shop behind it. Its stills are in `examples/still-french-pastry-*.png`. `assets/composition/readme-still.html` is a second one, with labels.

**What to leave out.** No `strokes`, `items`, `put`, `frame`, `play`, and no `.st` hiding in the CSS. A still simply appends what `hand` and rough.js return. In `assets/kit.js` a still uses nothing below the line marked ONLY FOR ANIMATION.

**Two arrangements, not a crop.** Give the still one layout table for wide and one for narrow (below 640 px): the same drawings, repositioned and rescaled, rebuilt when the width crosses the line (`LAYOUTS` and `fit` in the still starter). Cropping a wide scene for a phone cuts things. A set of self-contained icons is the exception (section 14).

**The canvas follows the subject.** Choose each layout's canvas (`vb`) from the shape of what is drawn: a tall, narrow object on a wide strip stands in empty paper. Give it a narrower canvas, or something beside it that belongs with it. Do not cap the stage's own width below 640 px to do this, because the wide layout is chosen from that width and would never be used.

**The pastry's helpers are its own.** `assets/still/french-pastry.html` was written before the kit and does not load it. Its `loop(cx,cy,rx,ry,w,o)` is the kit's `ring`, and its `blank(d)` is the kit's `blankPath`. Rename when moving a line from one to the other.

**What changes for a still** is written in the sections it belongs to: seeding every rough.js call, fills that are not flat, and the colour rule for a colourful subject (section 6); scenery behind a coloured subject (section 8); scalloped edges and round organic subjects (section 5); lettering and fonts (section 10).

**Checking a still.** Check it three ways:

1. at both sizes: 1280 wide, and 375 wide at scale 2;
2. with a reload-identical test: take the same still twice with `scripts/shot.mjs` and compare the files (`cmp a.png b.png` prints nothing when they are identical);
3. with a 2x close-up of the subject, because detail faults hide at full size: take the still at scale 2 and crop it (`ffmpeg -i still.png -vf "crop=width:height:x:y" close.png`, in pixels of the scale-2 image).

Self-check question 8 in SKILL.md ("every frame") becomes these three for a still.

## 14. Icon sets

The example is `assets/icons/icon-set.html`: eight icons in one hand. Its still is `examples/icon-set-1100.png`, and the standalone files are in `assets/icons/svg/` and `assets/icons/svg/on-dark/`. Start a new set from that page: `SET` lists the icons, `DRAW` holds one drawing function per icon, and `sub` gives each icon its pens (`O` outline, `D` detail, `mark` marker, `tint` scribbled patch).

**Sizes for a 100-unit box.** The skill's line weights (outline 1.5 to 2.5) and looseness numbers (`amp` 1.8 to 2.5, `over` 4 to 6) assume an object about 150 units wide shown large. For an icon in a 100-unit box: outline about 3.2, detail about 2.1, marker about 5, `step` about 8, `amp` about 1.1, `over` about 1.9. The page keeps the three widths as shared constants (`W`, `T`, `M`). Section 2 gives the general rule as fractions.

**The silhouette must survive at 48 px.** This is the ceiling on looseness at small sizes (section 3). Overshoot plus the second pass makes knots at corners; lower `over` or drop the second pass on short strokes.

**No paper patches.** `blank()` makes an icon unusable on any other background. Leave icons transparent and stop hidden lines short instead.

**What makes a set a family**

- every icon in the same box;
- shared width constants;
- the same optical size in the box;
- a budget of three to six outline strokes plus one detail;
- the same looseness;
- a different small tilt each (2 to 5 degrees);
- no hatching and no ground strokes;
- one shared colour rule with one small touch per icon. The example uses amber for the learner's side and teal for the AI's side.

A colour touch needs a size limit, because a filled symbol can become all colour.

**Fills.** Scribbled fills go flat at icon scale: use a hachure gap of 3 to 3.6 (2.1 becomes solid).

**Layout.** Self-contained icons in a CSS grid need only a media query, not two layout tables.

**Labels.** Gaegu at 26 to 30 px balances icons shown at 96 to 132 px.

**References.** Convention is an acceptable reference for conventional symbols (a speech bubble, a spark); real objects still need a photograph (section 1).

**Checking a set**

- Judge it at 96 px and at 48 px, on light, mid and dark paper.
- Ask which icon is heaviest, which is tidiest and which is weakest, and bring each back to the others.
- A dark-background version swaps the ink to a chalk colour.

**Export.** Section 20 says how to write each icon to a standalone SVG file.

---

# Animation

Animate only after the user approves the stills. SKILL.md ("The clock: one number drives everything") gives the reasons and the rules; this part says how the code does it.

## 15. Stroke timing

- `strokes(node, st, opts)` splits every rough.js path at its `M` commands into single strokes, gives each a start `--w` (the running `st.t`) and a length `--d` (its length divided by `speed`, at least 0.07 s), and sets `pathLength="1"`.
- Two strokes that start within 9 units of each other and are about the same length are a double pass and are drawn together.
- Fills with `stroke:none` appear at the current time; `wipe` fills take `opts.wipe` seconds.
- Strokes are hidden with `stroke-dasharray:1 2; stroke-dashoffset:1; opacity:0` (class `st`). The `1 2` and the opacity both matter: without them a round line cap shows as a dot before the stroke starts.
- **Speed sets the share, not the seconds.** `items()` rescales every group to the seconds its `draw` gives it, so `speed` only decides how a group's time is divided among its strokes. Raise it for the part that should pass quickly and lower it for the part that should keep its time. In the teacup's "shade and colour" the outline is drawn at 1500 and the shading at 330; in "final touches" the whole cup goes at 2000 and the table and steam at 150.
- Anything not made by the pen can be timed by hand with the same two properties. The computer's line in the teacup piece is plain paths that all get the same `--w` and `--d`, so they arrive together at one even speed; its points are circles with class `fl` and staggered `--w`, so they are marked one at a time.
- `fitTime(group, end)` rescales a whole drawing to end at a chosen time. It is rarely needed, because `items()` rescales every group anyway.

## 16. The clock

The clock stays in the piece itself, not in the kit. `assets/starter.html` has a small one; the teacup piece has the full one, described here.

- `scene(narrow)` draws everything once in its final place (path, stops, words), each in its own group, and returns the running order.
- `items(selector)` collects every stroke, fill and word of a group and rescales their starts and lengths to 0..1 of the group. A cue is `{items, T, D}`: the group plays from time `T` for `D` seconds.
- `put(item, q)` sets one item from the group's progress `q`: dash offset for strokes, opacity for fills, clip for wipes and words. It remembers the last value so only changing items touch the page.
- `draw(selector, seconds)` adds a cue and moves the time cursor; `beat(i)` draws a stop and lands its words (section 17).
- `frame(s)` applies everything for time `s`, including the view. `play()` adds at most 0.05 s per animation frame, so it pauses when the tab is hidden.
- `MARKS` records the end of each stop for `?at=<name>`.
- `SPEED` divides the whole running order at the end of `scene`, so the pace can be changed with one number (`?speed=1`).
- The coffee flow's clock is the same idea with two more kinds of cue. Its `build(narrow)` writes the running order with `draw`, `walk` (the path), `look` (the view), `rest` and `beat`, and its `frame(s)` also sets how far the path has got and how much of the sentence is written.
- Never append a `//` comment to a line of code in this style.

## 17. Pacing

- `beat(i)` in the teacup piece draws stop `i`, and starts its words so they finish just after the pen: the words start at `max(start + 0.3 x D, end + 0.12 - words)`, where `D` is the drawing's seconds and `words` the writing time.
- Words are written at 0.036 s a letter.
- Each stop has its own seconds (the fourth value in `STOPS`), a path hop takes 0.3 s (0.6 s when it swings down a row), and each stop is held 0.4 s before the next. Six stops take about 11 seconds at the default pace.
- Move the view while the path travels, not while the pen draws.
- First timings usually feel slow once watched. Expect to speed the film up by about a fifth, and keep the earlier pace one switch away so the two can be compared.
- The rules of pace (one thing at a time, uneven pace, pen first and words after, text only grows) are in SKILL.md under "How to time it", and the build order is in `references/building-a-full-piece.md`.

---

# Finishing

## 18. Fitting the block

- Size from the element's own width (`fit()` in each bundled page, watched with a `ResizeObserver`), never from the window.
- Stage height is the width times the shape of the final view, so there is no spare paper under the piece.
- Below 640 px use the narrow layout: its own table of positions, and the scene rebuilt when the width crosses the line. The 640 is measured on the piece's own element, so an element capped narrower than that always gets the narrow layout.
- A still sizes itself the same way, from its own element, with one layout table per width (section 13).

## 19. Putting a piece into another page

No bundled code. What worked on a longer piece:

- Move the page's styles into a shadow root, so the host page and the piece cannot affect each other.
- Declare `@font-face` in the main document, because it does not register inside a shadow root. Fetch only the Latin subset as woff2.
- Load `rough.js` and the fonts from beside the script, turn address switches into options, and expose `mount(element, options)`.
- Size from the element's own width, as in section 18.

## 20. Export to standalone SVG files

This was worked out for the icon set and applies to any still that has to leave the page.

- The icon page's `exportSet(selector)` serialises each icon of one strip to the text of a standalone SVG file, keyed by the icon's name.
- `scripts/shot.mjs` can print the result through its JS argument. The script prints the value of that JS, so it can pull data out of a page: `node scripts/shot.mjs <url> 1100 900 1 x.png "exportSet('.strip.light')"`.
- Remove the kit's hidden measuring path (`probe`) before export. It is not part of the drawing. The icon page removes it in `makeIcon`.
- So that the files survive slide software: use hex colours, not oklch; put no CSS, no fonts and no `currentColor` in the files; set `stroke-linecap` as an attribute.
- Not yet tested in PowerPoint, Keynote or Google Slides. Say so when handing the files over.

## 21. Checking and filming

- One still: `node scripts/shot.mjs <url> <w> <h> <scale> out.png ["js"]`.
- `shot.mjs` prints any page errors; run it once on the playing page (no `?t`) as the error check.
- The height to give the scripts is the block's own height. Get it first: `node scripts/shot.mjs <url> 1280 900 1 x.png "document.querySelector('.stage').offsetHeight"`. The stills and the starters have only `.stage`; the two animated pieces wrap their stage in `.band`, which also holds padding or the sentence, so ask for `.band` there (274 for the teacup piece and 411 for the coffee flow at 1280 wide).
- A contact sheet of the whole film, two frames a second:
  `node scripts/film.mjs "<url>?t=0" 1280 <height> 1 frames 2 0` then
  `ffmpeg -i frames/f%04d.png -vf "scale=1100:-2,tile=2xR" -frames:v 1 sheet.png`, with R = frames divided by 2, rounded up (a tile grid larger than the frame count leaves empty cells). Use fewer columns for a wide strip and more for a tall phone frame, so detail stays readable. Do it at laptop and phone size and read every frame.
- A film: the same script at 30 frames a second and scale 2, then the ffmpeg line in SKILL.md.
- A GIF for a README: `ffmpeg -framerate 30 -i frames/f%04d.png -vf "fps=15,scale=1100:-2:flags=lanczos,split[a][b];[a]palettegen=max_colors=64[p];[b][p]paletteuse=dither=none" -loop 0 out.gif`.
- What to look for in every frame: words cut off or overlapping, something visible before its beat, an idle stretch where nothing changes, a stroke's dot showing early, a neighbour's sliver at an edge, a label touching a line.
- Then click through it as a visitor would in a real browser: let it start by itself, tap while it plays, tap again after it has finished.
- A still is checked as section 13 says, and a set of icons as section 14 says.

## 22. Where to push the quality further

The bundled pieces are a floor, not a ceiling. Known ways to do better:

- Trace every object from a photograph; drawings from imagination are always the weakest.
- Vary line weight within a stroke (heavier at the start), not only between strokes.
- Let hatching follow the form (curved on a curved side) instead of one angle.
- Give the pen a visible tip that leads each stroke, if it does not compete with the drawing.
- Draw objects in the order and direction a right hand would (left to right, top to bottom), and time a shadow after the thing that casts it. In the teacup piece the cup's shadow on the saucer is drawn just before the cup.
- Settle one or two small things that keep moving after the end.
- Add a second level of detail that appears only on wide screens.
