"""
Makes the Kora Coin app icons from the wallet mark (vector, below):
icon.png, android-icon-foreground/background/monochrome.png, splash-icon.png, favicon.png.
It draws the SVG in a headless browser so gradients and shadows come out exactly.

  pip install playwright && python3 -m playwright install chromium
  python3 scripts/make-icons.py assets

The same mark is saved as assets/brand/kora-mark.svg for designers.
"""
import sys

def mark_svg(mode="color"):
    if mode == "mono":
        return '''
  <defs><mask id="m"><rect width="1000" height="1000" fill="white"/><circle cx="415" cy="602" r="40" fill="black"/></mask></defs>
  <g mask="url(#m)" fill="white">
    <path d="M150 250 Q150 190 210 190 H360 Q392 190 412 212 L440 242 H790 Q850 242 850 302 V770 Q850 830 790 830 H210 Q150 830 150 770 Z" opacity="0.45"/>
    <rect x="300" y="210" width="470" height="330" rx="70" transform="rotate(-26 535 375)"/>
    <path d="M400 420 H820 Q880 420 880 480 V780 Q880 840 820 840 H250 C300 836 340 800 340 740 V480 Q340 420 400 420 Z"/>
  </g>'''
    return '''
  <defs>
    <linearGradient id="back" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFB892" stop-opacity="0.42"/>
      <stop offset="1" stop-color="#FF6A1F" stop-opacity="0.22"/>
    </linearGradient>
    <linearGradient id="backEdge" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0.04"/>
    </linearGradient>
    <linearGradient id="card" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#FF9A4D"/>
      <stop offset="0.45" stop-color="#FF5102"/>
      <stop offset="1" stop-color="#B83000"/>
    </linearGradient>
    <linearGradient id="pocket" x1="0.15" y1="0" x2="0.85" y2="1">
      <stop offset="0" stop-color="#FF5102"/>
      <stop offset="0.5" stop-color="#FF6418"/>
      <stop offset="0.85" stop-color="#FF9A5C"/>
      <stop offset="1" stop-color="#FFC39C"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.92" cy="0.95" r="0.7">
      <stop offset="0" stop-color="#FFE7D6" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#FFF1E6" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="pocketEdge" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.28"/>
      <stop offset="0.12" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="22"/>
      <feOffset dx="-6" dy="18"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.45"/></feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <clipPath id="pocketClip">
      <path d="M400 420 H820 Q880 420 880 480 V780 Q880 840 820 840 H250 C300 836 340 800 340 740 V480 Q340 420 400 420 Z"/>
    </clipPath>
  </defs>
  <!-- wallet body (back), folder-like tab -->
  <path d="M150 250 Q150 190 210 190 H360 Q392 190 412 212 L440 242 H790 Q850 242 850 302 V770 Q850 830 790 830 H210 Q150 830 150 770 Z"
        fill="url(#back)" stroke="url(#backEdge)" stroke-width="3"/>
  <!-- card tucked in, tilted -->
  <g filter="url(#shadow)">
    <rect x="300" y="210" width="470" height="330" rx="70" fill="url(#card)" transform="rotate(-26 535 375)"/>
  </g>
  <!-- front pocket -->
  <g filter="url(#shadow)">
    <path d="M400 420 H820 Q880 420 880 480 V780 Q880 840 820 840 H250 C300 836 340 800 340 740 V480 Q340 420 400 420 Z" fill="url(#pocket)"/>
  </g>
  <g clip-path="url(#pocketClip)">
    <rect x="240" y="400" width="660" height="460" fill="url(#glow)"/>
    <rect x="240" y="418" width="660" height="460" fill="url(#pocketEdge)"/>
  </g>
  <!-- clasp -->
  <circle cx="415" cy="602" r="40" fill="#FFFFFF"/>'''

def page(svg_inner, size, bg, scale):
    # The mark spans roughly x 150..880, y 190..840 (centre ~515, 515). Scale about the centre.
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
