# Kolam pemancingan desa, prosedural. Satuan meter, Blender Z-up (ekspor glTF Y-up).
# Ukuran air = kolam kecil di game: setengah lebar rx=4.5 (x), rz=3.6 (y). Dermaga di sisi depan (-Y).
import bpy, bmesh, math, sys, random
from mathutils import Vector, Matrix, noise
A = sys.argv[sys.argv.index('--')+1:]
out_glb, out_png = A[:2]
RX = float(A[2]) if len(A) > 2 else 4.5
RY = float(A[3]) if len(A) > 3 else 3.6
SX, SY = RX/4.5, RY/3.6        # skala posisi hiasan relatif ke kolam kecil
R = random.Random(11)
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene

def lin(c): return c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
def hexc(h): return (lin(((h>>16)&255)/255), lin(((h>>8)&255)/255), lin((h&255)/255), 1.0)
def mix(a, b, t): t=max(0,min(1,t)); return tuple(a[i]*(1-t)+b[i]*t for i in range(4))
def jit(c, k): f = 1 + (R.random()*2-1)*k; return (c[0]*f, c[1]*f, c[2]*f, 1.0)
def ss(e0, e1, x): t=max(0,min(1,(x-e0)/(e1-e0))); return t*t*(3-2*t)

RUMPUT=hexc(0x6f9a45); RUMPUT_TUA=hexc(0x4f7a32); TANAH=hexc(0x8a6a45); LUMPUR=hexc(0x4a3e2c)
BATU=hexc(0x8d8a82); BATU_TUA=hexc(0x5f5c55); LUMUT=hexc(0x5d7040); SEMEN=hexc(0xa8a398)
BAMBU=hexc(0xc8a865); BAMBU_TUA=hexc(0x8f6f3c); RUAS=hexc(0x6e5530); KAYU=hexc(0x9a7246); KAYU_TUA=hexc(0x6b4c2e)
DAUN=hexc(0x3f7a35); DAUN_MUDA=hexc(0x6aa04a); PINK=hexc(0xe98fb0); MAS=hexc(0xff8a3a)

NPOW = 4.0            # bentuk persegi membulat (superelips)
WATER_Z = -0.18; DEPTH = -0.9

def sedge(a, s=1.0):
    """Titik di tepi superelips pada sudut a, diskalakan s (s>1 = keluar)."""
    c, si = math.cos(a), math.sin(a)
    r = (abs(c/RX)**NPOW + abs(si/RY)**NPOW) ** (-1/NPOW)
    return Vector((c*r*s, si*r*s, 0))
def edge_off(a, off):
    p = sedge(a); n = p.normalized(); return p + n*off   # cukup untuk bentuk membulat

parts = []
def add(bm, fn, smooth=False, up=False):
    if up:     # lembaran tipis: semua sisi dipaksa menghadap ke atas
        for f in bm.faces:
            f.normal_update()
            if f.normal.z < 0: f.normal_flip()
    else:
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new('p'); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new('p', me); sc.collection.objects.link(ob)
    a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    for v in me.vertices: a.data[v.index].color = fn(v.co)
    for p in me.polygons: p.use_smooth = smooth
    parts.append(ob); return ob

def cyl(p0, p1, r0, r1=None, sides=6, nodes=0, col=BAMBU, col2=None):
    r1 = r0 if r1 is None else r1
    p0, p1 = Vector(p0), Vector(p1); ax = p1-p0; L = ax.length; d = ax.normalized()
    ref = Vector((0,0,1)) if abs(d.z) < 0.9 else Vector((1,0,0))
    n1 = d.cross(ref).normalized(); n2 = d.cross(n1).normalized()
    bm = bmesh.new(); rings = []
    for t in (0.0, 1.0):
        c = p0+ax*t; r = r0+(r1-r0)*t
        rings.append([bm.verts.new(c+(n1*math.cos(2*math.pi*j/sides)+n2*math.sin(2*math.pi*j/sides))*r) for j in range(sides)])
    for j in range(sides):
        bm.faces.new((rings[0][j], rings[0][(j+1)%sides], rings[1][(j+1)%sides], rings[1][j]))
    bm.faces.new(rings[0][::-1]); bm.faces.new(rings[1])
    base = jit(col, 0.10); top = col2 or mix(base, BAMBU_TUA, 0.3)
    def fn(co):
        t = max(0, min(1, (co-p0).dot(d)/L)); c = mix(base, top, t*0.6)
        for k in range(1, nodes+1):
            if abs(t-k/(nodes+1)) < 0.03: c = mix(c, RUAS, 0.7)
        return c
    return add(bm, fn)

