# Latar pegunungan melingkar di sekeliling pulau diorama, prosedural (noise Blender). Satuan meter.
# Gunung api kembar di utara (di belakang sawah), punggungan biru di kejauhan, perbukitan hutan dan ladang di kaki yang tenggelam di kabut.
# Disimpan sebagai grid polar: tinggi uint16 + warna sRGB uint8 per titik; game menyusun ulang segitiganya sendiri.
# Jalankan: blender -b -P gunung.py -- data.json pratinjau.png
import bpy, bmesh, math, sys, os, json, base64, struct, random
from mathutils import Vector, noise
argv = sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
out_json = argv[0] if len(argv) > 0 else None
out_png = argv[1] if len(argv) > 1 else None
random.seed(9)

NA = 400                                  # titik per lingkaran (0,9 derajat)
R = [150, 158, 166, 175, 185, 196, 208, 221, 235, 250, 265, 280, 295, 310, 325, 340, 355, 370, 388, 406, 425, 445]
NR = len(R)
VOLC = [((0.0, 335.0), 150.0, 175.0), ((-118.0, 318.0), 92.0, 118.0)]   # (pusat xy Blender, jari-jari kaki, tinggi). utara = +Y Blender = -Z game

def smax(a, b, k=8.0):
    h = max(0.0, min(1.0, 0.5 + 0.5*(b-a)/k)); return a*(1-h) + b*h + k*h*(1-h)

def height(x, y):
    r = math.hypot(x, y); a = math.atan2(y, x)
    p = Vector((x/150.0, y/150.0, 0.3))
    n1 = noise.fractal(p, 0.9, 2.1, 5, noise_basis='PERLIN_ORIGINAL')            # -1..1-an
    rid = noise.ridged_multi_fractal(Vector((x/140.0, y/140.0, 1.7)), 1.0, 2.0, 5, 1.0, 2.0, noise_basis='PERLIN_ORIGINAL')
    # kaki bukit: dari bawah kabut (-8) naik pelan; perbukitan tengah; punggungan jauh
    t = (r-150.0)/295.0
    foot = -26.0 + 42.0*t + 5.0*n1                                   # kaki bukit tenggelam di kabut lembah
    mid = (14.0 + 26.0*max(0, n1+0.3)) * math.exp(-((r-250.0)/45.0)**2)
    sg = 1/(1+math.exp(-(r-330.0)/18.0)); far = (42.0 + 28.0*rid + 12.0*n1)*sg - 60.0*(1-sg)
    h = smax(foot, foot+mid, 6.0); h = smax(h, far, 14.0)
    for (cx, cy), rad, hv in VOLC:
        d = math.hypot(x-cx, y-cy)
        if d < rad*1.4:
            u = max(0.0, 1.0-d/rad); ang = math.atan2(y-cy, x-cx)
            cone = hv*min(u**1.55, 0.93**1.55 + (u-0.93)*0.4 if u > 0.93 else 9)                    # puncak sedikit terpancung
            cone *= 1.0 - 0.13*math.sin(math.pi*min(1, (1-u)*1.6))*(0.5+0.5*math.sin(ang*19.0+3*noise.noise(Vector((ang*2, 0.2, 0.0)))))   # alur erosi
            if d < rad*0.07: cone -= hv*0.05*(1 - d/(rad*0.07))**0.5                               # kawah
            h = smax(h, cone, 10.0)
    return h

def lin(c): return c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
def hx(h): return (((h>>16)&255)/255, ((h>>8)&255)/255, (h&255)/255)
def mix(a, b, t): t = max(0.0, min(1.0, t)); return tuple(a[i]*(1-t)+b[i]*t for i in range(3))
SAWAH = [hx(0x9cc451), hx(0x86b445), hx(0xb3c75a), hx(0x8fbd4c)]
HUTAN = hx(0x3f6a2e); HUTAN2 = hx(0x52773a); SEMAK = hx(0x6f8f45); BATU = hx(0x8a7c68); PUNCAK = hx(0x6e655e); KAWAH = hx(0x4d4640)
JAUH = hx(0x7f97a6)

P = []; H = []
for j, r in enumerate(R):
    for i in range(NA):
        a = i/NA*2*math.pi; x, y = math.cos(a)*r, math.sin(a)*r
        P.append((x, y)); H.append(height(x, y))
