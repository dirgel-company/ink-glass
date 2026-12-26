# Dirgel ink glass

**Liquid glass + metaballs + aurora, in one material.**

Panels made of glass that behaves like a liquid: they let drops go, take them back and reach for the panel next door, while an aurora glows inside them and bends at their edges.

[Русская версия](README.ru.md)

![The demo](preview.png)

## The idea

Each of the three gives what the others lack:

- **Metaballs** give character: the panels are never quite rectangles, and they are alive.
- **Liquid glass** gives depth: the edge bends whatever lies behind it.
- **Aurora** gives beauty and meaning: every panel can carry light of its own colour.

This is the design method of [Dirgel](https://dirgel.vercel.app). None of the three is new on its own, and glass shapes that merge like drops exist too, in Apple's Liquid Glass and in web libraries. What we have not come across, in our searches up to December 2026, is the three of them together.

## Rules of the style

- Two colours: ink `#0e1526` and silver `#e6e9ef`. Dark and light sections take turns.
- Colour belongs to things, never to the brand: one panel, one light.
- Glass is calm under words and clear at its edges, so text stays readable.
- Drops move slowly. Nothing flashes.

## Try it

Open `index.html`. There is nothing to install or build.

## Use it

```html
<link rel="stylesheet" href="ink-glass.css">

<canvas data-sky aria-hidden="true"></canvas>
<canvas class="ink-panels" data-panels aria-hidden="true" hidden></canvas>

<div class="content">
  <div class="glass-panel is-in" style="--p: #22a95a">Hello</div>
</div>

<script src="ink-glass.js"></script>
<script>InkGlass.start();</script>
```

| | |
|---|---|
| `glass-panel` | an element drawn as glass |
| `is-in` | lets the panel grow out of a drop; add it when the panel comes into view |
| `--p` | the panel's own light, as `#rrggbb` |
| `content` | wraps whatever must lie above the glass |
| `light` | a section where the glass is drawn on silver marble |
| `InkGlass.drop(x, y)` | lets a drop of silver ink go at a point in the window |

## How it works

Two WebGL canvases. The first paints the sky at reduced resolution. The second joins the panels and drops with a smooth minimum of their distances, and at the edges samples the sky again with an offset, which reads as refraction.

## Limits

- Panels are collected once, when `InkGlass.start()` runs.
- One instance per page.
- Without WebGL the panels keep a plain CSS look. With reduced motion the picture stands still.
- Not yet tested on real phones.

## License

[MIT](LICENSE)
