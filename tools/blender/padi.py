# Rumpun padi per fase, pematang, dan rumput tepi pematang, prosedural. Satuan meter. Blender Z-up.
# Jalankan: DUMPDIR=folder blender -b -P padi.py -- pratinjau.png
#   daun    : rumpun vegetatif (bibit/anakan) berwarna abu-abu terang; warna fase diberi game lewat warna instance
#   bunting : rumpun hijau dengan malai muda tegak
#   panen   : rumpun menguning dengan malai emas merunduk
#   pematang: potongan pematang 1 m (sumbu X) berpenampang membulat; game meregangkannya sepanjang petak
#   rumput  : rumpun rumput kecil untuk tepi pematang
# Tiap rumpun dibuat hemat segitiga karena dipasang ribuan kali (InstancedMesh).
import bpy, bmesh, math, sys, os, random
from mathutils import Vector
argv = sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
out_png = argv[0] if argv else None
random.seed(5)
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene

def lin(c): return c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
def hexc(h): return (lin(((h>>16)&255)/255), lin(((h>>8)&255)/255), lin((h&255)/255), 1.0)
def mix(a, b, t): t=max(0,min(1,t)); return tuple(a[i]*(1-t)+b[i]*t for i in range(4))
def grey(v): return (lin(v), lin(v), lin(v), 1.0)

class Part:
    def __init__(s): s.V=[]; s.C=[]; s.F=[]
    def v(s, p, c): s.V.append(Vector(p)); s.C.append(c); return len(s.V)-1
    def f(s, *ix): s.F.append(ix)
    def obj(s, name):
        me = bpy.data.meshes.new(name); me.from_pydata([tuple(p) for p in s.V], [], s.F); me.update()
        a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
        for i, c in enumerate(s.C): a.data[i].color = c
        ob = bpy.data.objects.new(name, me); sc.collection.objects.link(ob); return ob

def leaf(P, a, h, out, w, droop, c0, c1, tilt=0.0):
    """Daun pita melengkung: pangkal di dekat pusat, naik lalu melengkung keluar. 3 segitiga."""
    d = Vector((math.cos(a), math.sin(a), 0)); t = Vector((-math.sin(a), math.cos(a), 0))
    base = d*0.025
    def pt(u):  # kurva kuadratik: naik tegak, lalu condong keluar dan sedikit merunduk di ujung
        return base + d*(out*u*u) + Vector((0, 0, h*(u*(1.0+droop) - droop*u*u)))
    A = pt(0.0); B = pt(0.5); T = pt(1.0)
    tw = t*(1+tilt)
    i0 = P.v(A - tw*w*0.5, c0); i1 = P.v(A + tw*w*0.5, c0)
    i2 = P.v(B - tw*w*0.45, mix(c0, c1, 0.6)); i3 = P.v(B + tw*w*0.45, mix(c0, c1, 0.6))
    i4 = P.v(T, c1)
    P.f(i0, i1, i3, i2); P.f(i2, i3, i4)

def clump(P, n, h, out, w, droop, c0, c1, seed):
    rnd = random.Random(seed)
    for k in range(n):
        a = k/n*2*math.pi + rnd.uniform(-0.25, 0.25)
        hh = h*rnd.uniform(0.78, 1.05); oo = out*rnd.uniform(0.6, 1.15)
        leaf(P, a, hh, oo, w*rnd.uniform(0.85, 1.15), droop*rnd.uniform(0.6, 1.3), c0, c1)

def panicle(P, a, h0, length, bend, w, c0, c1):
    """Malai: pita sempit dari ujung batang, tegak (bend kecil) atau merunduk (bend besar). 4 segitiga."""
    d = Vector((math.cos(a), math.sin(a), 0)); t = Vector((-math.sin(a), math.cos(a), 0))
    def pt(u):
        ang = bend*u  # sudut dari vertikal
        x = sum(math.sin(bend*k/6)*length/6 for k in range(int(u*6)+1)) if u > 0 else 0
        z = sum(math.cos(bend*k/6)*length/6 for k in range(int(u*6)+1)) if u > 0 else 0
        return d*(0.04 + x) + Vector((0, 0, h0 + z))
    pts = [pt(0.0), pt(0.45), pt(0.8), pt(1.0)]
    ws = [w*0.35, w, w*0.8, 0]
    ids = []
    for i, (p, ww) in enumerate(zip(pts, ws)):
        c = mix(c0, c1, i/3)
        if ww == 0: ids.append((P.v(p, c),)); continue
        ids.append((P.v(p - t*ww*0.5, c), P.v(p + t*ww*0.5, c)))
    # batang tipis (dua segitiga) dari dalam rumpun ke pangkal malai
    s0 = P.v(Vector((0, 0, h0*0.55)) - t*0.006, c0); s1 = P.v(Vector((0, 0, h0*0.55)) + t*0.006, c0)
    P.f(s0, s1, ids[0][1], ids[0][0])
    P.f(ids[0][0], ids[0][1], ids[1][1], ids[1][0]); P.f(ids[1][0], ids[1][1], ids[2][1], ids[2][0]); P.f(ids[2][0], ids[2][1], ids[3][0])

