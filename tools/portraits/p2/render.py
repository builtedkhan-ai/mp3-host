"""Render Part Two portrait bases with Blender (pypi bpy) from CC0 MakeHuman meshes.
Hair, brows, beards and fur are grown as strands; clothes are offset shells of the body (geo.py).
Usage: python render.py outdir [id ...]   (characters live in specs.py)"""
import sys, os, math, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy
from mathutils import Vector
import mh, geo
from PIL import Image

MH = mh.MH
MPFBTEX = os.environ.get('MPFBTEX', '/home/user/w/faces-dl/mpfb2/src/mpfb/data/textures')

def lin(h):
    if not isinstance(h, str): return list(h)[:3] + [1]
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]

def bl(P):  # MakeHuman dm, y up, +z forward -> Blender metres, z up, face toward -y
    P = np.asarray(P, float); return np.stack([P[..., 0], -P[..., 2], P[..., 1]], -1) * .1

def lower_arms(V, ang, piv=(2.0, 5.77), neck=7.0):
    sc = piv[0] / 2.0
    for s in (1, -1):
        p = np.array([piv[0] * s, piv[1]]); x = V[:, 0] * s
        w = np.clip((x - 1.35 * sc) / (1.1 * sc), 0, 1); w = w * w * (3 - 2 * w); w *= (V[:, 1] < neck)
        a = -ang * s * w; dx, dy = V[:, 0] - p[0], V[:, 1] - p[1]; c, sn = np.cos(a), np.sin(a)
        V[:, 0] = np.where(w > 0, p[0] + dx * c - dy * sn, V[:, 0]); V[:, 1] = np.where(w > 0, p[1] + dx * sn + dy * c, V[:, 1])
    return V

def mesh(name, V, F, UV=None, FT=None, mat=None, sub=1, smooth=True):
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(v) for v in bl(V)], [], [tuple(int(i) for i in f) for f in F])
    if UV is not None:
        uvl = me.uv_layers.new(name='UVMap'); loops = [i for ft in FT for i in ft]
        uvl.data.foreach_set('uv', np.array([UV[i] for i in loops], np.float32).ravel())
    me.update()
    for p in me.polygons: p.use_smooth = smooth
    ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob)
    if mat: me.materials.append(mat)
    if sub:
        m = ob.modifiers.new('sub', 'SUBSURF'); m.levels = m.render_levels = sub
    return ob

def solidify(ob, t):
    m = ob.modifiers.new('sol', 'SOLIDIFY'); m.thickness = t; m.offset = 1
    ob.modifiers.move(len(ob.modifiers) - 1, 0)
    return ob

def strands(name, S, r0, r1, mat):
    S = bl(S).astype(np.float32); n, k, _ = S.shape
    cv = bpy.data.hair_curves.new(name); cv.add_curves([k] * n)
    cv.attributes['position'].data.foreach_set('vector', S.ravel())
    ra = cv.attributes.new('radius', 'FLOAT', 'POINT')
    r = np.tile(np.linspace(r0, r1, k), n).astype(np.float32); ra.data.foreach_set('value', r)
    cv.materials.append(mat)
    ob = bpy.data.objects.new(name, cv); bpy.context.scene.collection.objects.link(ob)
    return ob

def fit_proxy(path, V):
    ref = None; rows = []; sc = {}; objf = None
    for ln in open(path):
        s = ln.split()
        if not s or s[0].startswith('#'): continue
        if s[0] in ('x_scale', 'y_scale', 'z_scale'): sc[s[0][0]] = (int(s[1]), int(s[2]), float(s[3]))
        elif s[0] == 'obj_file': objf = s[1]
        elif s[0] == 'verts': ref = 1; continue
        elif ref and len(s) == 9: rows.append([float(x) for x in s])
        elif ref and len(s) == 1: rows.append([float(s[0]), 0, 0, 1, 0, 0, 0, 0, 0])
        elif ref and s[0] in ('weights', 'delete_verts'): ref = None
    k = []
    for ax, i in (('x', 0), ('y', 1), ('z', 2)):
        a, b, d = sc[ax]; k.append(abs(V[a, i] - V[b, i]) / d)
    R = np.array(rows); idx = R[:, :3].astype(int); w = R[:, 3:6]; off = R[:, 6:9] * np.array(k)
    P = (V[idx] * w[..., None]).sum(1) + off
    PT, PF, PFT = [], [], []
    for ln in open(os.path.join(os.path.dirname(path), objf)):
        if ln.startswith('vt '): PT.append([float(x) for x in ln.split()[1:3]])
        elif ln.startswith('f '):
            p = [q.split('/') for q in ln.split()[1:]]
            PF.append([int(q[0]) - 1 for q in p]); PFT.append([int(q[1]) - 1 for q in p])
    return P, PF, np.array(PT), PFT

