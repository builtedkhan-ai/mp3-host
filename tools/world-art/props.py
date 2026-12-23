#!/usr/bin/env python3
"""Part 3 land: photographs downloaded 3D models (Poly Haven scans and OpenGameArt buildings) with Blender for the world's props.
Nothing is modelled or drawn here; grass and flower beds are the downloaded plants set out in a clump. Sources: README.md.
    bpy-python props.py render <first letters or all> [n/m]   pictures into $WORLD_SRC/props
    bpy-python props.py pack                                  src/assets/img/world/*.webp and src/js/sprites/world-props.js"""
import sys, os, math, json, random
HERE = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(os.path.join(HERE, '..', '..'))
SRC = os.environ.get('WORLD_SRC', '/home/user/art3'); OUT = os.path.join(SRC, 'props'); RES = 1.3; ELEV = 38
def ph(n): return 'ph/%s/1k/%s_1k.gltf' % (n, n)
P = []  # key, file, meshes (None = all), turn, width or height on screen, extra
def add(k, f, m, z, **o): P.append((k, f, m, z, o))
for i, z in enumerate((0, 120, 230)): add('oak%d' % i, ph('island_tree_01'), None, z, H=290)
for i, z in enumerate((20, 150)): add('bent%d' % i, ph('island_tree_02'), None, z, H=200)
for i, z in enumerate((0, 100, 210)): add('ash%d' % i, ph('tree_small_02'), None, z, H=255)
for i, z in enumerate((0, 140)): add('jac%d' % i, ph('jacaranda_tree'), None, z, H=360, s=8)
for i, c in enumerate('abc'): add('fir%d' % i, ph('fir_sapling_medium'), ['fir_sapling_medium_%s_LOD0' % c], 40 * i, H=250 - 35 * i)
for i, c in enumerate('abcd'): add('bush%d' % i, ph('shrub_02'), ['shrub_02_' + c], 0, W=88)
for i, c in enumerate('abcd'): add('fern%d' % i, ph('fern_02'), ['fern_02_' + c], 0, W=58)
for i, n in enumerate(('boulder_01', 'namaqualand_boulder_02', 'namaqualand_boulder_05')): add('boul%d' % i, ph(n), None, 30, W=(120, 130, 84)[i])
for i in range(6): add('rock%d' % i, ph('rock_moss_set_01'), ['rock_moss_set_01_rock0%d' % (i + 1)], 25 * i, W=92)
for i in range(7): add('stone%d' % i, ph('rock_moss_set_02'), ['rock_moss_set_02_rock%02d' % (i + 7)], 35 * i, W=52)
for i, z in enumerate((15, 80)): add('log%d' % i, ph('dead_tree_trunk_02'), None, z, W=(170, 90)[i])
add('log2', ph('dead_tree_trunk'), None, 20, W=140)
add('stump0', ph('tree_stump_01'), None, 0, W=80); add('stump1', ph('tree_stump_01'), None, 130, W=80)
for i, c in enumerate('abc'): add('stick%d' % i, ph('dry_branches_medium_01'), ['dry_branches_medium_01_' + c], 60 + 40 * i, W=60)
# clumps: (file, mesh names, how many, spread, size of one)
G1 = ['grass_medium_01_%s_LOD0' % s for s in ('large_a', 'large_b', 'large_c', 'mid_a', 'mid_b', 'mid_c', 'tall_a', 'tall_b', 'tall_c')]; G2 = ['grass_medium_02_' + c for c in 'abcde']
for i in range(5): add('grass%d' % i, ph('grass_medium_01'), G1, 0, W=95, clump=(26, .42, 1.25), seed=i)
for i in range(5): add('tuft%d' % i, ph('grass_medium_01'), G1, 0, W=44, clump=(6, .16, 1.2), seed=20 + i)
for i in range(6): add('tall%d' % i, ph('grass_medium_02'), G2, 0, W=112, clump=(46, .46, 1.5), seed=40 + i, long=3.1)
for i in range(3): add('dand%d' % i, ph('dandelion_01'), None, 0, W=62, clump=(9, .4, 1.1), seed=60 + i)
for i in range(3): add('peri%d' % i, ph('periwinkle_plant'), None, 0, W=66, clump=(11, .38, 1), seed=70 + i)
for i in range(2): add('cela%d' % i, ph('celandine_01'), None, 0, W=70, clump=(9, .4, 1), seed=80 + i)
for i in range(2): add('nett%d' % i, ph('nettle_plant'), None, 0, W=54, clump=(16, .16, 1), seed=90 + i)
for i in range(2): add('weed%d' % i, ph('weed_plant_02'), None, 0, W=50, clump=(8, .24, 1), seed=95 + i)
# built things
add('hearth', ph('stone_fire_pit'), None, 0, W=170)
add('gate', ph('large_iron_gate'), None, 0, W=150); add('gateL', ph('large_iron_gate'), ['large_iron_gate_left_door'], 80, H=130); add('gateR', ph('large_iron_gate'), ['large_iron_gate_right_door'], 100, H=130)
add('door', ph('large_castle_door'), None, 0, W=112)
add('lamp', ph('wooden_lantern_01'), None, 25, H=46); add('chest', ph('treasure_chest'), None, 12, W=58); add('barrel', ph('wine_barrel_01'), None, 0, W=38); add('crate', ph('wooden_crate_02'), None, 60, W=58)
add('bucket', ph('wooden_bucket_01'), None, 20, W=26); add('bench', ph('painted_wooden_bench'), None, 15, W=70); add('table', ph('wooden_picnic_table'), None, 60, W=130)
add('barr1', ph('wooden_barrels_01'), ['wooden_barrels_01_barrel01'], 0, W=38); add('barr2', ph('wooden_barrels_01'), ['wooden_barrels_01_piece01'], 40, W=40)
add('statue', ph('gothic_statue'), None, 0, H=150); add('cart', ph('hand_truck'), None, 40, H=60); add('ladder', ph('wooden_ladder'), None, 20, H=70); add('spade', ph('rusted_spade_01'), None, 60, W=48)
add('pick', ph('picke_dirty_01'), None, 0, H=60, stand=1); add('shield', ph('kite_shield'), None, 0, H=52); add('hammer', ph('ornate_war_hammer'), None, 0, H=58, stand=1); add('sword', ph('antique_estoc'), None, 0, H=58, stand=1)
for i in range(5): add('pier%d' % i, ph('modular_wooden_pier'), ['modular_wooden_pier_section_0%d' % (i + 1)], 90 if i < 4 else 0, W=130)
F = ph('modular_fort_01'); f = 'modular_fort_01_'
add('tower', F, [f + 'tower_round'], 0, W=330, s=8)
for k, m, z, w in (('wallA', 'wall_thin_straight_01', 90, 300), ('wallB', 'wall_thin_straight_02', 90, 300), ('wallC', 'wall_thin_gate_01', 90, 165), ('wallD', 'wall_thick_end_02', 90, 110), ('wallE', 'wall_thin_straight_04', 0, 60)): add(k, F, [f + m], z, W=w, s=8)
MT = 'dl/standardmolen/standardmolen& 0256.tga'; MF = 'dl/standardmolen/standardmolen.blend'
add('mill', MF, ['standardmolen'], 205, kk=33, tex=MT, sails=-1)
for i in range(6): add('sail%d' % i, MF, ['standardmolen'], 205, kk=33, tex=MT, sails=i)  # the sails, turned 15 degrees a picture
add('shack0', 'dl/medievalshackwood.blend', ['Hut01'], 25, W=270); add('shack1', 'dl/medievalshackwood.blend', ['Hut01'], 100, W=250)
for i, z in enumerate((30, 120)): add('house%d' % i, 'dl/psx_medieval_house/psx_medieval_house/medieval_house.obj', None, z, W=230, tex='dl/psx_medieval_house/psx_medieval_house/houseTexture.png')
add('bridge', 'dl/005_stone_bridge/stone_bridge_mesh.obj', None, 90, W=300, tex='dl/005_stone_bridge/stone_bridge_diffuse.png'); add('bridge2', 'dl/005_stone_bridge/stone_bridge_mesh.obj', None, 0, W=190, tex='dl/005_stone_bridge/stone_bridge_diffuse.png')
SR = 'dl/SR_FBX%2BTextures/SR_FBX+Textures/Geometry/Spring Ruins Lite.fbx'; ST = 'dl/SR_FBX%2BTextures/SR_FBX+Textures/Textures/Spring Ruins.png'
for i, (m, w) in enumerate((('SR_Ruin_02.001', 70), ('SR_Ruin_16.001', 95), ('SR_Ruin_17.001', 190), ('SR_Bush_01.001', 100), ('SR_Tree_03.001', 210))): add('ruin%d' % i, SR, [m], 0, W=w, tex=ST)
SPARE = ('bridge', 'pier', 'gateL', 'gateR', 'spade', 'cart2', 'shield', 'sword2', 'ladder2')  # baked for later places, left out of the sheet for now

