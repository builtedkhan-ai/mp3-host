#!/usr/bin/env node
/* Build the game: src/ -> en/index.html (one self-contained file) and refresh en/sw.js.
     node tools/build.js          build and write
     node tools/build.js --check  build in memory and say whether en/index.html matches
   No dependencies; needs Node 16+. */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'src'), OUT = path.join(ROOT, 'en');
const MIME = { png: 'image/png', webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', svg: 'image/svg+xml', mp3: 'audio/mpeg', m4a: 'audio/mp4', ogg: 'audio/ogg', wav: 'audio/wav' };

/* A src ending in "/" is a folder of parts: its .js (or .css) files are joined in name order (01-..., 02-...),
   with nothing added between them, so the page gets exactly one block, as if it were one file.
   The big files (engine, art, story a2/a3, gear-icons) are split this way; each part on its own is not
   valid JS, since they share one (function(){ ... })() wrapper. Each folder's README.md says what is where. */
const parts = rel => {
  const dir = path.join(SRC, rel);
  const files = fs.readdirSync(dir).filter(f => /\.(js|css)$/.test(f)).sort();
  if (!files.length) throw new Error('Folder ' + rel + ' has no parts');
  return files.map(f => rel + f);
};
const read = rel => rel.endsWith('/') ? parts(rel).map(read).join('') : fs.readFileSync(path.join(SRC, rel), 'utf8');
const b64 = rel => fs.readFileSync(path.join(SRC, 'assets', rel)).toString('base64');
const missing = [];
function assets(code, file) {
  // "@asset:img/x.png" -> data:image/png;base64,...   "@b64:audio/sfx/x.mp3" -> bare base64
  return code.replace(/@(asset|b64):([\w./-]+\.(\w+))/g, (s, kind, rel, ext) => {
    if (!fs.existsSync(path.join(SRC, 'assets', rel))) { missing.push(file + ' -> assets/' + rel); return s; }
    if (kind === 'b64') return b64(rel);
    const mime = MIME[ext.toLowerCase()];
    if (!mime) throw new Error('Unknown asset type .' + ext + ' in ' + file);
    return 'data:' + mime + ';base64,' + b64(rel);
  });
}
function noCloser(code, tag, file) {
  if (code.toLowerCase().includes('</' + tag)) throw new Error(file + ' contains "</' + tag + '", which would end the inline block early.');
  return code;
}

let html = read('index.html')
  .replace(/<link data-inline rel="stylesheet" href="([^"]+)">/g, (s, f) => '<style>' + noCloser(read(f), 'style', f) + '</style>')
  .replace(/<script data-inline src="([^"]+)"><\/script>/g, (s, f) => '<script>' + noCloser(assets(read(f), f), 'script', f) + '</script>');
if (missing.length) { console.error('Missing asset files:\n  ' + missing.join('\n  ')); process.exit(1); }
if (/data-inline/.test(html)) throw new Error('A data-inline tag in src/index.html was not recognised; use the exact forms the build expects.');

const outFile = path.join(OUT, 'index.html');
// Files served next to the page and fetched when needed: cast fight bodies (src/assets/cast -> en/cast)
// streamed music (src/assets/music -> en/music), and Home Screen icons + iPhone splash screens (src/assets/app -> en/app)
const LAZY = [['cast', path.join(SRC, 'assets', 'cast'), path.join(OUT, 'cast')], ['music', path.join(SRC, 'assets', 'music'), path.join(OUT, 'music')], ['app', path.join(SRC, 'assets', 'app'), path.join(OUT, 'app')]];
const lazyFiles = [];
for (const [name, from] of LAZY) if (fs.existsSync(from)) for (const f of fs.readdirSync(from).sort()) lazyFiles.push([name, f, fs.readFileSync(path.join(from, f))]);
function lazySame() {
  for (const [name, , , to] of LAZY.map(l => [...l, l[2]])) {
    const want = lazyFiles.filter(x => x[0] === name).map(x => x[1]);
    const have = fs.existsSync(to) ? fs.readdirSync(to).sort() : [];
    if (want.join('|') !== have.join('|')) return false;
  }
  return lazyFiles.every(([name, f, b]) => fs.readFileSync(path.join(OUT, name, f)).equals(b));
}
// Build number: changes whenever the page or a lazy file changes. It goes into the page (<meta name="measured-build">),
// en/sw.js (cache name) and en/version.json, which the Home Screen app checks to find new versions.
if (!html.includes('<meta name="measured-build" content="@build">')) throw new Error('src/index.html needs <meta name="measured-build" content="@build"> near the top');
const ver = 'measured-en-' + (h => { h.update(Buffer.from(html, 'utf8')); for (const x of lazyFiles) h.update(x[1]).update(x[2]); return h; })(crypto.createHash('sha256')).digest('hex').slice(0, 10);
const buf = Buffer.from(html.replace('<meta name="measured-build" content="@build">', '<meta name="measured-build" content="' + ver + '">'), 'utf8');
const verFile = path.join(OUT, 'version.json'), verJson = JSON.stringify({ v: ver, size: buf.length }) + '\n';
if (process.argv.includes('--check')) {
  const same = fs.existsSync(outFile) && fs.readFileSync(outFile).equals(buf) && lazySame() && fs.existsSync(verFile) && fs.readFileSync(verFile, 'utf8') === verJson;
  console.log(same ? 'en/index.html matches src/.' : 'en/index.html differs from src/ (run node tools/build.js, or tools/extract.js if the built file was edited by hand).');
  process.exit(same ? 0 : 1);
}
fs.writeFileSync(outFile, buf);
for (const [name, , to] of LAZY) {
  fs.mkdirSync(to, { recursive: true });
  const keep = new Set(lazyFiles.filter(x => x[0] === name).map(x => x[1]));
  for (const f of fs.readdirSync(to)) if (!keep.has(f)) fs.unlinkSync(path.join(to, f));
}
for (const [name, f, b] of lazyFiles) { const t = path.join(OUT, name, f); if (!fs.existsSync(t) || !fs.readFileSync(t).equals(b)) fs.writeFileSync(t, b); }

// Service worker: new cache name when the game changes, and the real size for the download bar.
const swFile = path.join(OUT, 'sw.js');
let sw = fs.readFileSync(swFile, 'utf8');
if (/^(<<<<<<<|=======|>>>>>>>)( |$)/m.test(sw)) throw new Error('en/sw.js has git merge-conflict markers: fix them first (a broken sw.js stops offline saving)');
// LZ: content hash of every fight body and music file, so the offline helper keeps the ones that did not change
// when a new version comes out (same hash as hashOf() in sw.js: sha256 hex, first 10)
const lz = {}; for (const [name, f, b] of lazyFiles) if (name !== 'app') lz[name + '/' + f] = crypto.createHash('sha256').update(b).digest('hex').slice(0, 10);
const lzLine = 'const LZ=' + JSON.stringify(lz) + ';';
const sw2 = sw.replace(/const V='measured-en-[^']*'/, "const V='" + ver + "'").replace(/const TOTAL=\d+;/, 'const TOTAL=' + buf.length + ';').replace(/^const LZ=\{.*\};$/m, () => lzLine);
if (!sw2.includes(ver) || !sw2.includes('TOTAL=' + buf.length + ';') || !sw2.includes(lzLine)) throw new Error('Could not update V / TOTAL / LZ in en/sw.js');
fs.writeFileSync(swFile, sw2);
fs.writeFileSync(verFile, verJson);
console.log('Built en/index.html (' + (buf.length / 1048576).toFixed(2) + ' MB), sw.js cache ' + ver + (sw2 === sw ? ' (unchanged)' : ''));
