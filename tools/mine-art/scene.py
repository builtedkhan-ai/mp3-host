"""Shared Blender (bpy) set-up for the mine art: orthographic camera at the battle's viewing angle, one sun from the
upper left, transparent background. Models come from the downloaded packs listed in README.md; nothing is modelled here."""
import bpy, math, os, glob, mathutils
ART = os.environ.get('MINE_SRC', '/tmp/art')
ELEV = 38  # camera height above the ground, degrees (props); the pickaxe uses Flare's 30

def find(p): return (glob.glob(os.path.join(ART, '**', p), recursive=True) or [None])[0]

def reset(samples=20):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = samples
    s.cycles.use_denoising = True; s.render.film_transparent = True; s.view_settings.view_transform = 'Standard'
    s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True
    bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (.62, .7, .85, 1); bg.inputs[1].default_value = .75
    sun = bpy.data.lights.new('key', 'SUN'); sun.energy = 3.6; sun.color = (1, .93, .82); sun.angle = .15
    o = bpy.data.objects.new('key', sun); s.collection.objects.link(o); o.rotation_euler = (math.radians(42), 0, math.radians(-38))
    rim = bpy.data.lights.new('rim', 'SUN'); rim.energy = 1.4; rim.color = (.6, .78, 1)
    r = bpy.data.objects.new('rim', rim); s.collection.objects.link(r); r.rotation_euler = (math.radians(-55), 0, math.radians(25))
    c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; co = bpy.data.objects.new('c', c); s.collection.objects.link(co); s.camera = co
    return s

def append(blend, names):
    with bpy.data.libraries.load(blend) as (a, b): b.objects = [n for n in names if n in a.objects]
    out = {}
    for o in b.objects:
        if o is None: continue
        bpy.context.scene.collection.objects.link(o); out[o.name.split('.0')[0] if o.name not in names else o.name] = o
    base = os.path.dirname(blend)
    for im in bpy.data.images:  # the packs keep their pictures beside the .blend
        if im.filepath and not im.packed_file:
            q = find(os.path.basename(im.filepath.replace('\\', '/')))
            if q: im.filepath = q; im.reload()
    return out

def tree(o): return [o] + [d for c in o.children for d in tree(c)]
def bounds(objs):
    bpy.context.view_layer.update(); P = []
    for o in objs:
        if o.type == 'MESH' and not o.hide_render: P += [o.matrix_world @ mathutils.Vector(v) for v in o.bound_box]
    return P

def camera(center, ortho, elev=ELEV, px=128, py=None):
    s = bpy.context.scene; co = s.camera; e = math.radians(elev); d = 400
    co.location = (center[0], center[1] - d * math.cos(e), center[2] + d * math.sin(e)); co.rotation_euler = (math.pi / 2 - e, 0, 0)
    co.data.ortho_scale = ortho; co.data.clip_end = 2000; s.render.resolution_x = px; s.render.resolution_y = py or px

def shot(path, objs, size, width_units, elev=ELEV, res=1.8):
    """Render objs so that their widest screen side is width_units battle units; returns (w,h,ax,ay): anchor = ground centre."""
    show = set()
    for o in objs: show |= set(tree(o))
    for o in bpy.context.scene.objects:
        if o.type in ('MESH', 'CURVE', 'EMPTY'): o.hide_render = o not in show
    P = bounds(show); e = math.radians(elev)
    sx = [p.x for p in P]; sy = [p.z * math.cos(e) + p.y * math.sin(e) for p in P]
    cx = (min(sx) + max(sx)) / 2; cy = (min(sy) + max(sy)) / 2; w = max(sx) - min(sx); h = max(sy) - min(sy)
    k = width_units * res / w; m = 6; px = int(w * k + 2 * m); py = int(h * k + 2 * m)
    # a point on the camera's centre line whose screen height is cy
    camera((cx, 0, cy / math.cos(e)), max(px, py) / k, elev, px, py)
    bpy.context.scene.render.filepath = path; bpy.ops.render.render(write_still=True)
    gx = (min(sx) + max(sx)) / 2; gy = ((min(p.y for p in P) + max(p.y for p in P)) / 2) * math.sin(e) + min(p.z for p in P) * math.cos(e)
    return [px, py, round(px / 2 + (gx - cx) * k, 1), round(py / 2 - (gy - cy) * k, 1)]
