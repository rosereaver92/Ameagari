# Ameagari · 雨上がり

**Wakaba 2-chōme, 18:42.** A summer shower has just moved on. Follow the headlights around the bend, then turn back toward the blue sky.

**[Walk the lane in your browser](https://rosereaver92.github.io/Ameagari/)**  ·  [Compare the lighting](https://rosereaver92.github.io/Ameagari/Light-study.html)  ·  [4K stills](../dist/Stills)

[![Open the walk through the lane, with reflections of the garden trees, lamps and sunset](../dist/Stills/01-Wakaba.jpg)](https://rosereaver92.github.io/Ameagari/)

## Take the walk

Open [Ameagari](https://rosereaver92.github.io/Ameagari/) in a WebGL 2 browser. The first visit loads about 19 MB. On a phone, drag on the left to walk and on the right to look around. Tap **Auto walk** to follow the lane.

Press **Space** for a guided walk or use **WASD** and drag to look. **C** opens the camera settings. **M** enables sound. **P** saves a clean frame.

For offline play, download [Ameagari.html](../dist/Ameagari.html) with GitHub’s **Download raw file** button. You can also choose **Code → Download ZIP**, extract the archive and open `dist/Ameagari.html`.

[Build and controls](../README.md) · [Visual checks](../VALIDATION.md) · [Sources and credits](../CREDITS.md)

## Work with the scene

The source includes the Three.js renderer, procedural geometry, original scans, prepared textures, two-bounce lighting data and browser tests. See [the project guide](../README.md) for the optional lighting bake. Run `node tools/audit.mjs` before editing to verify the archive.

```sh
npm ci
npm test
npm start
```

## GitHub Pages

The site runs from the root of the `gh-pages` branch. The [Pages builder](../tools/pages.mjs) separates the renderer and 18 assets from the offline HTML, adds a preview for sharing and includes a gallery that works without WebGL. The site loads its assets from its own directory.

Run these commands from the repository root after installing the dependencies. The first command is only needed after editing the scene.

```sh
npm run build
node tools/pages.mjs
node tools/check-pages.mjs
```

The check runs locally under the same `/Ameagari/` prefix as the live site. It uses an installed Chrome or Chromium browser. The resulting website is in `dist/pages/`. These commands do not publish changes. To test the deployed version against the same build, use `node tools/check-pages.mjs --live --full`.
