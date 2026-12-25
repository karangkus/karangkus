# Alat bersama untuk bangunan prosedural (saung kolam, warung, toko, rumah, dll). Satuan meter, Blender Z-up.
# Pemakaian di skrip bangunan:
#   import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from kit import *
#   mulai(seed) ... bentuk-bentuk ... selesai('Nama', cam=(x,y,z), target=(x,y,z))
# Argumen baris perintah (setelah --): out.glb pratinjau.png ; DUMP=data.json untuk data ringkas game.
import bpy, bmesh, math, sys, os, random
from mathutils import Vector, Matrix

parts = []; GRUP = ['']
def grup(nama=''):
    """Bagian berikutnya masuk grup ini; tiap grup diekspor sebagai objek sendiri (mis. dinding/atap yang diwarnai di game)."""
    GRUP[0] = nama
def mulai(seed=7):
    random.seed(seed); parts.clear(); GRUP[0] = ''
    bpy.ops.wm.read_factory_settings(use_empty=True)

def lin(c): return c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
def hexc(h): return (lin(((h>>16)&255)/255), lin(((h>>8)&255)/255), lin((h&255)/255), 1.0)
def mix(a, b, t): t = max(0, min(1, t)); return tuple(a[i]*(1-t)+b[i]*t for i in range(4))
def jit(c, k): f = 1 + (random.random()*2-1)*k; return (c[0]*f, c[1]*f, c[2]*f, 1.0)
def ss(e0, e1, x): t = max(0, min(1, (x-e0)/(e1-e0))); return t*t*(3-2*t)

BAMBU = hexc(0xc8a865); BAMBU_TUA = hexc(0x8f6f3c); RUAS = hexc(0x6e5530); TALI = hexc(0x4a3a26)
ALANG = hexc(0xb99a58); ALANG_TUA = hexc(0x7d6538); ALANG_MUDA = hexc(0xd2b878)
KAYU = hexc(0x8a6238); KAYU_TUA = hexc(0x5e4128); PAPAN = hexc(0xb88a52); BATU = hexc(0x8a877f)
BILIK = hexc(0xb8955a); BILIK_GELAP = hexc(0x8a6a3e); IJUK = hexc(0x2f2822)
GENTENG = hexc(0xb5552f); GENTENG_TUA = hexc(0x7e3520); PLESTER = hexc(0xefe2c6); SENG = hexc(0x9aa2a6)

def add(bm, fn=None, cols=None):
    """cols: daftar warna per titik (urutan pembuatan) sebagai ganti fungsi fn(co)."""
    if cols is None: bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new('p'); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new('p', me); bpy.context.scene.collection.objects.link(ob)
    a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    for v in me.vertices: a.data[v.index].color = cols[v.index] if cols is not None else fn(v.co)
    ob['g'] = GRUP[0]; parts.append(ob); return ob

def cyl(p0, p1, r0, r1=None, sides=7, nodes=0, col=BAMBU, col2=None, caps=True, k=0.10):
    """Batang (bambu bila nodes>0) dari p0 ke p1."""
    r1 = r0 if r1 is None else r1
    p0, p1 = Vector(p0), Vector(p1); ax = p1 - p0; L = ax.length; d = ax.normalized()
    ref = Vector((0, 0, 1)) if abs(d.z) < 0.9 else Vector((1, 0, 0))
    n1 = d.cross(ref).normalized(); n2 = d.cross(n1).normalized()
    ts = [0.0, 1.0]
    for j in range(1, nodes+1):
        t = j/(nodes+1); ts += [t-0.012, t, t+0.012]
    ts = sorted(set(ts)); bm = bmesh.new(); rings = []
    for t in ts:
        r = r0+(r1-r0)*t
        if any(abs(t-j/(nodes+1)) < 1e-6 for j in range(1, nodes+1)): r *= 1.10
        c = p0 + ax*t
        rings.append([bm.verts.new(c + (n1*math.cos(2*math.pi*j/sides) + n2*math.sin(2*math.pi*j/sides))*r) for j in range(sides)])
    for i in range(len(rings)-1):
        for j in range(sides):
            bm.faces.new((rings[i][j], rings[i][(j+1) % sides], rings[i+1][(j+1) % sides], rings[i+1][j]))
    if caps: bm.faces.new(rings[0][::-1]); bm.faces.new(rings[-1])
    base = jit(col, k); top2 = col2 or mix(base, BAMBU_TUA if nodes else KAYU_TUA, 0.35)
    def fn(co, p0=p0, d=d, L=L, base=base, top2=top2):
        t = max(0, min(1, (co-p0).dot(d)/L)); c = mix(base, top2, t*0.6)
        for j in range(1, nodes+1):
            if abs(t-j/(nodes+1)) < 0.02: c = mix(c, RUAS, 0.7)
        return c
    return add(bm, fn)

