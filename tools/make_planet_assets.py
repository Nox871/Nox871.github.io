"""Builds the web assets from the author's original artwork in design-source/.

Usage: python tools/make_planet_assets.py design-source public/assets/img
Needs numpy and Pillow.

For each planet it writes planet-<theme>.webp: the disc cropped to its edge, with the
lighting that is painted in the picture evened out. The page spins that picture and puts a
fixed light on top, so the shadow does not turn with the planet.
It also writes cloud.webp and cloud-night.webp from the cloud picture.
"""

import sys

import numpy as np
from PIL import Image, ImageFilter

SRC, OUT = sys.argv[1], sys.argv[2]
SIZE = 1800


def disc_bounds(alpha):
    ys, xs = np.where(alpha > 128)
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    return (x0 + x1) / 2, (y0 + y1) / 2, min(x1 - x0, y1 - y0) / 2


def blur(array, radius):
    channels = [
        np.asarray(Image.fromarray(np.clip(array[..., i], 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(radius)), dtype=np.float32)
        for i in range(array.shape[-1])
    ]
    return np.stack(channels, axis=-1)


def flat_disc(image):
    alpha = np.asarray(image.getchannel("A"))
    cx, cy, radius = disc_bounds(alpha)
    box = (round(cx - radius), round(cy - radius), round(cx + radius), round(cy + radius))
    disc = image.crop(box).resize((SIZE, SIZE), Image.LANCZOS)

    rgb = np.asarray(disc.convert("RGB"), dtype=np.float32)
    mask = np.asarray(disc.getchannel("A"), dtype=np.float32) / 255.0

    # Average color of the surroundings, ignoring the transparent corners.
    weight = blur(mask[..., None].copy().astype(np.float32).repeat(3, axis=2) * 255, SIZE * 0.2) / 255.0 + 1e-3
    low = blur(rgb * mask[..., None], SIZE * 0.2) / weight
    luma = np.array([0.299, 0.587, 0.114], dtype=np.float32)
    low_luma = low @ luma
    inside = mask > 0.5
    ratio = np.clip(low_luma[inside].mean() / (low_luma + 1.0), 0.6, 1.7) ** 0.55
    flat = np.clip(rgb * ratio[..., None], 0, 255)

    # Evening out the light also washes out the colors, so give some of them back.
    gray = (flat @ luma)[..., None]
    flat = np.clip(gray + (flat - gray) * 1.3, 0, 255)

    rgba = np.dstack([flat, mask * 255]).astype(np.uint8)
    return Image.fromarray(rgba, "RGBA")


for theme in ("light", "dark"):
    original = Image.open(f"{SRC}/planet-{theme}.webp").convert("RGBA")
    flat_disc(original).save(f"{OUT}/planet-{theme}.webp", "WEBP", quality=88, method=6)
    print(theme, "done")

cloud = Image.open(f"{SRC}/cloud.png").convert("RGBA")
cloud.save(f"{OUT}/cloud.webp", "WEBP", quality=90, method=6)
print("cloud", cloud.size)

# The night version is baked in, so the browser does not need a CSS filter to tint it.
night = np.asarray(cloud, dtype=np.float32).copy()
tint = np.array([0.30, 0.42, 0.70], dtype=np.float32)
night[..., :3] = night[..., :3] * tint + np.array([6.0, 12.0, 30.0], dtype=np.float32)
Image.fromarray(np.clip(night, 0, 255).astype(np.uint8), "RGBA").save(
    f"{OUT}/cloud-night.webp", "WEBP", quality=90, method=6
)
print("cloud-night done")