objs = {}
# 1) daun: abu-abu terang (pangkal gelap -> ujung terang); hue datang dari warna instance di game
P = Part(); clump(P, 7, 0.62, 0.24, 0.05, 0.25, grey(0.42), grey(1.0), 11); objs['padi_daun'] = P.obj('padi_daun')
# 2) bunting: hijau tua, malai muda tegak hijau-kuning
P = Part(); clump(P, 7, 0.66, 0.24, 0.05, 0.25, hexc(0x2f5a1c), hexc(0x8fbf3e), 12)
for k in range(3): panicle(P, k/3*2*math.pi+0.5, 0.56, 0.22, 0.6, 0.05, hexc(0xa8c04a), hexc(0xe2db86))
objs['padi_bunting'] = P.obj('padi_bunting')
# 3) panen: daun hijau-kuning kusam, malai emas merunduk berat
P = Part(); clump(P, 6, 0.5, 0.3, 0.05, 0.55, hexc(0x6f7f2e), hexc(0xa9a448), 13)
for k in range(5): panicle(P, k/5*2*math.pi+0.3, 0.58, 0.3, 2.3, 0.075, hexc(0xc79430), hexc(0xf4d064))
objs['padi_panen'] = P.obj('padi_panen')
# 4) pematang 1 m: penampang membulat, puncak rumput, sisi lumpur
P = Part(); prof = [(-0.36, -0.02), (-0.3, 0.07), (-0.2, 0.17), (-0.08, 0.21), (0.08, 0.21), (0.2, 0.17), (0.3, 0.07), (0.36, -0.02)]
pc = [hexc(0x4e4128), hexc(0x66603a), hexc(0x6f8f3c), hexc(0x7ea347), hexc(0x7ea347), hexc(0x6f8f3c), hexc(0x66603a), hexc(0x4e4128)]
L = [[P.v((x, y, z), pc[j]) for j, (y, z) in enumerate(prof)] for x in (-0.5, 0.5)]
for j in range(len(prof)-1): P.f(L[0][j], L[1][j], L[1][j+1], L[0][j+1])
objs['pematang'] = P.obj('pematang')
# 5) rumput tepi pematang: 5 helai tipis
P = Part(); rnd = random.Random(3)
for k in range(5):
    a = k/5*2*math.pi + rnd.uniform(-0.4, 0.4); d = Vector((math.cos(a), math.sin(a), 0)); t = Vector((-math.sin(a), math.cos(a), 0))
    h = rnd.uniform(0.16, 0.28)
    i0 = P.v(d*0.01 - t*0.012, hexc(0x4f7a2a)); i1 = P.v(d*0.01 + t*0.012, hexc(0x4f7a2a)); i2 = P.v(d*rnd.uniform(0.05, 0.1) + Vector((0, 0, h)), hexc(0x9cc45c))
    P.f(i0, i1, i2)
objs['rumput'] = P.obj('rumput')

for n, ob in objs.items(): print('OBJ', n, 'verts', len(ob.data.vertices), 'faces', len(ob.data.polygons))
if os.environ.get('DUMPDIR'):
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dump.py')).read())
    for n, ob in objs.items(): dump(ob, os.path.join(os.environ['DUMPDIR'], n + '.json'))