def box(c, size, col, rot_z=0.0, k=0.08, fn=None):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector(size), verts=bm.verts)
    bmesh.ops.rotate(bm, cent=(0, 0, 0), matrix=Matrix.Rotation(rot_z, 3, 'Z'), verts=bm.verts)
    bmesh.ops.translate(bm, vec=Vector(c), verts=bm.verts)
    cc = jit(col, k); return add(bm, fn or (lambda co: cc))

def umpak(x, y, r=0.17):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=7, radius1=r, radius2=r*0.7, depth=0.16)
    bmesh.ops.translate(bm, vec=Vector((x, y, 0.06)), verts=bm.verts)
    cc = jit(BATU, 0.12); add(bm, lambda co, cc=cc: mix(cc, hexc(0x5d5a52), 0.4*(0.5+0.5*math.sin(co.x*31+co.y*17))))

def lashing(p, axis_dir, r):
    d = Vector(axis_dir).normalized(); p = Vector(p)
    cyl(p - d*0.035, p + d*0.035, r*1.18, sides=7, col=TALI, col2=TALI)

def cone(c, r1, r2, h, col, seg=12, col2=None):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r1, radius2=r2, depth=h)
    bmesh.ops.translate(bm, vec=Vector((c[0], c[1], c[2]+h/2)), verts=bm.verts)
    z0 = c[2]; add(bm, lambda co: mix(col, col2 or col, (co.z-z0)/h))

def ball(c, r, col, sz=(1, 1, 1), col2=None):
    big = r*max(sz) >= 0.2
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=10 if big else 6, v_segments=7 if big else 4, radius=r)
    bmesh.ops.scale(bm, vec=Vector(sz), verts=bm.verts); bmesh.ops.translate(bm, vec=Vector(c), verts=bm.verts)
    z0 = c[2]; add(bm, lambda co: mix(col, col2 or col, ss(z0+r, z0-r, co.z)))

def muka_pola(c, u, v, W, H, cw, ch, colfn, gap=0.012, bond=True, proud=0.006):
    """Petak-petak (bata/tegel/keramik) di sebuah bidang: pusat c, sumbu u (lebar W) & v (tinggi H), normal = u x v.
    Tiap petak sedikit menonjol & lebih kecil sehingga nat di bawahnya (kotak latar) terlihat. colfn(baris, kolom) -> warna."""
    c, u, v = Vector(c), Vector(u).normalized(), Vector(v).normalized(); n = u.cross(v).normalized()
    bm = bmesh.new(); cols = []; rows = max(1, round(H/ch)); ch = H/rows
    for r in range(rows):
        off = cw/2 if (bond and r % 2) else 0.0; x = -W/2 - off; i = 0
        while x < W/2 - 1e-4:
            a0, a1 = max(-W/2, x)+gap/2, min(W/2, x+cw)-gap/2; b0, b1 = -H/2+r*ch+gap/2, -H/2+(r+1)*ch-gap/2
            if a1-a0 > 0.01:
                vs = [bm.verts.new(c + n*proud + u*p + v*q) for (p, q) in ((a0, b0), (a1, b0), (a1, b1), (a0, b1))]
                bm.faces.new(vs); col = colfn(r, i); cols += [col]*4
            x += cw; i += 1
    return add(bm, cols=cols)

def kotak_pola(c, size, cw, ch, colfn, nat, sides=(1, 1, 1, 1, 0, 0), bond=True, gap=0.012):
    """Kotak latar warna nat + petak berpola di sisi-sisinya (urutan sisi: -Y, +Y, -X, +X, atas, bawah)."""
    box(c, size, nat, k=0)
    cx, cy, cz = c; sx, sy, sz = size
    F = (((cx, cy-sy/2, cz), (1, 0, 0), (0, 0, 1), sx, sz), ((cx, cy+sy/2, cz), (-1, 0, 0), (0, 0, 1), sx, sz),
         ((cx-sx/2, cy, cz), (0, -1, 0), (0, 0, 1), sy, sz), ((cx+sx/2, cy, cz), (0, 1, 0), (0, 0, 1), sy, sz),
         ((cx, cy, cz+sz/2), (1, 0, 0), (0, 1, 0), sx, sy), ((cx, cy, cz-sz/2), (1, 0, 0), (0, -1, 0), sx, sy))
    for k, (p, u, v, W, H) in enumerate(F):
        if sides[k]: muka_pola(p, u, v, W, H, cw, ch, colfn, gap=gap, bond=bond)

