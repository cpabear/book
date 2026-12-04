# Logo Candidates

Thirty bear logo candidates for CPA Bear, meant to work across every CPA Bear page, not just the book. They were generated with OpenAI's GPT Image 2.6 Images API as PNG files with transparent backgrounds. Each prompt asks for the same subject, a bear and nothing else, in a different logo style. No existing logo or image from this repository was used as a reference, and every prompt rules out text, books, props, and backgrounds.

Open [contact-sheet.png](contact-sheet.png) to compare them at a glance. The checkerboard behind each mark shows the transparent background.

## How They Were Made

- **Endpoint:** `POST /v1/images/generations` with `output_format: "png"`, `background: "transparent"`, `quality: "low"`, and `size: "1024x1024"`.
- **Models:** GPT Image 2.6 comes in two variants, `gpt-image-2.6-flare` (built for fast iteration) and `gpt-image-2.6-sunburst` (built for detailed work). Odd-numbered candidates use Flare and even-numbered ones use Sunburst, so the set also compares the two.
- **Retries:** #1 was generated twice, because the first version's geometric overlay formed a six-pointed star.
- **File size:** the API's PNGs (about 28 MB in total) were compressed with pngquant at quality 85 to 99, which keeps the alpha channel and is visually lossless (7 MB in total). Regenerate a candidate at a higher `quality` before using it as the final logo.
- **Regenerating:** `OPENAI_API_KEY=... python3 generate.py OUTPUT_DIR [N,N,...]` regenerates all candidates or only the numbered ones. Results vary from run to run.

An earlier round asked for SVG output. In that mode the image model draws a reference image and a text model (`svg.model`) traces it into vector markup, and the traced files lost most of the detail, so that round was discarded.

Every prompt ends with the same constraints:

> The subject is a bear only: no books, no props, and no other objects. Logo mark only: no text, no letters, no numbers, no words, no initials, no watermark. Transparent background: no background color and no backdrop square, circle, or frame behind the mark. Centered with even padding, clean shapes that read well at small sizes.

## Candidates

