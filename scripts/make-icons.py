# Makes the app icon, Android icons, splash mark and favicon in assets/.
# Run from the project root: python3 scripts/make-icons.py node_modules/@expo-google-fonts/inter/600SemiBold/Inter_600SemiBold.ttf assets
# Needs Pillow (pip install pillow).
import sys
from PIL import Image, ImageDraw, ImageFont
FONT = sys.argv[1]; OUT = sys.argv[2]
ORANGE = (255, 81, 2, 255); BLACK = (0, 0, 0, 255); WHITE = (255, 255, 255, 255)
SS = 4  # draw 4x bigger, then shrink, for smooth edges

def mark(size, disc_ratio, bg, disc_color=ORANGE, k_color=BLACK, k_cut=False, ring=True):
    """Coin mark: a filled disc with a K centred in it, and a thin ring around it like a coin's rim."""
    S = size * SS
    im = Image.new("RGBA", (S, S), bg)
    d = ImageDraw.Draw(im)
    r = S * disc_ratio / 2; c = S / 2
    if ring:
        rr = r * 1.24; wdt = max(SS, int(r * 0.045))
        ring_color = disc_color[:3] + (150,)
        d.ellipse((c - rr, c - rr, c + rr, c + rr), outline=ring_color, width=wdt)
    d.ellipse((c - r, c - r, c + r, c + r), fill=disc_color)
    font = ImageFont.truetype(FONT, int(r * 1.18))
    box = d.textbbox((0, 0), "K", font=font)
    w, h = box[2] - box[0], box[3] - box[1]
    x = c - w / 2 - box[0] + r * 0.03; y = c - h / 2 - box[1]
    if k_cut:
        # Monochrome: punch the K out of the disc.
        mask = Image.new("L", (S, S), 0)
        ImageDraw.Draw(mask).text((x, y), "K", font=font, fill=255)
        im.paste((0, 0, 0, 0), (0, 0), mask)
    else:
        d.text((x, y), "K", font=font, fill=k_color)
    return im.resize((size, size), Image.LANCZOS)

clear = (0, 0, 0, 0)
mark(1024, 0.54, BLACK).convert("RGB").save(f"{OUT}/icon.png")                 # iOS + default
mark(1024, 0.46, clear).save(f"{OUT}/android-icon-foreground.png")              # adaptive: inside the safe zone
Image.new("RGB", (1024, 1024), (0, 0, 0)).save(f"{OUT}/android-icon-background.png")
mark(1024, 0.46, clear, disc_color=WHITE, k_cut=True).save(f"{OUT}/android-icon-monochrome.png")
mark(1024, 0.8, clear).save(f"{OUT}/splash-icon.png")                           # shown at 120pt on black
mark(48, 0.86, BLACK, ring=False).convert("RGB").save(f"{OUT}/favicon.png")
