"""Ores, crystals, boulders, carts, rails, camp things: rendered from the downloaded models listed in README.md.
<bpy python> tools/mine-art/props.py <outdir> <group>   groups: ore0..ore3 props0 props1 props2"""
import sys, os, math, json, random; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
OUT, GRP = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True); s = reset(14); meta = {}; V = mathutils.Vector
lin = lambda c: tuple((x / 255) ** 2.2 for x in c)
def mat(col, metal=0, rough=.6, em=None, es=1, alpha=1, tex=None, bump=None, scale=1, glass=0):
    m = bpy.data.materials.new('m'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*lin(col), 1); b.inputs['Metallic'].default_value = metal; b.inputs['Roughness'].default_value = rough
    if glass: b.inputs['Transmission Weight'].default_value = glass
    if em: b.inputs['Emission Color'].default_value = (*lin(em), 1); b.inputs['Emission Strength'].default_value = es
    if tex:
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(find(tex), check_existing=True)
        mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1
        mx.inputs[7].default_value = (*lin(col), 1); nt.links.new(t.outputs[0], mx.inputs[6]); nt.links.new(mx.outputs[2], b.inputs['Base Color'])
        if scale != 1:
            tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs[3].default_value = (scale,) * 3
            nt.links.new(tc.outputs['Object'], mp.inputs[0]); nt.links.new(mp.outputs[0], t.inputs[0]); t.projection = 'BOX'
    return m
def paint(o, m):
    for q in tree(o):
        if q.type == 'MESH': q.data = q.data.copy(); q.data.materials.clear(); q.data.materials.append(m)
        if q.type == 'MESH':
            for p in q.data.polygons: p.material_index = 0
    return o
LIB = {}
def lib(blend, n):
    if n not in LIB:
        o = append(find(blend), [n])[n]; o.location = (0, 0, 0); o.parent = None; LIB[n] = o; o.hide_render = True
        bpy.context.view_layer.update(); w = o.matrix_world.copy(); w.translation = (0, 0, 0); o.data = o.data.copy(); o.data.transform(w); o.matrix_world = mathutils.Matrix.Identity(4)
        P = [v.co for v in o.data.vertices]; c = V(((max(p.x for p in P) + min(p.x for p in P)) / 2, (max(p.y for p in P) + min(p.y for p in P)) / 2, min(p.z for p in P))); o.data.transform(mathutils.Matrix.Translation(-c))
        for p in o.data.polygons: p.use_smooth = blend == 'mine_parts.blend' and n.startswith(('rock', 'stalag'))
    return LIB[n]
def put(blend, n, m=None, at=(0, 0, 0), rot=(0, 0, 0), sc=1):
    b = lib(blend, n); o = b.copy(); o.data = b.data.copy(); s.collection.objects.link(o); o.hide_render = False
    o.location = at; o.rotation_euler = [math.radians(r) for r in rot]; o.scale = (sc,) * 3
    if m: o.data.materials.clear(); o.data.materials.append(m)
    return o
def save(name, objs, width, res=2.2, elev=ELEV):
    meta[name] = shot('%s/%s.png' % (OUT, name), objs, 0, width, elev, res); meta[name].append(res)
    for o in objs: 
        for q in tree(o): q.hide_render = True
