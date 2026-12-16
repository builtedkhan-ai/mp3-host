/* Bake 3D bodies to frames: node tools/boss3d/bake.js <three/build dir> <outdir> id [id...]
   Then: python3 tools/boss3d/pack.py <outdir> id... (writes src/assets/cast/b_<id>.webp and sprites/boss-bodies.js entries) */
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const [THREEDIR, OUT, ...IDS] = process.argv.slice(2), HERE = __dirname;
const srv = http.createServer((q, r) => {
  let u = decodeURIComponent(q.url.split('?')[0]), f = u.startsWith('/three/') ? path.join(THREEDIR, u.slice(7)) : u.startsWith('/addons/') ? path.join(THREEDIR, '..', 'examples', 'jsm', u.slice(8)) : u.startsWith('/boss3d/') ? path.join(HERE, u.slice(8)) : path.join(HERE, 'bake.html');
  fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': f.endsWith('.js') ? 'text/javascript' : 'text/html' }); r.end(b); });
}).listen(0, async () => {
  const port = srv.address().port, b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const pg = await b.newPage(); pg.on('pageerror', e => console.log('ERR', e.message)); pg.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
  await pg.goto('http://localhost:' + port + '/'); await pg.waitForFunction(() => window.ready, null, { timeout: 60000 });
  let ids = IDS; if (ids[0] === 'all') ids = await pg.evaluate(() => import('/boss3d/bodies.js').then(m => Object.keys(m.DEF)));
  for (const id of ids) {
    const t0 = Date.now(), r = await pg.evaluate(id => window.bake(id), id), dir = path.join(OUT, id); fs.mkdirSync(dir, { recursive: true });
    for (const f of r.frames) fs.writeFileSync(path.join(dir, f.an + '_' + f.k + '_' + f.d + '.png'), Buffer.from(f.png.split(',')[1], 'base64'));
    fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ fx: r.fx, fy: r.fy, h: r.h, g: r.g }));
    console.log(id, r.frames.length, 'frames', ((Date.now() - t0) / 1000).toFixed(1) + 's');
  }
  await b.close(); srv.close();
});
