# sheet.py - contact sheet with file-name labels (frames from capture.mjs -> one image to look at).
# usage: python3 sheet.py OUT.png COLS CELL_WIDTH frame1.png frame2.png ...
# example: python3 sheet.py /tmp/sheet.png 4 360 /tmp/f/1440l-*.png
# Requires Pillow.
import sys
from PIL import Image, ImageDraw
if len(sys.argv) < 5: sys.exit(__doc__)
out, cols, sw = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); files = sys.argv[4:]
ims = []
for f in files:
    im = Image.open(f).convert('RGB'); ims.append((f, im.resize((sw, round(im.height * sw / im.width)), Image.LANCZOS)))
ch = max(i.height for _, i in ims) + 16; rows = (len(ims) + cols - 1) // cols
S = Image.new('RGB', (cols * (sw + 6) + 6, rows * (ch + 6) + 6), (30, 30, 30)); d = ImageDraw.Draw(S)
for n, (f, im) in enumerate(ims):
    x = 6 + (n % cols) * (sw + 6); y = 6 + (n // cols) * (ch + 6)
    S.paste(im, (x, y + 14)); d.text((x + 2, y + 1), f.split('/')[-1].rsplit('.', 1)[0], fill=(255, 255, 255))
S.save(out); print(out, S.size)
