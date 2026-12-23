#!/usr/bin/env python3
"""Part 3 creatures: photograph downloaded, animated 3D models with Blender (bpy) in 8 turns, then pack them like the other fight bodies.
Nothing is modelled or drawn here. Sources and licences: README.md beside this file.
    /tmp/bv/bin/python tools/world-art/bodies.py render <id> [test]   frames into $WORLD_SRC/out/<id>
    /tmp/bv/bin/python tools/world-art/bodies.py pack                 src/assets/cast/w_<id>.webp and src/js/sprites/world-bodies.js
fr[anim][frame][turn] = [x, y, w, h, ox, oy]; turn d looks along (d-4)*45 degrees on screen (0 = left, 2 = up, 4 = right, 6 = down)."""
import sys, os, math, json
HERE = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(os.path.join(HERE, '..', '..'))
SRC = os.environ.get('WORLD_SRC', '/home/user/art3'); OUT = os.path.join(SRC, 'out')
ELEV = 34
# parts: mesh -> colour picture. h: height on screen in battle units at rest. yaw: turn that makes the model look down the screen.
B = {
 'gnawer':  {'f': 'x_squirrel/squirrel-anim.blend', 'arm': 'Armature', 'h': 38, 'yaw': 0, 'parts': {'Squirrel': 'squirrel-body.png', 'Head': 'squirrel-head.png', 'Teeth': 'squirrel-head.png', 'Fingers': 'squirrel-head.png', 'Ears': 'squirrel-body.png'},
             'a': {'stance': ('Idle.001', 0, 35, 4), 'run': ('Run', 0, 9, 6), 'swing': ('Attack.000', 2, 20, 4), 'cast': ('Attack.002', 2, 20, 4)}},
 'duskbat': {'f': 'x_bat/bat_v5.blend', 'arm': 'Armature_Bat', 'h': 7.5, 'yaw': 180, 'lift': 40, 'parts': {'Bat_LP_Anim': None}, 'a': {'stance': ('Bat_Flying', 0, 7, 4), 'run': ('Bat_Flying', 0, 7, 6), 'swing': ('Bat_Attack', 0, 8, 4), 'cast': ('Bat_Attack', 0, 8, 4)}},
 'strawman': {'f': 'x_scarecrow/Scarecrow/Scarecrow.blend', 'arm': None, 'h': 96, 'yaw': 0, 'parts': {'Scarecrow': 'diffuse.png'}, 'tilt': 1, 'a': {'stance': (None, 0, 3, 4), 'run': (None, 0, 5, 6), 'swing': (None, 0, 3, 4), 'cast': (None, 0, 3, 4)}},
 'glowroach': {'f': 'x_roach/Roach.blend', 'arm': 'Armature', 'h': 40, 'yaw': 0, 'parts': {'Roach': 'Roach-skin.png'}, 'a': {'stance': ('Walk', 0, 4, 4), 'run': ('Walk', 0, 50, 6), 'swing': ('ArmatureAction.003', 0, 25, 4), 'cast': ('ArmatureAction.003', 0, 25, 4)}},
 'treebearer': {'f': 'x_forest/forest-monster-final.blend', 'arm': 'Armature', 'h': 170, 'yaw': 0, 'parts': {'Monster': 'forest-monster-skin.png', 'Tree': 'tree.png'}, 'a': {'stance': ('Idle', 0, 60, 4), 'run': ('Walk', 0, 40, 8), 'swing': ('Attack', 4, 26, 4), 'cast': ('Melee_Hold', 0, 40, 4)}},
 'hillbrute': {'f': 'x_mutant/Giant Mutant.glb', 'arm': 'Armature', 'h': 128, 'yaw': 0, 'parts': {'Giant_Mesh': None}, 'a': {'stance': ('idle', 0, 90, 4), 'run': ('Giant Run', 0, 41, 8), 'swing': ('Right Punch', 2, 22, 4), 'cast': ('Jump Slam', 30, 120, 4)}},
}
RES = 1.25  # pictures per battle unit

