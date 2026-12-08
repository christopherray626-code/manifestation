# The launch knot

The triquetra knot from the logo pick ("Star behind" proportions, without the star), used by the launch
animation on the web (public/index.html, inline SVG drawn in loop by loop) and the phone
(src/components/launch.tsx, a 30-frame flipbook of the same draw-in, tinted to the theme). Drawn solid, loops simply overlapping; pass `woven` as a third argument to knot-svg.py for the over/under version with gaps.

    python3 knot-make.py knot.json              # strands and crossings (weave.py)
    python3 knot-svg.py knot.json web > web.svg # themed, animated SVG for index.html
    python3 knot-svg.py knot.json png > png.svg # white, for the phone images
    node knot-frames.cjs <dir with knot/png.svg> assets/images/launch-knot 30