# ---- pratinjau: satu petak kecil berisi semua fase ----
if out_png:
    import mathutils
    def mat(name, vc=True, rgb=None, alpha=1.0, rough=0.7):
        m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
        if vc:
            a = nt.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'Col'; nt.links.new(a.outputs['Color'], b.inputs['Base Color'])
        else: b.inputs['Base Color'].default_value = rgb
        b.inputs['Roughness'].default_value = rough
        if alpha < 1: b.inputs['Alpha'].default_value = alpha; m.blend_method = 'BLEND'
        return m
    mv = mat('vc');
    for ob in objs.values(): ob.data.materials.append(mv); ob.hide_render = True
    def inst(src, loc, rot=0.0, scl=(1, 1, 1)):
        o = bpy.data.objects.new(src.name+'_i', src.data); sc.collection.objects.link(o); o.location = loc; o.rotation_euler = (0, 0, rot); o.scale = scl; return o
    # tanah, air, pematang
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0, 0.0)); g = bpy.context.object; g.scale = (12, 8, 1); g.data.materials.append(mat('tanah', False, hexc(0x5a4630)))
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0, 0.03)); w = bpy.context.object; w.scale = (12, 8, 1); w.data.materials.append(mat('air', False, hexc(0x5f8e86), 0.55, 0.05))
    for y in (-3.5, 0, 3.5): inst(objs['pematang'], (0, y, 0), 0, (12, 1, 1))
    for x in (-5.5, -2, 2, 5.5): inst(objs['pematang'], (x, 0, 0), math.pi/2, (7, 1, 1))
    tint = {'tunggul': (0.42, 0.33, 0.17, 1), 'bibit': (0.35, 0.65, 0.12, 1), 'anakan': (0.10, 0.32, 0.04, 1)}
    for nm, c in tint.items():
        m = mat('t_'+nm, False, c); m.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = 0.8
        # warna instance x warna verteks: kalikan di shader
        nt = m.node_tree; b = nt.nodes['Principled BSDF']; vc = nt.nodes.new('ShaderNodeVertexColor'); vc.layer_name = 'Col'
        mu = nt.nodes.new('ShaderNodeMix'); mu.data_type = 'RGBA'; mu.blend_type = 'MULTIPLY'; mu.inputs['Factor'].default_value = 1.0
        mu.inputs[6].default_value = c; nt.links.new(vc.outputs['Color'], mu.inputs[7]); nt.links.new(mu.outputs[2], b.inputs['Base Color'])
        tint[nm] = m
    zones = [(-3.75, 1.75, 'tunggul', 0.25), (0, 1.75, 'bibit', 0.5), (3.75, 1.75, 'anakan', 1.0), (-3.75, -1.75, 'bunting', 1.05), (0, -1.75, 'panen', 1.03), (3.75, -1.75, 'anakan', 1.0)]
    for cx, cy, ph, s in zones:
        for ix in range(5):
            for iy in range(5):
                x = cx - 1.28 + ix*0.64 + random.uniform(-0.04, 0.04); y = cy - 1.28 + iy*0.64 + random.uniform(-0.04, 0.04)
                if ph in ('bunting', 'panen'):
                    inst(objs['padi_'+ph], (x, y, 0.03), random.uniform(0, 6.28), (s, s, s))
                else:
                    o = bpy.data.objects.new('d', objs['padi_daun'].data.copy()); sc.collection.objects.link(o)
                    o.data.materials.clear(); o.data.materials.append(tint[ph]); o.location = (x, y, 0.03); o.rotation_euler = (0, 0, random.uniform(0, 6.28)); o.scale = (s, s, s)
    for k in range(80):
        y = random.choice((-3.5, 0, 3.5)) + random.choice((-0.33, 0.33)); inst(objs['rumput'], (random.uniform(-5.8, 5.8), y, 0.02), random.uniform(0, 6.28))
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
    cam.location = (0, -8.2, 4.6); cam.rotation_euler = (math.radians(58), 0, 0); cam.data.lens = 30
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); sc.collection.objects.link(sun); sun.data.energy = 4.0; sun.rotation_euler = (math.radians(45), 0, math.radians(30))
    wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = (0.75, 0.82, 0.9, 1); wd.node_tree.nodes['Background'].inputs[1].default_value = 0.9
    sc.render.engine = 'CYCLES'; sc.cycles.samples = int(os.environ.get('SAMPLES', '48')); sc.cycles.use_denoising = False; sc.render.resolution_x = 1280; sc.render.resolution_y = 760
    sc.render.filepath = out_png; bpy.ops.render.render(write_still=True)