MP, CR = 'mine_parts.blend', 'crystals.blend'
ROCK = {'a': (400, 318, 246), 'b': (262, 330, 304), 'c': (290, 326, 380), 'd': (214, 190, 188)}  # over 255 on purpose: the pack's rock picture is very dark
# ore: colour, metal 0-1, roughness, glow, look ('m' metal lumps, 'c' crystals, 'r' dark stone)
ORE = {'o_copper': ((214, 112, 58), .5, .34, None, 'm'), 'o_tin': ((142, 152, 150), .6, .5, None, 'm'), 'o_coal': ((26, 26, 30), 0, .28, None, 'm'), 'o_iron': ((168, 92, 66), .3, .55, None, 'm'),
       'o_silver': ((186, 196, 214), .75, .24, None, 'm'), 'o_gold': ((255, 188, 40), .55, .24, (60, 34, 0), 'm'), 'o_brass': ((206, 172, 74), .6, .3, None, 'm'), 'o_prism': ((86, 214, 190), 0, .12, (10, 60, 52), 'c'),
       'o_diamond': ((176, 212, 240), 0, .06, (20, 30, 44), 'c'), 'o_cinder': ((255, 104, 34), 0, .4, (255, 70, 10), 'm'), 'o_mythril': ((118, 164, 236), .5, .2, (16, 34, 78), 'm'), 'o_zephyr': ((190, 240, 214), 0, .15, (30, 60, 46), 'c'),
       'o_rime': ((160, 206, 250), .1, .16, (24, 44, 70), 'c'), 'o_bloom': ((236, 120, 172), 0, .3, (70, 14, 36), 'c'), 'o_star': ((150, 126, 226), .5, .2, (60, 40, 120), 'm'), 'o_storm': ((92, 116, 246), 0, .08, (24, 34, 130), 'c'),
       'o_adam': ((70, 156, 112), .5, .22, (6, 40, 24), 'm'), 'o_drown': ((44, 118, 146), .2, .2, (6, 34, 46), 'm'), 'o_deep': ((156, 74, 226), 0, .08, (62, 14, 110), 'c'), 'o_heart': ((214, 40, 62), .5, .2, (90, 0, 10), 'm'), 'o_unkept': ((143, 233, 255), 0, .1, (90, 200, 255), 'c')}
if GRP.startswith('ore'):
    k = int(GRP[3:]); ids = list(ORE)[k::4]
    for id in ids:
        col, me, ro, em, look = ORE[id]; m = mat(col, me, ro, em, 1.1); r = random.Random(id)
        for v in range(3):  # a cluster that sits in a rock wall
            if look == 'm':
                L = [put(MP, 'rock_%d_high' % (1 + r.randrange(8)), m, (math.cos(a) * q * 1.15, math.sin(a) * q * .8, 0), (r.uniform(-25, 25), r.uniform(-25, 25), r.uniform(0, 360)), z) for a, q, z in
                     [(r.uniform(0, 6.28), 0, 1.35)] + [(i * 1.3 + r.uniform(0, .6) + v, r.uniform(1.05, 1.5), r.uniform(.6, 1.0)) for i in range(4)]]
            else:
                n = ['crystal_7', 'crystal_4', 'crystal_1'][v]; q = {'crystal_7': .75, 'crystal_4': .4, 'crystal_1': .42}[n]; L = [put(CR, n, m, (0, 0, 0), (0, 0, r.uniform(0, 360)), q), put(CR, 'crystal_8', m, (1.1, -.5, 0), (0, 10, r.uniform(0, 360)), .42)]
            save('%s_%d' % (id, v), L, 46 if look == 'm' else 40)
        save(id + '_n', [put(MP, 'rock_%d_high' % (1 + r.randrange(8)), m, rot=(20, 10, r.uniform(0, 360)), sc=1) if look == 'm' else put(CR, 'crystal_8', m, rot=(0, 24, r.uniform(0, 360)), sc=1)], 17)
        if look == 'c':  # a big free-standing crystal, for halls
            save(id + '_big', [put(CR, 'crystal_2', m, sc=1), put(CR, 'rocks_2', mat((96, 92, 100), 0, .8), sc=1.15)], 104)
        else:  # a mother lode: a boulder shot through with ore
            rk = mat((300, 262, 230), 0, .85, tex='rock1.png')
            save(id + '_big', [put(MP, 'rock_1_high', rk, sc=3.4)] + [put(MP, 'rock_%d_high' % (1 + r.randrange(8)), m, (math.cos(a) * d, math.sin(a) * d - .5, h), (r.uniform(-60, 60), r.uniform(-60, 60), r.uniform(0, 360)), z) for a, d, h, z in
                 [(4.0, 1.5, .9, .95), (5.1, 1.7, .5, .9), (4.6, .7, 2.0, .9), (3.2, 1.6, 1.3, .7), (6.0, 1.5, 1.4, .75), (1.4, .6, 2.3, .8), (4.5, 2.1, .1, .7)]], 104)
