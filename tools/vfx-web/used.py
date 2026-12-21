"""Writes tools/vfx-web/USED.json: the library entries (build_lib.py) that the game's code names. Run before build_lib.py."""
import re, glob, json, os, sys
sys.argv = ['x']; sys.path.insert(0, os.path.dirname(__file__))
import build_lib as b
keys = set(b.FLIP) | set(b.TEX) | set(b.EXTRA)
R = os.path.join(os.path.dirname(__file__), '..', '..')
src = ''.join(open(f).read() for f in glob.glob(os.path.join(R, 'src/js/**/*.js'), recursive=True) if 'vfx-lib' not in f)
used = sorted(k for k in keys if re.search(r"['\"]" + re.escape(k) + r"['\"]", src))
json.dump(used, open(os.path.join(os.path.dirname(__file__), 'USED.json'), 'w'), indent=0)
print(len(used), 'used')