def box(c, size, col, rz=0.0, k=0.08, rx=0.0):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector(size), verts=bm.verts)
    bmesh.ops.rotate(bm, cent=(0,0,0), matrix=Matrix.Rotation(rx, 3, 'X'), verts=bm.verts)
    bmesh.ops.rotate(bm, cent=(0,0,0), matrix=Matrix.Rotation(rz, 3, 'Z'), verts=bm.verts)
    bmesh.ops.translate(bm, vec=Vector(c), verts=bm.verts)
    cc = jit(col, k); return add(bm, lambda co: cc)

# ---------- tanah, talud dan dasar kolam: satu permukaan cincin ----------
NA = 96
# profil dari luar ke dalam: (offset dari tepi air [m], z)
PROF = [(2.6, -0.02), (1.6, 0.0), (0.75, 0.03), (0.42, 0.06),        # rumput
        (0.40, 0.10), (0.05, 0.10), (0.0, 0.06),                       # bibir semen (talud)
        (-0.04, -0.05), (-0.25, -0.55), (-0.7, DEPTH+0.05), (-1.6, DEPTH)]  # dinding & dasar
bm = bmesh.new(); rings = []
for k, (off, z) in enumerate(PROF):
    ring = []
    for i in range(NA):
        a = 2*math.pi*i/NA; p = edge_off(a, off)
        zz = z
        if off > 0.42:      # gundukan rumput tak rata
            zz += 0.05*noise.noise(Vector((p.x*0.6, p.y*0.6, 0.3))) * ss(0.42, 1.2, off)
        ring.append(bm.verts.new((p.x, p.y, zz)))
    rings.append(ring)
for k in range(len(rings)-1):
    for i in range(NA):
        bm.faces.new((rings[k][i], rings[k][(i+1)%NA], rings[k+1][(i+1)%NA], rings[k+1][i]))
cen = bm.verts.new((0, 0, DEPTH-0.02))
for i in range(NA): bm.faces.new((rings[-1][i], rings[-1][(i+1)%NA], cen))
def ground_col(co):
    z = co.z; p = Vector((co.x, co.y, 0))
    # perkirakan offset dari tepi air
    a = math.atan2(co.y, co.x); off = (p.length - sedge(a).length)
    if off > 0.41:
        n = noise.noise(Vector((co.x*1.3, co.y*1.3, 1.7)))
        c = mix(RUMPUT, RUMPUT_TUA, 0.5+0.5*n)
        c = mix(c, TANAH, 0.55*ss(0.9, 0.45, off))                      # tanah becek dekat talud
        return mix(c, mix(RUMPUT, RUMPUT_TUA, 0.3), ss(2.0, 2.6, off))
    if off > -0.01:
        n = noise.noise(Vector((co.x*4, co.y*4, 0.2)))
        return mix(SEMEN, BATU_TUA, 0.25+0.2*n)
    # dinding & dasar: lumut di atas garis air, lumpur di bawah
    c = mix(LUMUT, LUMPUR, ss(WATER_Z+0.05, WATER_Z-0.35, z))
    return mix(c, hexc(0x2f281d), ss(-0.6, DEPTH, z))
add(bm, ground_col, smooth=True)

# ---------- batu-batu di sepanjang talud ----------
def rock(p, s, sq=0.55):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=1, radius=1.0)
    for v in bm.verts:
        v.co *= 1 + 0.25*(R.random()-0.5)
    bmesh.ops.scale(bm, vec=Vector((s*(0.8+R.random()*0.5), s*(0.8+R.random()*0.5), s*sq)), verts=bm.verts)
    bmesh.ops.rotate(bm, cent=(0,0,0), matrix=Matrix.Rotation(R.random()*6.28, 3, 'Z'), verts=bm.verts)
    bmesh.ops.translate(bm, vec=Vector(p), verts=bm.verts)
    cc = jit(BATU, 0.15)
    add(bm, lambda co, z0=p[2]: mix(mix(cc, BATU_TUA, 0.3*(0.5+0.5*math.sin(co.x*23+co.y*19))), LUMUT, 0.5*ss(z0, z0-0.5*s*sq, co.z)))
