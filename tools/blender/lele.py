# Model lele (Clarias) prosedural untuk Kolam Pancing Desa Sukamaju.
# Sumbu: kepala di -Y, atas +Z (Blender). Panjang total 1.0 (moncong y=-0.5, ujung ekor y=+0.5).
# Ekspor glTF (Y-up): kepala menghadap +Z seperti model ikan lama di game.
import bpy, bmesh, math, sys
from mathutils import Vector
out_glb, out_png = sys.argv[sys.argv.index('--')+1:][:2]

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

def srgb2lin(c):
    return c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
def hexc(h, a=1.0):
    return (srgb2lin(((h>>16)&255)/255), srgb2lin(((h>>8)&255)/255), srgb2lin((h&255)/255), a)
def mix(a, b, t):
    t = max(0.0, min(1.0, t)); return tuple(a[i]*(1-t)+b[i]*t for i in range(4))
def ss(e0, e1, x):
    t = max(0.0, min(1.0, (x-e0)/(e1-e0))); return t*t*(3-2*t)
def lerp_tab(tab, t):
    for i in range(len(tab)-1):
        (t0, v0), (t1, v1) = tab[i], tab[i+1]
        if t <= t1:
            u = (t-t0)/(t1-t0); u = u*u*(3-2*u); return v0+(v1-v0)*u
    return tab[-1][1]

BODY_END = 0.86          # pangkal ekor (fraksi panjang)
Y0 = -0.5
def Y(t): return Y0 + t
# setengah lebar (x), setengah tinggi (z), pusat z
W = [(0,0.046),(0.03,0.078),(0.10,0.092),(0.20,0.088),(0.40,0.071),(0.60,0.055),(0.75,0.040),(0.86,0.022)]
H = [(0,0.020),(0.03,0.034),(0.10,0.052),(0.22,0.072),(0.45,0.080),(0.65,0.071),(0.80,0.054),(0.86,0.044)]
C = [(0,-0.004),(0.10,0.000),(0.40,0.004),(0.86,0.004)]
def w(t): return lerp_tab(W, t)
def h(t): return lerp_tab(H, t)
def c(t): return lerp_tab(C, t)
def top(t): return c(t)+h(t)
def bot(t): return c(t)-h(t)*bottom_squash(t)
def bottom_squash(t): return 0.80 + 0.20*ss(0.05, 0.35, t)   # kepala pipih di bawah

DORSAL = hexc(0x37322d); FLANK = hexc(0x6a6255); BELLY = hexc(0xd9d3c4); LIP = hexc(0x6e625a)
FIN = hexc(0x403a33); FIN_EDGE = hexc(0x6c6357); BARB = hexc(0x2e2924); BARB_TIP = hexc(0x8d8375)

def noise3(x, y, z):
    return (math.sin(x*41+y*7.3)*math.sin(y*37+z*11.1)*math.sin(z*43+x*5.7)
            + 0.5*math.sin(x*97+z*31)*math.sin(y*89+x*17))

def new_obj(name, bm):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)   # semua sisi menghadap keluar
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me); sc.collection.objects.link(ob); return ob

def set_colors(ob, fn):
    me = ob.data
    attr = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    for v in me.vertices:
        attr.data[v.index].color = fn(v.co)

# ---------- badan ----------
N, M = 52, 18
bm = bmesh.new(); rings = []
for i in range(N+1):
    t = BODY_END * (i/N)**1.15          # lebih rapat di kepala
    ring = []
    for j in range(M):
        a = 2*math.pi*j/M
        sx, sz = math.sin(a), math.cos(a)
        e = 2.4 if t < 0.25 else 2.4 - 0.6*ss(0.25, 0.8, t)     # superelips: kepala lebih persegi
        px = w(t) * math.copysign(abs(sx)**(2/e), sx)
        hz = h(t) if sz >= 0 else h(t)*bottom_squash(t)
        pz = c(t) + hz * math.copysign(abs(sz)**(2/e), sz)
        ring.append(bm.verts.new((px, Y(t), pz)))
    rings.append(ring)
for i in range(N):
    for j in range(M):
        a, b = rings[i][j], rings[i][(j+1)%M]; c2, d = rings[i+1][(j+1)%M], rings[i+1][j]
        bm.faces.new((a, b, c2, d))