def render(sel, part):
    sys.path.insert(0, os.path.join(REPO, 'tools', 'mine-art')); import bpy, mathutils, scene as S
    os.makedirs(OUT, exist_ok=True); todo = [p for p in P if sel == 'all' or p[0].startswith(tuple(sel.split(',')))]
    a, n = map(int, part.split('/')) if part else (0, 1); files = sorted({p[1] for p in todo})
    for fi, fl in enumerate(files):
        if fi % n != a: continue
        for key, _, ms, z, o in [p for p in todo if p[1] == fl]:
            if os.path.exists(os.path.join(OUT, key + '.json')) and 'force' not in sys.argv: continue
            s = S.reset(o.get('s', 24)); s.cycles.max_bounces = 6; s.cycles.transparent_max_bounces = 24; bpy.data.objects['key'].rotation_euler = (math.radians(34), 0, math.radians(-42)); p = os.path.join(SRC, fl)
            try:
                if p.endswith('.blend'):
                    with bpy.data.libraries.load(p) as (x, y): y.objects = list(ms)
                    for ob in y.objects: s.collection.objects.link(ob)
                elif p.endswith('.obj'): bpy.ops.wm.obj_import(filepath=p)
                elif p.endswith('.fbx'): bpy.ops.import_scene.fbx(filepath=p)
                else: bpy.ops.import_scene.gltf(filepath=p)
            except Exception as ex: print('ERR', key, ex); continue
            bpy.context.view_layer.update(); obs = [q for q in s.objects if q.type == 'MESH' and (ms is None or q.name in ms)]
            if not obs: print('ERR none', key, [q.name for q in s.objects][:9], flush=True); continue
            for q in [q for q in s.objects if q.type == 'MESH' and q not in obs]: bpy.data.objects.remove(q)
            if o.get('tex'):
                m = bpy.data.materials.new('t'); m.use_nodes = True; nt = m.node_tree; t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(os.path.join(SRC, o['tex'])); b = nt.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = .85; nt.links.new(t.outputs['Color'], b.inputs['Base Color'])
                if not fl.startswith('dl/005') and not fl.startswith('dl/psx'): nt.links.new(t.outputs['Alpha'], b.inputs['Alpha'])
                for q in obs: q.data.materials.clear(); q.data.materials.append(m); [setattr(g, 'material_index', 0) for g in q.data.polygons]
            if 'sails' in o: # the mill is one mesh: split it into its loose pieces, the sails are pieces 11 to 18
                q = obs[0]; bpy.context.view_layer.objects.active = q; q.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.separate(type='LOOSE'); bpy.ops.object.mode_set(mode='OBJECT')
                al = [q for q in s.objects if q.type == 'MESH']; isS = lambda q: q.name[-3:].isdigit() and 11 <= int(q.name[-3:]) <= 18
                if o['sails'] >= 0:
                    hub = mathutils.Vector((0, 2, 6.0)); ax = mathutils.Vector((0, 3.7, .9)).normalized(); R = mathutils.Matrix.Translation(hub) @ mathutils.Matrix.Rotation(math.radians(15 * o['sails']), 4, ax) @ mathutils.Matrix.Translation(-hub)
                    for q in al:
                        if isS(q): q.matrix_world = R @ q.matrix_world
                obs = [q for q in al if isS(q) == (o['sails'] >= 0)]
                for q in al:
                    if q not in obs: bpy.data.objects.remove(q)
                bpy.context.view_layer.update()
            if o.get('clump'):
                cnt, sp, sc = o['clump']; r = random.Random(o['seed']); new = []
                for i in range(cnt):
                    q = obs[r.randrange(len(obs))]; c = q.copy(); c.data = q.data; s.collection.objects.link(c); c.parent = None; an = r.random() * 6.283; d = sp * math.sqrt(r.random()); g = sc * (.75 + .5 * r.random()) * (1 - .35 * d / sp)
                    c.matrix_world = mathutils.Matrix.Translation((math.cos(an) * d * 1.25, math.sin(an) * d, 0)) @ mathutils.Matrix.Rotation(r.random() * 6.283, 4, 'Z') @ mathutils.Matrix.Diagonal((g, g, g * o.get('long', 1), 1)); new.append(c)
                for q in obs: bpy.data.objects.remove(q)
                obs = new
            root = bpy.data.objects.new('root', None); s.collection.objects.link(root)
            mw = {q: q.matrix_world.copy() for q in obs}
            for q in obs: q.parent = root; q.matrix_world = mw[q]
            if o.get('stand') and key == 'sword': root.rotation_euler = (math.radians(90), 0, 0); bpy.context.view_layer.update()
            Q = S.bounds(obs); c0 = [(min(q[i] for q in Q) + max(q[i] for q in Q)) / 2 for i in range(3)]; z0 = min(q.z for q in Q)
            piv = mathutils.Vector((c0[0], c0[1], z0)); hh = max(q.z for q in Q) - z0
            if key[:3] in ('oak', 'ash', 'ben', 'jac'): # a tree stands on its trunk, not on the middle of its crown
                M = obs[0].matrix_world; V = obs[0].data.vertices; low = [M @ V[i].co for i in range(0, len(V), max(1, len(V) // 40000))]; low = [v for v in low if v.z < z0 + hh * .04]; piv.x = sum(v.x for v in low) / len(low); piv.y = sum(v.y for v in low) / len(low)
            if 'sails' in o: piv = mathutils.Vector((0, 0, 0))
            root.matrix_world = mathutils.Matrix.Rotation(math.radians(z), 4, 'Z') @ mathutils.Matrix.Translation(-piv) @ root.matrix_world; bpy.context.view_layer.update()
            Q = S.bounds(obs); e = math.radians(ELEV); X = [q.x for q in Q]; Y = [q.z * math.cos(e) + q.y * math.sin(e) for q in Q]; w0, h0 = max(X) - min(X), max(Y) - min(Y); k = o['kk'] if 'kk' in o else o['W'] / w0 if 'W' in o else o['H'] / h0
            if o.get('sails', -1) < 0: bpy.ops.mesh.primitive_plane_add(size=hh * 12 + w0 * 12, location=(0, 0, 0)); pl = bpy.context.object; pl.is_shadow_catcher = True; pl.visible_diffuse = False  # catches the shadow only
            sh = hh * .75 if o.get('sails', -1) < 0 else 0; x0, x1, y0, y1 = min(X) - sh, max(X) + sh, min(Y) - sh * (1.05 if 'sails' in o else .6), max(Y) + w0 * .03; w, h = x1 - x0, y1 - y0; px, py = round(w * k * RES), round(h * k * RES)
            S.camera(((x0 + x1) / 2, 0, (y0 + y1) / 2 / math.cos(e)), max(w, h), ELEV, px, py); s.render.filepath = os.path.join(OUT, key + '.png'); bpy.ops.render.render(write_still=True)
            json.dump([round(-x0 * k * RES, 1), round(y1 * k * RES, 1), round(w0 * k), round(h0 * k)], open(os.path.join(OUT, key + '.json'), 'w')); print('done', key, px, py, flush=True)

LIFT = {'oak': 1.4, 'ash': 1.45, 'bent': 1.4, 'jac': 1.6, 'fir': 1.55, 'grass': 1.45, 'tuft': 1.45, 'tall': 1.2, 'bush': 1.25, 'nett': 1.5, 'cela': 1.2, 'weed': 1.4, 'peri': 1.2, 'dand': 1.2}
def pack():
    import numpy as np
    from PIL import Image
    it = {}
    for key, *_ in P:
        if key == 'bridge' or key.startswith(SPARE[1:]): continue
        j = os.path.join(OUT, key + '.json')
        if not os.path.exists(j): print('missing', key); continue
        ax, ay, w, h = json.load(open(j)); im = Image.open(os.path.join(OUT, key + '.png')).convert('RGBA'); a = np.asarray(im).copy(); v = a[..., 3].astype(float); dark = a[..., :3].max(-1) < 40; v = np.where(dark & (v < 235), np.clip((v - 34) * .82, 0, 255), v); a[..., 3] = np.where(v < 12, 0, v)
        up = LIFT.get(key.rstrip('0123456789'))
        if up: m = ~dark | (v >= 235); a[..., :3] = np.where(m[..., None], np.clip(a[..., :3].astype(float) * up, 0, 255), a[..., :3])  # leaves come out of the renderer darker than the ground photos: same exposure for both
        im = Image.fromarray(a); bb = im.getbbox(); it[key] = (im.crop(bb), ax - bb[0], ay - bb[1], w, h)
    W = 2048; x = y = sh = 0; pos = {}
    for key in sorted(it, key=lambda q: -it[q][0].height):
        im = it[key][0]
        if x + im.width > W: x = 0; y += sh + 2; sh = 0
        pos[key] = (x, y); x += im.width + 2; sh = max(sh, im.height)
    at = Image.new('RGBA', (W, y + sh)); D = {}
    for key, (im, ax, ay, w, h) in it.items(): at.paste(im, pos[key]); D[key] = [pos[key][0], pos[key][1], im.width, im.height, round(ax, 1), round(ay, 1), w, h]
    d = os.path.join(REPO, 'src/assets/img/world'); os.makedirs(d, exist_ok=True); f = os.path.join(REPO, 'src/assets/cast/w_props.webp'); at.save(f, 'WEBP', quality=84, method=6, alpha_quality=88); print(at.size, os.path.getsize(f) // 1024, 'KB', len(D))
    open(os.path.join(REPO, 'src/js/sprites/world-props.js'), 'w').write('/* Part 3 props, photographed from downloaded 3D models by tools/world-art/props.py. Authors and licences: tools/world-art/README.md. [x,y,w,h,foot x,foot y,width,height] */\n(function(){var A=window.ASC=window.ASC||{};A.WORLDP={u:"cast/w_props.webp",res:%s,S:%s};})();\n' % (RES, json.dumps(D, separators=(',', ':'))))
if __name__ == '__main__':
    if sys.argv[1] == 'pack': pack()
    else: render(sys.argv[2], sys.argv[3] if len(sys.argv) > 3 and '/' in sys.argv[3] else None)
