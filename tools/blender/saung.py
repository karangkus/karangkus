# Saung bambu beratap alang-alang, prosedural. Satuan meter. Blender Z-up; ekspor glTF Y-up.
# Tapak sama dengan saungSawah di game: lantai 2.3 (x) x 2.0 (y), bubungan ~3.1 m. Depan = -Y (tangga).
import bpy, bmesh, math, sys, random
from mathutils import Vector, Matrix
out_glb, out_png = sys.argv[sys.argv.index('--')+1:][:2]
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene

def lin(c): return c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
def hexc(h): return (lin(((h>>16)&255)/255), lin(((h>>8)&255)/255), lin((h&255)/255), 1.0)
def mix(a, b, t): t=max(0,min(1,t)); return tuple(a[i]*(1-t)+b[i]*t for i in range(4))
def jit(c, k): f = 1 + (random.random()*2-1)*k; return (c[0]*f, c[1]*f, c[2]*f, 1.0)

BAMBU=hexc(0xc8a865); BAMBU_TUA=hexc(0x8f6f3c); RUAS=hexc(0x6e5530); TALI=hexc(0x4a3a26)
ALANG=hexc(0xb99a58); ALANG_TUA=hexc(0x7d6538); ALANG_MUDA=hexc(0xd2b878)
BILAH=hexc(0xcfae6c); BILIK=hexc(0xb8955a); BILIK_GELAP=hexc(0x8a6a3e); BATU=hexc(0x8a877f)

parts = []   # (bm, colorfn) digabung di akhir
def add(bm, fn):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new('p'); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new('p', me); sc.collection.objects.link(ob)
    a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    for v in me.vertices: a.data[v.index].color = fn(v.co)
    parts.append(ob); return ob

def cyl(p0, p1, r0, r1=None, sides=7, nodes=0, col=BAMBU, col2=None, caps=True):
    """Batang bambu dari p0 ke p1; nodes = jumlah ruas (cincin gelap sedikit menonjol)."""
    r1 = r0 if r1 is None else r1
    p0, p1 = Vector(p0), Vector(p1); ax = p1 - p0; L = ax.length; d = ax.normalized()
    ref = Vector((0,0,1)) if abs(d.z) < 0.9 else Vector((1,0,0))
    n1 = d.cross(ref).normalized(); n2 = d.cross(n1).normalized()
    ts = [0.0, 1.0]
    for k in range(1, nodes+1):
        t = k/(nodes+1); ts += [t-0.012, t, t+0.012]
    ts = sorted(set(ts)); bm = bmesh.new(); rings = []
    ring_t = {}
    for t in ts:
        r = r0+(r1-r0)*t
        bulge = any(abs(t-k/(nodes+1)) < 1e-6 for k in range(1, nodes+1))
        if bulge: r *= 1.10
        c = p0 + ax*t
        ring = [bm.verts.new(c + (n1*math.cos(2*math.pi*j/sides) + n2*math.sin(2*math.pi*j/sides))*r) for j in range(sides)]
        rings.append(ring)
    for i in range(len(rings)-1):
        for j in range(sides):
            bm.faces.new((rings[i][j], rings[i][(j+1)%sides], rings[i+1][(j+1)%sides], rings[i+1][j]))
    if caps:
        bm.faces.new(rings[0][::-1]); bm.faces.new(rings[-1])
    base = jit(col, 0.10); top2 = col2 or mix(base, BAMBU_TUA, 0.35)
    def fn(co, p0=p0, d=d, L=L, base=base, top2=top2):
        t = max(0, min(1, (co-p0).dot(d)/L))
        c = mix(base, top2, t*0.6)
        for k in range(1, nodes+1):
            if abs(t-k/(nodes+1)) < 0.02: c = mix(c, RUAS, 0.7)
        return c
    return add(bm, fn)

def box(c, size, col, rot_z=0.0, k=0.08):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector(size), verts=bm.verts)
    bmesh.ops.rotate(bm, cent=(0,0,0), matrix=Matrix.Rotation(rot_z, 3, 'Z'), verts=bm.verts)
    bmesh.ops.translate(bm, vec=Vector(c), verts=bm.verts)
    cc = jit(col, k); return add(bm, lambda co: cc)