# tutup moncong & pangkal ekor
tip = bm.verts.new((0, Y(0)-0.010, c(0)))
for j in range(M): bm.faces.new((tip, rings[0][(j+1)%M], rings[0][j]))
end = bm.verts.new((0, Y(BODY_END)+0.004, c(BODY_END)))
for j in range(M): bm.faces.new((end, rings[-1][j], rings[-1][(j+1)%M]))
bm.normal_update()
body = new_obj('Badan', bm)
def body_col(co):
    t = co.y - Y0
    v = (co.z - c(min(t, BODY_END))) / max(h(min(t, BODY_END)), 1e-4)
    col = mix(BELLY, FLANK, ss(-0.75, -0.05, v))
    col = mix(col, DORSAL, ss(-0.05, 0.65, v))
    n = noise3(co.x*0.8, co.y*0.55, co.z*0.8)              # bercak samar di punggung & sisi
    col = mix(col, hexc(0x24201c), 0.55*ss(0.2, 1.0, n)*ss(-0.5, 0.2, v))
    if t < 0.035:                                        # bibir
        col = mix(col, LIP, 0.6*ss(0.035, 0.0, t))
    # garis mulut lebar di bawah moncong
    mz = c(t) - 0.15*h(t)
    if t < 0.07 and abs(co.z - mz) < 0.006 and abs(co.x) < w(t)*0.98:
        col = mix(col, hexc(0x1d1916), ss(0.07, 0.02, t))
    return col
set_colors(body, body_col)

# ---------- sirip ----------
def fin_strip(name, t0, t1, base_fn, height_fn, up=True, rows=3, n=36):
    bm = bmesh.new(); grid = []
    for i in range(n+1):
        t = t0 + (t1-t0)*i/n; row = []
        b = base_fn(t); hh = height_fn((i/n))
        for r in range(rows+1):
            k = r/rows
            z = b + (hh*k if up else -hh*k)
            row.append(bm.verts.new((0, Y(t) + 0.012*k*k, z)))   # sedikit menyapu ke belakang
        grid.append(row)
    for i in range(n):
        for r in range(rows):
            bm.faces.new((grid[i][r], grid[i+1][r], grid[i+1][r+1], grid[i][r+1]))
    return new_obj(name, bm)

def round_ends(u, hmax, r0=0.18, r1=0.12):
    return hmax * math.sqrt(max(0.0, ss(0, r0, u))) * math.sqrt(max(0.0, ss(1.0, 1-r1, u)))

dorsal = fin_strip('SiripPunggung', 0.30, BODY_END-0.012, lambda t: top(t) - 0.006,
                   lambda u: round_ends(u, 0.040))
anal = fin_strip('SiripDubur', 0.47, BODY_END-0.012, lambda t: bot(t) + 0.006,
                 lambda u: round_ends(u, 0.036), up=False)

# ekor membulat (kipas)
bm = bmesh.new()
yb = Y(BODY_END) - 0.012; zc = c(BODY_END)
R = 0.135; arc = []
for k in range(25):
    a = math.radians(-72 + 144*k/24)
    r = R * (0.92 + 0.08*math.cos(a*1.3))
    arc.append(bm.verts.new((0, yb + r*math.cos(a), zc + r*math.sin(a)*0.78)))
loop = [bm.verts.new((0, yb, zc - 0.046))] + arc + [bm.verts.new((0, yb, zc + 0.046))]
face = bm.faces.new(loop)                      # satu poligon utuh: arah sisi seragam
bmesh.ops.triangulate(bm, faces=[face], quad_method='BEAUTY', ngon_method='BEAUTY')
caudal = new_obj('SiripEkor', bm)

# sirip dada (dengan duri depan) & sirip perut
def side_fin(name, t, x, z, length, width, yaw, droop, side):
    bm = bmesh.new(); pts = []
    for k in range(9):
        u = k/8
        # bentuk daun: tepi depan lurus (duri), tepi belakang membulat
        ang = math.pi*u
        px = length*(0.5 - 0.5*math.cos(ang)); py = width*math.sin(ang)*(0.6 if u < 0.5 else 1.0)
        pts.append((px, py))
    root = bm.verts.new((0, 0, 0)); vs = []
    for px, py in pts:
        # px: keluar dari badan, py: ke belakang
        vx = side*(px*math.cos(yaw)); vy = px*math.sin(yaw) + py
        vz = -px*droop
        vs.append(bm.verts.new((vx, vy, vz)))
    for k in range(len(vs)-1): bm.faces.new((root, vs[k], vs[k+1]))
    ob = new_obj(name, bm); ob.location = (x*side, Y(t), z); return ob