i = 0
NR = int(54*(SX+SY)/2)
while i < NR:
    a = 2*math.pi*(i+R.random()*0.5)/NR
    if -2.05 < a - 1.5*math.pi < 0.55 and abs(math.cos(a)) < 0.25: i += 1; continue   # sela untuk dermaga (depan)
    p = edge_off(a, 0.24 + R.random()*0.12); rock((p.x, p.y, 0.12), 0.13+R.random()*0.09); i += 1

# ---------- air (objek terpisah, material sendiri) ----------
bm = bmesh.new(); NW = 72
vs = [bm.verts.new(edge_off(2*math.pi*i/NW, 0.02) + Vector((0, 0, WATER_Z))) for i in range(NW)]
c0 = bm.verts.new((0, 0, WATER_Z))
for i in range(NW): bm.faces.new((vs[i], vs[(i+1)%NW], c0))
me = bpy.data.meshes.new('Air'); bm.to_mesh(me); bm.free()
water = bpy.data.objects.new('Air', me); sc.collection.objects.link(water)
wm = bpy.data.materials.new('Air'); wm.use_nodes = True; b = wm.node_tree.nodes['Principled BSDF']
b.inputs['Base Color'].default_value = hexc(0x3f7f6e); b.inputs['Roughness'].default_value = 0.06
b.inputs['Alpha'].default_value = 0.6; wm.blend_method = 'BLEND'
me.materials.append(wm)

# ---------- dermaga kayu di depan ----------
DY0 = -RY - 0.55; DY1 = -RY + 1.9; DW = 1.3; DZ = 0.22
for k in range(14):
    y = DY0 + (DY1-DY0)*(k+0.5)/14
    box((0, y, DZ), (DW + R.uniform(-0.03, 0.03), (DY1-DY0)/14*0.86, 0.05), KAYU, rz=R.uniform(-0.015, 0.015), k=0.12)
for sx in (-1, 1):
    box((sx*(DW/2-0.06), (DY0+DY1)/2, DZ-0.06), (0.09, DY1-DY0, 0.08), KAYU_TUA)             # gelagar
    for y in (DY0+0.15, -RY+0.4, DY1-0.1):
        cyl((sx*(DW/2-0.06), y, DEPTH+0.05), (sx*(DW/2-0.06), y, DZ-0.02), 0.06, sides=7, col=KAYU_TUA, col2=KAYU_TUA)
# bangku kecil di ujung dermaga
for sx in (-0.35, 0.35):
    box((sx, DY1-0.35, DZ+0.2), (0.34, 0.24, 0.04), KAYU)
    for dx in (-0.12, 0.12):
        for dy in (-0.08, 0.08): box((sx+dx, DY1-0.35+dy, DZ+0.1), (0.035, 0.035, 0.18), KAYU_TUA)

