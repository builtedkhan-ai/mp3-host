"""The pickaxe in Ren's hands: a downloaded CC0 3D pickaxe rendered for every frame and turn of his own two-handed swing.
ren-body.js holds, per swing frame and turn, where the hands are and where a held weapon points (A.REN.hd.swing); this
script fits the swing's real 3D angle to that and renders the pickaxe at it, one set per pick tier (head metal).
<bpy python> tools/mine-art/pick.py <outdir>  then sprites.py packs it."""
import sys, os, re, json, math; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True); TIERS = [int(x) for x in (sys.argv[2] if len(sys.argv) > 2 else '0123456')]
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../src/js/sprites/ren-body.js')).read()
hd = json.loads(re.search(r'hd:\{"swing":(\[.*?\]\]\])', src).group(1)); E30 = math.radians(30)
def fwd(d): a = (d - 4) * math.pi / 4; return mathutils.Vector((math.cos(a), -math.sin(a), 0))
Z = mathutils.Vector((0, 0, 1))
def handle(d, phi, psi):
    F = fwd(d); S = F.cross(Z); return (F * math.cos(phi) * math.cos(psi) + S * math.cos(phi) * math.sin(psi) + Z * math.sin(phi)).normalized()
def scr(v): return (v.x, -(v.y * math.sin(E30) + v.z * math.cos(E30)))
fit = []
for f in range(6):
    best = None
    for pi_ in range(-18, 37):
        for ps in range(-12, 13):
            phi, psi = math.radians(pi_ * 5), math.radians(ps * 5); e = 0
            for d in range(8):
                h = hd[f][d]; tx, ty = h[2] - h[0], h[3] - h[1]; L = math.hypot(tx, ty); x, y = scr(handle(d, phi, psi)); e += (x * 40 - tx) ** 2 + (y * 40 - ty) ** 2
            if best is None or e < best[0]: best = (e, phi, psi)
    fit.append(best[1:]); print('frame', f, [round(math.degrees(v)) for v in best[1:]], round(best[0]))
# a pickaxe bites in front of Ren: keep the swing's height, take out most of the sword's sideways follow-through
fit = [(p, s * .25) for p, s in fit]; fit[4] = (math.radians(-18), fit[4][1]); fit[5] = (math.radians(-34), fit[5][1])
s = reset(16); before = set(bpy.data.objects)
bpy.ops.import_scene.fbx(filepath=find('Tools.fbx')) if hasattr(bpy.ops.import_scene, 'fbx') else bpy.ops.wm.fbx_import(filepath=find('Tools.fbx'))
new = [o for o in bpy.data.objects if o not in before and o.type == 'MESH']; print([(o.name, [round(v, 2) for v in o.dimensions]) for o in new])
o = [o for o in new if 'pick' in o.name.lower()][0]
for q in new:
    if q is not o: bpy.data.objects.remove(q)
me = o.data; M = o.matrix_world.copy(); vs = [M @ v.co for v in me.vertices]
o.parent = None; o.matrix_world = mathutils.Matrix.Identity(4)
for v, c in zip(me.vertices, vs): v.co = c
ext = [max(c[i] for c in vs) - min(c[i] for c in vs) for i in range(3)]; order = sorted(range(3), key=lambda i: ext[i]); thin = order[0]
# handle axis = the long axis along which the ends differ most in width (head at one end)
def width(ax, other, top):
    lo = min(c[ax] for c in vs); hi = max(c[ax] for c in vs); sel = [c[other] for c in vs if ((c[ax] - lo) / (hi - lo) > .8) == top and ((c[ax] - lo) / (hi - lo) > .8 or (c[ax] - lo) / (hi - lo) < .2)]
    return max(sel) - min(sel) if sel else 0
a, b = order[1], order[2]
ha = a if abs(width(a, b, True) - width(a, b, False)) > abs(width(b, a, True) - width(b, a, False)) else b; hb = b if ha == a else a
up = 1 if width(ha, hb, True) > width(ha, hb, False) else -1
mid = [(max(c[i] for c in vs) + min(c[i] for c in vs)) / 2 for i in range(3)]; lo = min(up * c[ha] for c in vs); hi = max(up * c[ha] for c in vs); L = hi - lo
hx = [c for c in vs if up * c[ha] < lo + L * .5]; cb = sum(c[hb] for c in hx) / len(hx)
for v in me.vertices:  # local frame: z along the handle from the grip, x across the head, y thin
    c = v.co.copy(); v.co = ((c[hb] - cb) / L, (c[thin] - mid[thin]) / L, (up * c[ha] - lo) / L - .13)
def mat(n, col, metal, rough, em=None):
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*[(c / 255) ** 2.2 for c in col], 1)
    b.inputs['Metallic'].default_value = metal; b.inputs['Roughness'].default_value = rough
    if em: b.inputs['Emission Color'].default_value = (*[(c / 255) ** 2.2 for c in em], 1); b.inputs['Emission Strength'].default_value = .55
    return m
wood = mat('wood', (128, 82, 46), 0, .7)
HEAD = [((120, 112, 104), .35, .6, None), ((205, 112, 62), .55, .38, None), ((172, 178, 188), .6, .33, None), ((226, 178, 84), .55, .3, None), ((140, 186, 236), .5, .25, (40, 70, 110)), ((92, 168, 126), .5, .25, (20, 70, 50)), ((176, 110, 236), .3, .15, (90, 30, 150))]
s.camera.data.ortho_scale = 1
me.materials.clear(); me.materials.append(wood); me.materials.append(wood)
for p in me.polygons:  # the head is what sits far from the handle's line, or at its very top
    c = sum((me.vertices[i].co for i in p.vertices), mathutils.Vector()) / len(p.vertices); p.material_index = 1 if c.z > .8 - .13 - .06 else 0
LEN = 62  # battle units, whole pickaxe
R = 1.8; BOX = 150; meta = {}
for t in TIERS:
    me.materials[1] = mat('h%d' % t, *HEAD[t][:1], HEAD[t][1], HEAD[t][2], HEAD[t][3])
    for f in range(6):
        for d in range(8):
            H = handle(d, *fit[f]); side = fwd(d).cross(Z).normalized(); X = H.cross(side).normalized(); Y = H.cross(X).normalized()
            o.matrix_world = mathutils.Matrix(((X.x, Y.x, H.x, 0), (X.y, Y.y, H.y, 0), (X.z, Y.z, H.z, 0), (0, 0, 0, 1))) @ mathutils.Matrix.Scale(LEN, 4)
            camera((0, 0, 0), BOX, 30, int(BOX * R)); s.render.filepath = '%s/p%d_%d_%d.png' % (OUT, t, f, d); bpy.ops.render.render(write_still=True)