def acak_warna(a, b, seed=1):
    """colfn: tiap petak warna acak di antara a dan b."""
    rnd = random.Random(seed); return lambda r, i: mix(a, b, rnd.random())

def anyaman(co, a, b, n=12):
    """Pola anyaman diagonal (bilik/tikar) dari dua koordinat."""
    return ((math.floor(a*n+b*n) + math.floor(a*n-b*n)) % 2)

# ---------- atap berlapis (alang-alang / ijuk / genteng) ----------
def _roof_pt(ex, ey, rx, ry, cx, cy, s, t):
    """Titik di tepi persegi panjang setengah-lebar (ex,ey) pada parameter keliling s (0..1)."""
    per = 4*(ex+ey); d = s*per
    if d < 2*ex: x, y = -ex + d, -ey
    elif d < 2*ex+2*ey: x, y = ex, -ey + (d-2*ex)
    elif d < 4*ex+2*ey: x, y = ex - (d-2*ex-2*ey), ey
    else: x, y = -ex, ey - (d-4*ex-2*ey)
    return x, y

def atap_limas(cx, cy, ex, ey, z_eave, z_top, rx=0.0, ry=0.0, layers=4, kind='alang', seed=3, n=128, jag=0.06, lift=0.04, cols=None):
    """Atap limasan/perisai: tepi emperan persegi (setengah-lebar ex, ey) naik ke bubungan (setengah-panjang rx, ry; 0 = piramida).
    Dibuat berlapis tumpang tindih; tepi bawah tiap lapis bergerigi (alang/ijuk) atau rata (genteng)."""
    rnd = random.Random(seed)
    def ridge_of(x, y):  # proyeksi titik tepi ke garis bubungan
        return (max(-rx, min(rx, x*(rx/ex) if ex else 0)), max(-ry, min(ry, y*(ry/ey) if ey else 0)))
    for L in range(layers):
        a = L/layers; b = (L+1)/layers
        a = max(0.0, a-0.07) if L else 0.0
        bm = bmesh.new(); rows = []
        for j, t in enumerate((a, (a+b)/2, b)):
            row = []
            for i in range(n):
                s = i/n; x, y = _roof_pt(ex, ey, rx, ry, cx, cy, s, t)
                qx, qy = ridge_of(x, y)
                px = qx + (x-qx)*t; py = qy + (y-qy)*t; z = z_top + (z_eave-z_top)*t + lift*(1-L/layers)
                if j == 2 and kind != 'genteng':
                    g = jag*(0.5+rnd.random()*0.9) + 0.02*math.sin(i*1.9+seed)
                    k = 1 + g/max(0.3, math.hypot(x-qx, y-qy)); px = qx + (px-qx)*k; py = qy + (py-qy)*k; z -= g*0.6
                row.append(bm.verts.new((cx+px, cy+py, z)))
            rows.append(row)
        for j in range(2):
            for i in range(n):
                bm.faces.new((rows[j][i], rows[j][(i+1) % n], rows[j+1][(i+1) % n], rows[j+1][i]))
        if kind == 'genteng':
            g0, g1 = cols or (GENTENG, GENTENG_TUA); base = jit(g0, 0.06)
            def fn(co, a=a, b=b, base=base, g1=g1):
                rr = math.hypot(co.x-cx, co.y-cy); stripe = 0.5+0.5*math.sin((co.x+co.y)*18)
                return mix(base, g1, 0.25*stripe + 0.25*ss(0.85, 1, (co.z-z_top)/(z_eave-z_top)))
        else:
            c0, c1, c2 = (ALANG, ALANG_TUA, ALANG_MUDA) if kind == 'alang' else (IJUK, hexc(0x1e1a16), hexc(0x4a4038))
            tint = [c0, c2, c0, c1, c0][L % 5]; base = mix(c0, tint, 0.5)
            def fn(co, base=base, c1=c1, c2=c2):
                v = ss(0.0, 1.0, (co.z-z_top)/(z_eave-z_top))
                streak = 0.5 + 0.5*math.sin((co.x*1.3+co.y)*120 + math.sin(co.x*23)*3)
                c = mix(base, c1, 0.3*streak); c = mix(c, c2, 0.3*(1-streak)*v)
                return c
        add(bm, fn)

def mustaka(c, h=0.45, col=IJUK):
    """Puncak atap: gulungan ijuk + ujung runcing."""
    cone((c[0], c[1], c[2]-0.08), 0.22, 0.12, 0.22, col)
    cone((c[0], c[1], c[2]+0.12), 0.07, 0.0, h, KAYU_TUA)