def hat(i, j): return H[(j)*NA + (i % NA)]
COL = []
for j, r in enumerate(R):
    for i in range(NA):
        x, y = P[j*NA+i]; h = H[j*NA+i]
        # kemiringan dari selisih tetangga
        dr = (hat(i, min(NR-1, j+1)) - hat(i, max(0, j-1))) / max(1.0, R[min(NR-1, j+1)] - R[max(0, j-1)])
        da = (hat(i+1, j) - hat(i-1, j)) / (2*2*math.pi*r/NA)
        slope = math.hypot(dr, da)
        m = noise.noise(Vector((x/38.0, y/38.0, 4.0)))                  # bercak hutan
        vol = max(max(0.0, 1.0 - math.hypot(x-cx, y-cy)/rad) for (cx, cy), rad, hv in VOLC)
        if h < 22 and slope < 0.55 and m < 0.15:
            q = noise.noise(Vector((x/60.0, y/60.0, 7.0)))
            c = mix(HUTAN2, SEMAK, 0.35+0.3*q)                           # lereng bawah: kebun dan semak, warna redup
        else:
            c = mix(HUTAN, HUTAN2, 0.5+0.5*m)
            c = mix(c, SEMAK, max(0.0, (h-60)/60))
        g = 0.5+0.5*math.sin(math.atan2(y-VOLC[0][0][1], x-VOLC[0][0][0])*19.0)
        if vol > 0.45 - 0.12*g: c = mix(c, BATU, (vol-0.45+0.12*g)/0.25)          # batas vegetasi bergerigi mengikuti alur
        if vol > 0.8: c = mix(c, PUNCAK, (vol-0.8)/0.12)
        if vol > 0.95: c = mix(c, KAWAH, (vol-0.95)/0.05)
        c = mix(c, JAUH, max(0.0, (r-300)/220)*0.45)                    # perspektif udara: makin jauh makin kebiruan
        COL.append(c)

hmin = min(H); hmax = max(H); hs = (hmax-hmin)/65535
print('GUNUNG', 'titik', len(P), 'tinggi', round(hmin, 1), round(hmax, 1))
if out_json:
    hb = b''.join(struct.pack('<H', round((h-hmin)/hs)) for h in H)
    kb = bytes(max(0, min(255, round(ch*255))) for c in COL for ch in c)
    json.dump({'na': NA, 'r': R, 'h0': round(hmin, 3), 'hs': hs, 'h': base64.b64encode(hb).decode(), 'k': base64.b64encode(kb).decode()}, open(out_json, 'w'))
    print('DUMP', out_json, 'bytes', len(hb)+len(kb))

if out_png:
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
    bm = bmesh.new(); V = [bm.verts.new((x, y, h)) for (x, y), h in zip(P, H)]
    for j in range(NR-1):
        for i in range(NA):
            a = j*NA+i; b = j*NA+(i+1) % NA; c = (j+1)*NA+(i+1) % NA; d = (j+1)*NA+i
            bm.faces.new((V[a], V[b], V[c], V[d]))
    me = bpy.data.meshes.new('gunung'); bm.to_mesh(me); bm.free()
    ca = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    for k, c in enumerate(COL): ca.data[k].color = (lin(c[0]), lin(c[1]), lin(c[2]), 1)
    ob = bpy.data.objects.new('gunung', me); sc.collection.objects.link(ob)
    m = bpy.data.materials.new('m'); m.use_nodes = True; nt = m.node_tree; vc = nt.nodes.new('ShaderNodeVertexColor'); vc.layer_name = 'Col'
    nt.links.new(vc.outputs['Color'], nt.nodes['Principled BSDF'].inputs['Base Color']); nt.nodes['Principled BSDF'].inputs['Roughness'].default_value = 0.9
    me.materials.append(m)
    for p in me.polygons: p.use_smooth = True
    # pulau diorama sebagai patokan ukuran (kotak krem)
    bpy.ops.mesh.primitive_cube_add(location=(0, 5, -4.5)); isl = bpy.context.object; isl.scale = (85, 50, 4.5)
    mi = bpy.data.materials.new('i'); mi.use_nodes = True; mi.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.35, 0.55, 0.2, 1); isl.data.materials.append(mi)
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
    cam.location = (0, -120, 40); cam.rotation_euler = (math.radians(82), 0, 0); cam.data.lens = 24; cam.data.clip_end = 2000
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); sc.collection.objects.link(sun); sun.data.energy = 3.5; sun.rotation_euler = (math.radians(50), 0, math.radians(-35))
    wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = (0.9, 0.85, 0.75, 1)
    # kabut volumetrik tipis agar terasa jauh
    sc.render.engine = 'CYCLES'; sc.cycles.samples = int(os.environ.get('SAMPLES', '32')); sc.cycles.use_denoising = False
    sc.render.resolution_x = 1600; sc.render.resolution_y = 700; sc.render.filepath = out_png; bpy.ops.render.render(write_still=True)
