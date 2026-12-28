# Ameagari · 雨上がり

**[Open the walk](dist/Ameagari.html)  •  [Compare the lighting](dist/Light-study.html)  •  [See the opening at 4K](dist/Stills/01-Wakaba.jpg)**

A shower has just passed over a fictional Japanese neighbourhood. A small car waits beyond the first bend. The time is held at **18:42**, in the overlap between the last warm light and a blue sky. Walk toward the car, pass it on the left, then turn around. The other direction reveals the cool sky and the back of the street mirror.

## Start here

Extract the archive first. Double-click **dist/Ameagari.html** in a recent hardware-accelerated Chrome or Edge browser. The HTML contains the renderer, textures and lighting. It opens without a server, internet connection, account or installation. Initial construction takes a few seconds on the tested desktop. The browser must support WebGL 2, float colour buffers, 3D textures and gzip streams.

The separate **Ameagari.mp4** film is a continuous capture of the forward walk. To keep the source download smaller, the movie is distributed separately from the ZIP. [The light study](dist/Light-study.html) works without WebGL and includes six draggable comparisons and twelve views. Eight full-size scene captures are in [dist/Stills](dist/Stills).

| Action | Input |
| --- | --- |
| Walk | **W A S D**. Hold **Shift** for a faster pace. |
| Look | Drag on the image or press the arrow keys. Click without dragging to lock the mouse. Press **Esc** to release it. |
| Guided walk | **Space** or **Auto walk**. Use the same command at an end to return. Steering takes over immediately. |
| Turn around or restart | **T** turns. **R** returns to the opening view. |
| Camera settings | **C** opens lens, exposure, quality, steady camera, grain, wet asphalt and indirect bounce controls. |
| Save a clean frame | **P** or the camera icon downloads a PNG at the current render resolution. |
| Sound, interface, full screen | **M**, **H**, **F**. Sound starts off. |
| Touch | Drag from the left side to move and from the right to look. Tap the view to bring the controls back. |

For a still comparison, turn **Auto exposure** and **Film grain** off, then toggle **Wet asphalt** or **Indirect bounce light**. The rain switch changes the water film, roughness and wet footstep response. It leaves the buildings, clouds and original lighting bake in place. The guided walk stops near each end. It does not enter homes or intersecting streets.

**Framing.** At 16:9 the wide body camera spans about 98° across the frame before lens distortion. Choose **30 mm · Street** for the angle of the Yanaka study, or **50 mm · Detail** to inspect the layers of an entrance. These use a 36 mm long sensor edge, reduce mouse sensitivity and remove the body lens distortion. Your eye position stays fixed.

If frame rate drops, select **Balanced** or **Performance**. The quality menu sets the render and mirror resolution and multisampling. On a touchscreen, the initial Performance preset also uses smaller sky and reflection probes, lower-resolution shadows and fewer scattering samples. An optional URL suffix of `?quality=eco`, `?quality=balanced`, `?quality=high` or `?quality=ultra` selects a start preset. The renderer drops its refresh rate when still and suspends drawing when hidden. The system reduced-motion preference starts the camera steady with grain off and disables wind and ripple animation. For the walking motion seen in the film, press **C**, clear **Steady camera** and select **Film grain**.

## Work with the source

Before editing or regenerating any files, `node tools/audit.mjs` checks the packaged file hashes against SHA256SUMS.txt. Use a current Node.js release with npm for development. Development here used Node 26.13.1. The first command obtains the pinned packages. All game assets are included locally. The browser tests and re-baking tools use an installed Chrome, Chromium or Edge executable. The optional second-engine check also uses Firefox. Set `AMEAGARI_BROWSER` to the executable path if automatic detection misses it.

```sh
npm ci
npm start
```