wood = mat((214, 176, 132), 0, .75, tex='wood1.png'); iron = mat((120, 124, 132), .5, .45); dark = mat((30, 27, 26), 0, 1)
if GRP == 'props0':
    for t, c in ROCK.items():
        m = mat(c, 0, .85, tex='rock1.png')
        for i in range(3): save('boulder_%s%d' % (t, i), [put(MP, 'rock_%d_high' % (1 + i * 2), m, rot=(0, 0, 40 * i), sc=1)], [58, 62, 54][i])
        for i in range(2): save('rubble_%s%d' % (t, i), [put(MP, 'rocks_%d_high' % (2 + i * 2), m)], 52)
        save('chip_%s' % t, [put(MP, 'rock_4_high', m)], 13); save('chip2_%s' % t, [put(MP, 'rock_7_high', m, rot=(0, 0, 80))], 10)
        for i in range(2): save('stalag_%s%d' % (t, i), [put(MP, ['stalags_4_high', 'stalags_1_high'][i], m)], [54, 40][i])
if GRP == 'props1':
    save('chest', [put(MP, 'chest', wood), put(MP, 'chest_top.001', wood, (0, 0, 1.75)), ], 48)
    gold = mat((255, 196, 60), .6, .25, (50, 28, 0)); save('chesto', [put(MP, 'chest', wood), put(MP, 'coins_7', gold, (0, 0, 1.2), sc=.55)], 48); save('coins', [put(MP, 'coins_4', gold, sc=1)], 30)
    glow = mat((255, 214, 140), 0, .4, (255, 190, 90), 5)
    save('lamp', [put(MP, 'Lamp_02', glow)], 13)
    save('frame', [put(MP, 'Wooden_14', wood)], 150); save('frame2', [put(MP, 'Wooden_10', wood)], 128); save('post', [put(MP, 'Wooden_03', wood)], 92)
    save('planks', [put(MP, 'Wooden_33', wood)], 60)
    cart = put(MP, 'minecart', wood, rot=(0, 0, 90)); save('cart', [cart], 104)
    nug = [put(MP, 'rocks_4_high', mat(ORE['o_copper'][0], .5, .35), (-6, 0, 8.4), sc=2.4), put(MP, 'rocks_1_high', mat(ORE['o_iron'][0], .3, .5), (5, 0, 8.6), (0, 0, 60), 2.4), put(MP, 'rocks_5_high', mat(ORE['o_coal'][0], 0, .3), (0, 1, 9), (0, 0, 20), 2.2)]
    cart.hide_render = False; save('cartfull', [cart] + nug, 104)
    # the way down: a ring of stones round a dark hole with a rail for a ladder
    import bmesh
    me = bpy.data.meshes.new('hole'); bm = bmesh.new(); bmesh.ops.create_circle(bm, cap_ends=True, radius=2.5, segments=40); bm.to_mesh(me); hole = bpy.data.objects.new('hole', me); s.collection.objects.link(hole); hole.data.materials.append(mat((3, 3, 5), 0, 1)); hole.location = (0, 0, .06)
    ring = put(CR, 'rocks_1', mat((120, 112, 106), 0, .85), sc=1.32); ring.scale = (1.5, 1.7, .75); lad = put(MP, 'Rail', wood, (.7, 1.2, -.9), (0, 66, 84), .62)
    save('shaft', [hole, ring, lad], 104)
    hole.hide_render = False; hole2 = hole.copy(); s.collection.objects.link(hole2); ring2 = put(CR, 'rocks_1', mat((120, 112, 106), 0, .85)); ring2.scale = (1.5, 1.7, .75); save('shaft0', [hole2, ring2, put(MP, 'Wooden_33', wood, (0, 0, .8), (4, 0, 8), .42), put(MP, 'Wooden_33', wood, (0, 0, 1.1), (0, 5, 100), .36)], 104)
