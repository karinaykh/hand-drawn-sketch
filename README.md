# Hand-drawn sketch

A skill for AI coding agents that draws pen-and-paper style illustrations in code and makes them draw themselves. There are no image files and no image generator: every line is an SVG path that the agent writes, and a small routine makes each line look drawn by a hand.

It is written in the open [Agent Skills](https://agentskills.io) format, a folder with a `SKILL.md` file, so it is not tied to one AI product. Any agent that reads skills can use it.

![One teacup with every layer showing: the computer's points and perfect line in blue, the hand's looser line in ink over it, shading, and one colour for the tea. The photograph it was drawn from is beside it.](examples/teacup-still-laptop.png)

## How code becomes a drawing

People often ask how code can make an illustration. This is the whole method, shown on one teacup.

![A teacup drawn in six stops: a photograph, a few points, the computer's line, the hand's line, shade and colour, final touches.](media/how-a-drawing-is-made.gif)

1. **A photograph.** The agent looks at a real photograph of the object and writes its proportions down as numbers: how wide, how tall, where the handle sits.
2. **A few points.** Those numbers become a handful of points. Each point is two numbers, such as x −46, y −62.
3. **The computer's line.** Joined by the computer, the points give a perfect cup: symmetrical, closed, one even width. It is correct, and it looks like clip art.
4. **The hand's line.** The same points are joined by a routine that behaves like a hand. The line wanders a little, runs past its corners, goes over itself twice in the middle, and leaves one corner open.
5. **Shade and colour.** Uneven hatching goes on the side away from the light, and one colour is scribbled in. Each colour means one thing.
6. **Final touches.** A few small marks finish it: steam, and the table under the saucer.

Every stroke also has a start time and a length. One clock drives all of them, so the drawing can draw itself, and any moment of it can be frozen and checked.

The working page is [`assets/composition/how-a-drawing-is-made.html`](assets/composition/how-a-drawing-is-made.html). Open it in a browser to watch it; tap it to replay. The coffee flow below is [`assets/flow/morning-coffee-flow.html`](assets/flow/morning-coffee-flow.html).

## What you can ask for

- one illustration for a page or a slide;
- a set of small illustrations or icons in one hand;
- a still scene;
- a flow of steps or a journey, joined by a path, that draws itself;
- a short film of any of these (MP4 or GIF).

A flow of steps that draws itself, with a sentence that grows above it:

![Making morning coffee, drawn as five objects joined by one dotted path: a bag of beans, a grinder, a kettle, a pour-over and a cup. A handwritten sentence grows above them as each is drawn.](media/morning-coffee-flow.gif)

A still scene, and a set of icons:

| A still scene | A set of icons |
|---|---|
| ![A strawberry tart on a plate, drawn loosely in brown pen with red strawberries, in front of a faint pastry shop.](examples/still-french-pastry-1100.png) | ![Eight hand-drawn icons about teaching and learning with AI, each with one small touch of amber or teal.](examples/icon-set-1100.png) |

The skill suits simple, recognisable objects and places: a cup, a book, a laptop, a landmark, a skyline, food. It does not suit faces, hands, likenesses of people or fine detail, and the agent will say so before starting.

## Install

Put this folder where your agent looks for skills, and name it `hand-drawn-sketch`. Each agent keeps its skills in its own folder, and its documentation says where.

With Claude Code, for example, this installs it for every project on your computer:

```bash
git clone https://github.com/karinaykh/hand-drawn-sketch.git ~/.claude/skills/hand-drawn-sketch
```

And this installs it for one project only, run inside the project's folder:

```bash
git clone https://github.com/karinaykh/hand-drawn-sketch.git .claude/skills/hand-drawn-sketch
```

The agent then uses the skill by itself when you ask for a sketch, a doodle, a hand-drawn illustration or a drawing that draws itself. If your agent has no skills folder, download this folder anywhere and ask the agent to read `SKILL.md` and follow it.

## How the agent works with you

The skill sets an order of work, and each step exists because skipping it cost a rejected round.

1. **Options first.** The agent offers two or three arrangements side by side, and you choose.
2. **A real reference.** It finds a photograph of every object and takes its proportions from it.
3. **Stills before motion.** You see the finished picture at laptop and phone size, and nothing is animated until you approve it.
4. **Animation on one clock.** It checks the film as frozen frames, about every half second, at both sizes.
5. **Your pace.** It gives you a film or the live page, because the speed is yours to judge.

Try asking:

> Draw a hand-drawn illustration of a bicycle for the top of my page.

> Make five sketchy icons for my slides: a calendar, a map, a key, a bell and a pencil.

> Show the four steps of making bread as drawings joined by a path, and make them draw themselves.

## What is inside

| Folder | What it holds |
|---|---|
| `SKILL.md` | The instructions the agent reads: the style rules, the order of work, the checks. |
| `references/` | How each technique is done, with the numbers that worked; the guide to a full animated piece; a list of what was tried and rejected. |
| `assets/kit.js` | The drawing kit: the pen, paper patches, hatching, hand-drawn loops, scribbled colour, stroke timing. |
| `assets/composition/` | The teacup piece and the teacup still, as a working template for a full piece. |
| `assets/flow/` | The morning coffee flow: a second animated example, with one unbroken path, a sentence that grows, a little scenery, and a view that moves on a phone. |
| `assets/still/`, `assets/icons/`, `assets/starter.html` | Smaller starting points: a still, a set of icons, one object that draws itself. |
| `assets/fonts/` | Three handwriting fonts and their licences. |
| `scripts/` | Two small scripts that take a still or film a piece frame by frame in headless Chrome. |
| `examples/` | Finished stills and a contact sheet: the standard the agent checks its own work against. |

## Requirements

The agent needs to be able to read and write files, run commands and look at images, so that it can check its own stills. A browser tool lets it find reference photographs.

The drawings themselves need only a browser. The checking scripts need Node 22 or later and Google Chrome; the Chrome path inside each script is the macOS one, so change it on other systems. Films and GIFs also need ffmpeg.

## Credits and licences

Made by Karina Yuen, working with Claude. The skill is under the [MIT License](LICENSE).

- [Rough.js](https://roughjs.com) by Preet Shihn draws the rough strokes and fills. MIT License: [`assets/rough.js.LICENSE.txt`](assets/rough.js.LICENSE.txt).
- The fonts Gaegu, Reenie Beanie and Caveat are under the SIL Open Font License 1.1: [`assets/fonts/licences/`](assets/fonts/licences/). The files are the Latin subsets that Google Fonts serves.
- The teacup's proportions were read by eye from the photograph "Peterhof service 03.jpg" by Andrey Korzun on Wikimedia Commons (CC BY-SA 4.0). The photograph itself is not included.
- The French pastry was drawn the same way, from four photographs on Wikimedia Commons that are named in the comments of its file. No photograph is included.