# ---------------- materials
def nodes(mat):
    mat.use_nodes = True; nt = mat.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    return nt, nt.nodes.new('ShaderNodeOutputMaterial')

def noise(nt, scale, detail=4, rough=.55, coord='Object'):
    tc = nt.nodes.new('ShaderNodeTexCoord'); n = nt.nodes.new('ShaderNodeTexNoise')
    n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = detail; n.inputs['Roughness'].default_value = rough
    nt.links.new(tc.outputs[coord], n.inputs['Vector']); return n

def m_skin(c):
    mat = bpy.data.materials.new('skin'); nt, out = nodes(mat); L = nt.links
    b = nt.nodes.new('ShaderNodeBsdfPrincipled'); L.new(b.outputs[0], out.inputs[0])
    base = [x * c.get('skinK', .78) for x in lin(c['skin'])[:3]] + [1]
    base = [min(1, base[0] * 1.06), base[1], base[2] * .94, 1]
    nz = noise(nt, 14, 5)
    ramp = nt.nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].color = [base[0] * .86, base[1] * .8, base[2] * .8, 1]
    ramp.color_ramp.elements[1].color = [min(1, base[0] * 1.04), base[1] * .97, base[2] * .95, 1]
    ramp.color_ramp.elements[0].position = .3; ramp.color_ramp.elements[1].position = .7
    L.new(nz.outputs['Fac'], ramp.inputs[0]); col = ramp.outputs[0]
    masks = [('mpfb_lips.jpg', c.get('lips', '#b36b62'), c.get('lipAmt', .5)),
             ('mpfb_eyelids.jpg', c.get('lids', '#8f6a5c'), c.get('lidAmt', .35)),
             ('mpfb_ears.jpg', c.get('ears', '#c98778'), .25),
             ('mpfb_face.jpg', c.get('cheek', '#d98f80'), c.get('cheekAmt', .12))]
    for mask, tint, amt in masks:
        p = os.path.join(MPFBTEX, mask)
        if not os.path.exists(p): continue
        im = nt.nodes.new('ShaderNodeTexImage'); im.image = bpy.data.images.load(p); im.image.colorspace_settings.name = 'Non-Color'
        mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'RGBA'; mix.blend_type = 'MIX'
        mt = nt.nodes.new('ShaderNodeMath'); mt.operation = 'MULTIPLY'; mt.inputs[1].default_value = amt
        L.new(im.outputs[0], mt.inputs[0]); L.new(mt.outputs[0], mix.inputs['Factor'])
        L.new(col, mix.inputs[6]); tl = lin(tint); mix.inputs[7].default_value = tl
        col = mix.outputs[2]
    if c.get('scalp'):  # stubble / shaved scalp darkening by object z
        tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'], sep.inputs[0])
        mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = c['scalp'][0]; mr.inputs['From Max'].default_value = c['scalp'][1]
        L.new(sep.outputs['Z'], mr.inputs['Value'])
        mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'RGBA'; mix.blend_type = 'MULTIPLY'
        mt = nt.nodes.new('ShaderNodeMath'); mt.operation = 'MULTIPLY'; mt.inputs[1].default_value = c['scalp'][2]
        L.new(mr.outputs[0], mt.inputs[0]); L.new(mt.outputs[0], mix.inputs['Factor'])
        L.new(col, mix.inputs[6]); mix.inputs[7].default_value = lin(c.get('scalpCol', '#5a4a44')); col = mix.outputs[2]
    L.new(col, b.inputs['Base Color'])
    b.inputs['Subsurface Weight'].default_value = c.get('sss', .18)
    b.inputs['Subsurface Radius'].default_value = (1.0, .3, .15)
    b.inputs['Subsurface Scale'].default_value = .01
    b.inputs['Roughness'].default_value = c.get('rough', .55)
    b.inputs['Specular IOR Level'].default_value = c.get('spec', .35)
    n2 = noise(nt, 700, 2)
    bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = c.get('pores', .05); bp.inputs['Distance'].default_value = .0003
    L.new(n2.outputs['Fac'], bp.inputs['Height'])
    if c.get('wrinkle'):
        n3 = noise(nt, 90, 3, .7)
        b2 = nt.nodes.new('ShaderNodeBump'); b2.inputs['Strength'].default_value = c['wrinkle']; b2.inputs['Distance'].default_value = .0015
        L.new(n3.outputs['Fac'], b2.inputs['Height']); L.new(bp.outputs[0], b2.inputs['Normal']); bp = b2
    L.new(bp.outputs[0], b.inputs['Normal'])
    if c.get('glow'):
        b.inputs['Emission Color'].default_value = lin(c['glow']); b.inputs['Emission Strength'].default_value = c.get('glowS', .3)
    return mat