if GRP == 'props2':
    bpy.ops.import_scene.gltf(filepath=find('MinesPack.gltf')); G = {o.name: o for o in bpy.data.objects}
    def one(n, name, w, rz=0, m=None, sc=1):
        o = G[n]; o.parent = None; o.rotation_mode = 'XYZ'; e = o.rotation_euler.copy(); o.location = (0, 0, 0); o.rotation_euler = (e.x, e.y, e.z + math.radians(rz))
        if m: paint(o, m)
        save(name, [o], w)
    for mm in bpy.data.materials:  # the pack is bright red and orange: bring it down to old timber and iron
        if not mm.use_nodes: continue
        for n in [n for n in mm.node_tree.nodes if n.type == 'BSDF_PRINCIPLED']:
            i = n.inputs['Base Color']
            if i.links:
                src = i.links[0].from_socket; h = mm.node_tree.nodes.new('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value = .78; h.inputs['Value'].default_value = .36; mm.node_tree.links.new(src, h.inputs['Color']); mm.node_tree.links.new(h.outputs[0], i)
            n.inputs['Metallic'].default_value = min(.4, n.inputs['Metallic'].default_value) if not n.inputs['Metallic'].links else 0
    for l in list(bpy.data.materials):
        for n in ([n for n in l.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'] if l.use_nodes else []):
            for k in list(n.inputs['Metallic'].links): l.node_tree.links.remove(k)
    one('Rail', 'railh', 84); one('Rail', 'railv', 50, 90)
    one('Dynamit', 'tnt', 11, 20); one('JarWood', 'barrel', 34); one('Bucket', 'bucket', 24); one('Jar_1', 'jar', 26); one('ToolHandle', 'pickup', 40); one('LeverContraption', 'winch', 46); one('Fence', 'fence', 74)
    b = bpy.data.objects
    # a powder keg: the barrel with three sticks of dynamite on it
    bpy.ops.object.select_all(action='DESELECT')
    keg = G['JarWood']
    for q in tree(keg) + tree(G['Dynamit']): q.hide_render = False
    P = bounds(tree(keg)); top = max(p.z for p in P); cx = sum(p.x for p in P) / 8 / max(1, len(P) // 8); cx = (min(p.x for p in P) + max(p.x for p in P)) / 2; cy = (min(p.y for p in P) + max(p.y for p in P)) / 2; wd = max(p.x for p in P) - min(p.x for p in P)
    objs = [keg]; keg.hide_render = False
    tn = G['Dynamit']; Q = bounds(tree(tn)); th = max(p.z for p in Q) - min(p.z for p in Q)
    for i, (dx, dy) in enumerate([(-.17, -.05), (.05, -.16), (.16, .08)]):
        c = tn.copy(); s.collection.objects.link(c); c.scale = c.scale * (wd * .95 / th); c.location = (cx + dx * wd, cy + dy * wd, top); objs.append(c)
        for ch in tn.children: q = ch.copy(); s.collection.objects.link(q); q.parent = c
    red = mat((196, 44, 34), 0, .5); [paint(c, red) for c in objs[1:]]
    for o in objs:
        for q in tree(o): q.hide_render = False
    save('keg', objs, 36)
    a = find('workbench-anvil.glb'); old = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=a); nw = [o for o in bpy.data.objects if o not in old and o.type == 'MESH']
    save('anvil', nw, 62)
    a = find('campfire-pit.glb'); old = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=a); save('fire', [o for o in bpy.data.objects if o not in old and o.type == 'MESH'], 46)
    a = find('bedroll.glb'); old = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=a); save('bedroll', [o for o in bpy.data.objects if o not in old and o.type == 'MESH'], 40)
json.dump(meta, open('%s/_%s.json' % (OUT, GRP), 'w'))