fins_side = []
for s in (-1, 1):
    fins_side.append(side_fin('SiripDada', 0.15, w(0.15)*0.80, bot(0.15)+0.012, 0.085, 0.032, 1.05, 0.18, s))
    fins_side.append(side_fin('SiripPerut', 0.44, w(0.44)*0.50, bot(0.44)+0.008, 0.040, 0.022, 1.15, 0.30, s))

fins = [dorsal, anal, caudal] + fins_side
for f in fins:
    mod = f.modifiers.new('tebal', 'SOLIDIFY'); mod.thickness = 0.0035; mod.offset = 0
    bpy.context.view_layer.objects.active = f; f.select_set(True)
    bpy.ops.object.modifier_apply(modifier='tebal'); f.select_set(False)
    def fin_col(co, f=f):
        # tepi luar sedikit lebih terang, garis jari-jari sirip samar
        d = 0.0
        if f.name.startswith('SiripPunggung'): t = co.y - Y0; d = (co.z - top(min(t, BODY_END))) / 0.040
        elif f.name.startswith('SiripDubur'): t = co.y - Y0; d = (bot(min(t, BODY_END)) - co.z) / 0.036
        elif f.name.startswith('SiripEkor'): d = (co - Vector((0, yb, zc))).length / R
        else: d = 0.6
        ray = 0.5 + 0.5*math.sin((co.y*260 if not f.name.startswith('SiripEkor') else math.atan2(co.z-zc, co.y-yb)*40))
        col = mix(FIN, FIN_EDGE, ss(0.55, 1.0, d))
        return mix(col, hexc(0x2f2a25), 0.25*ray*ss(0.2, 0.8, d))
    set_colors(f, fin_col)

# ---------- sungut (4 pasang) ----------
def tube(name, pts, r0, r1, sides=6):
    bm = bmesh.new(); rings = []
    P = [Vector(p) for p in pts]
    for i, p in enumerate(P):
        tan = (P[min(i+1, len(P)-1)] - P[max(i-1, 0)]).normalized()
        ref = Vector((0, 0, 1)) if abs(tan.z) < 0.9 else Vector((1, 0, 0))
        n1 = tan.cross(ref).normalized(); n2 = tan.cross(n1).normalized()
        r = r0 + (r1-r0)*(i/(len(P)-1)); ring = []
        for k in range(sides):
            a = 2*math.pi*k/sides
            ring.append(bm.verts.new(p + (n1*math.cos(a) + n2*math.sin(a))*r))
        rings.append(ring)
    for i in range(len(rings)-1):
        for k in range(sides):
            bm.faces.new((rings[i][k], rings[i][(k+1)%sides], rings[i+1][(k+1)%sides], rings[i+1][k]))
    endv = bm.verts.new(P[-1] + (P[-1]-P[-2]).normalized()*r1)
    for k in range(sides): bm.faces.new((rings[-1][k], rings[-1][(k+1)%sides], endv))
    ob = new_obj(name, bm); n = len(P)
    def col(co):
        dmin = min(range(n), key=lambda i: (P[i]-co).length)
        return mix(BARB, BARB_TIP, ss(0.5, 1.0, dmin/(n-1)))
    set_colors(ob, col); return ob

def curve_pts(start, d1, d2, length, n=10):
    # kurva Bezier kuadratik dari start, arah awal d1, melengkung ke d2
    s = Vector(start); a = s + Vector(d1).normalized()*length*0.5
    b = a + Vector(d2).normalized()*length*0.55
    return [((1-u)**2)*s + 2*(1-u)*u*a + (u**2)*b for u in [i/(n-1) for i in range(n)]]

