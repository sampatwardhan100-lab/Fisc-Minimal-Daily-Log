#!/usr/bin/env python3
"""Regenerates launcher icons and splash screens from tools/icon-512.png.
Run from android-app/:  python3 tools/make-android-resources.py   (needs Pillow)"""
from PIL import Image, ImageDraw
import glob, os
RES = "android/app/src/main/res"
TEAL, DARK = (15, 118, 110, 255), (14, 15, 16, 255)
icon = Image.open("tools/icon-512.png").convert("RGBA")

def sized(n): return icon.resize((n, n), Image.LANCZOS)
def circle(im):
    m = Image.new("L", im.size, 0); ImageDraw.Draw(m).ellipse((0, 0, im.size[0] - 1, im.size[1] - 1), fill=255)
    out = Image.new("RGBA", im.size, (0, 0, 0, 0)); out.paste(im, (0, 0), m); return out

# legacy launcher icons (square, round) and adaptive foreground (glyph inside the 66% safe area)
for d, (leg, fg) in {"mdpi": (48, 108), "hdpi": (72, 162), "xhdpi": (96, 216), "xxhdpi": (144, 324), "xxxhdpi": (192, 432)}.items():
    p = f"{RES}/mipmap-{d}/"
    sized(leg).save(p + "ic_launcher.png")
    circle(sized(leg)).save(p + "ic_launcher_round.png")
    canvas = Image.new("RGBA", (fg, fg), TEAL)
    g = int(fg * 0.64); canvas.paste(sized(g), ((fg - g) // 2, (fg - g) // 2))
    canvas.save(p + "ic_launcher_foreground.png")

# splash: dark screen with the icon in the middle (same pixel sizes as the template files)
for f in glob.glob(f"{RES}/drawable*/splash.png"):
    w, h = Image.open(f).size
    im = Image.new("RGBA", (w, h), DARK); s = int(min(w, h) * 0.30)
    ic = sized(s); mask = Image.new("L", (s, s), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, s - 1, s - 1), radius=int(s * 0.22), fill=255)
    im.paste(ic, ((w - s) // 2, (h - s) // 2), mask); im.convert("RGB").save(f)
print("resources written")
