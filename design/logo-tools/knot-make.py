"""The launch knot: a plain triquetra (three pointed loops, no ring), woven over/under, as JSON for knot-svg.py."""
import json, math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import weave as W

# A classic triquetra: three pointed loops, each crossing its two neighbours twice (6 crossings), no ring.

cx, cy, R, sep, m = 512, 512, 375, 450, 126
S = [W.vesica(cx, cy, math.radians(a), m, R, sep, n=160) for a in (-90, 30, 150)]
xs, overs, good, total = W.weave(S)
print('crossings', total, 'alternating', good, file=sys.stderr)

def around(strand, at, half):
    """The stretch of a strand `half` units either side of point index `at` (wrapping round the loop)."""
    pts = S[strand]; n = len(pts)
    i0 = int(math.floor(at))
    seg = lambda i: math.dist(pts[i % n], pts[(i + 1) % n])
    out = [pts[i0 % n]]
    # backwards
    back, i, d = [], i0, 0
    while d < half:
        d += seg(i - 1); i -= 1; back.append(pts[i % n])
    fwd, j, d = [], i0, 0
    while d < half:
        d += seg(j); j += 1; fwd.append(pts[j % n])
    return list(reversed(back)) + out + fwd

band = 52
cross = []
for x, k_over in zip(xs, overs):
    at = x['ia'] if x['a'] == k_over else x['ib']
    cross.append({'over': k_over, 'span': around(k_over, at, band * 1.4)})
allp = [p for s in S for p in s]
bbox = [min(p[0] for p in allp), min(p[1] for p in allp), max(p[0] for p in allp), max(p[1] for p in allp)]
path = lambda pts, close=True: 'M' + ' L'.join(f'{x:.0f},{y:.0f}' for x, y in pts) + ('Z' if close else '')
json.dump({'strands': [path(s) for s in S], 'spans': [{'over': c['over'], 'd': path(c['span'], False)} for c in cross],
           'band': band, 'bbox': bbox}, open(sys.argv[1], 'w'))
