#!/usr/bin/env python3
"""Regenerate empty frames, the share image, and the monogram icons.

Reads the business name from src/config/site.ts. Does not draw people, and
does not overwrite the hero or services still lifes. Empty frames are a flat
field, a hairline, and a subject line. They are not photographs.
"""

from __future__ import annotations

import re
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
SITE_TS = ROOT / "src" / "config" / "site.ts"

IVORY = "#F3EEE6"
FIELD = "#E7DFD4"
BLUSH = "#E7D0C8"
BLACK = "#161311"
GOLD = "#7A5C30"
GOLD_ON_DARK = "#C4A574"
TYPE = "#161311"
TYPE_ON_DARK = "#F3EEE6"

SERIF = "/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf"
SANS = "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"


def business_name() -> str:
    text = SITE_TS.read_text(encoding="utf-8")
    match = re.search(r'^const name = "([^"]+)"', text, re.MULTILINE)
    if not match:
        raise SystemExit("Could not read the business name from src/config/site.ts")
    return match.group(1)


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def save_jpeg(image: Image.Image, relative: str) -> None:
    path = ROOT / relative
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path, "JPEG", quality=92, subsampling=0, optimize=True)


def draw_frame(
    relative: str,
    width: int,
    height: int,
    label: str,
    *,
    field: str = FIELD,
    ink: str = TYPE,
    rule: str = GOLD,
) -> None:
    image = Image.new("RGB", (width, height), field)
    draw = ImageDraw.Draw(image)
    margin = max(28, int(min(width, height) * 0.045))
    stroke = max(1, width // 900)
    draw.rectangle(
        [margin, margin, width - margin - 1, height - margin - 1],
        outline=rule,
        width=stroke,
    )

    label_size = max(22, int(width * 0.028))
    label_font = font(SERIF, label_size)
    text_x = margin + max(20, margin // 2)
    box = draw.textbbox((0, 0), label, font=label_font)
    text_h = box[3] - box[1]
    text_y = height - margin - max(20, margin // 2) - text_h
    rule_w = max(40, int(width * 0.06))
    rule_y = text_y - max(14, label_size // 2)
    draw.line((text_x, rule_y, text_x + rule_w, rule_y), fill=rule, width=max(1, stroke))
    draw.text((text_x, text_y - box[1]), label, font=label_font, fill=ink)
    save_jpeg(image, relative)


def draw_og(name: str) -> None:
    width, height = 1200, 630
    image = Image.new("RGB", (width, height), IVORY)
    draw = ImageDraw.Draw(image)
    margin = 72
    draw.line((margin, 210, margin + 72, 210), fill=GOLD, width=2)
    name_font = font(SERIF, 84)
    tag_font = font(SANS, 28)
    draw.text((margin, 236), name, font=name_font, fill=BLACK)
    draw.text((margin, 360), "Makeup for weddings and events.", font=tag_font, fill="#5C564E")
    save_jpeg(image, "public/images/og/og.jpg")


def draw_apple_icon(letter: str) -> None:
    size = 180
    image = Image.new("RGB", (size, size), IVORY)
    draw = ImageDraw.Draw(image)
    draw.line((36, 132, 72, 132), fill=GOLD, width=2)
    glyph = font(SERIF, 108)
    box = draw.textbbox((0, 0), letter, font=glyph)
    glyph_w = box[2] - box[0]
    glyph_h = box[3] - box[1]
    x = (size - glyph_w) / 2 - box[0]
    y = (size - glyph_h) / 2 - box[1] - 6
    draw.text((x, y), letter, font=glyph, fill=BLACK)
    path = ROOT / "public" / "icons" / "apple-touch-icon.png"
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path, "PNG", optimize=True)


def draw_favicon_ico(letter: str) -> None:
    size = 32
    image = Image.new("RGB", (size, size), IVORY)
    draw = ImageDraw.Draw(image)
    glyph = font(SERIF, 22)
    box = draw.textbbox((0, 0), letter, font=glyph)
    glyph_w = box[2] - box[0]
    glyph_h = box[3] - box[1]
    x = (size - glyph_w) / 2 - box[0]
    y = (size - glyph_h) / 2 - box[1] - 1
    draw.text((x, y), letter, font=glyph, fill=BLACK)
    image.save(ROOT / "public" / "favicon.ico", format="ICO", sizes=[(32, 32)])


def write_favicon(letter: str) -> None:
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" fill="#F3EEE6"/>
  <text x="16" y="23" text-anchor="middle" font-family="Georgia, 'Iowan Old Style', 'Palatino Linotype', serif" font-size="20" fill="#161311">{letter}</text>
</svg>
"""
    (ROOT / "public" / "favicon.svg").write_text(svg, encoding="utf-8")


def main() -> None:
    name = business_name()
    letter = name.strip()[:1].upper() or "A"
    frames = [
        ("public/images/about/portrait.jpg", 1200, 1600, "Artist portrait", BLUSH, TYPE, GOLD),
        ("public/images/portfolio/01.jpg", 1400, 1750, "Bridal, daylight", FIELD, TYPE, GOLD),
        ("public/images/portfolio/02.jpg", 1200, 1600, "Evening event", BLACK, TYPE_ON_DARK, GOLD_ON_DARK),
        ("public/images/portfolio/03.jpg", 1400, 1400, "Lip and cheek", FIELD, TYPE, GOLD),
        ("public/images/portfolio/04.jpg", 1400, 1750, "Bridal party", FIELD, TYPE, GOLD),
        ("public/images/portfolio/05.jpg", 1800, 1200, "Getting ready", FIELD, TYPE, GOLD),
        ("public/images/portfolio/06.jpg", 1400, 1750, "Daytime", FIELD, TYPE, GOLD),
    ]
    for relative, width, height, label, field, ink, rule in frames:
        draw_frame(relative, width, height, label, field=field, ink=ink, rule=rule)
    draw_og(name)
    draw_apple_icon(letter)
    write_favicon(letter)
    draw_favicon_ico(letter)
    print(f"Wrote placeholders for {name}")


if __name__ == "__main__":
    main()