def lashing(p, axis_dir, r):
    """Ikatan tali ijuk di sambungan: cincin tipis gelap."""
    d = Vector(axis_dir).normalized(); p = Vector(p)
    cyl(p - d*0.035, p + d*0.035, r*1.18, sides=7, col=TALI, col2=TALI)

W, DP = 2.3, 2.0         # lantai
FLOOR = 0.8
PX, PY = 1.05, 0.9       # tiang
H_EAVE = 2.15            # tinggi lis atap
RIDGE = 3.08

# ---------- umpak batu ----------
for sx in (-1, 1):
    for sy in (-1, 1):
        bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=7, radius1=0.17, radius2=0.12, depth=0.16)
        bmesh.ops.translate(bm, vec=Vector((sx*PX, sy*PY, 0.06)), verts=bm.verts)
        cc = jit(BATU, 0.12); add(bm, lambda co, cc=cc: mix(cc, hexc(0x5d5a52), 0.4*(0.5+0.5*math.sin(co.x*31+co.y*17))))

# ---------- tiang utama (4) + tiang tengah bubungan (2) ----------
for sx in (-1, 1):
    for sy in (-1, 1):
        cyl((sx*PX, sy*PY, 0.12), (sx*PX, sy*PY, H_EAVE+0.08), 0.075, 0.065, nodes=5)
for sx in (-1, 1):
    cyl((sx*PX, 0, H_EAVE-0.05), (sx*PX, 0, RIDGE-0.02), 0.06, 0.055, nodes=1)     # tiang ander

# ---------- balok lantai & lis atap ----------
for sy in (-1, 1):
    cyl((-PX-0.2, sy*PY, FLOOR-0.06), (PX+0.2, sy*PY, FLOOR-0.06), 0.06, nodes=2)
    cyl((-PX-0.25, sy*PY, H_EAVE), (PX+0.25, sy*PY, H_EAVE), 0.055, nodes=2)      # pengeret
for sx in (-1, 1):
    cyl((sx*PX, -PY-0.2, FLOOR-0.13), (sx*PX, PY+0.2, FLOOR-0.13), 0.06, nodes=2)
    cyl((sx*PX, -PY+0.02, H_EAVE+0.04), (sx*PX, PY-0.02, H_EAVE+0.04), 0.05, nodes=2)  # sunduk
# penguat silang di bawah lantai (belakang)
cyl((-PX, PY, 0.15), (PX, PY, FLOOR-0.12), 0.035, nodes=1)

# ---------- lantai bilah bambu (palupuh) ----------
n = 23
for i in range(n):
    x = -W/2 + W*(i+0.5)/n
    box((x, 0, FLOOR+0.01), (W/n*0.86, DP, 0.035), BILAH, k=0.10)
# ikatan di sudut lantai & tiang
for sx in (-1, 1):
    for sy in (-1, 1):
        lashing((sx*PX, sy*PY, FLOOR-0.06), (0,0,1), 0.075)
        lashing((sx*PX, sy*PY, H_EAVE), (0,0,1), 0.068)

# ---------- dinding belakang setengah tinggi: anyaman bilik ----------
def bilik_panel(x0, x1, y, z0, z1):
    bm = bmesh.new(); nx, nz = 18, 6
    vs = [[bm.verts.new((x0+(x1-x0)*i/nx, y, z0+(z1-z0)*j/nz)) for j in range(nz+1)] for i in range(nx+1)]
    for i in range(nx):
        for j in range(nz): bm.faces.new((vs[i][j], vs[i+1][j], vs[i+1][j+1], vs[i][j+1]))
    def fn(co):
        u = (co.x-x0)/(x1-x0)*24; v = (co.z-z0)/(z1-z0)*8
        chk = (math.floor(u+v) + math.floor(u-v)) % 2         # pola anyaman diagonal
        return mix(BILIK, BILIK_GELAP, 0.45*chk)
    add(bm, fn)
bilik_panel(-PX, PX, PY+0.02, FLOOR+0.03, FLOOR+0.48)
cyl((-PX, PY+0.02, FLOOR+0.5), (PX, PY+0.02, FLOOR+0.5), 0.035, nodes=2)
# pagar samping (sandaran)
for sx in (-1, 1):
    cyl((sx*PX, -PY, FLOOR+0.45), (sx*PX, PY, FLOOR+0.45), 0.032, nodes=2)
    cyl((sx*PX, -PY, FLOOR+0.24), (sx*PX, PY, FLOOR+0.24), 0.026, nodes=1)