def render(cid, test):
    sys.path.insert(0, os.path.join(REPO, 'tools', 'mine-art')); import bpy, mathutils, scene as S
    d = B[cid]; s = S.reset(10); p = os.path.join(SRC, d['f'])
    if p.endswith('.glb'): bpy.ops.import_scene.gltf(filepath=p)
    else:
        with bpy.data.libraries.load(p) as (a, b): b.objects = list(d['parts']) + ([d['arm']] if d['arm'] else []); b.actions = a.actions
        for o in b.objects: s.collection.objects.link(o)
    obs = [bpy.data.objects[n] for n in d['parts']]; arm = bpy.data.objects[d['arm']] if d['arm'] else None
    for o in list(s.objects):
        if o.type == 'MESH' and o not in obs: bpy.data.objects.remove(o)
    base = os.path.dirname(p)
    for o in obs:
        pic = d['parts'][o.name]
        for m in list(o.modifiers):
            if m.type == 'EDGE_SPLIT' or m.type == 'DECIMATE': o.modifiers.remove(m)
        if pic:
            m = bpy.data.materials.new(o.name); m.use_nodes = True; n = m.node_tree; t = n.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(next(os.path.join(r, pic) for r, _, f in os.walk(base) if pic in f))
            b = n.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = .8; n.links.new(t.outputs['Color'], b.inputs['Base Color']); n.links.new(t.outputs['Alpha'], b.inputs['Alpha'])
            o.data.materials.clear(); o.data.materials.append(m)
            for f in o.data.polygons: f.material_index = 0
    root = bpy.data.objects.new('root', None); s.collection.objects.link(root)
    tops = [o for o in obs + ([arm] if arm else []) if o.parent is None or (o.parent not in obs and o.parent is not arm)]
    for o in tops: mw = o.matrix_world.copy(); o.parent = root; o.matrix_world = mw
    def pose(an, i):
        ac, f0, f1, n = d['a'][an]
        if ac:
            arm.animation_data_create(); A = bpy.data.actions[ac]; arm.animation_data.action = A
            if getattr(A, 'slots', None) and len(A.slots): arm.animation_data.action_slot = A.slots[0]
            q = f0 + (f1 - f0) * (i / n if an in ('stance', 'run') else i / max(1, n - 1)); s.frame_set(int(q), subframe=q % 1)
        bpy.context.view_layer.update()
    def pts():
        dg = bpy.context.evaluated_depsgraph_get(); P = []
        for o in obs:
            e = o.evaluated_get(dg); m = e.to_mesh(); M = o.matrix_world; st = max(1, len(m.vertices) // 900); P += [M @ m.vertices[k].co for k in range(0, len(m.vertices), st)]; e.to_mesh_clear()
        return P
    pose('stance', 0); P = pts(); zs = [q.z for q in P]; H = max(zs) - min(zs); cx = (min(q.x for q in P) + max(q.x for q in P)) / 2; cy = (min(q.y for q in P) + max(q.y for q in P)) / 2; z0 = min(zs)
    e = math.radians(ELEV); k = d['h'] / (H * math.cos(e)); pivot = mathutils.Vector((cx, cy, z0))
    out = os.path.join(OUT, cid); os.makedirs(out, exist_ok=True); size = {}
    for an in d['a']:
        n = d['a'][an][3]
        for i in range(n):
            pose(an, i)
            for t in range(8):
                if test and not (t in (6, 4) and (i == 0 or an in ('swing', 'run') and i == 2)): continue
                a = math.radians((t - 4) * 45); rot = -a + math.pi / 2 + math.radians(d['yaw']); hop = 0; ti = mathutils.Matrix.Identity(4)
                if d.get('tilt'): # a scarecrow on its pole: it hops and pitches as one piece
                    x = {'stance': [0, 2, 0, -2][i % 4], 'run': [0, 9, 14, 6, -6, -4][i % 6], 'swing': [-16, -24, 30, 14][i % 4], 'cast': [-8, -14, -18, -10][i % 4]}[an]; hop = H * [0, .1, .16, .1, 0, 0][i % 6] if an == 'run' else 0; ti = mathutils.Matrix.Rotation(math.radians(x), 4, 'X')
                root.matrix_world = mathutils.Matrix.Translation((0, 0, hop)) @ mathutils.Matrix.Rotation(rot, 4, 'Z') @ ti @ mathutils.Matrix.Translation(-pivot); bpy.context.view_layer.update()
                P = pts(); X = [q.x for q in P]; Y = [q.z * math.cos(e) + q.y * math.sin(e) for q in P]; m = H * .04; x0, x1, y0, y1 = min(X) - m, max(X) + m, min(Y) - m, max(Y) + m
                w, h = x1 - x0, y1 - y0; px, py = max(4, round(w * k * RES)), max(4, round(h * k * RES))
                S.camera(((x0 + x1) / 2, 0, (y0 + y1) / 2 / math.cos(e)), max(w, h), ELEV, px, py); s.render.filepath = os.path.join(out, '%s_%d_%d.png' % (an, i, t)); bpy.ops.render.render(write_still=True)
                size['%s_%d_%d' % (an, i, t)] = [round(x0 * k * RES, 2), round(-y1 * k * RES - d.get('lift', 0) * RES, 2)]
    json.dump(size, open(os.path.join(out, 'meta.json'), 'w')); print('done', cid, len(size))

def pack():
    from PIL import Image
    data = {}
    for cid, d in B.items():
        out = os.path.join(OUT, cid); mf = os.path.join(out, 'meta.json')
        if not os.path.exists(mf): print('missing', cid); continue
        M = json.load(open(mf)); it = {}
        for key, (ox, oy) in M.items():
            im = Image.open(os.path.join(out, key + '.png')).convert('RGBA'); bb = im.getbbox() or (0, 0, 1, 1); it[key] = (im.crop(bb), ox + bb[0], oy + bb[1])
        W = 1024 if d['h'] < 100 else 2048; x = y = sh = 0; pos = {}
        for key in sorted(it, key=lambda q: -it[q][0].height):
            im = it[key][0]
            if x + im.width > W: x = 0; y += sh + 1; sh = 0
            pos[key] = (x, y); x += im.width + 1; sh = max(sh, im.height)
        at = Image.new('RGBA', (W, y + sh)); fr = {}
        for an in d['a']:
            fr[an] = []
            for i in range(d['a'][an][3]):
                row = []
                for t in range(8): im, ox, oy = it['%s_%d_%d' % (an, i, t)]; p = pos['%s_%d_%d' % (an, i, t)]; at.paste(im, p); row.append([p[0], p[1], im.width, im.height, round(ox, 1), round(oy, 1)])
                fr[an].append(row)
        f = os.path.join(REPO, 'src', 'assets', 'cast', 'w_' + cid + '.webp'); at.save(f, 'WEBP', quality=78, method=6, alpha_quality=82); print(cid, at.size, os.path.getsize(f) // 1024, 'KB')
        data[cid] = {'u': 'cast/w_' + cid + '.webp', 'k': round(1 / RES, 3), 'w': 'none', 'fr': fr}
    with open(os.path.join(REPO, 'src', 'js', 'sprites', 'world-bodies.js'), 'w') as f:
        f.write('/* Part 3 creatures, photographed from downloaded 3D models by tools/world-art/bodies.py. Authors and licences: tools/world-art/README.md. Sheets load on demand from en/cast/. */\n(function(){var A=window.ASC=window.ASC||{};A.WORLDB=/*DATA*/' + json.dumps(data, separators=(',', ':')) + '/*END*/;})();\n')
if __name__ == '__main__':
    if sys.argv[1] == 'pack': pack()
    else: render(sys.argv[2], 'test' in sys.argv)
