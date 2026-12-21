
/* E-Rank Ascendant - audio system.
   Every sound is synthesized in JS into Float32 samples, encoded as 16-bit mono WAV
   blobs and played through HTMLAudioElement (plays even with the iPhone silent switch on).
   Loudness is baked into the samples (iOS ignores element.volume). */
(function ASCAUDIO() {
  'use strict';
  var SR = 22050, TAU = Math.PI * 2;
  var inited = false, sfxOn = true, musicOn = true;
  var pools = {}, trackUrls = {}, musicEl = null, cur = null, pending = false, bgTimer = null;

  // ---------- utils ----------
  function rng(seed) {
    return function () {
      seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var R = rng(777);
  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function buf(sec) { return new Float32Array(Math.ceil(sec * SR)); }
  function tanh(x) { if (x > 9) return 1; if (x < -9) return -1; var e = Math.exp(2 * x); return (e - 1) / (e + 1); }

  // wavetables for sine-based timbres (fast lookup instead of Math.sin per sample)
  var TN = 4096, TABLES = {};
  function table(w) {
    if (TABLES[w]) return TABLES[w];
    var t = new Float32Array(TN + 1);
    for (var i = 0; i <= TN; i++) {
      var q = TAU * i / TN;
      t[i] = w === 'pn' ? 0.8 * Math.sin(q) + 0.3 * Math.sin(2 * q) + 0.12 * Math.sin(3 * q) + 0.05 * Math.sin(5 * q)
        : w === 'org' ? 0.6 * Math.sin(q) + 0.35 * Math.sin(2 * q) + 0.2 * Math.sin(4 * q) : Math.sin(q);
    }
    return (TABLES[w] = t);
  }
  var SIN = table('sin');

  /* Tonal voice. b: buffer, wrap: loop-wrap writes, t0/dur seconds, f Hz.
     o: w (wave) v (vol) a d s r (ADSR secs/level) duty f2 (exp slide target) fn(x,t)->Hz
        env(x)->amp (over dur+r) vib vr vd (vibrato) dec (exp decay/s) lp lpe lpr (per-voice filter) ph */
  function voice(b, wrap, t0, dur, f, o) {
    o = o || {};
    var L = b.length, w = o.w || 'sq', v = o.v == null ? 0.3 : o.v;
    var a = (o.a == null ? 0.005 : o.a) * SR, d = (o.d == null ? 0.08 : o.d) * SR;
    var s = o.s == null ? 0.7 : o.s, r = (o.r == null ? 0.05 : o.r) * SR;
    var duty = o.duty || 0.5, dn = Math.max(1, dur * SR), n = Math.floor(dn + r);
    var i0 = Math.round(t0 * SR), p = o.ph == null ? 0 : o.ph;
    var ratio = (o.f2 || f) / f, env = o.env, fn = o.fn;
    var vib = o.vib || 0, vr = o.vr || 5.5, vd = (o.vd || 0.12) * SR;
    var lp = o.lp || 0, lpe = o.lpe || 0, lpr = o.lpr || 8, ly = 0, la = 1;
    var wc = w === 'sq' ? 0 : w === 'saw' ? 1 : w === 'tri' ? 2 : 3, tb = wc === 3 ? table(w) : null;
    var dec = o.dec || 0, relLvl = s, K = 8;
    if (a < dn) { var ta = (dn - a) / d; relLvl = ta < 1 ? 1 - (1 - s) * ta : s; } else relLvl = dn / a;
    function ampAt(i) {
      var amp;
      if (env) amp = env(i / n);
      else if (i < dn) {
        if (i < a) amp = i / a;
        else { var tt = (i - a) / d; amp = tt < 1 ? 1 - (1 - s) * tt : s; }
      } else amp = relLvl * (1 - (i - dn) / r);
      if (dec) amp *= Math.exp(-dec * i / SR);
      return amp > 0 ? amp : 0;
    }
    if (wrap) i0 = ((i0 % L) + L) % L;
    var idx = i0, a0 = ampAt(0);
    for (var i = 0; i < n; i += K) {
      if (!wrap && idx >= L) break;
      var t = i / SR, fr;
      if (fn) fr = fn(i / dn, t);
      else if (ratio === 1) fr = f;
      else fr = f * Math.pow(ratio, i < dn ? i / dn : 1);
      if (vib) fr *= 1 + vib * SIN[((vr * t) % 1) * TN | 0] * (i < vd ? i / vd : 1);
      var e = i + K < n ? i + K : n, a1 = ampAt(e);
      if (dec && a0 < 0.0004 && i > dn) break;
      if (lp) {
        var fc = lp * (1 + lpe * Math.exp(-t * lpr));
        if (fc > 9000) fc = 9000;
        la = 1 - Math.exp(-TAU * fc / SR);
      }
      var inc = fr / SR, g = a0 * v, dg = (a1 - a0) * v / (e - i);
      for (var j = i; j < e; j++) {
        if (idx >= L) { if (wrap) idx = 0; else break; }
        var x = wc === 0 ? (p < duty ? 0.5 : -0.5) : wc === 1 ? 1.2 * p - 0.6 : wc === 2 ? 1 - 4 * (p < 0.5 ? 0.5 - p : p - 0.5) : tb[(p * TN) | 0];
        x *= g; g += dg;
        if (lp) { ly += la * (x - ly); x = ly; }
        b[idx++] += x;
        p += inc; if (p >= 1) p -= Math.floor(p);
      }
      a0 = a1;
    }
  }
  // detuned unison (chorus)
  function uni(b, wrap, t0, dur, f, o, count, cents) {
    var base = o.v == null ? 0.3 : o.v;
    for (var k = 0; k < count; k++) {
      var det = count > 1 ? (k / (count - 1) - 0.5) * 2 * cents : 0;
      var oo = {}; for (var key in o) oo[key] = o[key];
      oo.v = base / Math.sqrt(count); oo.ph = R();
      voice(b, wrap, t0, dur, f * Math.pow(2, det / 1200), oo);
    }
  }

  /* Filtered noise. o: v mode('lp'|'hp'|'bp') f f2 (exp sweep) ff(x)->Hz q(damping) dec env(x) am amr */
  function noise(b, wrap, t0, dur, o) {
    var L = b.length, n = Math.floor(dur * SR), i0 = Math.round(t0 * SR);
    var v = o.v == null ? 0.3 : o.v, mode = o.mode, f = o.f || 1000, ratio = (o.f2 || f) / f;
    var q = o.q == null ? 1 : o.q, env = o.env, dk = o.dec ? Math.exp(-o.dec / SR) : 1, dm = 1;
    var am = o.am || 0, amr = o.amr || 0, lo = 0, bd = 0, F = 0;
    for (var i = 0; i < n; i++) {
      var idx = i0 + i;
      if (wrap) idx %= L; else if (idx >= L) break;
      if (mode && (i & 15) === 0) {
        var fc = o.ff ? o.ff(i / n) : (ratio === 1 ? f : f * Math.pow(ratio, i / n));
        if (fc > 3600) fc = 3600; if (fc < 20) fc = 20;
        F = 2 * Math.sin(Math.PI * fc / SR);
      }
      var x = R() * 2 - 1, y = x;
      if (mode) {
        lo += F * bd; var hi = x - lo - q * bd; bd += F * hi;
        y = mode === 'lp' ? lo : mode === 'hp' ? hi : bd;
      }
      var amp = env ? env(i / n) : 1;
      if (dk !== 1) { amp *= dm; dm *= dk; }
      if (am) amp *= 1 - am * 0.5 * (1 + SIN[((amr * i / SR) % 1) * TN | 0]);
      b[idx] += y * amp * v;
    }
  }
  function lpf(b, fc, wrap) {
    var a = 1 - Math.exp(-TAU * fc / SR), y = 0, L = b.length, i;
    if (wrap) for (i = Math.max(0, L - 6000); i < L; i++) y += a * (b[i] - y);
    for (i = 0; i < L; i++) { y += a * (b[i] - y); b[i] = y; }
  }
  function sclip(x) { if (x > 3) return 1; if (x < -3) return -1; var x2 = x * x; return x * (27 + x2) / (27 + 9 * x2); }
  function drive(b, g) { var k = tanh(g); for (var i = 0; i < b.length; i++) b[i] = tanh(g * b[i]) / k; }
  function finish(b, peak, fadeMs) {
    var m = 0, i, L = b.length;
    for (i = 0; i < L; i++) { var x = b[i]; if (x !== x) { b[i] = 0; continue; } if (x < 0) x = -x; if (x > m) m = x; }
    var g = m > 1e-9 ? peak / m : 0;
    var fd = Math.floor((fadeMs || 0) * SR / 1000);
    for (i = 0; i < L; i++) {
      var y = b[i] * g;
      if (fd && i > L - fd) y *= (L - i) / fd;
      b[i] = y > 1 ? 1 : y < -1 ? -1 : y;
    }
    return b;
  }
  // copy with wrap-around echo taps (no feedback -> seamless)
  function echo(b, sec, a, taps) {
    var L = b.length, D = Math.round(sec * SR), src = new Float32Array(b);
    for (var k = 1; k <= taps; k++) {
      var g = Math.pow(a, k), off = (D * k) % L, i;
      for (i = 0; i < off; i++) b[i] += g * src[i - off + L];
      for (; i < L; i++) b[i] += g * src[i - off];
    }
  }

  // ---------- WAV ----------
  function wav(f) {
    var n = f.length, ab = new ArrayBuffer(44 + n * 2), dv = new DataView(ab);
    function ws(o, s) { for (var i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); }
    ws(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); ws(8, 'WAVE'); ws(12, 'fmt ');
    dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
    dv.setUint32(24, SR, true); dv.setUint32(28, SR * 2, true); dv.setUint16(32, 2, true);
    dv.setUint16(34, 16, true); ws(36, 'data'); dv.setUint32(40, n * 2, true);
    var pcm = new Int16Array(ab, 44, n);
    for (var i = 0; i < n; i++) {
      var s = f[i]; s = s > 1 ? 1 : s < -1 ? -1 : (s || 0);
      pcm[i] = Math.round(s < 0 ? s * 32768 : s * 32767);
    }
    return new Blob([ab], { type: 'audio/wav' });
  }

  // ---------- drums (shared by music and sfx) ----------
  function kick(b, w, t, v) {
    voice(b, w, t, 0.26, 50, { w: 'sin', v: v, r: 0, fn: function (x, tt) { return 44 + 120 * Math.exp(-tt * 32); }, env: function (x) { var y = 1 - x; return y * y; } });
    noise(b, w, t, 0.006, { v: v * 0.35, mode: 'lp', f: 3000, dec: 400 });
  }
  function snare(b, w, t, v) {
    noise(b, w, t, 0.18, { v: v * 0.9, mode: 'bp', f: 2200, q: 0.9, dec: 20 });
    voice(b, w, t, 0.09, 200, { w: 'tri', f2: 160, v: v * 0.45, a: 0.001, d: 0.09, s: 0, r: 0.01 });
  }
  function clap(b, w, t, v) {
    for (var k = 0; k < 3; k++) noise(b, w, t + k * 0.011, 0.02, { v: v * 0.6, mode: 'bp', f: 1400, q: 0.7, dec: 80 });
    noise(b, w, t + 0.033, 0.14, { v: v * 0.7, mode: 'bp', f: 1300, q: 0.8, dec: 25 });
  }
  function hat(b, w, t, v, open) {
    noise(b, w, t, open ? 0.25 : 0.05, { v: v, mode: 'hp', f: 3600, q: 0.6, dec: open ? 11 : 60 });
  }
  function crash(b, w, t, v) { noise(b, w, t, 1.4, { v: v, mode: 'hp', f: 2800, q: 0.5, dec: 2.6 }); }
  function tom(b, w, t, v, f) {
    voice(b, w, t, 0.32, f, { w: 'sin', v: v, r: 0, fn: function (x) { return f * (1.5 - 0.5 * Math.min(1, x * 3)); }, env: function (x) { return Math.pow(1 - x, 2.2); } });
  }

  // ---------- music engine ----------
  var MAJ = [0, 2, 4, 5, 7, 9, 11], MIN = [0, 2, 3, 5, 7, 8, 10], PHR = [0, 1, 3, 5, 7, 8, 10];
  function Song(bpm, bars, key, scale, prog, seed) {
    this.spb = 60 / bpm; this.bars = bars; this.beats = bars * 4; this.key = key; this.sc = scale;
    this.prog = prog; this.R = rng(seed);
    this.L = Math.round(this.beats * this.spb * SR);
    this.lead = new Float32Array(this.L); this.harm = new Float32Array(this.L);
    this.bass = new Float32Array(this.L); this.drm = new Float32Array(this.L); this.fx = new Float32Array(this.L);
  }
  var SP = Song.prototype;
  SP.m = function (d, oct) { var o = Math.floor(d / 7), k = ((d % 7) + 7) % 7; return this.key + 12 * (o + (oct || 0)) + this.sc[k]; };
  SP.ch = function (beat) { var p = this.prog, per = this.beats / p.length; return p[Math.floor(beat / per + 1e-6) % p.length]; };
  SP.t = function (beat) { return beat * this.spb; };
  SP.n = function (bus, beat, beats, midi, o) { voice(this[bus], true, beat * this.spb, beats * this.spb, mtof(midi), o); };
  SP.u = function (bus, beat, beats, midi, o, c, cents) { uni(this[bus], true, beat * this.spb, beats * this.spb, mtof(midi), o, c, cents); };
  // pattern: {k:'x...', s:..., h:..., o:(open hat), c:(clap)} 16 steps per bar; 'x' loud 'o' soft
  SP.drums = function (pat, from, to, vol) {
    var b = this.drm;
    for (var bar = from; bar < to; bar++) for (var st = 0; st < 16; st++) {
      var t = this.t(bar * 4 + st / 4);
      for (var key in pat) {
        var s = pat[key], c = s.charAt(st % s.length);
        if (c === '.' || c === '') continue;
        var v = vol * (c === 'x' ? 1 : 0.5);
        if (key === 'k') kick(b, true, t, v * 1.1);
        else if (key === 's') snare(b, true, t, v * 0.7);
        else if (key === 'h') hat(b, true, t, v * 0.22, false);
        else if (key === 'o') hat(b, true, t, v * 0.2, true);
        else if (key === 'c') clap(b, true, t, v * 0.6);
        else if (key === 't') tom(b, true, t, v * 0.8, 60 + (st % 4) * 15);
      }
    }
  };
  // Melody: rhythm patterns per bar, phrase-arch target contour, chord tones on strong beats,
  // stepwise passing/neighbour tones between, optional motif repetition and cadence on the root.
  SP.melody = function (o) {
    var R = this.R, prev = o.start, out = [], bars = this.bars, rh = [], pitches = [];
    var center = (o.lo + o.hi) / 2, arch = o.arch || [-2, 0, 2, 0];
    for (var bar = 0; bar < bars; bar++) {
      var last = bar === bars - 1 || (o.cad4 && bar % 4 === 3);
      var rep = o.repeat && bar >= 4 && !last && bar % 4 !== 3;
      var pat = rep ? rh[bar - 4] : last && o.end ? o.end : o.rhythms[Math.floor(R() * o.rhythms.length)];
      if (!rep && !last && o.motif && bar % 2 === 1) pat = rh[bar - 1];
      rh[bar] = pat; pitches[bar] = [];
      var target = center + arch[bar % arch.length] + (R() * 3 - 1.5), pos = 0;
      for (var j = 0; j < pat.length; j++) {
        var du = pat[j], beat = bar * 4 + pos; pos += Math.abs(du);
        if (du < 0) { pitches[bar].push(null); continue; }
        var root = this.ch(beat), strong = Math.abs(beat - Math.round(beat)) < 1e-6, d;
        if (rep && pitches[bar - 4][j] != null) {
          d = pitches[bar - 4][j];
          if (strong) d = this.pick(d, d, root, o, 0, false, 0);
        } else if (last && j === pat.length - 1) d = this.pick(prev, prev, root, o, 0, true, 0);
        else if (strong || du >= 1) d = this.pick(prev, target, root, o, R(), false, 2.4);
        else {
          var dir = target > prev + 0.5 ? 1 : target < prev - 0.5 ? -1 : (R() < 0.5 ? -1 : 1);
          if (R() < 0.25) dir = -dir;
          d = prev + dir * (R() < 0.8 ? 1 : 2);
          if (d > o.hi || d < o.lo) d = prev - dir;
        }
        pitches[bar].push(d); prev = d;
        out.push([beat, du, this.m(d) + 12 * (o.oct || 0)]);
      }
    }
    return out;
  };
  SP.pick = function (prev, target, root, o, r, rootOnly, rp) {
    var best = -1, bs = 1e9;
    for (var d = o.lo; d <= o.hi; d++) {
      var rel = ((d - root) % 7 + 7) % 7;
      if (rel !== 0 && (rootOnly || (rel !== 2 && rel !== 4))) continue;
      var sc = Math.abs(d - target) * 0.6 + Math.abs(d - prev) * 0.4 + (d === prev ? rp : 0) + (r ? this.R() * 1.8 : 0);
      if (sc < bs) { bs = sc; best = d; }
    }
    return best < 0 ? prev : best;
  };
  SP.mix = function (g) {
    var L = this.L, out = new Float32Array(L);
    for (var k in g) {
      var bus = this[k], gg = g[k];
      if (gg[1]) { lpf(bus, gg[1], true); if (gg[2]) lpf(bus, gg[1], true); }
      for (var i = 0; i < L; i++) out[i] += bus[i] * gg[0];
    }
    var m = 0, i2;
    for (i2 = 0; i2 < L; i2++) { var a = out[i2] < 0 ? -out[i2] : out[i2]; if (a > m) m = a; }
    var gn = m > 1e-9 ? 1.5 / m : 0, sc = 0.22 / sclip(1.5);
    for (i2 = 0; i2 < L; i2++) out[i2] = sclip(out[i2] * gn) * sc;
    return out;
  };
  // chord tones (midi) for diatonic triad on degree d
  SP.triad = function (d, oct) { return [this.m(d, oct), this.m(d + 2, oct), this.m(d + 4, oct)]; };

  var TRACKS = {
    title: function () {
      // D major, 120bpm half-time feel, 8 bars = 16s. vi-IV-I-V, builds in second half
      var S = new Song(120, 8, 62, MAJ, [5, 3, 0, 4, 5, 3, 0, 4], 13), bar, i;
      for (bar = 0; bar < 8; bar++) {
        var d = S.ch(bar * 4), tr = S.triad(d, -1);
        for (i = 0; i < 3; i++) S.u('harm', bar * 4, 4, tr[i], { w: 'saw', a: 0.4, d: 0.5, s: 0.8, r: 0.5, v: 0.11 }, 3, 14);
        S.n('bass', bar * 4, 3.6, S.m(d, -2), { w: 'saw', a: 0.02, d: 0.6, s: 0.6, r: 0.3, v: 0.32 });
        S.n('bass', bar * 4, 3.6, S.m(d, -3), { w: 'sin', a: 0.02, d: 0.6, s: 0.8, r: 0.3, v: 0.3 });
        var ap = [tr[0] + 12, tr[1] + 12, tr[2] + 12, tr[1] + 24, tr[2] + 12, tr[1] + 12, tr[0] + 24, tr[2] + 12];
        for (i = 0; i < 8; i++) S.n('fx', bar * 4 + i * 0.5, 0.4, ap[i], { w: 'tri', a: 0.003, d: 0.25, s: 0, r: 0.1, v: bar < 4 ? 0.09 + bar * 0.02 : 0.15 });
      }
      S.drums({ k: 'x.......x.......', s: '................', t: '................' }, 0, 4, 0.5);
      S.drums({ k: 'x.......x.....x.', s: '........x.......', h: 'x...x...x...x...' }, 4, 8, 0.9);
      S.drums({ t: '........x.x.xxxx' }, 7, 8, 0.8);
      crash(S.drm, true, S.t(16), 0.35);
      var mel = S.melody({ start: 9, lo: 4, hi: 13, rhythms: [[1.5, 0.5, 2], [1, 1, 1, 1], [2, 1, 1], [1.5, 0.5, 1, 1]], end: [3, -1], cad4: true });
      mel.forEach(function (nn) {
        var gain = nn[0] < 16 ? 0.55 : 1;
        S.u('lead', nn[0], nn[1] * 0.95, nn[2], { w: 'saw', a: 0.03, d: 0.2, s: 0.8, r: 0.2, vib: 0.006, vd: 0.25, lp: 900, lpe: 1.6, lpr: 5, v: 0.22 * gain }, 2, 8);
      });
      echo(S.lead, S.spb * 0.75, 0.3, 2);
      return S.mix({ lead: [1, 2600], harm: [0.9, 1400, 1], bass: [1, 600], drm: [0.9], fx: [0.8, 3500] });
    },
    hub: function () {
      // F major, 120bpm, 8 bars. I vi ii V I vi IV V - bouncy, warm
      var S = new Song(120, 8, 65, MAJ, [0, 5, 1, 4, 0, 5, 3, 4], 21), bar, i;
      for (bar = 0; bar < 8; bar++) {
        var d = S.ch(bar * 4), tr = S.triad(d, -1);
        S.n('bass', bar * 4, 0.9, S.m(d, -2), { w: 'tri', a: 0.005, d: 0.2, s: 0.6, r: 0.08, v: 0.5 });
        S.n('bass', bar * 4 + 1.5, 0.4, S.m(d, -2), { w: 'tri', a: 0.005, d: 0.2, s: 0.6, r: 0.08, v: 0.4 });
        S.n('bass', bar * 4 + 2, 0.9, S.m(d + 4, -3), { w: 'tri', a: 0.005, d: 0.2, s: 0.6, r: 0.08, v: 0.5 });
        S.n('bass', bar * 4 + 3, 0.9, S.m(d + 2, -2), { w: 'tri', a: 0.005, d: 0.2, s: 0.6, r: 0.08, v: 0.4 });
        for (i = 0; i < 4; i++) for (var k = 0; k < 3; k++)
          S.n('harm', bar * 4 + i + 0.5, 0.35, tr[k] + 12, { w: 'pn', a: 0.003, d: 0.3, s: 0.2, r: 0.1, dec: 4, v: 0.12 });
      }
      S.drums({ k: 'x.......x.......', c: '....o.......o...', h: 'o.o.o.o.o.o.o.oo' }, 0, 8, 0.6);
      var mel = S.melody({ start: 7, lo: 3, hi: 11, rhythms: [[1, 0.5, 0.5, 1, 1], [1.5, 0.5, 1, 1], [0.5, 0.5, 1, 2], [1, 1, 2]], end: [2, 1, -1], repeat: true, motif: true });
      mel.forEach(function (nn) {
        S.n('lead', nn[0], nn[1] * 0.85, nn[2], { w: 'sq', duty: 0.25, a: 0.01, d: 0.15, s: 0.6, r: 0.08, vib: 0.007, vd: 0.2, v: 0.16 });
        S.n('lead', nn[0], nn[1] * 0.85, nn[2] - 12, { w: 'tri', a: 0.01, d: 0.15, s: 0.6, r: 0.08, v: 0.12 });
      });
      echo(S.lead, S.spb * 0.5, 0.25, 2);
      return S.mix({ lead: [1, 2400], harm: [0.8, 2200], bass: [0.9, 900], drm: [0.7] });
    },
    story: function () {
      // C major, 72bpm, 4 bars = 13.3s. vi IV I V, piano + pad, no drums
      var S = new Song(72, 4, 60, MAJ, [5, 3, 0, 4], 31), bar, i;
      for (bar = 0; bar < 4; bar++) {
        var d = S.ch(bar * 4), tr = S.triad(d, -1);
        for (i = 0; i < 3; i++) S.u('harm', bar * 4, 4, tr[i], { w: 'tri', a: 0.8, d: 0.5, s: 0.9, r: 0.8, v: 0.1, vib: 0.003, vr: 4 }, 3, 10);
        var root = S.m(d, -2), ap = [root, root + 7, root + 12, tr[1] + 12, tr[2] + 12, tr[1] + 12, root + 12, root + 7];
        for (i = 0; i < 8; i++) S.n('fx', bar * 4 + i * 0.5, 1.2, ap[i], { w: 'pn', a: 0.004, d: 0.4, s: 0.5, r: 0.5, dec: 2.2, v: 0.16 });
      }
      var mel = S.melody({ start: 9, lo: 5, hi: 13, rhythms: [[2, 1, 1], [3, 1], [1, 1, 2], [1.5, 0.5, 2]], end: [4] });
      mel.forEach(function (nn) {
        S.n('lead', nn[0], nn[1] * 0.98, nn[2], { w: 'pn', a: 0.005, d: 0.6, s: 0.5, r: 0.6, dec: 1.2, v: 0.22 });
        S.n('lead', nn[0], nn[1] * 0.98, nn[2] + 12, { w: 'sin', a: 0.005, d: 0.3, s: 0.2, r: 0.4, dec: 3, v: 0.05 });
      });
      echo(S.lead, S.spb * 0.75, 0.35, 3);
      echo(S.fx, S.spb * 1.5, 0.2, 1);
      return S.mix({ lead: [1, 2600], harm: [0.8, 900, 1], fx: [0.75, 2200] });
    },
    battle: function () {
      // A minor, 140bpm, 8 bars = 13.7s. i VI VII i | i VI III VII
      var S = new Song(140, 8, 57, MIN, [0, 5, 6, 0, 0, 5, 2, 6], 41), bar, i;
      for (bar = 0; bar < 8; bar++) {
        var d = S.ch(bar * 4), r0 = S.m(d, -2);
        for (i = 0; i < 8; i++) S.n('bass', bar * 4 + i * 0.5, 0.42, r0 + (i % 2 ? 12 : 0), { w: 'saw', a: 0.003, d: 0.12, s: 0.5, r: 0.03, v: 0.32 });
        // power chord stabs
        var st = [0, 1.5, 3];
        for (i = 0; i < st.length; i++) {
          S.n('harm', bar * 4 + st[i], 0.6, r0 + 12, { w: 'saw', a: 0.004, d: 0.2, s: 0.4, r: 0.05, v: 0.16 });
          S.n('harm', bar * 4 + st[i], 0.6, r0 + 19, { w: 'saw', a: 0.004, d: 0.2, s: 0.4, r: 0.05, v: 0.13 });
        }
        var tr = S.triad(d, 1);
        for (i = 0; i < 16; i++) S.n('fx', bar * 4 + i * 0.25, 0.2, tr[i % 3] + (i % 6 > 2 ? 12 : 0), { w: 'sq', duty: 0.5, a: 0.002, d: 0.08, s: 0, r: 0.02, v: 0.05 });
      }
      S.drums({ k: 'x.....x...x.....', s: '....x.......x...', h: 'x.xxx.xxx.xxx.xx' }, 0, 7, 0.9);
      S.drums({ k: 'x.....x...x.....', s: '....x.......x.xx', h: 'x.x.x.x.x.x.....', t: '............xxxx' }, 7, 8, 0.9);
      crash(S.drm, true, 0, 0.3); crash(S.drm, true, S.t(16), 0.25);
      var mel = S.melody({ start: 7, lo: 2, hi: 11, rhythms: [[0.5, 0.5, 1, 0.5, 0.5, 1], [1.5, 0.5, 0.5, 0.5, 1], [0.75, 0.75, 0.5, 1, 1], [1, 0.5, 0.5, 2]], end: [1, 1, 2], repeat: true, motif: true });
      mel.forEach(function (nn) {
        S.n('lead', nn[0], nn[1] * 0.85, nn[2], { w: 'sq', duty: 0.25, a: 0.004, d: 0.1, s: 0.7, r: 0.05, vib: 0.01, vd: 0.15, v: 0.2 });
        S.n('lead', nn[0], nn[1] * 0.85, nn[2] + 0.1, { w: 'saw', a: 0.004, d: 0.1, s: 0.6, r: 0.05, v: 0.08 });
      });
      echo(S.lead, S.spb * 0.75, 0.22, 1);
      return S.mix({ lead: [1, 3200], harm: [0.7, 1800], bass: [0.9, 1000], drm: [1], fx: [0.8, 3000] });
    },
    boss: function () {
      // D phrygian, 150bpm, 8 bars = 12.8s. Dark power chords, double kick, choir pad
      var S = new Song(150, 8, 50, PHR, [0, 1, 0, 6, 0, 1, 3, 4], 51), bar, i;
      for (bar = 0; bar < 8; bar++) {
        var d = S.ch(bar * 4), r0 = S.m(d, -1);
        for (i = 0; i < 16; i++) if (i % 8 !== 7) S.n('bass', bar * 4 + i * 0.25, 0.22, r0 - 12, { w: 'saw', a: 0.002, d: 0.08, s: 0.6, r: 0.02, v: 0.3 });
        S.n('harm', bar * 4, 2.8, r0, { w: 'saw', a: 0.005, d: 0.4, s: 0.6, r: 0.1, v: 0.16 });
        S.n('harm', bar * 4, 2.8, r0 + 7, { w: 'saw', a: 0.005, d: 0.4, s: 0.6, r: 0.1, v: 0.14 });
        S.n('harm', bar * 4 + 3, 0.9, r0 + 12, { w: 'saw', a: 0.005, d: 0.2, s: 0.5, r: 0.05, v: 0.14 });
        var tr = S.triad(d, 0);
        for (i = 0; i < 3; i++) S.u('fx', bar * 4, 4, tr[i], { w: 'saw', a: 0.3, d: 0.3, s: 0.8, r: 0.3, vib: 0.008, vr: 5, v: 0.08 }, 3, 18);
      }
      S.drums({ k: 'x.x.x.x.x.xxx.x.', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' }, 0, 3, 1);
      S.drums({ k: 'xxxxx.xxxxxxx.xx', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' }, 3, 4, 1);
      S.drums({ k: 'x.x.x.x.x.xxx.x.', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' }, 4, 7, 1);
      S.drums({ k: 'x...x...x.......', s: '....x...x.x.x.xx', t: '........xxxxxxxx' }, 7, 8, 1);
      crash(S.drm, true, 0, 0.35); crash(S.drm, true, S.t(16), 0.3);
      var mel = S.melody({ start: 7, lo: 3, hi: 12, oct: 1, rhythms: [[2, 1, 1], [1.5, 1.5, 1], [3, 0.5, 0.5], [1, 1, 2]], end: [2, 2], repeat: true, motif: true });
      mel.forEach(function (nn) {
        S.u('lead', nn[0], nn[1] * 0.9, nn[2], { w: 'saw', a: 0.02, d: 0.2, s: 0.8, r: 0.1, vib: 0.012, vd: 0.2, lp: 1200, lpe: 1, v: 0.22 }, 2, 10);
      });
      drive(S.bass, 2); drive(S.harm, 2.5);
      return S.mix({ lead: [1, 3000], harm: [0.6, 1600], bass: [0.8, 700], drm: [1.1], fx: [0.6, 1400, 1] });
    },
    tourney: function () {
      // Bb major, 128bpm, 8 bars = 15s. I V vi IV I V IV V, stomp-stomp-clap anthem with brass
      var S = new Song(128, 8, 58, MAJ, [0, 4, 5, 3, 0, 4, 3, 4], 61), bar, i;
      for (bar = 0; bar < 8; bar++) {
        var d = S.ch(bar * 4), r0 = S.m(d, -2), tr = S.triad(d, -1);
        for (i = 0; i < 4; i++) S.n('bass', bar * 4 + i, 0.8, r0 + (i % 2 ? 12 : 0), { w: 'saw', a: 0.004, d: 0.15, s: 0.6, r: 0.05, v: 0.3 });
        for (i = 0; i < 3; i++) {
          S.n('harm', bar * 4, 1.5, tr[i] + 12, { w: 'saw', a: 0.02, d: 0.2, s: 0.7, r: 0.1, lp: 900, lpe: 1.5, v: 0.1 });
          S.n('harm', bar * 4 + 2.5, 1.3, tr[i] + 12, { w: 'saw', a: 0.02, d: 0.2, s: 0.7, r: 0.1, lp: 900, lpe: 1.5, v: 0.1 });
        }
      }
      S.drums({ k: 'x.x.....x.x.....', c: '....x.......x...', s: '....o.......o...', h: '..x...x...x...x.' }, 0, 7, 0.95);
      S.drums({ k: 'x.x.....x.x.....', s: '....x...x.x.xxxx', h: '..x...x.........' }, 7, 8, 0.95);
      crash(S.drm, true, 0, 0.3); crash(S.drm, true, S.t(16), 0.3);
      var mel = S.melody({ start: 9, lo: 4, hi: 13, rhythms: [[1, 1, 1.5, 0.5], [2, 1, 1], [1.5, 0.5, 2], [0.5, 0.5, 1, 2]], end: [1, 1, 2], repeat: true, motif: true });
      mel.forEach(function (nn) {
        var o = { w: 'saw', a: 0.025, d: 0.2, s: 0.8, r: 0.12, vib: 0.007, vd: 0.2, lp: 1000, lpe: 1.5, lpr: 6, v: 0.2 };
        S.u('lead', nn[0], nn[1] * 0.9, nn[2], o, 2, 8);
        S.n('lead', nn[0], nn[1] * 0.9, nn[2] - 12, { w: 'sq', duty: 0.3, a: 0.02, d: 0.2, s: 0.7, r: 0.1, v: 0.06 });
      });
      echo(S.lead, S.spb * 0.5, 0.2, 1);
      return S.mix({ lead: [1, 3000], harm: [0.7, 2200], bass: [0.85, 800], drm: [1] });
    },
    tense: function () {
      // C phrygian, 80bpm, 4 bars = 12s. Drone, heartbeat, ticking, dissonant bells
      var S = new Song(80, 4, 48, PHR, [0, 1, 0, 6], 71), bar, i;
      S.n('bass', 0, 16, 36, { w: 'saw', a: 0.5, d: 1, s: 1, r: 0.5, v: 0.3, vib: 0.002, vr: 0.25 });
      S.n('bass', 0, 16, 24, { w: 'sin', a: 0.5, d: 1, s: 1, r: 0.5, v: 0.4 });
      var chords = [[0, 3, 7], [1, 4, 8], [0, 3, 6], [-1, 3, 7]];
      for (bar = 0; bar < 4; bar++) {
        for (i = 0; i < 3; i++) S.u('harm', bar * 4, 3.8, 48 + 12 + chords[bar][i], { w: 'saw', a: 1.2, d: 0.5, s: 0.9, r: 0.6, v: 0.09 }, 2, 20);
        kick(S.drm, true, S.t(bar * 4), 0.9); kick(S.drm, true, S.t(bar * 4 + 0.4), 0.6);
        kick(S.drm, true, S.t(bar * 4 + 2), 0.7); kick(S.drm, true, S.t(bar * 4 + 2.4), 0.45);
      }
      S.drums({ h: 'x.o.x.o.x.o.x.o.' }, 0, 4, 0.5);
      // stab
      S.n('fx', 15, 0.5, 72 + 6, { w: 'saw', a: 0.01, d: 0.3, s: 0.2, r: 0.2, v: 0.12 });
      S.n('fx', 15, 0.5, 72, { w: 'saw', a: 0.01, d: 0.3, s: 0.2, r: 0.2, v: 0.12 });
      var bells = [[1, 79], [2.5, 78], [5, 75], [7.5, 78], [9, 79], [10.5, 80], [12.5, 74], [13.5, 78]];
      bells.forEach(function (bb) {
        S.n('lead', bb[0], 1.5, bb[1], { w: 'sin', a: 0.003, d: 0.5, s: 0.4, r: 0.6, dec: 2.5, v: 0.18 });
        S.n('lead', bb[0], 1.5, bb[1] + 0.5 + 19, { w: 'sin', a: 0.003, d: 0.2, s: 0.1, r: 0.3, dec: 5, v: 0.05 });
      });
      noise(S.fx, true, S.t(12), S.t(4), { v: 0.12, mode: 'bp', ff: function (x) { return 300 + 2500 * x * x; }, q: 0.4, env: function (x) { return x * x * (1 - x) * 4; } });
      echo(S.lead, S.spb * 1.5, 0.4, 3);
      return S.mix({ lead: [1, 3000], harm: [0.75, 700, 1], bass: [0.8, 300], drm: [0.9, 2500], fx: [0.8, 2500] });
    },
    victory: function () {
      // C major, 132bpm, 8 bars = 14.5s. I IV V I vi IV V I bright & triumphant
      var S = new Song(132, 8, 60, MAJ, [0, 3, 4, 0, 5, 3, 4, 0], 81), bar, i;
      for (bar = 0; bar < 8; bar++) {
        var d = S.ch(bar * 4), r0 = S.m(d, -2), tr = S.triad(d, 0);
        for (i = 0; i < 8; i++) S.n('bass', bar * 4 + i * 0.5, 0.42, r0 + (i % 2 ? 12 : 0), { w: 'tri', a: 0.003, d: 0.12, s: 0.6, r: 0.04, v: 0.5 });
        for (i = 0; i < 16; i++) S.n('fx', bar * 4 + i * 0.25, 0.2, tr[[0, 1, 2, 1][i % 4]] + 12, { w: 'sq', duty: 0.125, a: 0.002, d: 0.08, s: 0.1, r: 0.02, v: 0.06 });
        for (i = 0; i < 3; i++) S.u('harm', bar * 4, 4, tr[i] - 12, { w: 'saw', a: 0.05, d: 0.3, s: 0.7, r: 0.2, v: 0.08 }, 2, 10);
      }
      S.drums({ k: 'x.......x.x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', o: '..............x.' }, 0, 7, 0.8);
      S.drums({ k: 'x.......x.......', s: '....x...xxxxxxxx', h: 'x.x.x.x.' }, 7, 8, 0.8);
      crash(S.drm, true, 0, 0.3); crash(S.drm, true, S.t(16), 0.3);
      var mel = S.melody({ start: 11, lo: 7, hi: 14, rhythms: [[1, 0.5, 0.5, 2], [0.5, 0.5, 0.5, 0.5, 2], [1.5, 0.5, 1, 1], [1, 1, 1, 1]], end: [1, 1, 2], repeat: true, motif: true });
      mel.forEach(function (nn) {
        S.n('lead', nn[0], nn[1] * 0.85, nn[2], { w: 'sq', duty: 0.5, a: 0.005, d: 0.1, s: 0.7, r: 0.06, vib: 0.008, vd: 0.2, v: 0.15 });
        S.n('lead', nn[0], nn[1] * 0.85, nn[2] - 12, { w: 'saw', a: 0.02, d: 0.1, s: 0.7, r: 0.06, lp: 1200, lpe: 1, v: 0.12 });
      });
      echo(S.lead, S.spb * 0.75, 0.25, 1);
      return S.mix({ lead: [1, 3200], harm: [0.7, 1500], bass: [0.8, 900], drm: [0.9], fx: [0.7, 3000] });
    }
  };

  // ---------- sfx ----------
  function sinEnv(x) { return Math.sin(Math.PI * x); }
  function decEnv(p) { return function (x) { return Math.pow(1 - x, p); }; }
  var SFX = {
    slash: [0.75, 3, function () {
      var b = buf(0.26);
      noise(b, false, 0, 0.22, { v: 1, mode: 'bp', f: 500, f2: 3400, q: 0.5, env: function (x) { return Math.sin(Math.PI * Math.pow(x, 0.5)) * (1 - x * 0.5); } });
      voice(b, false, 0.01, 0.12, 2200, { w: 'sin', f2: 900, v: 0.15, a: 0.01, d: 0.1, s: 0, r: 0.02 });
      return b;
    }],
    slash3: [0.85, 2, function () {
      var b = buf(0.75);
      noise(b, false, 0, 0.35, { v: 1, mode: 'bp', f: 300, f2: 2800, q: 0.45, env: function (x) { return Math.sin(Math.PI * Math.pow(x, 0.45)); } });
      noise(b, false, 0.02, 0.3, { v: 0.6, mode: 'lp', f: 900, f2: 300, env: sinEnv });
      var f = 1250, parts = [[1, 0.22, 6], [2.76, 0.12, 9], [5.4, 0.07, 14], [1.01, 0.12, 5]];
      for (var k = 0; k < parts.length; k++) voice(b, false, 0.1, 0.6, f * parts[k][0], { w: 'sin', v: parts[k][1], a: 0.002, d: 0.6, s: 1, r: 0.01, dec: parts[k][2] });
      return b;
    }],
    hit: [0.85, 3, function () {
      var b = buf(0.3);
      voice(b, false, 0, 0.25, 100, { w: 'sin', v: 1, r: 0, fn: function (x, t) { return 50 + 160 * Math.exp(-t * 25); }, env: decEnv(2) });
      noise(b, false, 0, 0.15, { v: 0.8, mode: 'lp', f: 2500, f2: 300, dec: 22 });
      voice(b, false, 0, 0.05, 240, { w: 'sq', f2: 80, v: 0.3, a: 0.001, d: 0.05, s: 0, r: 0.005 });
      drive(b, 2);
      return b;
    }],
    crit: [0.9, 3, function () {
      var b = buf(0.5);
      voice(b, false, 0, 0.28, 100, { w: 'sin', v: 1, r: 0, fn: function (x, t) { return 45 + 200 * Math.exp(-t * 22); }, env: decEnv(1.6) });
      noise(b, false, 0, 0.18, { v: 0.9, mode: 'lp', f: 3500, f2: 400, dec: 18 });
      noise(b, false, 0, 0.08, { v: 0.7, mode: 'bp', f: 2600, q: 0.5, dec: 30 });
      voice(b, false, 0, 0.06, 300, { w: 'sq', f2: 70, v: 0.4, a: 0.001, d: 0.06, s: 0, r: 0.005 });
      drive(b, 3.2);
      var c = buf(0.5);
      for (var k = 0; k < 6; k++) voice(c, false, 0.04 + k * 0.035, 0.12, 2300 + R() * 1600, { w: 'sin', v: 0.22, a: 0.001, d: 0.12, s: 0, r: 0.02, dec: 10 });
      voice(c, false, 0.03, 0.3, 3000, { w: 'tri', f2: 4200, v: 0.06, a: 0.001, d: 0.3, s: 0, r: 0.02 });
      for (k = 0; k < b.length; k++) b[k] = b[k] * 0.8 + c[k];
      return b;
    }],
    hurt: [0.75, 2, function () {
      var b = buf(0.4);
      voice(b, false, 0, 0.32, 100, { w: 'sin', v: 1, r: 0, fn: function (x, t) { return 40 + 90 * Math.exp(-t * 12); }, env: decEnv(1.5) });
      voice(b, false, 0.015, 0.11, 330, { w: 'sq', f2: 130, v: 0.45, a: 0.001, d: 0.1, s: 0.5, r: 0.02 });
      noise(b, false, 0, 0.06, { v: 0.4, mode: 'lp', f: 1500, dec: 40 });
      drive(b, 2.6);
      return b;
    }],
    dash: [0.65, 2, function () {
      var b = buf(0.3);
      noise(b, false, 0, 0.28, { v: 1, mode: 'bp', f: 400, f2: 3200, q: 0.5, env: function (x) { return x < 0.12 ? x / 0.12 : Math.pow(1 - (x - 0.12) / 0.88, 2); } });
      noise(b, false, 0, 0.12, { v: 0.5, mode: 'lp', f: 300, dec: 25 });
      return b;
    }],
    bolt: [0.7, 3, function () {
      var b = buf(0.4), c = 0, j = 0.5;
      voice(b, false, 0, 0.35, 1000, { w: 'sq', duty: 0.3, v: 0.4, r: 0, fn: function (x) { if (c++ % 45 === 0) j = R(); return (1500 - 1100 * x) * (0.75 + 0.5 * j); }, env: decEnv(1.4) });
      noise(b, false, 0, 0.35, { v: 0.5, mode: 'bp', f: 3000, q: 0.5, env: function (x) { return (R() < 0.25 ? 1 : 0.15) * (1 - x); } });
      voice(b, false, 0, 0.2, 180, { w: 'saw', f2: 90, v: 0.2, a: 0.001, d: 0.2, s: 0, r: 0.01 });
      return b;
    }],
    wave: [0.85, 2, function () {
      var b = buf(1);
      voice(b, false, 0, 0.9, 70, { w: 'sin', v: 1, r: 0, fn: function (x, t) { return 28 + 50 * Math.exp(-t * 4); }, env: decEnv(2) });
      noise(b, false, 0, 0.9, { v: 0.8, mode: 'lp', f: 2500, f2: 200, env: function (x) { return x < 0.03 ? x / 0.03 : Math.pow(1 - x, 2); } });
      noise(b, false, 0.02, 0.6, { v: 0.6, mode: 'bp', f: 1800, f2: 300, q: 0.5, env: sinEnv });
      drive(b, 1.6);
      return b;
    }],
    storm: [0.65, 2, function () {
      var b = buf(0.9);
      noise(b, false, 0, 0.88, { v: 1, mode: 'bp', f: 800, f2: 1800, q: 0.3, am: 0.85, amr: 16, env: function (x) { return Math.pow(Math.sin(Math.PI * x), 0.7); } });
      voice(b, false, 0, 0.85, 220, { w: 'saw', f2: 300, v: 0.25, vib: 0.06, vr: 16, vd: 0.01, lp: 900, r: 0, env: sinEnv });
      return b;
    }],
    awaken: [0.85, 1, function () {
      var b = buf(1.9);
      voice(b, false, 0, 1.25, 110, { w: 'saw', f2: 880, v: 0.3, lp: 1400, r: 0, env: function (x) { return x; } });
      noise(b, false, 0, 1.25, { v: 0.25, mode: 'bp', f: 300, f2: 3000, q: 0.4, env: function (x) { return x * x; } });
      var ch = [48, 60, 64, 67, 72, 76];
      for (var k = 0; k < ch.length; k++) uni(b, false, 0.45, 0.95, mtof(ch[k]), { w: 'saw', a: 0.6, d: 0.2, s: 1, r: 0.45, vib: 0.008, vr: 5.5, lp: 1800, v: 0.14 }, 3, 14);
      noise(b, false, 0.5, 1.3, { v: 0.15, mode: 'hp', f: 3200, env: function (x) { return Math.sin(Math.PI * x) * (R() < 0.5 ? 1 : 0.3); } });
      voice(b, false, 1.2, 0.6, 70, { w: 'sin', f2: 30, v: 0.8, r: 0, env: decEnv(2) });
      return b;
    }],
    enemyDie: [0.7, 3, function () {
      var b = buf(0.4);
      voice(b, false, 0, 0.07, 500, { w: 'sin', f2: 1300, v: 0.6, r: 0, env: decEnv(1) });
      noise(b, false, 0.01, 0.34, { v: 0.8, mode: 'lp', f: 2200, f2: 350, env: function (x) { return x < 0.08 ? x / 0.08 : Math.pow(1 - x, 1.5); } });
      voice(b, false, 0.02, 0.15, 900, { w: 'tri', f2: 300, v: 0.25, a: 0.001, d: 0.15, s: 0, r: 0.01 });
      return b;
    }],
    bossRoar: [0.9, 1, function () {
      var b = buf(1.5), c = 0, j = 0.5;
      var env = function (x) { return Math.min(1, x * 5) * Math.pow(1 - x, 0.8); };
      voice(b, false, 0, 1.45, 85, { w: 'saw', v: 0.7, r: 0, lp: 1000, env: env, fn: function (x, t) { if (c++ % 300 === 0) j = R(); return (85 + 25 * Math.sin(TAU * 2.5 * t)) * (0.9 + 0.2 * j) * (1.1 - 0.35 * x); } });
      voice(b, false, 0, 1.45, 57, { w: 'sq', v: 0.35, r: 0, lp: 600, env: env, fn: function (x, t) { return (57 + 12 * Math.sin(TAU * 2.5 * t)) * (1.1 - 0.35 * x); } });
      noise(b, false, 0, 1.45, { v: 0.7, mode: 'lp', f: 700, f2: 350, am: 0.6, amr: 27, env: env });
      drive(b, 3);
      return b;
    }],
    slam: [0.9, 2, function () {
      var b = buf(1);
      voice(b, false, 0, 0.9, 60, { w: 'sin', v: 1, r: 0, fn: function (x, t) { return 26 + 50 * Math.exp(-t * 6); }, env: decEnv(2) });
      noise(b, false, 0, 0.95, { v: 1, mode: 'lp', f: 500, f2: 80, env: function (x) { return x < 0.01 ? x / 0.01 : Math.pow(1 - x, 2.5); } });
      noise(b, false, 0, 0.025, { v: 0.6, mode: 'hp', f: 2000, dec: 80 });
      drive(b, 1.8);
      return b;
    }],
    shoot: [0.55, 3, function () {
      var b = buf(0.2);
      voice(b, false, 0, 0.15, 900, { w: 'sq', duty: 0.25, f2: 250, v: 0.5, a: 0.002, d: 0.1, s: 0.3, r: 0.03 });
      noise(b, false, 0, 0.06, { v: 0.35, mode: 'bp', f: 2000, dec: 40 });
      return b;
    }],
    explode: [0.9, 2, function () {
      var b = buf(1.1);
      noise(b, false, 0, 1.05, { v: 1, mode: 'lp', f: 3200, f2: 150, env: function (x) { return x < 0.015 ? x / 0.015 : Math.pow(1 - x, 2.5); } });
      voice(b, false, 0, 0.6, 80, { w: 'sin', f2: 30, v: 1, r: 0, env: decEnv(2) });
      noise(b, false, 0.05, 0.6, { v: 0.3, mode: 'bp', f: 1200, q: 0.4, env: function (x) { return (R() < 0.08 ? 1 : 0.1) * (1 - x); } });
      drive(b, 2.5);
      return b;
    }],
    coin: [0.55, 3, function () {
      var b = buf(0.42);
      voice(b, false, 0, 0.07, 988, { w: 'sq', v: 0.35, a: 0.001, d: 0.05, s: 0.8, r: 0.005 });
      voice(b, false, 0.07, 0.33, 1319, { w: 'sq', v: 0.35, a: 0.001, d: 0.33, s: 0, r: 0.01 });
      voice(b, false, 0.07, 0.33, 2638, { w: 'sin', v: 0.1, a: 0.001, d: 0.2, s: 0, r: 0.01 });
      return b;
    }],
    levelup: [0.65, 1, function () {
      var b = buf(0.95), ns = [72, 76, 79, 84, 88, 91, 96];
      for (var k = 0; k < ns.length; k++) {
        var last = k === ns.length - 1, dur = last ? 0.45 : 0.1;
        voice(b, false, k * 0.06, dur, mtof(ns[k]), { w: 'sq', duty: 0.25, v: 0.25, a: 0.002, d: dur, s: last ? 0.3 : 0.2, r: 0.04, vib: last ? 0.01 : 0, vd: 0.1 });
        voice(b, false, k * 0.06, dur, mtof(ns[k] - 12), { w: 'tri', v: 0.25, a: 0.002, d: dur, s: 0.3, r: 0.04 });
      }
      return b;
    }],
    rankup: [0.9, 1, function () {
      var b = buf(2.7);
      var brass = { w: 'saw', a: 0.025, d: 0.2, s: 0.8, r: 0.12, vib: 0.008, vr: 5, vd: 0.3, lp: 800, lpe: 2.5, lpr: 6, v: 0.3 };
      var mel = [[0, 0.1, 67], [0.13, 0.1, 67], [0.26, 0.1, 67], [0.39, 0.3, 72], [0.72, 0.13, 67], [0.87, 0.13, 72], [1.02, 1.45, 76]];
      for (var k = 0; k < mel.length; k++) {
        uni(b, false, mel[k][0], mel[k][1], mtof(mel[k][2]), brass, 2, 9);
        uni(b, false, mel[k][0], mel[k][1], mtof(mel[k][2] - 5 + (k === 6 ? 2 : 0)), brass, 2, 9);
      }
      var ch = [36, 48, 55, 60, 64];
      for (k = 0; k < ch.length; k++) voice(b, false, 1.02, 1.4, mtof(ch[k]), { w: 'saw', a: 0.05, d: 0.3, s: 0.7, r: 0.2, lp: 700, lpe: 2, lpr: 3, v: 0.18 });
      var tp = [0, 0.13, 0.26, 0.39, 0.72, 0.87];
      for (k = 0; k < tp.length; k++) tom(b, false, tp[k], 0.7, k < 3 ? 70 : 90);
      kick(b, false, 1.02, 1.2); crash(b, false, 1.02, 0.45);
      for (k = 0; k < 8; k++) tom(b, false, 2.1 + k * 0.03, 0.15 + k * 0.05, 65);
      kick(b, false, 2.35, 1);
      return b;
    }],
    ui: [0.35, 3, function () {
      var b = buf(0.06);
      voice(b, false, 0, 0.04, 1500, { w: 'sin', f2: 1100, v: 0.5, r: 0, env: decEnv(3) });
      noise(b, false, 0, 0.005, { v: 0.15, mode: 'hp', f: 3000 });
      return b;
    }],
    select: [0.55, 2, function () {
      var b = buf(0.38);
      voice(b, false, 0, 0.07, 1319, { w: 'tri', v: 0.4, a: 0.002, d: 0.07, s: 0.6, r: 0.01 });
      voice(b, false, 0.065, 0.28, 1976, { w: 'tri', v: 0.4, a: 0.002, d: 0.28, s: 0, r: 0.02 });
      voice(b, false, 0.065, 0.28, 3952, { w: 'sin', v: 0.08, a: 0.002, d: 0.2, s: 0, r: 0.02 });
      return b;
    }],
    deny: [0.55, 2, function () {
      var b = buf(0.3);
      for (var k = 0; k < 2; k++) {
        voice(b, false, k * 0.12, 0.09, 140, { w: 'sq', v: 0.4, a: 0.002, d: 0.05, s: 0.8, r: 0.015 });
        voice(b, false, k * 0.12, 0.09, 147, { w: 'saw', v: 0.3, a: 0.002, d: 0.05, s: 0.8, r: 0.015 });
      }
      lpf(b, 2000, false);
      return b;
    }],
    heal: [0.6, 2, function () {
      var b = buf(1.05), pent = [84, 86, 88, 91, 93, 96, 98, 100];
      voice(b, false, 0, 0.8, 600, { w: 'sin', f2: 1500, v: 0.12, r: 0, env: sinEnv });
      for (var k = 0; k < 3; k++) voice(b, false, 0.05, 0.55, mtof([72, 76, 79][k]), { w: 'tri', a: 0.25, d: 0.2, s: 1, r: 0.35, vib: 0.006, v: 0.09 });
      for (k = 0; k < 12; k++) voice(b, false, k * 0.06 + R() * 0.03, 0.25, mtof(pent[Math.floor(R() * pent.length)]), { w: 'sin', v: 0.18, a: 0.002, d: 0.25, s: 0, r: 0.02, dec: 6 });
      return b;
    }],
    victory: [0.85, 1, function () {
      var b = buf(2.6);
      var mel = [[0, 0.11, 67], [0.12, 0.11, 72], [0.24, 0.11, 76], [0.36, 0.34, 79], [0.72, 0.13, 77], [0.87, 0.13, 79], [1.02, 1.35, 84]];
      for (var k = 0; k < mel.length; k++) {
        voice(b, false, mel[k][0], mel[k][1], mtof(mel[k][2]), { w: 'sq', duty: 0.5, v: 0.2, a: 0.004, d: 0.1, s: 0.75, r: 0.08, vib: k === 6 ? 0.01 : 0, vd: 0.25 });
        voice(b, false, mel[k][0], mel[k][1], mtof(mel[k][2] - 12), { w: 'saw', v: 0.15, a: 0.01, d: 0.1, s: 0.7, r: 0.08, lp: 1400, lpe: 1 });
      }
      var c1 = [48, 52, 55], c2 = [53, 57, 60], c3 = [48, 55, 64, 67, 72];
      for (k = 0; k < 3; k++) voice(b, false, 0, 0.7, mtof(c1[k]), { w: 'saw', a: 0.02, d: 0.2, s: 0.6, r: 0.05, lp: 1200, v: 0.1 });
      for (k = 0; k < 3; k++) voice(b, false, 0.72, 0.3, mtof(c2[k]), { w: 'saw', a: 0.02, d: 0.2, s: 0.6, r: 0.03, lp: 1200, v: 0.1 });
      for (k = 0; k < c3.length; k++) voice(b, false, 1.02, 1.3, mtof(c3[k]), { w: 'saw', a: 0.02, d: 0.3, s: 0.7, r: 0.2, lp: 1500, lpe: 1, v: 0.1 });
      voice(b, false, 1.02, 1.3, mtof(36), { w: 'tri', a: 0.01, d: 0.4, s: 0.7, r: 0.2, v: 0.4 });
      kick(b, false, 0, 0.9); kick(b, false, 0.36, 0.8); kick(b, false, 0.72, 0.8);
      for (k = 0; k < 4; k++) snare(b, false, 0.87 + k * 0.037, 0.35 + k * 0.1);
      kick(b, false, 1.02, 1.1); crash(b, false, 1.02, 0.4);
      return b;
    }],
    defeat: [0.6, 1, function () {
      var b = buf(2.5);
      var mel = [[0, 0.36, 76], [0.4, 0.36, 74], [0.8, 0.36, 72], [1.2, 0.32, 71], [1.55, 0.75, 69]];
      for (var k = 0; k < mel.length; k++) {
        voice(b, false, mel[k][0], mel[k][1], mtof(mel[k][2]), { w: 'tri', v: 0.35, a: 0.02, d: 0.2, s: 0.7, r: 0.25, vib: 0.012, vd: 0.2 });
        voice(b, false, mel[k][0], mel[k][1], mtof(mel[k][2] - 12), { w: 'sin', v: 0.2, a: 0.02, d: 0.2, s: 0.7, r: 0.25 });
      }
      var chs = [[0, 0.8, [57, 60, 64]], [0.8, 0.75, [53, 57, 60]], [1.55, 0.75, [45, 52, 57, 60]]];
      for (k = 0; k < chs.length; k++) for (var i = 0; i < chs[k][2].length; i++)
        uni(b, false, chs[k][0], chs[k][1], mtof(chs[k][2][i] - 12), { w: 'saw', a: 0.1, d: 0.3, s: 0.8, r: 0.35, lp: 700, v: 0.12 }, 2, 12);
      return b;
    }],
    tele: [0.65, 2, function () {
      var b = buf(0.75);
      voice(b, false, 0, 0.45, 300, { w: 'sin', v: 0.5, r: 0, env: sinEnv, fn: function (x, t) { return (300 + 1700 * x * x) * (1 + 0.15 * Math.sin(TAU * 30 * t)); } });
      voice(b, false, 0.25, 0.45, 2000, { w: 'tri', f2: 300, v: 0.25, r: 0, env: sinEnv, vib: 0.1, vr: 25, vd: 0.01 });
      noise(b, false, 0, 0.7, { v: 0.25, mode: 'bp', f: 2500, f2: 500, q: 0.3, env: sinEnv });
      return b;
    }],
    summon: [0.85, 1, function () {
      var b = buf(1.55), ch = [36, 43, 48, 51, 54];
      for (var k = 0; k < ch.length; k++) uni(b, false, 0, 1.05, mtof(ch[k]), { w: 'saw', a: 0.8, d: 0.2, s: 1, r: 0.4, lp: 400, vib: 0.01, vr: 3, v: 0.2 }, 2, 16);
      noise(b, false, 0, 1.1, { v: 0.5, mode: 'lp', f: 300, f2: 2800, env: function (x) { return x * x * x; } });
      voice(b, false, 1.08, 0.45, 55, { w: 'sin', f2: 28, v: 0.9, r: 0, env: decEnv(2) });
      voice(b, false, 1.08, 0.45, 622, { w: 'sin', v: 0.15, a: 0.002, d: 0.4, s: 0.5, r: 0.02, dec: 4 });
      voice(b, false, 1.08, 0.45, 440, { w: 'sin', v: 0.12, a: 0.002, d: 0.4, s: 0.5, r: 0.02, dec: 4 });
      return b;
    }],
    crowd: [0.7, 1, function () {
      var b = buf(2.3), k;
      var sw = function (x) { return x < 0.2 ? x / 0.2 : x > 0.75 ? 1 - (x - 0.75) / 0.25 * 0.95 : 1; };
      for (k = 0; k < 6; k++) noise(b, false, R() * 0.05, 2.25, { v: 0.3, mode: 'bp', f: 350 + k * 260, q: 0.5 + R() * 0.4, am: 0.5, amr: 2 + R() * 5, env: sw });
      for (k = 0; k < 4; k++) voice(b, false, 0.1 + R() * 1, 0.6 + R() * 0.4, 700 + R() * 500, { w: 'tri', f2: 1100 + R() * 500, v: 0.035, a: 0.1, d: 0.2, s: 0.8, r: 0.2, vib: 0.03, vr: 6 });
      for (k = 0; k < 55; k++) {
        var t = 0.1 + R() * 1.8;
        noise(b, false, t, 0.035, { v: 0.25 + R() * 0.3, mode: 'bp', f: 1100 + R() * 900, q: 0.6, dec: 70 });
      }
      return b;
    }],
    // ---- spells.js (Ren's mote) ----
    mote: [0.4, 3, function () {
      var b = buf(0.14);
      voice(b, false, 0, 0.1, 1700, { w: 'sin', f2: 2600, v: 0.5, a: 0.002, d: 0.1, s: 0, r: 0.02 });
      noise(b, false, 0, 0.1, { v: 0.35, mode: 'bp', f: 3200, f2: 1400, q: 0.6, env: decEnv(2) });
      return b;
    }],
    lancet: [0.5, 3, function () {
      var b = buf(0.18);
      voice(b, false, 0, 0.12, 1500, { w: 'saw', f2: 420, v: 0.35, a: 0.001, d: 0.12, s: 0, r: 0.02, lp: 3000 });
      voice(b, false, 0, 0.1, 2600, { w: 'sin', f2: 1800, v: 0.3, a: 0.001, d: 0.1, s: 0, r: 0.02 });
      noise(b, false, 0, 0.12, { v: 0.5, mode: 'hp', f: 2500, dec: 30 });
      return b;
    }],
    blink: [0.55, 2, function () {
      var b = buf(0.26);
      noise(b, false, 0, 0.22, { v: 0.8, mode: 'bp', f: 3400, f2: 500, q: 0.5, env: function (x) { return x < 0.1 ? x / 0.1 : Math.pow(1 - x, 1.5); } });
      voice(b, false, 0.02, 0.2, 2400, { w: 'sin', f2: 1100, v: 0.25, a: 0.002, d: 0.2, s: 0, r: 0.02 });
      return b;
    }],
    snap: [0.45, 3, function () {
      var b = buf(0.1);
      noise(b, false, 0, 0.04, { v: 0.8, mode: 'hp', f: 3000, dec: 60 });
      voice(b, false, 0, 0.07, 3200, { w: 'sin', f2: 1500, v: 0.35, a: 0.001, d: 0.07, s: 0, r: 0.01 });
      return b;
    }],
    volley: [0.6, 2, function () {
      var b = buf(0.55), ns = [84, 86, 88, 91, 93, 96];
      noise(b, false, 0, 0.45, { v: 0.4, mode: 'bp', f: 600, f2: 3200, q: 0.5, env: sinEnv });
      for (var k = 0; k < ns.length; k++) voice(b, false, k * 0.035, 0.25, mtof(ns[k]), { w: 'sin', v: 0.16, a: 0.002, d: 0.25, s: 0, r: 0.03, dec: 7 });
      voice(b, false, 0, 0.3, 90, { w: 'sin', f2: 45, v: 0.5, r: 0, env: decEnv(2) });
      return b;
    }],
    charge: [0.55, 1, function () {
      var b = buf(0.5);
      voice(b, false, 0, 0.47, 300, { w: 'sin', v: 0.4, r: 0, env: function (x) { return x * x; }, fn: function (x, t) { return (300 + 1600 * x * x) * (1 + 0.03 * Math.sin(TAU * 40 * t)); } });
      voice(b, false, 0, 0.47, 150, { w: 'saw', v: 0.15, r: 0, lp: 900, env: function (x) { return x; }, fn: function (x) { return 150 + 500 * x; } });
      noise(b, false, 0, 0.47, { v: 0.3, mode: 'bp', f: 500, f2: 4000, q: 0.4, env: function (x) { return x * x; } });
      return b;
    }],
    lance: [0.9, 2, function () {
      var b = buf(0.6);
      noise(b, false, 0, 0.55, { v: 1, mode: 'lp', f: 3600, f2: 200, env: function (x) { return x < 0.01 ? x / 0.01 : Math.pow(1 - x, 2.5); } });
      noise(b, false, 0, 0.06, { v: 0.8, mode: 'hp', f: 3000, dec: 50 });
      voice(b, false, 0, 0.45, 130, { w: 'sin', f2: 38, v: 0.9, r: 0, env: decEnv(2) });
      voice(b, false, 0, 0.3, 3000, { w: 'saw', f2: 600, v: 0.18, a: 0.001, d: 0.3, s: 0, r: 0.02, lp: 4000 });
      drive(b, 2.2);
      return b;
    }],
    halo: [0.55, 1, function () {
      var b = buf(0.7), ns = [76, 81, 83, 88];
      for (var k = 0; k < ns.length; k++) voice(b, false, k * 0.03, 0.6, mtof(ns[k]), { w: 'sin', v: 0.2, a: 0.004, d: 0.6, s: 0, r: 0.05, dec: 4, vib: 0.004, vr: 6 });
      noise(b, false, 0, 0.4, { v: 0.2, mode: 'hp', f: 3000, env: sinEnv });
      return b;
    }],
    eat: [0.35, 3, function () {
      var b = buf(0.09);
      noise(b, false, 0, 0.06, { v: 0.6, mode: 'bp', f: 2200, q: 0.5, dec: 50 });
      voice(b, false, 0, 0.06, 1100, { w: 'sin', f2: 500, v: 0.35, a: 0.001, d: 0.06, s: 0, r: 0.01 });
      return b;
    }],
    sigil: [0.8, 1, function () {
      var b = buf(1.1), ns = [60, 67, 74, 79, 86];
      voice(b, false, 0, 1, 55, { w: 'saw', v: 0.35, lp: 500, r: 0, env: function (x) { return Math.sin(Math.PI * Math.min(1, x * 1.6)) * (1 - x * 0.5); } });
      voice(b, false, 0, 0.5, 40, { w: 'sin', v: 0.8, r: 0, env: decEnv(2) });
      for (var k = 0; k < ns.length; k++) voice(b, false, 0.08 + k * 0.09, 0.7, mtof(ns[k]), { w: 'sin', v: 0.13, a: 0.01, d: 0.7, s: 0, r: 0.05, dec: 3 });
      noise(b, false, 0, 1, { v: 0.3, mode: 'bp', f: 300, f2: 3000, q: 0.4, env: sinEnv });
      return b;
    }],
    open: [0.35, 3, function () {
      var b = buf(0.25);
      voice(b, false, 0, 0.22, 2093, { w: 'sin', v: 0.3, a: 0.001, d: 0.22, s: 0, r: 0.02, dec: 9 });
      voice(b, false, 0, 0.22, 3136, { w: 'sin', v: 0.15, a: 0.001, d: 0.2, s: 0, r: 0.02, dec: 12 });
      return b;
    }],
    star: [0.65, 3, function () {
      var b = buf(0.32);
      voice(b, false, 0, 0.07, 2400, { w: 'sin', f2: 700, v: 0.25, a: 0.001, d: 0.07, s: 0.5, r: 0.01 });
      voice(b, false, 0.06, 0.25, 120, { w: 'sin', v: 0.9, r: 0, fn: function (x, t) { return 45 + 120 * Math.exp(-t * 25); }, env: decEnv(2) });
      noise(b, false, 0.06, 0.22, { v: 0.6, mode: 'lp', f: 3000, f2: 300, dec: 18 });
      drive(b, 1.8);
      return b;
    }],
    // loot hitting the ground: Epic shimmer, Legendary bell chime, Mythical choir swell (D4-style drop calls)
    dropE: [0.5, 2, function () {
      var b = buf(0.9), ns = [79, 83, 86, 91];
      for (var k = 0; k < ns.length; k++) voice(b, false, k * 0.045, 0.5, mtof(ns[k]), { w: 'sin', v: 0.22, a: 0.002, d: 0.5, s: 0, r: 0.05, dec: 5 });
      echo(b, 0.11, 0.35, 3);
      return b;
    }],
    dropL: [0.7, 2, function () {
      var b = buf(1.8), ns = [76, 83, 88];
      for (var k = 0; k < ns.length; k++) {
        var f = mtof(ns[k]);
        voice(b, false, k * 0.07, 1.3, f, { w: 'sin', v: 0.28, a: 0.002, d: 1.3, s: 0, r: 0.1, dec: 2.6 });
        voice(b, false, k * 0.07, 1.1, f * 2.76, { w: 'sin', v: 0.08, a: 0.001, d: 1.1, s: 0, r: 0.05, dec: 5 });
        voice(b, false, k * 0.07, 0.9, f * 5.4, { w: 'sin', v: 0.04, a: 0.001, d: 0.9, s: 0, r: 0.05, dec: 8 });
      }
      voice(b, false, 0, 0.4, 70, { w: 'sin', v: 0.5, r: 0, fn: function (x, t) { return 45 + 60 * Math.exp(-t * 14); }, env: decEnv(2) });
      echo(b, 0.16, 0.3, 3);
      return b;
    }],
    dropM: [0.85, 1, function () {
      var b = buf(2.6), ch = [64, 71, 76, 80, 83, 88];
      for (var k = 0; k < ch.length; k++) uni(b, false, k * 0.05, 1.6, mtof(ch[k]), { w: 'saw', a: 0.25, d: 0.4, s: 0.7, r: 0.6, lp: 1800, lpe: 1.5, lpr: 2, v: 0.09, vib: 0.006, vr: 5 }, 3, 12);
      for (k = 0; k < 5; k++) voice(b, false, 0.02 + k * 0.08, 1.2, mtof(88 + [0, 3, 7, 12, 15][k]), { w: 'sin', v: 0.1, a: 0.002, d: 1.2, s: 0, r: 0.1, dec: 3 });
      voice(b, false, 0, 0.6, 60, { w: 'sin', v: 0.7, r: 0, fn: function (x, t) { return 38 + 70 * Math.exp(-t * 10); }, env: decEnv(2) });
      noise(b, false, 0, 0.5, { v: 0.25, mode: 'lp', f: 1800, f2: 200, dec: 6 });
      echo(b, 0.21, 0.3, 4);
      return b;
    }],
    // Unmeasured (above Mythical): low boom, rising choir, bright bell run, long glassy tail
    dropU: [0.95, 1, function () {
      var b = buf(3.6), ch = [57, 64, 69, 73, 76, 81, 85, 88], k;
      voice(b, false, 0, 0.9, 50, { w: 'sin', v: 0.9, r: 0, fn: function (x, t) { return 32 + 90 * Math.exp(-t * 7); }, env: decEnv(1.5) });
      noise(b, false, 0, 0.8, { v: 0.3, mode: 'lp', f: 2400, f2: 150, dec: 4 });
      for (k = 0; k < ch.length; k++) uni(b, false, 0.12 + k * 0.06, 2.3, mtof(ch[k]), { w: 'saw', a: 0.4, d: 0.5, s: 0.75, r: 0.9, lp: 2200, lpe: 1.6, lpr: 2, v: 0.075, vib: 0.007, vr: 5 }, 3, 14);
      var run = [88, 92, 95, 100, 104, 107, 112];
      for (k = 0; k < run.length; k++) {
        var f = mtof(run[k]);
        voice(b, false, 0.25 + k * 0.07, 1.4, f, { w: 'sin', v: 0.11, a: 0.002, d: 1.4, s: 0, r: 0.1, dec: 2.4 });
        voice(b, false, 0.25 + k * 0.07, 1.0, f * 2.76, { w: 'sin', v: 0.035, a: 0.001, d: 1, s: 0, r: 0.05, dec: 5 });
      }
      noise(b, false, 0.3, 2.6, { v: 0.12, mode: 'hp', f: 5000, env: sinEnv });
      echo(b, 0.23, 0.35, 5);
      return b;
    }],
    text: [0.2, 3, function () {
      var b = buf(0.035);
      voice(b, false, 0, 0.025, 880, { w: 'sq', duty: 0.5, v: 0.4, r: 0, env: decEnv(2) });
      return b;
    }]
  };

  // ---------- playback ----------
  function silentUrl() { return URL.createObjectURL(wav(new Float32Array(1102))); }
  function unlock(el) {
    try {
      el.muted = true;
      var p = el.play();
      if (p && p.then) p.then(function () {
        if (el._claimed) { el.muted = false; return; }
        try { el.pause(); el.currentTime = 0; } catch (e) { }
        el.muted = false;
      }).catch(function () { el.muted = false; });
      else el.muted = false;
    } catch (e) { try { el.muted = false; } catch (e2) { } }
  }
  /* ---- synthesis off the main thread: the same source runs in a Worker ---- */
  if (typeof window === 'undefined') {
    self.onmessage = function (e) {
      var d = e.data, blob = null;
      try {
        if (d.k === 't') blob = wav(TRACKS[d.name]());
        else { var df = SFX[d.name]; blob = wav(finish(df[2](), df[0], 4)); }
      } catch (er) { blob = null; }
      self.postMessage({ k: d.k, name: d.name, blob: blob });
    };
    return;
  }
  var W = null, wWait = {};
  try {
    var wsrc = '(' + ASCAUDIO.toString() + ')()';
    W = new Worker(URL.createObjectURL(new Blob([wsrc], { type: 'text/javascript' })));
    W.onmessage = function (e) {
      var d = e.data; delete wWait[d.k + d.name];
      if (!d.blob) { W = null; try { if (d.k === 't' && cur === d.name) { delete trackUrls[d.name]; playMusic(); } } catch (e) { } return; }
      var url = URL.createObjectURL(d.blob);
      if (d.k === 't') { trackUrls[d.name] = url; if (cur === d.name) playMusic(); }
      else { var pl = pools[d.name]; if (pl) setPool(pl, url); }
    };
    W.onerror = function () { W = null; wWait = {}; try { if (cur) playMusic(); } catch (e) { } };
  } catch (e) { W = null; }
  function wReq(k, name) {
    if (!W) return false;
    if (wWait[k + name]) return true;
    try { wWait[k + name] = 1; W.postMessage({ k: k, name: name }); return true; } catch (e) { W = null; return false; }
  }
  var trackLoad = {};
  // base64 -> bytes without a slow per-byte loop on the main thread
  function b64(str, mime) {
    if (typeof fetch === 'function') return fetch('data:' + mime + ';base64,' + str).then(function (r) { return r.arrayBuffer(); });
    return new Promise(function (ok) { var bin = atob(str), u8 = new Uint8Array(bin.length); for (var q = 0; q < bin.length; q++) u8[q] = bin.charCodeAt(q); ok(u8.buffer); });
  }
  /* Streamed tracks: real recorded music kept next to the page (en/music/), fetched whole the first time
     it is needed (the offline helper keeps a copy). If it can't load (offline, first visit), the built-in
     track named as the fallback plays instead. Credits are in Settings. */
  var STREAM = { streets: ['music/streets.m4a', 'battle'], under: ['music/under.m4a', 'tense'], bossEpic: ['music/boss-epic.m4a', 'boss'] };
  var streamBad = {};
  function buildTrack(name) {
    if (trackUrls[name]) return trackUrls[name];
    var st = STREAM[name];
    if (st) {
      if (streamBad[name]) return buildTrack(st[1]);
      if (!trackLoad[name] && typeof fetch === 'function') {
        trackLoad[name] = 1;
        fetch(st[0]).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (b) {
          trackUrls[name] = URL.createObjectURL(new Blob([b], { type: 'audio/mp4' }));
          if (cur === name) { if (musicEl) musicEl._trk = null; playMusic(); }
        }).catch(function () { streamBad[name] = 1; if (cur === name) playMusic(); });
      } else if (typeof fetch !== 'function') { streamBad[name] = 1; return buildTrack(st[1]); }
      return null;
    }
    try {
      var mr = window.ASC && ASC.MUSREC && ASC.MUSREC[name];
      if (mr) {
        // unpack in the background (a byte loop over a 1 MB track froze iPhones for a moment)
        if (!trackLoad[name]) {
          trackLoad[name] = 1;
          b64(mr, 'audio/mp4').then(function (ab) {
            trackUrls[name] = URL.createObjectURL(new Blob([ab], { type: 'audio/mp4' }));
            if (cur === name || (STREAM[cur] && STREAM[cur][1] === name)) playMusic();
          }).catch(function () { trackLoad[name] = 0; });
        }
        return null;
      }
    } catch (e) { }
    if (!TRACKS[name]) return null;
    if (wReq('t', name)) return null;
    try { trackUrls[name] = URL.createObjectURL(wav(TRACKS[name]())); } catch (e) { trackUrls[name] = null; }
    return trackUrls[name];
  }
  function playMusic() {
    try {
      if (!musicEl || !cur || !musicOn) return;
      if (typeof document !== 'undefined' && document.hidden) return;
      var url = buildTrack(cur);
      if (!url) return;
      if (musicEl._trk !== cur || musicEl._u !== url) { musicEl.src = url; musicEl._trk = cur; musicEl._u = url; musicEl.loop = true; try { musicEl.currentTime = 0; } catch (e) { } }
      musicEl._claimed = true; musicEl.muted = false;
      var p = musicEl.play();
      pending = false;
      if (p && p.catch) p.catch(function () { pending = true; });
    } catch (e) { pending = true; }
  }
  function stopMusic() { try { if (musicEl) musicEl.pause(); } catch (e) { } }
  function bgBuild() {
    bgTimer = null;
    for (var s in LAZY) if (pools[s] && !pools[s].built) {
      buildSfx(s);
      bgTimer = setTimeout(bgBuild, W ? 0 : 60);
      return;
    }
    for (var k in TRACKS) if (!(k in trackUrls)) {
      buildTrack(k);
      if (W) { if (!(k in trackUrls)) trackUrls[k] = undefined; }
      bgTimer = setTimeout(bgBuild, W ? 0 : 250);
      return;
    }
  }

  var LAZY = { dropU: 1, dropM: 1, dropL: 1, awaken: 1, bossRoar: 1, rankup: 1, victory: 1, defeat: 1, summon: 1, crowd: 1 };
  var silent = null;
  var POOLN = { orb: 3, loot: 2, page: 2 };
  function REC(n) { try { return (SET_REC && window.ASC && ASC.SFXREC && ASC.SFXREC[n]) || null; } catch (e) { return null; } }
  var SET_REC = true;
  function buildSfx(name) {
    var pl = pools[name];
    if (!pl || pl.built) return;
    pl.built = true;
    var rec = REC(name);
    if (rec) {
      try {
        pl.dec = true;
        b64(rec, 'audio/mpeg').then(function (ab) { pl.dec = false; setPool(pl, URL.createObjectURL(new Blob([ab], { type: 'audio/mpeg' }))); })
          .catch(function () { pl.dec = false; pl.built = false; });
        return;
      } catch (e) { pl.dec = false; }
    }
    if (!SFX[name]) return;
    if (wReq('s', name)) return;
    pl.ready = true;
    try {
      var def = SFX[name], url = URL.createObjectURL(wav(finish(def[2](), def[0], 4)));
      setPool(pl, url);
    } catch (e) { }
  }
  /* iPhone smoothness: sound effects play through Web Audio (one shared mixer, decoded once),
     not through dozens of <audio> elements that each pause/seek/play per hit and stall Safari.
     <audio> elements stay only as a fallback when Web Audio is missing or a decode fails. */
  var AC = null, GAIN = null, firstQ = [];
  function mkEls(pl, url) {
    if (!pl.els.length) for (var k = 0; k < (pl.n || 2); k++) { var el = new Audio(); el.preload = 'auto'; pl.els.push(el); }
    for (var j = 0; j < pl.els.length; j++) pl.els[j].src = url;
    pl.ready = true;
  }
  function setPool(pl, url) {
    if (!AC) { mkEls(pl, url); return; }
    pl.ready = false; pl.dec = true;
    try {
      fetch(url).then(function (r) { return r.arrayBuffer(); }).then(function (ab) {
        return new Promise(function (ok, no) { var pr = AC.decodeAudioData(ab, ok, no); if (pr && pr.then) pr.then(ok, no); });
      }).then(function (buf) { pl.buf = buf; pl.ready = true; pl.dec = false; }).catch(function () { pl.dec = false; mkEls(pl, url); });
    } catch (e) { pl.dec = false; mkEls(pl, url); }
  }
  function wake() { try { if (AC && AC.state !== 'running' && !(typeof document !== 'undefined' && document.hidden)) AC.resume(); } catch (e) { } }

  function init() {
    if (inited) return;
    inited = true;
    try {
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { }
      silent = silentUrl();
      try {
        var ACC = window.AudioContext || window.webkitAudioContext;
        if (ACC) {
          AC = new ACC({ latencyHint: 'interactive' }); GAIN = AC.createGain(); GAIN.gain.value = 1; GAIN.connect(AC.destination);
          ['touchstart', 'touchend', 'pointerdown', 'click', 'keydown'].forEach(function (ev) { document.addEventListener(ev, wake, true); });
          document.addEventListener('visibilitychange', function () { try { if (document.hidden) AC.suspend(); else wake(); } catch (e) { } });
          wake();
        }
      } catch (e) { AC = null; }
      var names = Object.keys(SFX), rk = Object.keys((window.ASC && ASC.SFXREC) || {});
      for (var ri = 0; ri < rk.length; ri++) if (names.indexOf(rk[ri]) < 0) names.push(rk[ri]);
      for (var ni = 0; ni < names.length; ni++) {
        var name = names[ni];
        try {
          var def = SFX[name] || [1, POOLN[name] || 2], pool = [];
          if (!AC) for (var k = 0; k < def[1]; k++) {
            var el = new Audio(); el.preload = 'auto'; el.src = silent; pool.push(el);
          }
          pools[name] = { els: pool, i: 0, built: false, n: def[1], live: 0, last: 0 };
          // short/common sounds are synthesized now; long rare ones (LAZY) in the background
          if (!LAZY[name]) firstQ.push(name);
          for (k = 0; k < pool.length; k++) unlock(pool[k]);
        } catch (e) { }
      }
      // build the common sounds a few at a time so the tap that starts audio never stalls the screen
      (function step() { for (var c = 0; c < 3 && firstQ.length; c++) { var n = firstQ.shift(); if (pools[n] && !pools[n].built) buildSfx(n); } if (firstQ.length) setTimeout(step, 30); })();
      musicEl = new Audio(); musicEl.preload = 'auto'; musicEl.loop = true; musicEl.src = silent;
      unlock(musicEl);
      try {
        var retry = function () { if (pending) playMusic(); };
        ['touchend', 'pointerup', 'click', 'keydown'].forEach(function (ev) { document.addEventListener(ev, retry, true); });
        document.addEventListener('visibilitychange', function () {
          if (document.hidden) stopMusic(); else playMusic();
        });
      } catch (e) { }
      api.ready = true;
      if (cur) playMusic();
      bgTimer = setTimeout(bgBuild, W ? 50 : 300);
    } catch (e) { }
  }
  var VARY = { hit: .16, hit2: .16, hit3: .16, crit: .1, kthud: .12, enemyDie: .14, coin: .1, slash: .1, swW1: .12, swW2: .12, swW3: .12, swHit: .14 };
  function sfx(name) {
    try {
      if (!sfxOn || !pools[name]) return;
      var pl = pools[name];
      if (!pl.built || (!pl.ready && !W && !pl.dec)) { pl.built = false; buildSfx(name); }
      if (!pl.ready) return;
      if (pl.buf && AC) {
        wake();
        var now = AC.currentTime;
        if (now - pl.last < 0.03 || pl.live >= (pl.n || 2) + 1) return;
        pl.last = now; pl.live++;
        var src = AC.createBufferSource(); src.buffer = pl.buf; src.connect(GAIN);
        if (VARY[name]) src.playbackRate.value = 1 + (Math.random() - 0.5) * VARY[name]; // small pitch change so repeated hits never sound the same
        src.onended = function () { pl.live = Math.max(0, pl.live - 1); try { src.disconnect(); } catch (e) { } };
        src.start(0);
        return;
      }
      if (!pl.els.length) return;
      var el = pl.els[pl.i];
      pl.i = (pl.i + 1) % pl.els.length;
      el._claimed = true; el.muted = false;
      try { el.pause(); } catch (e) { }
      try { el.currentTime = 0; } catch (e) { }
      var p = el.play();
      if (p && p.catch) p.catch(function () { });
    } catch (e) { }
  }
  function music(name) {
    try {
      name = name || null;
      if (name && !TRACKS[name] && !STREAM[name] && !(window.ASC && ASC.MUSREC && ASC.MUSREC[name])) return;
      if (name === cur && (!musicOn || !musicEl || !musicEl.paused)) return;
      cur = name;
      if (!cur) { stopMusic(); pending = false; return; }
      if (musicEl) { stopMusic(); playMusic(); }
    } catch (e) { }
  }
  function setOn(s, m) {
    try {
      sfxOn = !!s;
      var was = musicOn; musicOn = !!m;
      if (!musicOn) stopMusic(); else if (!was || (musicEl && musicEl.paused)) playMusic();
    } catch (e) { }
  }

  var api = { init: init, sfx: sfx, music: music, setOn: setOn, ready: false };
  window.ASC = window.ASC || {};
  ASC.audio = api;
})();

