#!/usr/bin/env python3
"""Bake ordinary enemy bodies (ASC.ENB) from Flare monster art (flarerpg.org, Clint Bellanger and the Flare team, CC-BY-SA 3.0).
Uses the same baker as bake_bosses.py. Usage:
    python3 tools/cast-bodies/bake_enemies.py /path/to/flare-game [type ...]
Reads enemies.json; writes src/assets/cast/e_<type>.webp and merges the types into src/js/sprites/enemy-bodies.js
(the 3D-baked late enemies already in that file are kept)."""
import sys, os, json
HERE = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(os.path.join(HERE, '..', '..'))
FGROOT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/fg'; ONLY = set(sys.argv[2:])
sys.argv = [sys.argv[0], FGROOT]
sys.path.insert(0, HERE)
import bake_bosses as bb

def main():
    es = json.load(open(os.path.join(HERE, 'enemies.json')))
    jsf = os.path.join(REPO, 'src', 'js', 'sprites', 'enemy-bodies.js'); t = open(jsf).read()
    i = t.find('/*DATA*/') + 8; data, end = json.JSONDecoder().raw_decode(t[i:]); head = t[:i]; tail = t[i + end:]
    for tid, e in es.items():
        if tid.startswith('_') or (ONLY and tid not in ONLY): continue
        d = bb.bake('tmp_' + tid, e)
        src = os.path.join(REPO, 'src', 'assets', 'cast', 'b_tmp_' + tid + '.webp'); dst = os.path.join(REPO, 'src', 'assets', 'cast', 'e_' + tid + '.webp')
        os.replace(src, dst); d['u'] = 'cast/e_' + tid + '.webp'; data[tid] = d
    if 'Flare' not in head:
        head = head.replace('/* Late-game enemy bodies:', '/* Enemy bodies. imp, volley, cart: Flare (flarerpg.org) monster art by Clint Bellanger and the Flare team, CC-BY-SA 3.0, baked by tools/cast-bodies/bake_enemies.py.\n   Late-game enemy bodies:', 1)
    open(jsf, 'w').write(head + json.dumps(data, separators=(',', ':')) + tail)

if __name__ == '__main__':
    main()
