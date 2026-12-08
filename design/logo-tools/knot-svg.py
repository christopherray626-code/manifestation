"""SVG of the launch knot as outlined ribbons (like a classic drawn triquetra): each loop is two fine lines
with the background showing through the middle, and at every crossing the loop on top keeps its lines
while the one underneath is hidden. No gaps. Mode 'web' uses the splash's theme colour; 'png' is white.
Every outline draws in (class k0..k2, pathLength 1) for the launch animation."""
import json, sys
d = json.load(open(sys.argv[1])); mode = sys.argv[2]
style = sys.argv[3] if len(sys.argv) > 3 else "solid"  # "solid" (what ships) or "ribbon" (outlined, interlaced)
band = d['band']; line = round(band * 0.13); inner = band - 2 * line
ink = 'var(--s-ink, #D9B95C)' if mode == 'web' else '#FFFFFF'
b = d['bbox']; pad = band; side = max(b[2] - b[0], b[3] - b[1]) + 2 * pad
vb = f'{(b[0] + b[2]) / 2 - side / 2:.0f} {(b[1] + b[3]) / 2 - side / 2:.0f} {side:.0f} {side:.0f}'
if style == 'solid':
    # Solid lines, the loops simply overlapping: clean at any size, and what Chris picked (no gaps).
    line_w = round(band * 0.55)
    paths = ''.join(f'<path class="k k{i}" pathLength="1" d="{p}"/>' for i, p in enumerate(d['strands']))
    print(f'<svg class="s-knot" viewBox="{vb}" fill="none" stroke="{ink}" stroke-width="{line_w}" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">{paths}</svg>')
    sys.exit()
defs = [f'<path id="ks{i}" pathLength="1" d="{p}"/>' for i, p in enumerate(d['strands'])]
# Every ribbon's middle is see-through: erase all of them from the outlines underneath.
hollow = ''.join(f'<use href="#ks{i}" stroke="#000" stroke-width="{inner}"/>' for i in range(len(d['strands'])))
defs.append(f'<mask id="kh" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024"><rect width="1024" height="1024" fill="#fff"/>{hollow}</mask>')
tops = []
for n, sp in enumerate(d['spans']):
    k = sp['over']
    # Over a crossing, the top ribbon's own two lines show again (its middle stays see-through).
    defs.append(f'<mask id="kt{n}" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024">'
                f'<path d="{sp["d"]}" stroke="#fff" stroke-width="{band + 6}"/><use href="#ks{k}" stroke="#000" stroke-width="{inner}"/></mask>')
    # …and its middle hides whatever runs underneath it there.
    tops.append(f'<use class="k k{k}" href="#ks{k}" mask="url(#kt{n})"/>')
cover = ''.join(f'<path d="{sp["d"]}" stroke="#000" stroke-width="{inner}" stroke-linecap="butt"/>' for sp in d['spans'])
defs.append(f'<mask id="kc" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024"><rect width="1024" height="1024" fill="#fff"/>{cover}</mask>')
base = ''.join(f'<use class="k k{i}" href="#ks{i}"/>' for i in range(len(d['strands'])))
print(f'<svg class="s-knot" viewBox="{vb}" fill="none" stroke="{ink}" stroke-width="{band}" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">'
      f'<defs>{"".join(defs)}</defs><g mask="url(#kc)"><g mask="url(#kh)">{base}</g></g>{"".join(tops)}</svg>')
