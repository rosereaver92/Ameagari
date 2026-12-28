# Ameagari · Verification and visual review

[Walk the lane](dist/Ameagari.html)  ·  [Drag the lighting comparisons](dist/Light-study.html)  ·  [Inspect the original 4K views](dist/Stills)  ·  [Read the source log](CREDITS.md)

The tested build is a local, self-contained Three.js walk through an imagined Japanese neighbourhood. The renderer keeps floating-point light values up to the display transform. The colour output is sRGB. The static lighting bake and moving reflection camera serve different purposes. The first estimates diffuse light transport. The second redraws the street from the mirrored eye on every frame.

## How to challenge the result

1. Look down near the opening and strafe. A reflection of the lamp on the right should move through the puddle while the lamp itself is above the frame. Look for broken edges over the aggregate.
2. Open **C** and disable automatic exposure and grain. Compare the dark underside of a balcony with **Indirect bounce light** on and off. Toggle **Wet asphalt** and look next to the iron cover. [The light study](dist/Light-study.html) uses a separate pair of matched images for each of six effects.
3. Try **30 mm · Street** and **50 mm · Detail**. Your position stays fixed. Turn around to face the cooler sky, look up and return to the entrance. The exposure should settle gradually.
4. Move at the parked vehicle. Its bumper and mirrors should block passage, with room on the left. Press **Space** for the guided route, then once again at the far end for the return.

## Browser trials

I used a separate headless Chrome 159.0.8154.113 session on Windows with an AMD Radeon RX 9070 XT through Direct3D 11. The standalone HTML opened from disk while the page was offline. The development preview ran on the loopback interface. No external HTTP requests, shader errors or console warnings appeared in the final walkthroughs.

| Trial | Observed result | Primary evidence |
| --- | --- | --- |
| Normal file, 1920 × 1080 | 20 checks. Ready in 6.34 s during this run. The guided pass reached its end in 35.995 s. | [Acceptance report](qa/accept/report.json) |
| Complete forward pass | 4,315 browser frame intervals, 119.89 Hz mean, 8.3 ms median, 8.5 ms at p95 and 8.5 ms at p99. 0 intervals longer than 50 ms. | [Frame timestamps](qa/accept/raf-times.json) |
| Offline inspection | 23 checks including real input events, camera angles, PNG export, the vehicle bypass, both route ends, HDR and matched effects. | [Standalone](qa/offline/report.json) |
| Source build | 23 checks via a temporary local server. | [Loopback](qa/live/report.json) |
| Touch | 12 checks at 412 × 876 including movement, look, camera settings and the guided walk. | [Emulated phone](qa/mobile/report.json) |
| Light study | Six dividers and twelve full-size views at both 1440 × 900 and 390 × 844. | [Study checks](qa/comparison/report.json) |
| Local code and data | 28 Node tests passed with no skips. | [Test log](qa/tests.txt) |

The full-trip figure is the observed cadence of requestAnimationFrame during playback. It depends on the driver, monitor scheduling, renderer and browser. The normal run started with reduced motion enabled, verified that preference, then enabled gait and grain before the timed walk. No internal inspection object was present in that test.

### A second browser engine

I ran the same HTML in a clean, headless Firefox 162 profile through a loopback page. It completed the route at 1152 × 648 with WebGL 2 and floating-point targets. The [Firefox record](qa/firefox/report.json) includes the final pose and three captures. This test advanced the simulation in discrete steps. The continuous 1080p run was in Chrome.

The [initial comparison](qa/process/initial-match.json) failed its brightness threshold at the midpoint. The [Firefox image](qa/process/initial-1.jpg) had a steady camera. The [Chrome image](qa/process/initial-chrome-1.jpg) had gait motion and grain. A new Firefox profile reported reduced motion. I matched the preference in the Chrome test, recorded the exact eye positions and rotations, and checked their agreement before comparing pixels again. The app still respects the preference of each visitor.

The [matched comparison](qa/firefox/match.json) used the same high quality setting and camera path in both engines. Mean absolute differences in 8-bit brightness were 0.75 at departure, 0.77 at the [car approach in Firefox](qa/firefox/1.jpg) and [Chrome](qa/firefox/chrome-1.jpg), and 0.60 at the far end. Up to 0.28% of pixels differed by more than ten levels. The comparison includes the browsers’ JPEG encoders. It measures rendering consistency for these three frames.

### Cost of finished frames

