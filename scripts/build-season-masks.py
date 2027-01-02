"""Optional developer-only generator for the transparent climate overlays.

Run from the repository root with Python, Pillow and NumPy. This creates
standalone WebP overlays; the original archipelago textures are never changed.
The live application only needs the six already generated WebP files.
"""
from io import BytesIO
from pathlib import Path
from PIL import Image, ImageFilter
import numpy as np


def export_layer(profile, effect, layer, quality):
    # Two-stage compression keeps shore details and predictable low data volume.
    raw = BytesIO()
    Image.fromarray(layer.clip(0, 255).astype("uint8"), "RGBA").save(
        raw, format="WEBP", quality=quality, method=6
    )
    raw.seek(0)
    image = Image.open(raw).convert("RGBA")
    width = 1280 if profile == "ethan" else 1200
    image.thumbnail((width, width), Image.Resampling.LANCZOS)
    a = np.asarray(image.getchannel("A")).astype(np.float32)
    image.putalpha(Image.fromarray(np.clip(np.round(a / 11) * 11, 0, 255).astype("uint8")))
    target = Path("public/seasonal") / f"{profile}-{effect}.webp"
    image.save(target, quality=67, alpha_quality=55, method=4)
    print(target, target.stat().st_size)


def generate(profile, path):
    src = Image.open(path).convert("RGB")
    r, g, b = np.asarray(src, dtype=np.float32).transpose(2, 0, 1)
    l = .2126 * r + .7152 * g + .0722 * b
    warm = np.maximum(r, g) - b
    land = np.clip((warm - 7) / 18, 0, 1)
    light = np.clip((l - 23) / 80, 0, 1)
    red_face = np.clip((r - g - 30) / 70, 0, 1) * np.clip((100 - l) / 70, 0, 1)
    rng = np.random.default_rng(20270102)
    coarse = Image.fromarray(
        np.uint8(rng.random((max(2, src.height // 36), max(2, src.width // 36))) * 255)
    )
    patches = np.asarray(
        coarse.resize(src.size, Image.Resampling.BICUBIC).filter(ImageFilter.GaussianBlur(4)),
        dtype=np.float32
    ) / 255
    # Cover visible land with snow while preserving blue ocean, signs, shadows,
    # relief and texture. Original luminance drives snow brightness.
    alpha = np.clip(land * light * (.77 + .20 * patches) * (1 - .32 * red_face), 0, .94)
    snow = np.clip(183 + .29 * l + 7 * (patches - .5), 182, 250)
    winter = np.stack((snow - 8, snow - 2, np.minimum(snow + 8, 255), 255 * alpha), axis=2)
    export_layer(profile, "winter", winter, 78)

    # Orange autumn foliage; the spring overlay reuses this mask with green hue.
    foliage = np.clip((g - b - 15) / 30, 0, 1) * np.clip((g - r + 12) / 25, 0, 1)
    fall_a = np.clip(foliage * np.clip((l - 17) / 65, 0, 1) * (.72 + .20 * patches), 0, .88)
    fall_r = np.clip(72 + 1.02 * l + 17 * (patches - .5), 50, 243)
    fall_g = np.clip(29 + .61 * l + 8 * (patches - .5), 30, 172)
    fall_b = np.clip(9 + .27 * l, 12, 78)
    fall = np.stack((fall_r, fall_g, fall_b, 255 * fall_a), axis=2)
    export_layer(profile, "foliage", fall, 76)


if __name__ == "__main__":
    Path("public/seasonal").mkdir(exist_ok=True)
    for profile, path in (
        ("ethan", "public/archipelago.webp"),
        ("ryan", "public/archipelago-ryan.webp"),
        ("jason", "public/archipelago-jason.webp"),
    ):
        generate(profile, path)
