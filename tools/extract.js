#!/usr/bin/env node
/* Split a built en/index.html back into src/ (template, CSS, JS, asset files).
   Used once to create src/, and again if someone edits the built file by hand:
     node tools/extract.js            (reads en/index.html, writes src/)
   Then `node tools/build.js` must give back the same bytes. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const IN = process.argv[2] || path.join(ROOT, 'en/index.html');
const OUT = process.argv[3] || path.join(ROOT, 'src');

/* Blocks in page order. Each style/script gets a file name; asset data found inside goes to assets/<dir>. */
const NAMES = [
  ['css/main.css'], ['css/badge-space.css'],
  ['js/sfx-recorded.js', 'audio/sfx'], ['js/music-recorded.js', 'audio/music'],
  ['js/audio.js'], ['js/art.js'], ['js/people.js'], ['js/spells.js'],
  ['js/story/core.js'], ['js/story/a1.js'], ['js/story/a2.js'], ['js/story/a3.js'],
  ['js/story/a4.js'], ['js/story/a5.js'], ['js/story/extras.js'],
  ['js/loot.js'], ['js/sprites/lpc.js', 'img/lpc'], ['js/sprites/vfx-slash.js', 'img/vfx'],
  ['js/sprites/vfx-sheets.js', 'img/vfx'], ['js/sprites/ren-body.js', 'img/ren', 'ren'],
  ['js/sprites/bodies.js', 'img/bodies'], ['js/sprites/particles.js', 'img/particles'],
  ['js/icons.js'], ['js/sprites/portraits.js', 'img/portraits'],
  ['js/engine.js'], ['js/badge-space.js'], ['js/offline.js'],
];
const EXT = { 'image/png': 'png', 'image/webp': 'webp', 'image/jpeg': 'jpg', 'audio/mpeg': 'mp3', 'audio/mp4': 'm4a' };

const isId = c => !!c && /[\w$]/.test(c);
/* Key path at offset `at` of a JS/JSON object literal: e.g. ["female","L","boots"]. Good enough for these data blocks. */
function keyPath(src, at) {
  const stack = []; let key = null, i = 0;
  while (i < at) {
    const c = src[i];
    if (c === '/' && src[i + 1] === '*') { i = src.indexOf('*/', i + 2) + 2; continue; }
    if (c === '"' || c === "'") {
      let j = i + 1; while (j < at && src[j] !== c) j += src[j] === '\\' ? 2 : 1;
      const str = src.slice(i + 1, j); i = j + 1;
      let k = i; while (src[k] === ' ') k++;
      if (src[k] === ':') key = str;
      continue;
    }
    if (isId(c) && !isId(src[i - 1])) {
      let j = i; while (isId(src[j])) j++;
      if (src[j] === ':') key = src.slice(i, j);
      i = j; continue;
    }
    if (c === '{' || c === '[') stack.push(key), key = null;
    else if (c === '}' || c === ']') stack.pop(), key = null;
    i++;
  }
  return stack.concat([key]).filter(k => k && k !== 'd' && k !== 'L' && k !== 'fr');
}

const html = fs.readFileSync(IN, 'utf8');
const re = /<(script|style)>([\s\S]*?)<\/\1>/g;
let tpl = '', last = 0, n = 0, m;
const used = new Set(), written = [];
function put(rel, data) { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data); written.push(rel); }
while ((m = re.exec(html))) {
  const [whole, tag, body] = m, spec = NAMES[n++];
  if (!spec) throw new Error('More blocks in the page than names in NAMES; add one.');
  const [file, adir] = spec;
  let code = body;
  if (adir) {
    // data: URIs -> files, referenced as "@asset:<path>"
    code = code.replace(/data:([a-z]+\/[a-z0-9.+-]+);base64,([A-Za-z0-9+/=]+)/g, (s, mime, b64, off) => {
      let kp = keyPath(body, off);
      if (!kp.length) { const mm = body.slice(Math.max(0, off - 400), off).match(/\["([\w-]+)"\]\s*=\s*\{[^{}]*\{[^{}]*\}[^{}]*$/); kp = mm ? [mm[1]] : [spec[2] || 'asset']; }
      return '@asset:' + saveAsset(adir, kp, EXT[mime] || mime.split('/')[1], b64);
    });
    // Bare base64 strings in the recorded-audio tables -> files, referenced as "@b64:<path>"
    if (adir.startsWith('audio/')) code = code.replace(/"([\w-]+)":"([A-Za-z0-9+/=]{200,})"/g, (s, k, b64) => {
      const head = Buffer.from(b64.slice(0, 16), 'base64');
      const ext = head.slice(4, 8).toString() === 'ftyp' ? 'm4a' : 'mp3';
      return '"' + k + '":"@b64:' + saveAsset(adir, [k], ext, b64) + '"';
    });
  }
  put(file, code);
  tpl += html.slice(last, m.index) + (tag === 'style' ? '<link data-inline rel="stylesheet" href="' + file + '">' : '<script data-inline src="' + file + '"></script>');
  last = m.index + whole.length;
}
if (n !== NAMES.length) throw new Error('Page has ' + n + ' blocks, NAMES lists ' + NAMES.length);
tpl += html.slice(last);
put('index.html', tpl);
function saveAsset(dir, kp, ext, b64) {
  let base = kp.join('-').replace(/[^\w-]+/g, '_') || 'asset', rel = dir + '/' + base + '.' + ext, k = 2;
  while (used.has(rel)) rel = dir + '/' + base + '-' + k++ + '.' + ext;
  used.add(rel);
  const buf = Buffer.from(b64, 'base64');
  if (buf.toString('base64') !== b64) throw new Error('Base64 does not round-trip for ' + rel);
  put('assets/' + rel, buf);
  return rel;
}
console.log('Wrote ' + written.length + ' files to ' + path.relative(process.cwd(), OUT) + '/');
