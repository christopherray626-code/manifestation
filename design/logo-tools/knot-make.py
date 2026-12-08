import sys, math
sys.path.insert(0, __import__('os').path.dirname(__file__))
import weave
W = weave
# fewer points per arc keeps the SVG small; still smooth at icon sizes
def vesica(cx, cy, theta, m, R, sep, n=70):
    return W.vesica.__wrapped__(cx, cy, theta, m, R, sep, n) if hasattr(W.vesica, '__wrapped__') else W.vesica(cx, cy, theta, m, R, sep, n)
k = 0.78
cx, cy, R, sep, m, ring = 512, 512 + 30 * k, 320 * k, 360 * k, 100 * k, 250 * k
S = [W.vesica(cx, cy, math.radians(a), m, R, sep, n=160) for a in (-90, 30, 150)]
S.append([(cx + ring * math.cos(2 * math.pi * t / 240), cy + ring * math.sin(2 * math.pi * t / 240)) for t in range(240)])
xs, overs, good, total = W.weave(S)
print('crossings', total, 'alternating', good, file=sys.stderr)
xsall = [p for s in S for p in s]
minx, maxx = min(p[0] for p in xsall), max(p[0] for p in xsall)
miny, maxy = min(p[1] for p in xsall), max(p[1] for p in xsall)
print('bbox', round(minx), round(miny), round(maxx), round(maxy), file=sys.stderr)
band, gap = 36 * k, 11 * k
def path(pts): return 'M' + ' L'.join(f'{x:.0f},{y:.0f}' for x, y in pts) + 'Z'
import json
json.dump({'strands': [path(s) for s in S], 'crossings': [{'x': round(x['pt'][0]), 'y': round(x['pt'][1]), 'over': k} for x, k in zip(xs, overs)], 'band': band, 'gap': gap, 'bbox': [minx, miny, maxx, maxy]}, open(sys.argv[1], 'w'))