| # | File | Model | Prompt |
|---:|---|---|---|
| 1 | [logo-01-flat-geometric.png](logo-01-flat-geometric.png) | flare | Flat geometric logo of a bear head facing forward, built from a large circle for the head, two small circles for the ears, and a rounded triangle for the muzzle, crisp edges. Deep navy and warm amber, solid fills, no outlines, no gradients, no star shapes or other symbols. |
| 2 | [logo-02-monoline.png](logo-02-monoline.png) | sunburst | Minimal monoline logo: one continuous line of even weight drawing a bear walking in profile, rounded line caps, charcoal gray stroke only, no fills. |
| 3 | [logo-03-negative-space-paw.png](logo-03-negative-space-paw.png) | flare | Negative space logo: a bold bear paw print in dark brown whose large palm pad contains a small walking bear silhouette cut out as negative space. |
| 4 | [logo-04-low-poly.png](logo-04-low-poly.png) | sunburst | Low-poly faceted logo of a bear head in three-quarter view, made of flat triangles in five shades of brown and honey gold, sharp geometric facets. |
| 5 | [logo-05-swiss-silhouette.png](logo-05-swiss-silhouette.png) | flare | Swiss minimalist logo: solid black silhouette of a bear standing on all fours in side profile, smooth simplified curves, perfectly balanced proportions. |
| 6 | [logo-06-friendly-mascot.png](logo-06-friendly-mascot.png) | sunburst | Friendly mascot logo: a smiling cartoon bear head with rounded ears and a light muzzle, flat cel-shaded style, warm brown and cream, clean dark brown outline. |
| 7 | [logo-07-paw-print.png](logo-07-paw-print.png) | flare | Simple bold logo of a single bear paw print with five toe pads and short curved claws, warm cinnamon brown, flat fill, symmetrical and iconic. |
| 8 | [logo-08-line-icon.png](logo-08-line-icon.png) | sunburst | Line icon logo: outline of a bear head drawn with rounded strokes of even weight in dark slate, with only the nose filled in honey yellow. No other fills. |
| 9 | [logo-09-origami.png](logo-09-origami.png) | flare | Origami logo: a folded paper bear head with angular facets and visible fold planes, cream, sand, and terracotta flat shading, crisp paper edges. |
| 10 | [logo-10-kamon-crest.png](logo-10-kamon-crest.png) | sunburst | Japanese kamon family crest style logo: a stylized bear curled up inside a perfect circle, strictly symmetrical, one vermilion color with clean negative-space cut lines. The circle is the outline of the mark itself; nothing behind it. |
| 11 | [logo-11-art-deco.png](logo-11-art-deco.png) | flare | Art deco logo: symmetrical geometric bear head made of stepped parallel lines and fan shapes, metallic gold and black, elegant 1920s style. |
| 12 | [logo-12-bauhaus.png](logo-12-bauhaus.png) | sunburst | Bauhaus style logo: a bear head composed of primary geometric shapes, a red circle face, blue quarter-circle ears, a yellow semicircle muzzle, and black dot eyes, flat and modernist. |
| 13 | [logo-13-retro-70s.png](logo-13-retro-70s.png) | flare | Retro 1970s logo: a rounded bear head silhouette filled with curved parallel stripes in burnt orange, mustard yellow, and chocolate brown, groovy and warm. |
| 14 | [logo-14-gradient-modern.png](logo-14-gradient-modern.png) | sunburst | Modern tech logo: a smooth rounded bear head silhouette with a vibrant violet-to-blue gradient and one soft highlight, glossy and clean, no container shape behind it. |
| 15 | [logo-15-linocut.png](logo-15-linocut.png) | flare | Linocut woodcut style logo: a bear standing tall on its hind legs, carved texture lines in the fur, one dark red ink color, bold and handmade. |
| 16 | [logo-16-constellation.png](logo-16-constellation.png) | sunburst | Constellation logo: small golden four-point stars joined by thin navy lines that clearly trace the outline of a walking bear in profile. |
| 17 | [logo-17-voxel.png](logo-17-voxel.png) | flare | Isometric voxel logo: a bear built from small 3D cubes, seen from an isometric angle, three shades of brown with simple flat lighting on the cube faces. |
| 18 | [logo-18-pixel-art.png](logo-18-pixel-art.png) | sunburst | Pixel art logo: a cute bear head drawn on a 16 by 16 grid of square pixels, limited palette of four browns and black, crisp square pixels. |
| 19 | [logo-19-sumi-e-brush.png](logo-19-sumi-e-brush.png) | flare | Ink brush sumi-e logo: a walking bear in profile painted with a few expressive black brush strokes, dry-brush edges, minimal and calm, clearly recognizable as a bear. |
| 20 | [logo-20-heraldic-shield.png](logo-20-heraldic-shield.png) | sunburst | Heraldic emblem logo: a shield-shaped crest with a rampant bear standing on its hind legs, navy and gold, symmetrical. The shield is the outline of the mark itself; nothing behind it. |
| 21 | [logo-21-mountain-ridge.png](logo-21-mountain-ridge.png) | flare | Flat landscape logo: the curved back of a walking bear silhouette forms a mountain ridge line, with a small rising sun behind the shoulder, two-tone pine green and pale gold. |
| 22 | [logo-22-polar-bear.png](logo-22-polar-bear.png) | sunburst | Geometric logo: a polar bear head in three-quarter view, white fur shaded with icy blue and slate gray so it stands out on any surface, flat and clean. |
| 23 | [logo-23-sleeping-bear.png](logo-23-sleeping-bear.png) | flare | Minimal logo: a bear curled up asleep in a compact rounded shape, nose tucked into its paws, soft charcoal and warm gray, calm and simple. |
| 24 | [logo-24-sports-mascot.png](logo-24-sports-mascot.png) | sunburst | Sports team mascot logo: a fierce grizzly bear head roaring, facing forward, bold thick black outlines, brown, tan, and crimson, dynamic and strong. |
| 25 | [logo-25-kawaii-cub.png](logo-25-kawaii-cub.png) | flare | Kawaii logo: a tiny chubby bear cub sitting and smiling, oversized head, rosy cheeks, pastel brown and pink, soft rounded shapes. |
| 26 | [logo-26-panda.png](logo-26-panda.png) | sunburst | Geometric logo: a panda head built from simple circles and ovals, black and white with one soft gray accent, symmetrical and friendly. |
| 27 | [logo-27-sticker-cub.png](logo-27-sticker-cub.png) | flare | Die-cut sticker style logo: a cheerful bear cub waving one paw, thick white sticker border with a thin gray outline around the whole figure, pastel colors. |
| 28 | [logo-28-translucent-layers.png](logo-28-translucent-layers.png) | sunburst | Layered logo: overlapping translucent flat circles and ellipses combine into a bear head, with color mixing where shapes overlap, warm coral, amber, and plum. |
| 29 | [logo-29-split-duotone.png](logo-29-split-duotone.png) | flare | Duotone logo: a bear head in profile facing right, its left half drawn as a black outline and its right half as a solid gold fill, split cleanly down the middle. |
| 30 | [logo-30-tangram.png](logo-30-tangram.png) | sunburst | Tangram logo: a standing bear assembled from the seven classic tangram pieces with thin gaps between them, each piece a different muted color. |

`manifest.json` records each request's full prompt, model, and token usage.