A second, instrumented check used 144 sample positions at each setting. Each sample advances the same walk by a quarter of a second, draws one frame and reads a single pixel to force completion. Waiting for the GPU and reading back a pixel adds overhead. This measures completion latency. The normal file omits this synchronous pixel read. A WebGL disjoint timer query also recorded GPU execution time for each draw. The GPU column excludes browser presentation and the subsequent readback. [Raw measurements](qa/performance.json)

| Preset | Actual render size | Median completion | 95th percentile | Median GPU time |
| --- | --- | ---: | ---: | ---: |
| eco | 1087 × 611 | 5.3 ms | 12.6 ms | 1.10 ms |
| high | 1920 × 1080 | 6.5 ms | 18.6 ms | 2.31 ms |
| high | 2560 × 1440 | 8 ms | 24.7 ms | 3.40 ms |
| ultra | 3840 × 2160 | 17.8 ms | 29.7 ms | 13.87 ms |

## Lighting, exposure and reflection evidence

The final [radiance pass](qa/bake.json) and [ground pass](qa/contacts.json) used the same geometry. The scene contained 1,343,082 triangles. The filtered ray-tracing model included 1,016,005 of them. It omits or simplifies small, transparent and cutout surfaces. The bake used 524,288 spatial probes at 37.5 cm spacing, each with 2,048 directions. That is 1,073,741,824 primary rays, with shadow and diffuse rays added when needed. The integrator follows up to two diffuse reflections. It estimates more distant transport. A separate 96-sample contact pass has a 2.34 cm grid.

The opening frame reached **13.37** in a linear channel before display mapping. Across twelve fixed diagnostic views and eight [4K captures](qa/stills.json) there were zero negative or non-finite HDR samples. The twelve diagnostic images had at most **0.0441%** of pixels with all three 8-bit channels at or above 250, and at most **0.0000%** with all three at or below 5. With even one channel at or above 254 the largest fraction was 0.2387%. Individual bulbs and specular glints can still reach display white. These thresholds do not certify visual realism.

In the sky-to-gate test, exposure started at 1.229, moved to 1.249 after 16 ms and reached 1.896 after another 1.8 s with a target of 1.922. The values are linear multipliers.

For an independent geometric check, I reflected the centre of a lamp below the road plane and projected that virtual point through the ordinary camera. I measured the actual warm glint in the linear framebuffer using the difference between the reflected and unreflected frames. Over a 40 cm side step the predicted horizontal travel was **44.97 px** and the measured travel was **44.33 px**. The largest centre error at seven eye positions was **2.30 px** at 1080p. The lamp stayed outside the primary frame. Surface slopes and the shape of the shade affect the centroid. [Reflection measurements](qa/reflection.json)

I sampled the road shader at 28 positions, 2 m apart, with the camera pointing straight down. I disabled fog and ground shading and read back water coverage and roughness from the linear render target. Across 504,789 pavement samples the median roughness with the rain effect disabled was **0.761**. With rain enabled the medians were **0.061** in puddles, **0.291** on wet aggregate and **0.718** on drying patches. The three groups exclude transition pixels. These are dimensionless shader values. The opening view and the close-up show how they affect the reflected image. [Measured distributions and counts](qa/roughness.json) can be reproduced with `npm run check:road`.

Each pair below has identical camera position, time and exposure. A changed pixel differs in weighted 8-bit brightness by at least 3. These percentages measure the visible contribution of an effect in one composition. The numbers depend on the composition and change threshold. [Values and image digests](qa/differences.json)

| Effect | Pixels changed | Mean absolute brightness change out of 255 | Exposure |
| --- | ---: | ---: | ---: |
| Rain | 11.33% | 2.12 | 1.641 |
| Reflections | 8.71% | 2.35 | 1.641 |
| Bounce | 8.27% | 1.33 | 1.641 |
| Misted air | 18.93% | 2.43 | 1.641 |
| Lamps | 92.34% | 18.37 | 1.798 |
| Grounding | 6.31% | 1.03 | 1.356 |

## Scene dimensions and access

- The camera eye is 1.625 m high at rest. The 56 m navigable span sits on 3.72 m of asphalt flanked by two 300 mm channels. Their 96 m modelled lengths include the bends beyond the stops. The mesh has 272 covers and 48 grilles.
- There are 22 primary houses and six secondary houses around the turns. Projected clearances on the main rows are at least 105 mm between roof envelopes and approximately 1.14 m between shells. Additional small fittings are checked separately or by visual review. There are 17 large trees and 59 potted plantings.
- [Street geometry](qa/utilities.json) measured a 3.447 m vehicle including trim, 1.490 m across the body. All four tyres meet the surface. Both wheels of each of the three bicycles meet grade. The lowest wire vertex measured 4.488 m above grade. This is a visual model with no engineering or regulatory implications.
- [Sight lines](qa/clearance.json) to both headlamp sources were clear at 37 approach positions. All 14 utility shafts cleared the triangulated architecture at heights from 0.37 to 8.75 m, using a conservative 166 mm shaft radius. This test does not cover every clamp, buried base or plant.
- The default wide camera spans about 97.66° horizontally on a 16:9 screen, before distortion. A 30 mm equivalent reported in the Yanaka image guided the [street lens](qa/process/lens-30.jpg). The [50 mm detail lens](qa/process/lens-50.jpg) inspects the same position. The simulation uses a 36 mm long sensor edge.

