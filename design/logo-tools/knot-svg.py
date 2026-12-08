import json, sys
d = json.load(open(sys.argv[1])); mode = sys.argv[2]  # 'web' (animated, themed) or 'png' (white)
band, gap = d['band'], d['gap']
ink = 'var(--s-ink, #D9B95C)' if mode == 'web' else '#FFFFFF'
b = d['bbox']; pad = 30; side = max(b[2]-b[0], b[3]-b[1]) + 2*pad; cxv = (b[0]+b[2])/2; cyv = (b[1]+b[3])/2
vb = f'{cxv-side/2:.0f} {cyv-side/2:.0f} {side:.0f} {side:.0f}'
defs = [f'<path id="ks{i}" pathLength="1" d="{p}"/>' for i, p in enumerate(d['strands'])]
mask, tops = [], []
for n, c in enumerate(d['crossings']):
    # The gap is cut inside a slightly smaller circle than the patch drawn over it, so the patch's edge
    # lands on solid strand and leaves no seam.
    defs.append(f'<clipPath id="kc{n}"><circle cx="{c["x"]}" cy="{c["y"]}" r="{band*1.25:.0f}"/></clipPath>')
    defs.append(f'<clipPath id="kg{n}"><circle cx="{c["x"]}" cy="{c["y"]}" r="{band*1.05:.0f}"/></clipPath>')
    mask.append(f'<use href="#ks{c["over"]}" stroke="#000" stroke-width="{band+2*gap:.0f}" clip-path="url(#kg{n})"/>')
    tops.append(f'<use class="k k{c["over"]}" href="#ks{c["over"]}" clip-path="url(#kc{n})"/>')
base = ''.join(f'<use class="k k{i}" href="#ks{i}"/>' for i in range(len(d['strands'])))
# Solid: the loops simply overlap, with no over/under gaps (Chris found the woven cuts looked ragged).
woven = len(sys.argv) > 3 and sys.argv[3] == 'woven'
if woven:
    print(f'<svg class="s-knot" viewBox="{vb}" fill="none" stroke="{ink}" stroke-width="{band:.0f}" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">'
          f'<defs>{"".join(defs)}<mask id="km" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024"><rect width="1024" height="1024" fill="#fff" stroke="none"/>{"".join(mask)}</mask></defs>'
          f'<g mask="url(#km)">{base}</g>{"".join(tops)}</svg>')
else:
    paths = ''.join(f'<path class="k k{i}" pathLength="1" d="{p}"/>' for i, p in enumerate(d['strands']))
    print(f'<svg class="s-knot" viewBox="{vb}" fill="none" stroke="{ink}" stroke-width="{band:.0f}" stroke-linejoin="round" stroke-linecap="round" xmlns="http://www.w3.org/2000/svg">{paths}</svg>')
