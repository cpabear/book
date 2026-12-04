"""Generate 30 logo candidates with GPT Image 2.6 (PNG output, transparent background, low quality)."""
import base64, json, os, re, sys, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor

OUT = sys.argv[1]
KEY = os.environ["OPENAI_API_KEY"]

COMMON = (
    " The subject is a bear only: no books, no props, and no other objects."
    " Logo mark only: no text, no letters, no numbers, no words, no initials, no watermark."
    " Transparent background: no background color and no backdrop square, circle, or frame behind the mark."
    " Centered with even padding, clean shapes that read well at small sizes."
)

LOGOS = [
    ("flat-geometric", "Flat geometric logo of a bear head facing forward, built from a large circle for the head, two small circles for the ears, and a rounded triangle for the muzzle, crisp edges. Deep navy and warm amber, solid fills, no outlines, no gradients, no star shapes or other symbols."),
    ("monoline", "Minimal monoline logo: one continuous line of even weight drawing a bear walking in profile, rounded line caps, charcoal gray stroke only, no fills."),
    ("negative-space-paw", "Negative space logo: a bold bear paw print in dark brown whose large palm pad contains a small walking bear silhouette cut out as negative space."),
    ("low-poly", "Low-poly faceted logo of a bear head in three-quarter view, made of flat triangles in five shades of brown and honey gold, sharp geometric facets."),
    ("swiss-silhouette", "Swiss minimalist logo: solid black silhouette of a bear standing on all fours in side profile, smooth simplified curves, perfectly balanced proportions."),
    ("friendly-mascot", "Friendly mascot logo: a smiling cartoon bear head with rounded ears and a light muzzle, flat cel-shaded style, warm brown and cream, clean dark brown outline."),
    ("paw-print", "Simple bold logo of a single bear paw print with five toe pads and short curved claws, warm cinnamon brown, flat fill, symmetrical and iconic."),
    ("line-icon", "Line icon logo: outline of a bear head drawn with rounded strokes of even weight in dark slate, with only the nose filled in honey yellow. No other fills."),
    ("origami", "Origami logo: a folded paper bear head with angular facets and visible fold planes, cream, sand, and terracotta flat shading, crisp paper edges."),
    ("kamon-crest", "Japanese kamon family crest style logo: a stylized bear curled up inside a perfect circle, strictly symmetrical, one vermilion color with clean negative-space cut lines. The circle is the outline of the mark itself; nothing behind it."),
    ("art-deco", "Art deco logo: symmetrical geometric bear head made of stepped parallel lines and fan shapes, metallic gold and black, elegant 1920s style."),
    ("bauhaus", "Bauhaus style logo: a bear head composed of primary geometric shapes, a red circle face, blue quarter-circle ears, a yellow semicircle muzzle, and black dot eyes, flat and modernist."),
    ("retro-70s", "Retro 1970s logo: a rounded bear head silhouette filled with curved parallel stripes in burnt orange, mustard yellow, and chocolate brown, groovy and warm."),
    ("gradient-modern", "Modern tech logo: a smooth rounded bear head silhouette with a vibrant violet-to-blue gradient and one soft highlight, glossy and clean, no container shape behind it."),
    ("linocut", "Linocut woodcut style logo: a bear standing tall on its hind legs, carved texture lines in the fur, one dark red ink color, bold and handmade."),
    ("constellation", "Constellation logo: small golden four-point stars joined by thin navy lines that clearly trace the outline of a walking bear in profile."),
    ("voxel", "Isometric voxel logo: a bear built from small 3D cubes, seen from an isometric angle, three shades of brown with simple flat lighting on the cube faces."),
    ("pixel-art", "Pixel art logo: a cute bear head drawn on a 16 by 16 grid of square pixels, limited palette of four browns and black, crisp square pixels."),
    ("sumi-e-brush", "Ink brush sumi-e logo: a walking bear in profile painted with a few expressive black brush strokes, dry-brush edges, minimal and calm, clearly recognizable as a bear."),
    ("heraldic-shield", "Heraldic emblem logo: a shield-shaped crest with a rampant bear standing on its hind legs, navy and gold, symmetrical. The shield is the outline of the mark itself; nothing behind it."),
    ("mountain-ridge", "Flat landscape logo: the curved back of a walking bear silhouette forms a mountain ridge line, with a small rising sun behind the shoulder, two-tone pine green and pale gold."),
    ("polar-bear", "Geometric logo: a polar bear head in three-quarter view, white fur shaded with icy blue and slate gray so it stands out on any surface, flat and clean."),
    ("sleeping-bear", "Minimal logo: a bear curled up asleep in a compact rounded shape, nose tucked into its paws, soft charcoal and warm gray, calm and simple."),
    ("sports-mascot", "Sports team mascot logo: a fierce grizzly bear head roaring, facing forward, bold thick black outlines, brown, tan, and crimson, dynamic and strong."),
    ("kawaii-cub", "Kawaii logo: a tiny chubby bear cub sitting and smiling, oversized head, rosy cheeks, pastel brown and pink, soft rounded shapes."),
    ("panda", "Geometric logo: a panda head built from simple circles and ovals, black and white with one soft gray accent, symmetrical and friendly."),
    ("sticker-cub", "Die-cut sticker style logo: a cheerful bear cub waving one paw, thick white sticker border with a thin gray outline around the whole figure, pastel colors."),
    ("translucent-layers", "Layered logo: overlapping translucent flat circles and ellipses combine into a bear head, with color mixing where shapes overlap, warm coral, amber, and plum."),
    ("split-duotone", "Duotone logo: a bear head in profile facing right, its left half drawn as a black outline and its right half as a solid gold fill, split cleanly down the middle."),
    ("tangram", "Tangram logo: a standing bear assembled from the seven classic tangram pieces with thin gaps between them, each piece a different muted color."),
]