# ---------- tangga bambu di depan ----------
for sx in (-0.25, 0.25):
    cyl((sx, -PY-0.62, 0.02), (sx, -PY-0.05, FLOOR+0.02), 0.035, nodes=1)
for k in range(3):
    t = (k+1)/4
    y = -PY-0.62 + 0.57*t; z = 0.02 + (FLOOR)*t
    cyl((-0.3, y, z), (0.3, y, z), 0.025)

# ---------- rangka atap: usuk ----------
half = DP/2 + 0.45          # emperan
slope = (RIDGE - H_EAVE) / (PY+0.05)
def roof_z(y): return RIDGE - abs(y)*slope
for i in range(7):
    x = -PX-0.3 + (2*PX+0.6)*i/6
    for sy in (-1, 1):
        cyl((x, 0, RIDGE-0.08), (x, sy*half*0.97, roof_z(half)-0.08), 0.025, sides=5)

# ---------- atap alang-alang berlapis ----------
ROOF_X = PX + 0.45
def thatch_layer(sy, y_hi, y_lo, lift, seed, tint):
    """Satu lapis alang-alang: lembaran miring dengan tepi bawah bergerigi tak beraturan."""
    rnd = random.Random(seed); bm = bmesh.new(); nx = 64; ny = 2
    grid = []
    for i in range(nx+1):
        x = -ROOF_X + 2*ROOF_X*i/nx; col = []
        jag = 0.025 + rnd.random()*0.045 + 0.02*math.sin(i*1.7+seed)                       # panjang helai tak rata
        for j in range(ny+1):
            v = j/ny
            y = y_hi + (y_lo - y_hi)*v + (sy*jag if j == ny else 0)
            z = roof_z(y) + lift + (0.012*math.sin(x*9+seed) if j < ny else -0.02)
            # emperan sedikit melengkung turun di ujung
            col.append(bm.verts.new((x*(1+0.015*v), y, z)))
        grid.append(col)
    for i in range(nx):
        for j in range(ny): bm.faces.new((grid[i][j], grid[i+1][j], grid[i+1][j+1], grid[i][j+1]))
    base = mix(ALANG, tint, 0.5)
    def fn(co, y_hi=y_hi, y_lo=y_lo):
        v = max(0, min(1, (co.y - y_hi)/(y_lo - y_hi)))
        streak = 0.5 + 0.5*math.sin(co.x*140 + math.sin(co.x*23)*3)
        c = mix(base, ALANG_TUA, 0.30*streak)
        c = mix(c, ALANG_MUDA, 0.35*ss(0.6, 1.0, v)*(1-streak))
        return mix(c, ALANG_TUA, 0.35*ss(0.85, 1.0, v))      # ujung helai lebih gelap
    add(bm, fn)
def ss(e0, e1, x): t = max(0, min(1, (x-e0)/(e1-e0))); return t*t*(3-2*t)

for sy in (-1, 1):
    layers = 5
    for L in range(layers):
        # lapis atas dulu (paling luar ada di atas), tumpang tindih
        a = L/layers; b = (L+1)/layers
        y_hi = sy*(half*max(0, a-0.08)); y_lo = sy*(half*b)
        tint = [ALANG, ALANG_MUDA, ALANG, ALANG_TUA, ALANG][L]
        thatch_layer(sy, y_hi, y_lo, 0.05 + 0.03*(layers-L)/layers, 11+L*7+(sy>0)*3, tint)

# bubungan: gulungan ijuk hitam + bambu bubungan
cyl((-ROOF_X-0.05, 0, RIDGE+0.13), (ROOF_X+0.05, 0, RIDGE+0.13), 0.11, sides=9, col=hexc(0x3a3128), col2=hexc(0x2c251e))
cyl((-ROOF_X-0.25, 0, RIDGE+0.25), (ROOF_X+0.25, 0, RIDGE+0.25), 0.045, nodes=3)
# ikatan ijuk di bubungan
for i in range(6):
    x = -ROOF_X + 2*ROOF_X*(i+0.5)/6
    lashing((x, 0, RIDGE+0.15), (1,0,0), 0.115)

