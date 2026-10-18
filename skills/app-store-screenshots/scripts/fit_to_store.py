#!/usr/bin/env python3
"""Fit AI-generated store screenshots to exact upload sizes, and swap in the real UI.

    python fit_to_store.py generated/01-value.png generated/02-scan.png --out out
    python fit_to_store.py generated/01-value.png --screen raw/01-home.png --out out
    python fit_to_store.py generated/play-01.png --sizes 1080x1920 --out out

Fit: each image is scaled to cover the target size and the overflow is cropped
evenly. A 9:16 or 2:3 image loses its side edges, so the prompt keeps text, the
phone, badges and faces inside the center column.

--screen: the generated image shows the phone screen as solid #00FF00 green
(or #FF00FF with --key magenta). After scaling, that area is replaced with the
real capture, so the UI is sharp and pixel-true. Give one --screen per image, in
the same order; use "-" for an image without a phone.

Output: <out>/<W>x<H>/<name>.png, RGB, no alpha, exact pixel size, and
<out>/overview-<W>x<H>.png: all screens of the first size in a row at thumbnail
width, roughly how a shopper sees them in search results.
Needs Pillow: pip install pillow
"""

import argparse
import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

DEFAULT_SIZES = ["1320x2868", "1206x2622"]
THUMB_WIDTH = 300
KEYS = {
    # channel tests that select the key color and nothing a normal design uses
    "green": (lambda v: 255 if v < 120 else 0, lambda v: 255 if v > 150 else 0, lambda v: 255 if v < 120 else 0),
    "magenta": (lambda v: 255 if v > 150 else 0, lambda v: 255 if v < 120 else 0, lambda v: 255 if v > 150 else 0),
}


def parse_size(text):
    try:
        w, h = text.lower().split("x")
        return int(w), int(h)
    except ValueError:
        sys.exit(f"fit: bad size {text!r}, expected WxH")


def flatten(img):
    """RGB on white. Converting RGBA straight to RGB would turn transparency black."""
    if img.mode in ("RGBA", "LA", "P"):
        img = img.convert("RGBA")
        bg = Image.new("RGBA", img.size, (255, 255, 255, 255))
        bg.alpha_composite(img)
        return bg.convert("RGB")
    return img.convert("RGB")


def cover(img, w, h):
    scale = max(w / img.width, h / img.height)
    resized = img.resize((round(img.width * scale), round(img.height * scale)), Image.LANCZOS)
    left = (resized.width - w) // 2
    top = (resized.height - h) // 2
    return resized.crop((left, top, left + w, top + h)), scale


def key_mask(img, key):
    tests = KEYS[key]
    r, g, b = (band.point(test) for band, test in zip(img.split(), tests))
    mask = ImageChops.multiply(ImageChops.multiply(r, g), b)
    # Grow 2px so the anti-aliased colored rim is covered, then soften 1px for a smooth edge.
    return mask.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1))


def swap_screen(img, capture, key, name):
    mask = key_mask(img, key)
    box = mask.getbbox()
    covered = sum(mask.histogram()[128:])
    if not box or covered < 0.005 * img.width * img.height:
        sys.exit(f"fit: {name}: no {key} screen found. Regenerate with the phone screen in solid "
                 f"{'#00FF00' if key == 'green' else '#FF00FF'}, phone straight-on, no reflections.")
    bw, bh = box[2] - box[0], box[3] - box[1]
    cap = flatten(capture)
    runs_off_bottom = box[3] >= img.height - 2
    # A phone cut by the bottom edge shows only the top of its screen: match width, keep the top.
    scale = bw / cap.width if runs_off_bottom else max(bw / cap.width, bh / cap.height)
    cap = cap.resize((max(bw, round(cap.width * scale)), max(bh, round(cap.height * scale))), Image.LANCZOS)
    left = (cap.width - bw) // 2
    cap = cap.crop((left, 0, left + bw, bh))
    if not runs_off_bottom:
        drift = abs((bw / bh) / (capture.width / capture.height) - 1)
        if drift > 0.08:
            print(f"  ! {name}: screen area is {bw}x{bh} but the capture is "
                  f"{capture.width}x{capture.height}; part of the capture is cropped")
    img.paste(cap, box[:2], mask.crop(box))


def overview(paths, w, h, out_dir):
    gap, pad = 24, 48
    th = round(THUMB_WIDTH * h / w)
    sheet = Image.new("RGB", (pad * 2 + len(paths) * THUMB_WIDTH + (len(paths) - 1) * gap, pad * 2 + th), "#F2F2F7")
    corners = Image.new("L", (THUMB_WIDTH, th), 0)
    ImageDraw.Draw(corners).rounded_rectangle((0, 0, THUMB_WIDTH - 1, th - 1), 22, fill=255)
    for i, p in enumerate(paths):
        thumb = Image.open(p).resize((THUMB_WIDTH, th), Image.LANCZOS)
        sheet.paste(thumb, (pad + i * (THUMB_WIDTH + gap), pad), corners)
    dest = Path(out_dir) / f"overview-{w}x{h}.png"
    sheet.save(dest, optimize=True)
    print(f"overview\n  {dest}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("images", nargs="+", help="generated screenshots, in upload order")
    ap.add_argument("--out", default="out")
    ap.add_argument("--sizes", nargs="+", default=DEFAULT_SIZES, help="WxH (default: App Store iPhone)")
    ap.add_argument("--screen", action="append", default=[], help="real capture for the key-colored screen")
    ap.add_argument("--key", choices=sorted(KEYS), default="green")
    args = ap.parse_args()

    if args.screen and len(args.screen) != len(args.images):
        sys.exit("fit: give one --screen per image, in order (use - to skip one)")

    first = parse_size(args.sizes[0])
    written = []
    for i, path in enumerate(args.images):
        name = Path(path).stem
        src = flatten(Image.open(path))
        print(f"{path} ({src.width}x{src.height})")
        for size in args.sizes:
            w, h = parse_size(size)
            img, scale = cover(src, w, h)
            kept_w = w / (src.width * scale)
            if kept_w < 0.995:
                print(f"  cropped to the middle {kept_w:.0%} of the width for {w}x{h}")
            if scale > 1.3:
                print(f"  ! upscaled {scale:.2f}x for {w}x{h}: headline edges may look soft. "
                      f"Generate at the tool's highest resolution or upscale first.")
            if args.screen and args.screen[i] != "-":
                swap_screen(img, Image.open(args.screen[i]), args.key, name)
            dest = Path(args.out) / f"{w}x{h}" / f"{name}.png"
            dest.parent.mkdir(parents=True, exist_ok=True)
            img.save(dest, optimize=True)
            print(f"  {dest}")
            if (w, h) == first:
                written.append(dest)
    overview(written, *first, args.out)


if __name__ == "__main__":
    main()