def eye_tex(c, path):
    a = np.asarray(Image.open(os.path.join(MH, 'eyes/materials/brown_eye.png')).convert('RGBA')).astype(float)
    rgb = a[..., :3]; mx = rgb.max(-1); mn = rgb.min(-1); s = (mx - mn) / np.maximum(mx, 1)
    iris = (s > .35) & (rgb[..., 0] > rgb[..., 2] + 20)
    tgt = np.array(lin(c['eye'])[:3]) ** (1 / 2.2) * 255
    lum = rgb.mean(-1) / max(1, np.median(rgb[iris].mean(-1)))
    out = a.copy(); out[iris, :3] = np.clip(tgt[None] * lum[iris, None] * 1.05, 0, 255)
    if c.get('milky'):
        out[..., :3] = out[..., :3] * (1 - c['milky']) + 255 * c['milky'] * np.array([.9, .93, .95])
    Image.fromarray(out.astype(np.uint8)).save(path)

def m_eye(c, tex):
    mat = bpy.data.materials.new('eye'); nt, out = nodes(mat); L = nt.links
    b = nt.nodes.new('ShaderNodeBsdfPrincipled')
    im = nt.nodes.new('ShaderNodeTexImage'); im.image = bpy.data.images.load(tex)
    L.new(im.outputs[0], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = .3
    if c.get('glowEyes'):
        L.new(im.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = c.get('glowEyes')
    tr = nt.nodes.new('ShaderNodeBsdfTransparent')
    mx = nt.nodes.new('ShaderNodeMixShader'); L.new(im.outputs['Alpha'], mx.inputs[0]); L.new(tr.outputs[0], mx.inputs[1]); L.new(b.outputs[0], mx.inputs[2])
    gl = nt.nodes.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = .02
    fr = nt.nodes.new('ShaderNodeFresnel'); fr.inputs['IOR'].default_value = 1.38
    m2 = nt.nodes.new('ShaderNodeMixShader'); L.new(fr.outputs[0], m2.inputs[0]); L.new(mx.outputs[0], m2.inputs[1]); L.new(gl.outputs[0], m2.inputs[2])
    L.new(m2.outputs[0], out.inputs[0])
    return mat

def m_cloth(col, rough=.85, sheen=.35, bump=.25, scale=260, knit=0, emit=0, metal=0, coat=0):
    mat = bpy.data.materials.new('cloth'); nt, out = nodes(mat); L = nt.links
    b = nt.nodes.new('ShaderNodeBsdfPrincipled'); L.new(b.outputs[0], out.inputs[0])
    base = lin(col)
    n0 = noise(nt, 9, 6)
    ramp = nt.nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].color = [x * .82 for x in base[:3]] + [1]
    ramp.color_ramp.elements[1].color = [min(1, x * 1.1) for x in base[:3]] + [1]
    L.new(n0.outputs['Fac'], ramp.inputs[0]); L.new(ramp.outputs[0], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    b.inputs['Sheen Weight'].default_value = sheen; b.inputs['Coat Weight'].default_value = coat
    if emit:
        L.new(ramp.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = emit
    if knit:
        w = nt.nodes.new('ShaderNodeTexWave'); w.inputs['Scale'].default_value = knit; w.inputs['Distortion'].default_value = 2
        w.wave_type = 'BANDS'; w.bands_direction = 'Z'
        tc = nt.nodes.new('ShaderNodeTexCoord'); L.new(tc.outputs['Object'], w.inputs['Vector'])
        bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .5; bp.inputs['Distance'].default_value = .004
        L.new(w.outputs['Fac'], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal'])
    elif bump:
        n = noise(nt, scale, 3)
        bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = .002
        L.new(n.outputs['Fac'], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal'])
    return mat

def m_hair(col, rough=.35, rand=.15, emit=0):
    mat = bpy.data.materials.new('hair'); nt, out = nodes(mat); L = nt.links
    h = nt.nodes.new('ShaderNodeBsdfHairPrincipled'); h.parametrization = 'COLOR'
    h.inputs['Color'].default_value = lin(col)
    h.inputs['Roughness'].default_value = rough; h.inputs['Radial Roughness'].default_value = .4
    try: h.inputs['Random Color'].default_value = rand
    except KeyError: pass
    try: h.inputs['Random Roughness'].default_value = .2
    except KeyError: pass
    if emit:
        e = nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value = lin(col); e.inputs[1].default_value = emit
        ad = nt.nodes.new('ShaderNodeAddShader'); L.new(h.outputs[0], ad.inputs[0]); L.new(e.outputs[0], ad.inputs[1]); L.new(ad.outputs[0], out.inputs[0])
    else:
        L.new(h.outputs[0], out.inputs[0])
    return mat

def m_flat(col, rough=.5, metal=0, emit=0):
    mat = bpy.data.materials.new('flat'); nt, out = nodes(mat); L = nt.links
    b = nt.nodes.new('ShaderNodeBsdfPrincipled'); L.new(b.outputs[0], out.inputs[0])
    b.inputs['Base Color'].default_value = lin(col); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emit: b.inputs['Emission Color'].default_value = lin(col); b.inputs['Emission Strength'].default_value = emit
    return mat

# ---------------- scene
def scene_reset(res):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'
    sc.cycles.samples = int(os.environ.get('SAMPLES', 128)); sc.cycles.use_denoising = True
    sc.render.film_transparent = True
    sc.render.resolution_x = sc.render.resolution_y = res
    sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = os.environ.get('LOOK', 'AgX - Punchy'); sc.view_settings.exposure = float(os.environ.get('EXPO', -.2))
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (.025, .025, .03, 1)
    try: sc.cycles_curves.shape = 'THICK'
    except Exception: pass
    return sc

def area(name, loc, target, size, energy, col):
    Lg = bpy.data.lights.new(name, 'AREA'); Lg.size = size; Lg.energy = energy; Lg.color = col[:3]
    o = bpy.data.objects.new(name, Lg); bpy.context.scene.collection.objects.link(o)
    o.location = loc; d = Vector(target) - Vector(loc); o.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    return o

class Ctx:
    """everything a character's dress() needs"""
    def __init__(s, c):
        s.c = c
        s.V = mh.build(c['mh']); s.B = mh.base()
        gv0 = lambda n: np.array(sorted({i for f, g in zip(s.B['f'], s.B['g']) if g == n for i in f}))
        sh = s.V[gv0('joint-l-shoulder')].mean(0)
        s.Vb = lower_arms(s.V.copy(), math.radians(c.get('armDown', 40)), (sh[0], sh[1]), s.V[gv0('joint-neck')].mean(0)[1] + .2)
        bodyf = [i for i, g in enumerate(s.B['g']) if g == 'body']
        s.F = [s.B['f'][i] for i in bodyf]; s.FT = [s.B['ft'][i] for i in bodyf]
        s.body = geo.Body(s.Vb, s.F)
        gv = lambda n: np.array(sorted({i for f, g in zip(s.B['f'], s.B['g']) if g == n for i in f}))
        s.gv = gv
        s.eyeL = s.V[gv('helper-l-eye')].mean(0); s.eyeR = s.V[gv('helper-r-eye')].mean(0)
        s.E = (s.eyeL + s.eyeR) / 2
        used = s.body.used; H = s.Vb[used]
        s.top = H[:, 1].max()
        front = H[(np.abs(H[:, 0]) < .15) & (H[:, 2] > s.E[2] - .05) & (H[:, 1] > s.E[1] - 1.6) & (H[:, 1] < s.E[1] - .5)]
        s.chin = front[:, 1].min()
        s.neck = s.V[gv('joint-neck')].mean(0)
        s.mats = {}

    def h(s, P):
        """head-local coords: relative to the eye centre, scaled by head height (top-chin = ~1)"""
        k = (s.top - s.chin)
        return (P - s.E) / k

def build(c, outdir):
    import specs
    res = int(os.environ.get('RES', 1152))
    sc = scene_reset(res)
    X = Ctx(c)
    sk = m_skin(c); X.skin = sk
    E, EF, ET, EFT = fit_proxy(os.path.join(MH, 'eyes/high-poly/high-poly.mhclo'), X.V)
    tex = os.path.join(outdir, c['id'] + '_eye.png'); eye_tex(c, tex)
    mesh('eyes', E, EF, ET, EFT, m_eye(c, tex), sub=1)
    lash = [X.B['f'][i] for i, g in enumerate(X.B['g']) if 'eyelashes' in g]
    if lash and c.get('lashes', False):
        ob = mesh('lashes', X.Vb, lash, mat=m_flat(c.get('lashCol', '#1a1210'), .8), sub=0)
    specs.lashes(X, sys.modules[__name__], c.get('lashCol', '#140d0b'), c.get('lashLen', .05 if c.get('fem') else .035))
    getattr(specs, 'dress_' + c['id'])(X, sys.modules[__name__])
    # pull the skin in under the clothes so it never pokes through
    ry = specs.rel(X, X.Vb)[:, 1]
    w = np.clip((c.get('deflate', -1.45) - ry) / .25, 0, 1)
    Vd = X.Vb - X.body.N * (w * .25 * (X.top - X.chin) / 2.05)[:, None]
    mesh('body', Vd, X.F, X.B['vt'], X.FT, sk, sub=2)
    # camera from head size
    k = X.top - X.chin
    H = k / c.get('headFrac', .56)
    cyM = X.E[1] - (.5 - c.get('eyeLine', .43)) * H  # MH y of frame centre
    cam = bpy.data.cameras.new('cam'); cam.lens = 105; cam.sensor_fit = 'VERTICAL'; cam.sensor_height = 24
    co = bpy.data.objects.new('cam', cam); sc.collection.objects.link(co); sc.camera = co
    dist = cam.lens / cam.sensor_height * H * .1
    yaw = math.radians(c.get('yaw', 0)); pitch = math.radians(c.get('pitch', 0))
    tgt = Vector(tuple(bl([[X.E[0] + c.get('camx', 0), cyM, X.E[2] - .9]])[0]))
    co.location = tgt + Vector((math.sin(yaw) * dist * math.cos(pitch), -math.cos(yaw) * dist * math.cos(pitch), math.sin(pitch) * dist))
    co.rotation_euler = (math.radians(90) - pitch, 0, yaw)
    hz = bl([X.E])[0][2]
    lg = c.get('light', {})
    kk = lg.get('k', 1.0) * .6; ks = lg.get('side', 1)
    area('key', (-1.25 * ks, -.75, hz + .6), (0, 0, hz), lg.get('keySize', .9), 170 * kk, lin(lg.get('keyCol', '#fff0dc')))
    area('fill', (1.1 * ks, -1.0, hz - .15), (0, 0, hz), 1.6, 14 * kk * lg.get('fill', 1), lin(lg.get('fillCol', '#c8d6ff')))
    area('rim', (.8 * ks, .9, hz + .5), (0, 0, hz), .7, 140 * kk * lg.get('rim', 1), lin(lg.get('rimCol', '#dfe8ff')))
    if lg.get('under'):
        area('under', (0, -.8, hz - .9), (0, 0, hz), .8, lg['under'], lin(lg.get('underCol', '#ffd58a')))
    out = os.path.join(outdir, c['id'] + '.png')
    sc.render.filepath = out
    bpy.ops.render.render(write_still=True)
    # project a few landmarks for the 2D paint pass
    from bpy_extras.object_utils import world_to_camera_view
    import json
    lm = {}
    U = X.Vb[X.body.used]
    nr = U[(np.abs(U[:, 0]) < .1) & (U[:, 1] < X.E[1] - .2) & (U[:, 1] > X.E[1] - .9)]; nose = nr[np.argmax(nr[:, 2])]
    my = X.E[1] - .62 * (X.E[1] - X.chin)
    mr = U[(np.abs(U[:, 0]) < .1) & (np.abs(U[:, 1] - my) < .12)]; mouth = mr[np.argmax(mr[:, 2])]
    pts = dict(eyeL=X.eyeL, eyeR=X.eyeR, E=X.E, top=[0, X.top, X.E[2] - .6], chin=[0, X.chin, X.E[2] + .1], nose=nose, mouth=mouth)
    pts.update(getattr(X, 'marks', {}))
    for n, p in pts.items():
        v = world_to_camera_view(sc, co, Vector(tuple(bl([p])[0]))); lm[n] = [v.x, 1 - v.y]
    json.dump(lm, open(os.path.join(outdir, c['id'] + '.json'), 'w'))
    print('rendered', out)

if __name__ == '__main__':
    import specs
    outdir = sys.argv[1]; only = sys.argv[2:]
    for c in specs.CAST:
        if only and c['id'] not in only: continue
        build(c, outdir)
