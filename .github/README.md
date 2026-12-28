# Ameagari · 雨上がり

**Wakaba 2-chōme, 18:42.** A summer shower has just moved on. Follow the headlights around the bend, then turn back toward the blue sky.

[![The lane in the running Three.js scene, with reflections of the garden trees, lamps and sunset](../dist/Stills/01-Wakaba.jpg)](../dist/Stills/01-Wakaba.jpg)

## Take the walk

Download [Ameagari.html](../dist/Ameagari.html) with GitHub’s **Download raw file** button and open it in a WebGL 2 browser. It runs offline. You can also choose **Code → Download ZIP**, extract it and open `dist/Ameagari.html`.

Press **Space** for a guided walk or use **WASD** and drag to look. **C** opens the camera settings. **M** enables sound. **P** saves a clean frame.

[Lighting comparisons](../dist/Light-study.html) · [Eight 4K stills](../dist/Stills) · [Build and controls](../README.md) · [Visual checks](../VALIDATION.md) · [Sources and credits](../CREDITS.md)

## Work with the scene

The source includes the Three.js renderer, procedural geometry, original scans, prepared textures, two-bounce lighting data and browser tests. See [the project guide](../README.md) for the optional lighting bake. Run `node tools/audit.mjs` before editing to verify the archive.

```sh
npm ci
npm test
npm start
```

The standalone film and the original build archive are attached in [Releases](https://github.com/rosereaver92/Ameagari/releases). The [download checksums](../DOWNLOADS.sha256) cover those files and the two HTML builds.