# ---------- joran bambu, senar, pelampung ----------
def joran(base, tip_dir, L=2.6, seat=None):
    base = Vector(base); d = Vector(tip_dir).normalized(); tip = base + d*L
    cyl(base, tip, 0.022, 0.008, sides=5, nodes=3)
    # penyangga cagak
    cyl(base + Vector((0, 0, -0.35)) + d*0.5*Vector((1,1,0)).normalized().length*0, base + d*0.55 + Vector((0,0,-0.02)), 0.015, sides=4, col=KAYU_TUA, col2=KAYU_TUA)
    # senar turun ke air + pelampung merah-putih
    f = Vector((tip.x + d.x*0.25, tip.y + d.y*0.25, WATER_Z + 0.02))
    cyl(tip, f + Vector((0, 0, 0.04)), 0.003, sides=3, col=hexc(0xeeeeee), col2=hexc(0xeeeeee))
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=8, v_segments=6, radius=0.045)
    bmesh.ops.scale(bm, vec=Vector((1, 1, 1.6)), verts=bm.verts)
    bmesh.ops.translate(bm, vec=f + Vector((0, 0, 0.03)), verts=bm.verts)
    add(bm, lambda co, z=f.z+0.03: hexc(0xe23b2e) if co.z > z else hexc(0xf4f1ea))
    # riak di sekeliling pelampung
    bm = bmesh.new(); ring_o = []; ring_i = []
    for j in range(16):
        a = 2*math.pi*j/16
        ring_o.append(bm.verts.new(f + Vector((math.cos(a)*0.2, math.sin(a)*0.2, 0.005))))
        ring_i.append(bm.verts.new(f + Vector((math.cos(a)*0.16, math.sin(a)*0.16, 0.005))))
    for j in range(16): bm.faces.new((ring_i[j], ring_i[(j+1)%16], ring_o[(j+1)%16], ring_o[j]))
    add(bm, lambda co: hexc(0xb9d6cf), up=True)
joran((-0.45, DY1-0.15, DZ+0.35), (-0.35, 1.0, 0.45))
joran((0.45, DY1-0.15, DZ+0.35), (0.45, 1.0, 0.4))
a = math.radians(20); p = edge_off(a, 0.3)
joran((p.x, p.y, 0.4), (-math.cos(a), -math.sin(a)+0.25, 0.42), L=2.4)
a = math.radians(160); p = edge_off(a, 0.3)
joran((p.x, p.y, 0.4), (-math.cos(a), -math.sin(a)-0.2, 0.42), L=2.4)

# ---------- teratai & eceng gondok ----------
def lily(x, y, r):
    bm = bmesh.new(); n = 12; z = WATER_Z + 0.015 + R.random()*0.02
    cen = bm.verts.new((x, y, z)); notch = R.random()*6.28; ring = []
    for j in range(n+1):
        a = notch + 0.35 + (2*math.pi-0.7)*j/n
        ring.append(bm.verts.new((x+math.cos(a)*r, y+math.sin(a)*r, z)))
    for j in range(n): bm.faces.new((cen, ring[j], ring[j+1]))
    cc = jit(DAUN, 0.15); add(bm, lambda co: mix(cc, DAUN_MUDA, 0.5*ss(r*0.2, r, math.hypot(co.x-x, co.y-y))), up=True)
def flower(x, y):
    for k in range(6):
        a = k/6*6.28
        bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=False, segments=4, radius1=0.05, radius2=0.0, depth=0.13)
        bmesh.ops.rotate(bm, cent=(0,0,0), matrix=Matrix.Rotation(0.55, 3, 'X') , verts=bm.verts)
        bmesh.ops.rotate(bm, cent=(0,0,0), matrix=Matrix.Rotation(a, 3, 'Z'), verts=bm.verts)
        bmesh.ops.translate(bm, vec=Vector((x+math.cos(a+1.57)*0.03, y+math.sin(a+1.57)*0.03, WATER_Z+0.08)), verts=bm.verts)
        add(bm, lambda co: mix(hexc(0xfbe3ec), PINK, ss(WATER_Z+0.14, WATER_Z+0.03, co.z)))
EXTRA = [(R.uniform(-0.7, 0.7)*4.5, R.uniform(-0.6, 0.6)*3.6, R.randint(3, 6)) for _ in range(int(3*(SX*SY-1)))]
for (x, y, n) in [(2.9, 1.6, 7), (-3.2, 1.9, 6), (2.6, -2.2, 4)] + EXTRA:
    for k in range(n):
        lily(x*SX + R.uniform(-0.6, 0.6), y*SY + R.uniform(-0.45, 0.45), R.uniform(0.16, 0.28))