def call(i, slug, prompt):
    model = "gpt-image-2.6-flare" if i % 2 == 1 else "gpt-image-2.6-sunburst"
    body = {
        "model": model,
        "prompt": prompt + COMMON,
        "output_format": "png",
        "quality": "low",
        "size": "1024x1024",
        "background": "transparent",
        "n": 1,
    }
    name = f"logo-{i:02d}-{slug}"
    for attempt in range(5):
        try:
            req = urllib.request.Request(
                "https://api.openai.com/v1/images/generations",
                data=json.dumps(body).encode(),
                headers={"Authorization": f"Bearer {KEY}", "Content-Type": "application/json"},
            )
            with urllib.request.urlopen(req, timeout=420) as r:
                d = json.load(r)
            png = base64.b64decode(d["data"][0]["b64_json"])
            open(os.path.join(OUT, name + ".png"), "wb").write(png)
            meta = {k: v for k, v in d.items() if k != "data"}
            print(f"OK {name} {model} {len(png)}B", flush=True)
            return {"file": name + ".png", "model": model, "prompt": prompt + COMMON, "response": meta}
        except urllib.error.HTTPError as e:
            msg = e.read().decode()[:300]
            print(f"HTTP {e.code} {name} attempt {attempt+1}: {msg}", flush=True)
            if e.code < 500 and e.code != 429:
                return {"file": None, "name": name, "error": msg}
        except Exception as e:
            print(f"ERR {name} attempt {attempt+1}: {e}", flush=True)
        time.sleep(5 * (attempt + 1))
    return {"file": None, "name": name, "error": "retries exhausted"}

only = set(int(x) for x in sys.argv[2].split(",")) if len(sys.argv) > 2 else None
jobs = [(i, s, p) for i, (s, p) in enumerate(LOGOS, 1) if not only or i in only]
with ThreadPoolExecutor(max_workers=6) as ex:
    results = list(ex.map(lambda a: call(*a), jobs))
mf = os.path.join(OUT, "manifest.json")
old = json.load(open(mf)) if os.path.exists(mf) else []
byname = {r.get("file") or r.get("name"): r for r in old}
for r in results:
    byname[r.get("file") or r.get("name")] = r
json.dump(sorted(byname.values(), key=lambda r: r.get("file") or r.get("name")), open(mf, "w"), indent=2)
print("DONE", sum(1 for r in results if r.get("file")), "of", len(results))
