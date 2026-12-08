const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs');
(async () => {
  const S = process.argv[2], out = process.argv[3], N = +process.argv[4];
  const svg = fs.readFileSync(S + '/knot/png.svg', 'utf8').replace('<svg ', '<svg width="300" height="300" ');
  const css = `.k{stroke-dasharray:1;stroke-dashoffset:1;animation:d .8s cubic-bezier(.65,0,.35,1) forwards}
    .k0{animation-delay:.05s}.k1{animation-delay:.25s}.k2{animation-delay:.45s}.k3{animation-delay:.65s}@keyframes d{to{stroke-dashoffset:0}}`;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 300, height: 300 } });
  await p.setContent(`<html><head><style>body{margin:0;background:transparent}${css}</style></head><body>${svg}</body></html>`);
  const total = 1450;
  for (let i = 0; i < N; i++) {
    const t = Math.round((total * (i + 1)) / N);
    await p.evaluate((t) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = t; }), t);
    await p.screenshot({ path: `${out}/f${String(i).padStart(2, '0')}.png`, omitBackground: true, clip: { x: 0, y: 0, width: 300, height: 300 } });
  }
  await b.close();
})();