flower(3.05*SX, 1.75*SY); flower(-3.0*SX, 2.05*SY)
def gondok(x, y):
    for k in range(7):
        a = R.random()*6.28; h = R.uniform(0.18, 0.3)
        bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=6, v_segments=4, radius=0.09)
        bmesh.ops.scale(bm, vec=Vector((1, 0.45, 1.25)), verts=bm.verts)
        bmesh.ops.rotate(bm, cent=(0,0,0), matrix=Matrix.Rotation(0.4, 3, 'X'), verts=bm.verts)
        bmesh.ops.rotate(bm, cent=(0,0,0), matrix=Matrix.Rotation(a, 3, 'Z'), verts=bm.verts)
        bmesh.ops.translate(bm, vec=Vector((x+math.cos(a)*0.1, y+math.sin(a)*0.1, WATER_Z+h*0.5)), verts=bm.verts)
        cc = jit(DAUN_MUDA, 0.12); add(bm, lambda co: cc, smooth=True)
for (x, y) in ((-3.7, -1.2), (-3.4, -1.7), (3.9, 0.2), (0.9, 3.0)): gondok(x*SX, y*SY)

# ---------- ikan mas di bawah permukaan ----------
for (x, y, rot) in [(-1.0*SX, 0.6*SY, 0.4), (-0.4*SX, 1.1*SY, 2.2), (1.4*SX, -0.3*SY, -1.0), (0.8*SX, 0.9*SY, 3.6)] + [(R.uniform(-RX*0.6, RX*0.6), R.uniform(-RY*0.5, RY*0.5), R.uniform(0, 6.28)) for _ in range(int(4*(SX*SY-1)))]:
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=10, v_segments=6, radius=0.1)
    bmesh.ops.scale(bm, vec=Vector((2.6, 0.9, 0.8)), verts=bm.verts)
    t = bmesh.ops.create_cone(bm, cap_ends=True, segments=3, radius1=0.09, radius2=0.0, depth=0.14)
    bmesh.ops.rotate(bm, cent=(0,0,0), matrix=Matrix.Rotation(-1.5708, 3, 'Y'), verts=t['verts'])
    bmesh.ops.translate(bm, vec=Vector((-0.3, 0, 0)), verts=t['verts'])
    bmesh.ops.rotate(bm, cent=(0,0,0), matrix=Matrix.Rotation(rot, 3, 'Z'), verts=bm.verts)
    bmesh.ops.translate(bm, vec=Vector((x, y, WATER_Z-0.11)), verts=bm.verts)
    add(bm, lambda co: mix(MAS, hexc(0xd2541a), ss(WATER_Z-0.13, WATER_Z-0.04, co.z)), smooth=True)

# ---------- pagar bambu di belakang & lampu ----------
FN = int(15*(SX+SY)/2)
for i in range(FN+1):
    a = math.radians(35 + 110*i/FN); p = edge_off(a, 1.25)
    cyl((p.x, p.y, -0.05), (p.x, p.y, 0.85), 0.035, sides=6, nodes=1)
for i in range(FN):
    a0 = math.radians(35 + 110*i/FN); a1 = math.radians(35 + 110*(i+1)/FN)
    p0 = edge_off(a0, 1.25); p1 = edge_off(a1, 1.25)
    for z in (0.35, 0.7): cyl((p0.x, p0.y, z), (p1.x, p1.y, z), 0.025, sides=5)
lamp_glass = []
def lampu(a):
    p = edge_off(a, 0.85)
    cyl((p.x, p.y, 0.0), (p.x, p.y, 1.9), 0.04, sides=6, nodes=3)
    lamp_glass.append((p.x, p.y, 1.98))
    box((p.x, p.y, 2.1), (0.26, 0.26, 0.04), KAYU_TUA)
for a in ([215, -35] if SX*SY < 1.5 else [215, -35, 160, 20] if SX*SY < 3 else [215, -35, 160, 20, 250, -70]): lampu(math.radians(a))

# ---------- tanaman pinggir: semak & rumpun ----------
for k in range(10):
    a = R.random()*6.28
    if math.sin(a) < -0.6 and abs(math.cos(a)) < 0.35: continue
    p = edge_off(a, R.uniform(1.6, 2.3))
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=1, radius=R.uniform(0.25, 0.4))
    bmesh.ops.scale(bm, vec=Vector((1, 1, 0.75)), verts=bm.verts)
    bmesh.ops.translate(bm, vec=Vector((p.x, p.y, 0.18)), verts=bm.verts)
    cc = jit(hexc(0x4a8a3a), 0.15); add(bm, lambda co, cc=cc: mix(cc, RUMPUT_TUA, 0.4*ss(0.4, 0.0, co.z)))