def papan_lantai(cx, cy, w, d, z, n=14, col=PAPAN, axis='x'):
    for i in range(n):
        if axis == 'x': box((cx-w/2+w*(i+0.5)/n, cy, z), (w/n*0.9, d, 0.04), col, k=0.10)
        else: box((cx, cy-d/2+d*(i+0.5)/n, z), (w, d/n*0.9, 0.04), col, k=0.10)

def panel(x0, y0, x1, y1, z0, z1, fn, nx=12, nz=6):
    """Panel tegak dari (x0,y0) ke (x1,y1), dengan fungsi warna fn(co)."""
    bm = bmesh.new()
    vs = [[bm.verts.new((x0+(x1-x0)*i/nx, y0+(y1-y0)*i/nx, z0+(z1-z0)*j/nz)) for j in range(nz+1)] for i in range(nx+1)]
    for i in range(nx):
        for j in range(nz): bm.faces.new((vs[i][j], vs[i+1][j], vs[i+1][j+1], vs[i][j+1]))
    return add(bm, fn)

# ---------- penyelesaian: gabung, ekspor, pratinjau ----------
def selesai(name, cam=(4.6, -5.4, 2.7), target=(0, 0, 1.4), lens=35, ground=14, samples=None):
    argv = sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
    out_glb = argv[0] if len(argv) > 0 else None; out_png = argv[1] if len(argv) > 1 else None
    groups = []; members = {}
    for p in parts:
        if p['g'] not in groups: groups.append(p['g']); members[p['g']] = []
        members[p['g']].append(p)
    mat = bpy.data.materials.new(name); mat.use_nodes = True; nt = mat.node_tree; bsdf = nt.nodes['Principled BSDF']
    vc = nt.nodes.new('ShaderNodeVertexColor'); vc.layer_name = 'Col'; nt.links.new(vc.outputs['Color'], bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = 0.85; mat.use_backface_culling = False
    obs = []
    for gname in groups:
        bpy.ops.object.select_all(action='DESELECT')
        mem = members[gname]
        for p in mem: p.select_set(True)
        bpy.context.view_layer.objects.active = mem[0]
        bpy.ops.object.join(); ob = bpy.context.view_layer.objects.active
        ob.name = name + ('_' + gname if gname else ''); bpy.ops.object.shade_flat(); ob.data.materials.append(mat); obs.append(ob)
        key = ob.name.lower()
        if os.environ.get('DUMP') and len(groups) == 1: path = os.environ['DUMP']
        elif os.environ.get('DUMPDIR'): path = os.path.join(os.environ['DUMPDIR'], key + '.json')
        else: path = None
        if path:
            exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dump.py')).read(), globals()); dump(ob, path)
        tris = sum(len(p.vertices)-2 for p in ob.data.polygons)
        print('TRIS', key, tris, 'VERTS', len(ob.data.vertices), 'DIM', tuple(round(v, 2) for v in ob.dimensions))
    bpy.ops.object.select_all(action='DESELECT')
    for ob in obs: ob.select_set(True)
    ob = obs[0]
    if out_glb:
        bpy.ops.export_scene.gltf(filepath=out_glb, export_format='GLB', use_selection=True, export_colors=True,
                                  export_normals=True, export_texcoords=False, export_apply=True, export_yup=True)
    if out_png:
        sc = bpy.context.scene
        bpy.ops.mesh.primitive_plane_add(size=ground, location=(0, 0, 0))
        g = bpy.context.active_object; gm = bpy.data.materials.new('Tanah'); gm.use_nodes = True
        gm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = hexc(0x6f8f45); g.data.materials.append(gm)
        sc.render.engine = 'CYCLES'; sc.cycles.samples = int(samples or os.environ.get('SAMPLES', '64')); sc.cycles.use_denoising = False
        sc.render.resolution_x, sc.render.resolution_y = 1600, 1000
        world = bpy.data.worlds.new('W'); sc.world = world; world.use_nodes = True
        world.node_tree.nodes['Background'].inputs['Color'].default_value = (0.55, 0.72, 0.92, 1)
        world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.8
        sun = bpy.data.objects.new('Sun', bpy.data.lights.new('Sun', 'SUN')); sc.collection.objects.link(sun)
        sun.data.energy = 4.0; sun.data.angle = math.radians(4); sun.rotation_euler = (math.radians(42), math.radians(18), math.radians(-35))
        cm = bpy.data.objects.new('Cam', bpy.data.cameras.new('Cam')); sc.collection.objects.link(cm); sc.camera = cm
        cm.data.lens = lens; t = Vector(target); cm.location = Vector(cam)
        cm.rotation_euler = (t - cm.location).to_track_quat('-Z', 'Y').to_euler()
        sc.render.filepath = out_png; bpy.ops.render.render(write_still=True)
    return ob
