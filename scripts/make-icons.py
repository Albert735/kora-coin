"""
Makes the Kora Coin app icons from the wallet mark (vector, below):
icon.png, android-icon-foreground/background/monochrome.png, splash-icon.png, favicon.png.
It draws the SVG in a headless browser so gradients and shadows come out exactly.

  pip install playwright && python3 -m playwright install chromium
  python3 scripts/make-icons.py assets

The same mark is saved as assets/brand/kora-mark.svg for designers.
"""
import sys

# Shapes in a 1000x1000 box. Mark spans about x 130..900, y 200..830 (centre ~515, 515).
CARD_BACK = '<rect x="250" y="200" width="420" height="300" rx="46" transform="rotate(-14 460 350)"/>'
CARD_FRONT = '<rect x="380" y="215" width="420" height="300" rx="46" transform="rotate(9 590 365)"/>'
BODY = '<rect x="130" y="370" width="700" height="460" rx="96"/>'
STRAP = '<rect x="600" y="505" width="300" height="190" rx="95"/>'

def mark_svg(mode="color"):
    if mode == "mono":
        return f'''
  <defs><mask id="m"><rect width="1000" height="1000" fill="white"/>
    <rect x="130" y="370" width="700" height="460" rx="96" fill="black" opacity="0"/>
    <circle cx="805" cy="600" r="36" fill="black"/>
    <rect x="600" y="505" width="300" height="190" rx="95" fill="none" stroke="black" stroke-width="22"/>
  </mask></defs>
  <g mask="url(#m)" fill="white">
    <g opacity="0.5">{CARD_BACK}{CARD_FRONT}</g>
    {BODY}{STRAP}
  </g>'''
    return f'''
  <defs>
    <linearGradient id="cardA" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFC9A6"/><stop offset="1" stop-color="#FF9A5C"/>
    </linearGradient>
    <linearGradient id="cardB" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFE4D3"/><stop offset="1" stop-color="#FFB98F"/>
    </linearGradient>
    <linearGradient id="body" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0" stop-color="#FF6A1F"/>
      <stop offset="0.55" stop-color="#FF5102"/>
      <stop offset="1" stop-color="#D93E00"/>
    </linearGradient>
    <radialGradient id="sheen" cx="0.15" cy="0.05" r="0.9">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.32"/>
      <stop offset="0.6" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="strap" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FF8A45"/>
      <stop offset="1" stop-color="#E24600"/>
    </linearGradient>
    <linearGradient id="lip" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.45"/>
      <stop offset="0.06" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="20"/>
      <feOffset dx="0" dy="16"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.5"/></feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <clipPath id="bodyClip">{BODY}</clipPath>
  </defs>
  <!-- cards sticking out of the top -->
  <g fill="url(#cardA)">{CARD_BACK}</g>
  <g fill="url(#cardB)" filter="url(#shadow)">{CARD_FRONT}</g>
  <!-- wallet body -->
  <g fill="url(#body)" filter="url(#shadow)">{BODY}</g>
  <g clip-path="url(#bodyClip)">
    <rect x="130" y="370" width="700" height="460" fill="url(#sheen)"/>
    <rect x="130" y="370" width="700" height="460" fill="url(#lip)"/>
    <!-- stitching -->
    <rect x="168" y="408" width="624" height="384" rx="66" fill="none" stroke="#FFFFFF" stroke-opacity="0.38"
          stroke-width="7" stroke-dasharray="20 16" stroke-linecap="round"/>
  </g>
  <!-- clasp strap with a button -->
  <g filter="url(#shadow)"><g fill="url(#strap)">{STRAP}</g></g>
  <rect x="600" y="505" width="300" height="190" rx="95" fill="url(#lip)"/>
  <circle cx="805" cy="600" r="36" fill="#FFFFFF"/>'''

def page(svg_inner, size, bg, scale):
    t = f"translate(500 500) scale({scale}) translate(-515 -515)"
    bgrect = f'<rect width="1000" height="1000" fill="{bg}"/>' if bg else ""
    return f'''<html><body style="margin:0;background:transparent">
<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 1000 1000">{bgrect}<g transform="{t}">{svg_inner}</g></svg>
</body></html>'''

from playwright.sync_api import sync_playwright
OUT = sys.argv[1]
jobs = [
  ("icon.png", 1024, "#000000", 0.98, "color"),
  ("android-icon-foreground.png", 1024, None, 0.74, "color"),
  ("android-icon-monochrome.png", 1024, None, 0.74, "mono"),
  ("splash-icon.png", 1024, None, 1.0, "color"),
  ("favicon.png", 48, "#000000", 1.25, "color"),
]
with sync_playwright() as p:
    b = p.chromium.launch()
    for name, size, bg, scale, mode in jobs:
        pg = b.new_page(viewport={"width": size, "height": size})
        pg.set_content(page(mark_svg(mode), size, bg, scale))
        pg.wait_for_timeout(100)
        pg.screenshot(path=f"{OUT}/{name}", omit_background=bg is None, clip={"x": 0, "y": 0, "width": size, "height": size})
        pg.close()
    b.close()

# Android background layer: plain black.
from PIL import Image
Image.new("RGB", (1024, 1024), (0, 0, 0)).save(f"{OUT}/android-icon-background.png")