# ---------- gabung & ekspor ----------
for ob in parts: ob.select_set(True)
bpy.context.view_layer.objects.active = parts[0]
bpy.ops.object.join(); kolam = bpy.context.view_layer.objects.active; kolam.name = 'Kolam'
m = bpy.data.materials.new('Kolam'); m.use_nodes = True; nt = m.node_tree; bs = nt.nodes['Principled BSDF']
vc = nt.nodes.new('ShaderNodeVertexColor'); vc.layer_name = 'Col'; nt.links.new(vc.outputs['Color'], bs.inputs['Base Color'])
bs.inputs['Roughness'].default_value = 0.9; kolam.data.materials.append(m)
tris = sum(len(p.vertices)-2 for p in kolam.data.polygons) + sum(len(p.vertices)-2 for p in water.data.polygons)
print('TRIS', tris, 'DIM', tuple(round(v, 2) for v in kolam.dimensions))
bm = bmesh.new()
for (x, y, z) in lamp_glass:
    r = bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector((0.18, 0.18, 0.2)), verts=r['verts']); bmesh.ops.translate(bm, vec=Vector((x, y, z)), verts=r['verts'])
me = bpy.data.meshes.new('Lampu'); bm.to_mesh(me); bm.free()
lamp = bpy.data.objects.new('Lampu', me); sc.collection.objects.link(lamp)
lm = bpy.data.materials.new('Lampu'); lm.use_nodes = True; lb = lm.node_tree.nodes['Principled BSDF']
lb.inputs['Base Color'].default_value = hexc(0xffe6a8); lb.inputs['Emission Color'].default_value = hexc(0xffc860)
lb.inputs['Emission Strength'].default_value = 1.0; me.materials.append(lm)
water.select_set(True); lamp.select_set(True)
bpy.ops.export_scene.gltf(filepath=out_glb, export_format='GLB', use_selection=True, export_colors=True,
                          export_normals=True, export_texcoords=False, export_apply=True, export_yup=True)

# ---------- render ----------
bm = bmesh.new(); NA2 = 64
inner = [bm.verts.new(edge_off(2*math.pi*i/NA2, 2.45) + Vector((0,0,-0.03))) for i in range(NA2)]
outer = [bm.verts.new(Vector((math.cos(2*math.pi*i/NA2)*30, math.sin(2*math.pi*i/NA2)*30, -0.03))) for i in range(NA2)]
for i in range(NA2): bm.faces.new((inner[i], outer[i], outer[(i+1)%NA2], inner[(i+1)%NA2]))
me2 = bpy.data.meshes.new('Hampar'); bm.to_mesh(me2); bm.free(); g = bpy.data.objects.new('Hampar', me2); sc.collection.objects.link(g)
gm = bpy.data.materials.new('T'); gm.use_nodes = True
gm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = mix(RUMPUT, RUMPUT_TUA, 0.3); g.data.materials.append(gm)
sc.render.engine = 'CYCLES'; sc.cycles.samples = 128; sc.cycles.use_denoising = False
sc.render.resolution_x, sc.render.resolution_y = 1600, 1000
w = bpy.data.worlds.new('W'); sc.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs['Color'].default_value = (0.55, 0.72, 0.92, 1); w.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.9
sun = bpy.data.objects.new('Sun', bpy.data.lights.new('Sun', 'SUN')); sc.collection.objects.link(sun)
sun.data.energy = 4.0; sun.data.angle = math.radians(4); sun.rotation_euler = (math.radians(45), math.radians(15), math.radians(-30))
cam = bpy.data.objects.new('Cam', bpy.data.cameras.new('Cam')); sc.collection.objects.link(cam); sc.camera = cam
cam.data.lens = 30; tgt = Vector((0, 0.2, -0.2)); cam.location = Vector((5.5*SX, -9.5*SY, 6.0*max(SX, SY)))
cam.rotation_euler = (tgt - cam.location).to_track_quat('-Z', 'Y').to_euler()
sc.render.filepath = out_png; bpy.ops.render.render(write_still=True); print('DONE')
