# Ameagari · Source log

**Wakaba 2-chōme at 18:42** is an invented place and moment. The houses, car, utility network, garden layouts, signs, street hardware and weather effects are built in code. The street photographs were studied for composition and proportion. None is used as a background image, texture or sprite. All screenshot and video frames are from the locally running scene.

## Photographic studies

| Observation | Primary reference |
| --- | --- |
| A narrow, occupied lane with an uneven skyline, service drops, small setbacks and boundary walls | [Joe Mabel, Tokyo – Yanaka 141A](https://commons.wikimedia.org/wiki/File:Tokyo_-_Yanaka_141A.jpg) |
| The wet edge against timber, dark areas under deep eaves, reflections interrupted by surface changes | [Rainy Kyoto Alleyway Morning](https://commons.wikimedia.org/wiki/File:RainyKyotoAlleywayMorning.jpg) |
| Boundary height, weathering beneath coping and trees extending beyond a garden | [Quiet lane with earthen walls, Kanazawa](https://commons.wikimedia.org/wiki/File:Quiet_lane_with_earthen_walls,_Kanazawa,_March_2026.jpg) |
| Slat spacing, drainage details, projecting roofs and backlit entrance screens | [Streets of Gion, Kyoto](https://commons.wikimedia.org/wiki/File:Streets_of_Gion,_Kyoto_-_Gion7712.jpg) |
| Rising lobes, subsidiary towers and a darker cloud base | [Cumulonimbus Cloud in Japan](https://commons.wikimedia.org/wiki/File:Cumulonimbus_Cloud_in_Japan.jpg) |

The [photograph log](tools/visual-references.json) records the size and digest of the five images viewed. The original Yanaka JPEG reports 20 mm focal length and 30 mm in 35 mm equivalent terms. The Street preset uses that long-edge angle. The Kyoto study records a 27 mm equivalent and a very low camera. The Kanazawa photograph records 120 mm equivalent and compresses the garden silhouettes. It informed the materials and planting only. Matching an angle does not establish the physical dimensions of a photographed lane.

The palette, occupation of individual rooms, fog density, water distribution and cloud placement are artistic choices. The reference locations have different architecture and lighting. No field survey, bracketed site capture, drone footage, calibrated lens chart or measured local reflectance data was available.

## Dimensions and physical detail

- For the roof seams the starting module was the 265 × 235 mm effective cover of a Japanese 53A tile. Each run rounds to a whole row and fits the available width. See [Inoue Kawara](https://inouekawara.com/products/167/) and the [Aichi roofing manual, p. 28](https://kawara.gr.jp/pdf/s_manual.pdf#page=28).
- The openwork masonry takes its scale from [Kubota Cement’s 390 × 190 mm blocks](https://www.kubota-c.com/exterior/2139/). Joints and end cuts vary by lot.
- [Kansai Transmission and Distribution](https://www.kansai-td.co.jp/corporate/learning-with-okurin/about-power-distribution.html) informed the relationship between transformers, distribution lines and household drops. The circuits are visual models.
- The projecting pine boughs and bamboo support draw on [JAANUS, monkaburi](https://www.aisf.or.jp/~jaanus/deta/m/monkaburi.htm).
- [Suzuki’s Alto Lapin record](https://www.suzuki.co.jp/suzuki_digital_library/1_auto/altolapin.html) gives a reference footprint of 3,395 × 1,475 mm. Our fictional car measures 3,447 mm across the trim in length and 1,490 mm across the body. The width excludes mirrors. There is no imported vehicle model.

## Included lighting and surface data

The following sources are [Poly Haven CC0 assets](https://polyhaven.com/license). The [input manifest](tools/input-manifest.json) lists the 19 originals included in [raw](raw) with URLs, byte lengths and SHA-256 digests. The 2K RGBE panorama is also included as `public/dusk.hdr`. Seven sets of surface scans have been prepared as local WebP maps. The app has no asset server dependency.

| Source | Creators | Treatment |
| --- | --- | --- |
| [Belfast Sunset (Pure Sky)](https://polyhaven.com/a/belfast_sunset_puresky) | Dimitrios Savva, Greg Zaal, Jarod Guest | HDR sky detail and light distribution, recoloured with a separately ray-marched summer cloud |
| [Asphalt 04](https://polyhaven.com/a/asphalt_04) | Sergej Majboroda, Jenelle van Heerden | Main 2K road colour, OpenGL normal, occlusion, roughness and height |
| [Asphalt 02](https://polyhaven.com/a/asphalt_02) | Rob Tuytel | Patched road colour and normals |
| [Japanese Cedar Bark](https://polyhaven.com/a/japanese_cedar_bark) | Charlotte Baglioni | Trunk and branch relief |
| [Wood Planks Grey](https://polyhaven.com/a/wood_planks_grey) | Rob Tuytel | Timber, gates and siding |
| [Concrete Wall 004](https://polyhaven.com/a/concrete_wall_004) | Charlotte Baglioni, Dario Barresi | Walls, poles, drain covers and foundation material |
| [Plastered Wall 05](https://polyhaven.com/a/plastered_wall_05) | Charlotte Baglioni | House render and glaze relief |
| [Metal Plate 02](https://polyhaven.com/a/metal_plate_02) | Rob Tuytel | Grilles and worn hardware |

The leaf atlases, stains, cracks, water masks, address markings, frosted glass, illuminated rooms and inspection cover motif use original code. Japanese lettering uses locally available system fonts. The audio is procedural environmental sound made with Web Audio. No music, external recordings or voice tracks are used.

## Rendering and tooling

- [Three.js](https://github.com/mrdoob/three.js) 0.188.0, [MIT license](licenses/Three-MIT.txt). The browser file includes the license. [PMREMGenerator](https://threejs.org/docs/pages/PMREMGenerator.html) filters the HDR environment. [Reflector](https://threejs.org/docs/pages/Reflector.html) and its [implementation](https://github.com/mrdoob/three.js/blob/dev/examples/jsm/objects/Reflector.js) supply the mirrored camera and oblique clip plane.
- [three-mesh-bvh](https://github.com/gkjohnson/three-mesh-bvh) 0.10.1, [MIT license](licenses/Three-Mesh-BVH-MIT.txt), supplies acceleration structures and GLSL intersection routines to the lighting tool. The volume integrator, emitter importance sampling, material approximation, directional encoding and runtime lighting model are project code.
- [esbuild](https://esbuild.github.io/) builds the single HTML file. [Sharp](https://sharp.pixelplumbing.com/) prepares the scans and evaluates pixels. [Playwright](https://playwright.dev/) runs an isolated local browser. [FFmpeg](https://ffmpeg.org/) encodes the optional walkthrough. Dependency versions are locked in [package-lock.json](package-lock.json).