## What changed after looking at the frames

The left side in each pair is an earlier browser capture. The right side is the delivered scene. These are development comparisons with several changes between builds. Use the [matched study](dist/Light-study.html) to isolate an individual render effect.

**At the turn.** Overhead cables used to stop in open sky. I added physical supports and cross-street connections. A footprint check also exposed overlapping eaves and house shells on bends. I adjusted individual setbacks, frontage widths and rotations, then checked adjacent envelopes again.

![Earlier and final views of the southern turn](qa/process/turn.jpg)

**The headlight footprint.** Two circular pools looked like floodlights. The low-beam profile now spreads horizontally and falls off toward its horizon. The nearby road retains its own specular texture.

![Earlier circular pools and revised low beams](qa/process/beams.jpg)

**The drain joint.** A second visual review caught a thin bright blue line. The garden slab was 4 mm higher than the lip of the U-channel and lacked a side face. The first regression run lost 2,240 out of 2,240 oblique rays and 620 out of 3,840 vertical rays. Adding a slab face and bedding under the two seams closed all 6,080 test rays. The dark gap seen now is the recessed concrete edge. Pot and watering-can contact rings also meet the apron height.

![The original drain leak and the closed joint](qa/process/joint.jpg)

**Glass and rooms.** I adjusted the local environment response on the car glass to let the reflected street survive alpha blending. The window behind the bicycle gained a diffuse plant silhouette, a warmer falloff and less light output.

![The windshield before and after reflection adjustment](qa/process/windscreen.jpg)
![The paper screen before and after room detail](qa/process/screen.jpg)

## Failures and recoveries

- An early large GPU job lost its WebGL context. I split each probe across 128 fragments and read back short strips, then ran the two passes serially. Only completed, checked lighting data entered the final file.
- A multisampled edge could produce a negative colour when an interpolated vertex tint was extrapolated outside a very thin triangle. Centroid interpolation and bounded surface colours eliminated those samples in the test views.
- A quick keyboard tap could arrive entirely between movement ticks, leaving Auto walk active. The keydown handler now takes control immediately. The normal-file return test passed.
- The original map test assumed every texture was square. Inspection of both cedar files showed matching 1024 × 2048 scans. The test now verifies their actual shape. A clean conversion from the nineteen supplied originals reproduced the seventeen prepared HDR and WebP files byte for byte.

## Film and reproducibility

[Capture data](qa/movie/report.json) and [FFmpeg decode check](qa/movie/decode.json) describe the separate **Ameagari.mp4**. The film is a continuous 38.25 s rendering of the guided walk, with one second before motion and a brief hold at the end. The browser drew 2,295 frames at 2560 × 1440 with deterministic 1/60 s steps. FFmpeg downsampled to 1920 × 1080 at 60 fps with H.264 and 48 kHz stereo AAC. The same Web Audio code scheduled 65 steps, droplets, air and engine sound. The completed file decoded in full, with a sample peak of -7.06 dBFS. Capture speed is independent of interactive performance.

To check an unmodified extraction with Node.js, run `node tools/audit.mjs`. For an editable build, run `npm ci`, then `npm test` and `npm run build`. See the [README](README.md) for the browser tests and optional regeneration steps. Each offline report records the HTML digest, so changing the app requires fresh captures to reproduce the cross-check.

## Limits of this review

The location and 18:42 moment are fictional. The sky and static lighting represent a single instant. The three-dimensional cloud is integrated into a distant HDR sky at startup. The street reflection, exposure, small wind and water effects, optics and mist respond at runtime. The car is stationary. Rooms suggest depth with layered meshes and lit screens. The pavement uses a single reflection plane with normal variation. Leaves use cutout sprays that can look flat from the side. These choices are most visible during close inspection.

Phone interaction was emulated on a desktop GPU. This pass cannot establish phone memory usage or thermal performance. Safari, physical mobile devices and a calibrated HDR display were not tested. No site survey, human blind comparison or independent photographic certification was performed.