Open [the loopback preview](http://127.0.0.1:4173/) and stop it with Ctrl+C. It binds to the local computer. Restart after editing JS because bundling happens at startup. The root `index.html` is the development template. Open `dist/Ameagari.html` for standalone play.

| Command | Purpose |
| --- | --- |
| `npm test` | Exercise the generated meshes, footprint clearance, movement, asset integrity and lighting data. |
| `npm run check:street` | Measure wire clearances, wheel contacts, bicycle positions, all fourteen pole shafts and both headlamps at 37 approach positions. |
| `node tools/lots.mjs` | Inspect projected roof, wall and garden clearances by lot. |
| `npm run build` | Produce the self-contained offline HTML from the supplied assets. |
| `npm run qa` | Launch a temporary loopback server and exercise the source build. |
| `npm run qa:file` | Run the offline desktop, emulated touch and normal-file acceptance passes. They save their findings under `qa/`. |
| `npm run check:engines` | Step the route in a separate Firefox profile and compare three matched frames with Chrome. Set `AMEAGARI_FIREFOX` if its executable is in an unusual location. |
| `npm run check:road` | Read back water coverage and roughness at 28 positions on the street in the offline browser. |
| `npm run check:mirror` | Compare the predicted motion of an off-screen lamp reflection with linear pixels at seven eye positions. |
| `npm run check:cost` | Time completed WebGL draws with a one-pixel synchronisation at four resolution settings. |
| `npm run check:release` | On an unmodified extraction, check all supplied file hashes and compare saved measurements against the delivered build. This only needs Node.js. It checks the film too when present. |
| `npm run study` | After `npm run qa:file`, rebuild the comparison page from the resulting frames, then exercise it at desktop and phone sizes. |
| `npm run stills` | Capture eight native 3840 × 2160 JPEGs directly from the Ultra frame buffer. |
| `npm run record` | Capture the continuous walk with Web Audio foley. This optional step requires FFmpeg with libx264 and AAC on the path. |
| `npm run check:video` | Decode and check the recorded movie and stereo track using FFmpeg and FFprobe. |

**Lighting edits.** Run `npm run bake` after moving static meshes, changing the sun or editing source powers. It runs a fine ground-visibility pass and a directional radiance pass in sequence in an isolated browser. This can occupy the GPU for several minutes. Let it finish before launching another bake. Run `npm run build` afterward. Existing prepared data works as shipped. The app never runs this path tracer at startup.

**Scan preparation.** The nineteen original CC0 files are in [raw](raw), with their source URLs and checksums in the [manifest](tools/input-manifest.json). Run `npm run prepare:maps` to recompute the browser textures from these local files. This step is optional. A regular HTML build reads only the prepared data. The reference street photographs are separate studies and are linked in [the credits](CREDITS.md).

## How the scene works

- [Layout](src/layout.js) works in metres. A station increases along the street toward negative Z. The asphalt is 3.72 m wide, with a 300 mm drain on either side. The walkable interval is 56 m. The starting position leaves 8.28 m behind the walker. The ground under the car and camera is level.
- [Houses](src/houses.js), [gardens](src/greenery.js), [street hardware](src/utilities.js) and [drains](src/curbs.js) are generated with independent deterministic seeds. Surfaces are combined into spatial batches for culling. Physical roof tiles, shutters, pipes and raised hardware give parallax. Lit rooms use layered geometry and painted light screens.
- [Sky](src/sky.js) integrates a three-dimensional, self-shadowed density field into a graded HDR panorama. The same radiance drives the visible sky and roughness-filtered environment lighting. Distant clouds keep their position throughout the walk.
- [The baker](tools/bake-scene.js) traces the static scene with a triangle hierarchy. It samples local lights and traces cosine-weighted rays for up to two diffuse reflections. More distant transport is approximated. A compact directional field separates incoming sky from indirect light. [The runtime shader](src/lighting.js) interpolates these terms in space and applies the surface normal. A second short-range visibility map anchors tyres, masonry and pots.
- [Practical light sources](src/emitters.js) use local lists, distance falloff, cone profiles and a depth atlas for the seven larger lamps and two headlamps. [Air scattering](src/air.js) integrates the illuminated mist to the visible surface, with the shadow atlas limiting spill.
- [The road](src/road-surface.js) combines scanned material maps with cracks, utility repairs, wheel paths, wet regions and smooth water. A second camera renders the actual street reflected in the road plane each frame. A roughness-dependent filter stretches the warm highlights. The car paint and convex mirror have local reflection probes.
- [The camera](src/walker.js) stands at 1.625 m. Gait motion follows distance. [Optics](src/optics.js) uses a linear half-float frame buffer, depth-aware contact shading, luminance metering, adaptive exposure, bloom, lens distortion, grain and a filmic curve to sRGB. The displayed image is SDR. [Sound](src/sound.js) synthesizes wind, droplets, steps and engine idle locally after opt-in.

See the [production prompt](DIRECTOR-BRIEF.md), [source log](CREDITS.md) and [verification report](VALIDATION.md) for the reference decisions, tests and limitations.