barbels = []
for s in (-1, 1):
    # rahang atas (terpanjang), ke samping lalu ke belakang
    barbels.append(tube('SungutAtas', curve_pts((s*0.040, Y(0.02), c(0.02)-0.004), (s*0.8, 0.45, -0.1), (s*0.25, 1, -0.18), 0.22, 12), 0.0040, 0.0012))
    # hidung, naik ke belakang
    barbels.append(tube('SungutHidung', curve_pts((s*0.016, Y(0.03), top(0.03)-0.003), (s*0.4, 0.4, 1), (s*0.3, 1, 0.2), 0.075, 8), 0.0026, 0.0010))
    # dagu luar & dalam, turun ke belakang
    barbels.append(tube('SungutDaguL', curve_pts((s*0.026, Y(0.035), bot(0.035)+0.004), (s*0.45, 0.4, -1), (s*0.2, 1, -0.35), 0.10, 9), 0.0030, 0.0010))
    barbels.append(tube('SungutDaguD', curve_pts((s*0.011, Y(0.04), bot(0.04)+0.003), (s*0.2, 0.3, -1), (s*0.1, 1, -0.3), 0.085, 8), 0.0026, 0.0010))

# ---------- mata (kecil, khas lele) ----------
eyes = []
for s in (-1, 1):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=10, v_segments=7, radius=0.0085)
    t = 0.072; ob = new_obj('Mata', bm)
    ob.location = (s*w(t)*0.74, Y(t), c(t) + h(t)*0.62)
    set_colors(ob, lambda co: hexc(0x0e0c0a) if co.x*s > 0.004 else hexc(0xb8a36a))
    eyes.append(ob)

# ---------- gabung, material, ekspor ----------
for ob in sc.collection.objects: ob.select_set(True)
bpy.context.view_layer.objects.active = body
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
bpy.ops.object.join(); fish = bpy.context.view_layer.objects.active; fish.name = 'Lele'
for p in fish.data.polygons: p.use_smooth = True
# sirip & sungut ikut halus; badan pakai auto smooth agar tepi tajam tetap tajam
fish.data.use_auto_smooth = True; fish.data.auto_smooth_angle = math.radians(60)

mat = bpy.data.materials.new('KulitLele'); mat.use_nodes = True
nt = mat.node_tree; bsdf = nt.nodes['Principled BSDF']
vc = nt.nodes.new('ShaderNodeVertexColor'); vc.layer_name = 'Col'
nt.links.new(vc.outputs['Color'], bsdf.inputs['Base Color'])
bsdf.inputs['Roughness'].default_value = 0.38     # kulit licin berlendir
bsdf.inputs['Specular IOR Level'].default_value = 0.6 if 'Specular IOR Level' in bsdf.inputs else 0
mat.use_backface_culling = False
fish.data.materials.append(mat)

import os
if os.environ.get('DUMP'):
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dump.py')).read()); dump(fish, os.environ['DUMP'])
tris = sum(len(p.vertices)-2 for p in fish.data.polygons)
print('TRIS', tris, 'VERTS', len(fish.data.vertices))

bpy.ops.export_scene.gltf(filepath=out_glb, export_format='GLB', use_selection=True,
                          export_colors=True, export_normals=True, export_texcoords=False,
                          export_apply=True, export_yup=True)

# ---------- render pratinjau (Cycles CPU) ----------
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 160; sc.cycles.use_denoising = False
sc.render.resolution_x, sc.render.resolution_y = 1600, 900
sc.render.film_transparent = False
world = bpy.data.worlds.new('W'); sc.world = world; world.use_nodes = True
world.node_tree.nodes['Background'].inputs['Color'].default_value = (0.62, 0.76, 0.80, 1)
world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.55
sun = bpy.data.objects.new('Sun', bpy.data.lights.new('Sun', 'SUN')); sc.collection.objects.link(sun)
sun.data.energy = 2.6; sun.rotation_euler = (math.radians(40), math.radians(-25), math.radians(30))
key = bpy.data.objects.new('Key', bpy.data.lights.new('Key', 'AREA')); sc.collection.objects.link(key)
key.data.energy = 60; key.data.size = 1.5; key.location = (1.2, -0.6, 0.9)
key.rotation_euler = (Vector((0, 0, 0)) - key.location).to_track_quat('-Z', 'Y').to_euler()
cam = bpy.data.objects.new('Cam', bpy.data.cameras.new('Cam')); sc.collection.objects.link(cam); sc.camera = cam
cam.data.lens = 50
target = Vector((0, 0.0, 0)); cam.location = target + Vector((1.75, -0.75, 0.85))
cam.rotation_euler = (target - cam.location).to_track_quat('-Z', 'Y').to_euler()
sc.render.filepath = out_png
bpy.ops.render.render(write_still=True)
print('DONE')