# tutup sisi (tebeng) segitiga anyaman di kedua ujung atap
for sx in (-1, 1):
    bm = bmesh.new(); x = sx*(PX+0.02)
    a = bm.verts.new((x, -PY-0.05, H_EAVE+0.05)); b = bm.verts.new((x, PY+0.05, H_EAVE+0.05)); c = bm.verts.new((x, 0, RIDGE+0.02))
    bm.faces.new((a, b, c))
    add(bm, lambda co: mix(BILIK, BILIK_GELAP, 0.4*((math.floor(co.y*12+co.z*12)+math.floor(co.y*12-co.z*12)) % 2)))

# ---------- perabot kecil: caping & kendi ----------
bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=14, radius1=0.30, radius2=0.02, depth=0.15)
bmesh.ops.rotate(bm, cent=(0,0,0), matrix=Matrix.Rotation(1.25, 3, 'Y'), verts=bm.verts)
bmesh.ops.translate(bm, vec=Vector((-PX-0.06, 0.25, 1.55)), verts=bm.verts)
add(bm, lambda co: mix(hexc(0xd9b46a), hexc(0xa8844a), 0.5+0.5*math.sin(co.length*90)))
bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=12, v_segments=8, radius=0.13)
bmesh.ops.scale(bm, vec=Vector((1, 1, 1.15)), verts=bm.verts)
bmesh.ops.translate(bm, vec=Vector((0.75, 0.55, FLOOR+0.16)), verts=bm.verts)
add(bm, lambda co: mix(hexc(0x9a5a2e), hexc(0x6e3e20), ss(FLOOR+0.2, FLOOR+0.04, co.z)))
cyl((0.75, 0.55, FLOOR+0.28), (0.75, 0.55, FLOOR+0.36), 0.045, sides=10, col=hexc(0x9a5a2e))

# ---------- gabung, material, ekspor ----------
for ob in parts: ob.select_set(True)
bpy.context.view_layer.objects.active = parts[0]
bpy.ops.object.join(); saung = bpy.context.view_layer.objects.active; saung.name = 'Saung'
bpy.ops.object.shade_flat()
mat = bpy.data.materials.new('Saung'); mat.use_nodes = True; nt = mat.node_tree; bsdf = nt.nodes['Principled BSDF']
vc = nt.nodes.new('ShaderNodeVertexColor'); vc.layer_name = 'Col'; nt.links.new(vc.outputs['Color'], bsdf.inputs['Base Color'])
bsdf.inputs['Roughness'].default_value = 0.85; mat.use_backface_culling = False
saung.data.materials.append(mat)
import os
if os.environ.get('DUMP'):
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dump.py')).read()); dump(saung, os.environ['DUMP'])
tris = sum(len(p.vertices)-2 for p in saung.data.polygons)
print('TRIS', tris, 'VERTS', len(saung.data.vertices), 'DIM', tuple(round(v, 2) for v in saung.dimensions))
bpy.ops.export_scene.gltf(filepath=out_glb, export_format='GLB', use_selection=True, export_colors=True,
                          export_normals=True, export_texcoords=False, export_apply=True, export_yup=True)

# ---------- render pratinjau ----------
bpy.ops.mesh.primitive_plane_add(size=14, location=(0, 0, 0))
g = bpy.context.active_object; gm = bpy.data.materials.new('Tanah'); gm.use_nodes = True
gm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = hexc(0x6f8f45)
g.data.materials.append(gm)
sc.render.engine = 'CYCLES'; sc.cycles.samples = 128; sc.cycles.use_denoising = False
sc.render.resolution_x, sc.render.resolution_y = 1600, 1000
world = bpy.data.worlds.new('W'); sc.world = world; world.use_nodes = True
world.node_tree.nodes['Background'].inputs['Color'].default_value = (0.55, 0.72, 0.92, 1)
world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.8
sun = bpy.data.objects.new('Sun', bpy.data.lights.new('Sun', 'SUN')); sc.collection.objects.link(sun)
sun.data.energy = 4.0; sun.data.angle = math.radians(4); sun.rotation_euler = (math.radians(42), math.radians(18), math.radians(-35))
cam = bpy.data.objects.new('Cam', bpy.data.cameras.new('Cam')); sc.collection.objects.link(cam); sc.camera = cam
cam.data.lens = 35; target = Vector((0, 0, 1.45)); cam.location = Vector((4.6, -5.4, 2.7))
cam.rotation_euler = (target - cam.location).to_track_quat('-Z', 'Y').to_euler()
sc.render.filepath = out_png; bpy.ops.render.render(write_still=True); print('DONE')
