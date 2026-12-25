# Bangunan desa (8 jenis, masing-masing 2 level) untuk lahan pengembangan: MCK, Pos Siaga, Lumbung (leuit),
# Pondok Ikan Asap, Lapak/Pasar Ikan, Terapi Ikan, Homestay, Panggung Desa. Tiap bangunan diekspor dua grup:
# <nama>_l1 (bangunan dasar) dan <nama>_l2 (tambahan saat naik level). Papan nama, asap, air kolam terapi, dan lampu
# panggung tetap dibuat di game. Ukuran mengikuti versi lama (sebelum skala 1,1-1,3 dari mkB). Depan = -Y.
# Jalankan: VARIAN=mck DUMPDIR=folder blender -b -P desa.py -- out.glb pratinjau.png
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

V = os.environ.get('VARIAN', 'mck')
mulai(sum(map(ord, V)))
BIRU = hexc(0x2b6fa8); BIRU_MUDA = hexc(0x3a8fd0); MERAH = hexc(0xd62d20); ORANYE = hexc(0xf28c18); PUTIH = hexc(0xf2efe6)
KRAMIK = hexc(0xe8e4d8); SEMEN = hexc(0xbfc5c8); HIJAU = hexc(0x2f7a54)
T = lambda x, y, z: (x, -z, y)          # koordinat game lokal (x, y, z) -> Blender

def tembok(c, size, col, keramik=None, h_ker=0.9):
    """Tembok plester + keramik di bagian bawah keempat sisi."""
    box(c, size, col, fn=lambda co: mix(col, mix(col, (0, 0, 0, 1), 0.12), ss(1.0, 0.2, co.z-(c[2]-size[2]/2))))
    if keramik:
        cx, cy, cz = c; sx, sy, sz = size; z = cz-sz/2+h_ker/2
        for (p, u, W) in (((cx, cy-sy/2-0.008, z), (1, 0, 0), sx), ((cx, cy+sy/2+0.008, z), (-1, 0, 0), sx),
                          ((cx-sx/2-0.008, cy, z), (0, -1, 0), sy), ((cx+sx/2+0.008, cy, z), (0, 1, 0), sy)):
            muka_pola(p, u, (0, 0, 1), W, h_ker, 0.2, 0.2, keramik, gap=0.012, bond=False)

def atap_seng(x0, x1, y0, z0, y1, z1, col, col2=None, nx=None):
    nx = nx or max(8, int(abs(x1-x0)/0.09)); bm = bmesh.new(); vs = []
    for j in range(5):
        t = j/4; row = []
        for i in range(nx+1):
            x = x0+(x1-x0)*i/nx; row.append(bm.verts.new((x, y0+(y1-y0)*t, z0+(z1-z0)*t + 0.025*(i % 2))))
        vs.append(row)
    for j in range(4):
        for i in range(nx): bm.faces.new((vs[j][i], vs[j][i+1], vs[j+1][i+1], vs[j+1][i]))
    c2 = col2 or mix(col, (0, 0, 0, 1), 0.3); add(bm, lambda co: mix(col, c2, 0.35*(0.5+0.5*math.sin(co.x*70))))

def pintu(x, y, z0, w, h, col, s=-1):
    box((x, y+s*0.012, z0+h/2), (w, 0.03, h), col)
    box((x, y+s*0.03, z0+h/2), (w*0.7, 0.01, h*0.35), mix(col, (0, 0, 0, 1), 0.2))
    box((x+w*0.32, y+s*0.04, z0+h*0.48), (0.05, 0.03, 0.03), hexc(0xd8b24a))

def tiang(x, y, z0, z1, r=0.08, col=KAYU, bambu=False):
    if bambu: cyl((x, y, z0), (x, y, z1), r, nodes=3)
    else: cyl((x, y, z0), (x, y, z1), r, r*0.9, sides=7, col=col)

def ikan(c, L=0.42, col=hexc(0x9aa6ae), rz=0.0):
    ball(c, L/2, col, (1, 0.35, 0.28)); cone((c[0]-L*0.55*math.cos(rz), c[1]-L*0.55*math.sin(rz), c[2]-0.06), 0.09, 0.0, 0.12, col)

# ======================================================================
if V == 'mck':
    grup('l1')
    box((0, 0, 0.05), (3.2, 2.4, 0.1), SEMEN)
    tembok((0, 0, 1.15), (3.0, 2.2, 2.1), KRAMIK, keramik=acak_warna(hexc(0x8fc4e0), hexc(0x6aa8cc), 2))
    atap_seng(-1.75, 1.75, 1.35, 2.25, -1.35, 2.42, BIRU)
    for x in (-0.7, 0.7):
        pintu(x, -1.1, 0.12, 0.7, 1.6, BIRU_MUDA)
        for i in range(3): box((x, -1.12, 1.95+i*0.05), (0.5, 0.02, 0.025), hexc(0x4a5a64))   # lubang angin
    cyl(T(1, 2.35, -0.4)[0:2]+(2.25,), T(1, 2.35, -0.4)[0:2]+(2.55,), 0.05, col=hexc(0x8a8f96))
    for dx in (-0.35, 0.35):
        for dy in (-0.35, 0.35): cyl((1+dx, 0.4+dy, 2.3), (1+dx, 0.4+dy, 2.75), 0.03, col=hexc(0x8a8f96))
    box((1, 0.4, 2.75), (0.9, 0.9, 0.05), hexc(0x8a8f96))
    cyl((1, 0.4, 2.78), (1, 0.4, 3.62), 0.5, 0.52, sides=14, col=ORANYE, col2=hexc(0xe07a10))
    cone((1, 0.4, 3.62), 0.5, 0.12, 0.18, ORANYE)
    cyl((1.5, 0.7, 2.9), (1.5, 0.7, 0.3), 0.025, sides=5, col=hexc(0xdddddd))
    box((1.5, -0.9, 0.35), (0.4, 0.3, 0.5), hexc(0x3f8fd8))                                   # ember besar
    grup('l2')
    kotak_pola((-3, -0.6, 0.06), (2.6, 2.0, 0.12), 0.3, 0.3, lambda r, i: hexc(0xd8dcdc) if (r+i) % 2 else hexc(0xaab2b4), SEMEN, sides=(1, 1, 1, 1, 1, 0), bond=False)
    box((-3, 0.35, 0.85), (2.6, 0.12, 1.5), KRAMIK)
    muka_pola((-3, 0.28, 0.85), (1, 0, 0), (0, 0, 1), 2.6, 1.5, 0.2, 0.2, acak_warna(hexc(0x8fc4e0), hexc(0x6aa8cc), 5), bond=False)
    for x in (-3.8, -3.0, -2.2):
        cyl((x, 0.25, 0.12), (x, 0.25, 2.0), 0.03, col=hexc(0x9a9a9a)); cyl((x, 0.25, 1.98), (x, 0.08, 1.98), 0.025, col=hexc(0x9a9a9a))
        cone((x, 0.05, 1.9), 0.12, 0.06, 0.08, hexc(0x9a9a9a)); cyl((x-0.08, 0.27, 1.1), (x+0.08, 0.27, 1.1), 0.02, col=hexc(0xc0392b))
    for x in (-4.25, -1.75): tiang(x, -1.5, 0.12, 2.05, 0.05, hexc(0x9a9a9a))
    atap_seng(-4.4, -1.6, 0.45, 2.15, -1.65, 2.0, hexc(0x5fa8d8), hexc(0x3a80b8))
    box((-3, -1.35, 0.3), (1.4, 0.35, 0.05), KAYU)
    for x in (-3.6, -2.4): box((x, -1.35, 0.15), (0.06, 0.3, 0.3), KAYU_TUA)
    cyl((-2.5, -0.9, 0.12), (-2.5, -0.9, 0.42), 0.17, 0.2, sides=10, col=hexc(0x34a853)); cyl((-2.2, -0.9, 0.5), (-2.0, -0.9, 0.5), 0.02, col=hexc(0x34a853))

# ======================================================================
elif V == 'possiaga':
    grup('l1')
    box((0, 0, 0.06), (2.9, 2.5, 0.12), SEMEN)
    tembok((0, 0, 1.16), (2.6, 2.2, 2.08), PUTIH)
    box((0, 0, 1.2), (2.63, 2.23, 0.35), MERAH)
    atap_limas(0, 0, 1.6, 1.45, 2.2, 3.2, rx=0.0, ry=0.0, layers=1, kind='genteng', n=96, cols=(MERAH, hexc(0x9a1a12)))
    pintu(0.55, -1.1, 0.12, 0.7, 1.7, hexc(0x8a1a12))
    box((-0.6, -1.115, 1.65), (0.7, 0.03, 0.55), hexc(0x7fa6b5)); box((-0.6, -1.125, 1.65), (0.75, 0.02, 0.06), PUTIH)
    for sx in (-1, 1): box((sx*1.31, 0.2, 1.6), (0.03, 0.6, 0.5), hexc(0x7fa6b5))
    # kentongan di tiang kayu
    tiang(1.6, -0.9, 0, 1.9, 0.06, KAYU_TUA); box((1.6, -0.9, 1.92), (0.5, 0.08, 0.06), KAYU_TUA)
    cyl((1.6, -0.9, 1.88), (1.6, -0.9, 1.75), 0.008, sides=3, col=TALI)
    cyl((1.6, -0.9, 1.75), (1.6, -0.9, 1.05), 0.12, sides=8, col=KAYU, col2=KAYU_TUA)
    box((1.6, -1.02, 1.4), (0.03, 0.02, 0.45), hexc(0x2a1a10))
    # tiang bendera + bendera siaga oranye
    cyl((-1.7, -1.0, 0), (-1.7, -1.0, 4.0), 0.04, col=hexc(0xdddddd)); ball((-1.7, -1.0, 4.03), 0.06, hexc(0xd8b24a))
    panel(-1.68, -1.0, -0.78, -1.0, 3.32, 3.88, lambda co: ORANYE if co.z > 3.6 else hexc(0xe07a10), nx=6, nz=2)
    # alat pemadam & papan info
    cyl((-1.32, -0.7, 0.9), (-1.32, -0.7, 1.35), 0.08, sides=8, col=MERAH)
    grup('l2')
    # perahu karet oranye di atas rak
    for x in (2.2, 3.8): box((x, -0.2, 0.25), (0.08, 1.3, 0.5), hexc(0x6d6f72))
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=16, radius1=0.5, radius2=0.5, depth=3.0)
    bmesh.ops.rotate(bm, cent=(0, 0, 0), matrix=Matrix.Rotation(math.pi/2, 3, 'Y'), verts=bm.verts)
    bmesh.ops.scale(bm, vec=Vector((1, 1, 0.5)), verts=bm.verts); bmesh.ops.translate(bm, vec=Vector((3, -0.2, 0.75)), verts=bm.verts)
    add(bm, lambda co: mix(ORANYE, hexc(0xb85a08), ss(0.95, 0.5, co.z)))
    box((3, -0.2, 0.95), (2.6, 0.7, 0.05), hexc(0x2c2c2c))
    for x in (2.2, 2.8, 3.4): box((x, -0.2, 1.0), (0.12, 0.6, 0.08), hexc(0x2b6fa8))
    # menara sirine
    cyl((-2.6, 0.8, 0), (-2.6, 0.8, 3.6), 0.05, col=hexc(0x9a9a9a))
    cone((-2.6, 0.8, 3.5), 0.15, 0.27, 0.4, MERAH); box((-2.6, 0.8, 3.95), (0.1, 0.1, 0.06), hexc(0x2c2c2c))
    for k in range(3): ball((-2.6+0.3*math.cos(k*2.1), 0.8+0.3*math.sin(k*2.1), 3.4), 0.12, hexc(0xe8e4d8), (1, 1, 0.6))
    # tumpukan karung pasir
    for i in range(5):
        for j in range(2 if i < 4 else 1): ball((-2.3+0.38*i+0.19*j, -0.9, 0.12+0.2*j), 0.2, hexc(0xc9b48a), (1, 0.6, 0.55))

# ======================================================================
elif V == 'lumbung':
    def leuit(x, g):
        grup(g)
        for (a, b) in ((-0.8, -0.8), (0.8, -0.8), (0.8, 0.8), (-0.8, 0.8)):
            umpak(x+a, b, 0.16); cyl((x+a, b, 0.1), (x+a, b, 1.05), 0.09, col=KAYU_TUA)
            cyl((x+a, b, 0.85), (x+a, b, 0.88), 0.22, sides=10, col=hexc(0x6e5530))          # geuleubeug (penahan tikus)
        box((x, 0, 1.06), (2.1, 2.1, 0.12), KAYU_TUA)
        # dinding bilik melebar ke atas
        bm = bmesh.new(); lo, hi = 1.0, 1.12
        vb = [bm.verts.new((x+lo*sx, lo*sy, 1.12)) for (sx, sy) in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        vt = [bm.verts.new((x+hi*sx, hi*sy, 2.75)) for (sx, sy) in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        for i in range(4): bm.faces.new((vb[i], vb[(i+1) % 4], vt[(i+1) % 4], vt[i]))
        bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=10, use_grid_fill=True)
        add(bm, lambda co: mix(BILIK, BILIK_GELAP, 0.4*anyaman(co, co.x+co.y, co.z, 7)))
        for z in (1.18, 1.95, 2.7):
            k = lo+(hi-lo)*(z-1.12)/1.63
            for (p0, p1) in (((-k, -k), (k, -k)), ((k, -k), (k, k)), ((k, k), (-k, k)), ((-k, k), (-k, -k))):
                cyl((x+p0[0]*1.01, p0[1]*1.01, z), (x+p1[0]*1.01, p1[1]*1.01, z), 0.035, nodes=1)
        box((x, -1.08, 1.85), (0.6, 0.04, 0.75), hexc(0x5a3a1a)); box((x, -1.1, 2.25), (0.75, 0.05, 0.06), KAYU_TUA)
        atap_limas(x, 0, 1.45, 1.45, 2.6, 4.9, rx=0.0, ry=0.95, layers=4, kind='ijuk', seed=int(x*10)+20, n=96, jag=0.05)
        cyl((x, -1.0, 4.95), (x, 1.0, 4.95), 0.09, sides=8, col=IJUK)
        for sy in (-1, 1): cone((x, sy*1.0, 4.95), 0.05, 0.0, 0.45, KAYU_TUA)
        # tangga bambu
        cyl((x-0.25, -1.6, 0), (x-0.25, -1.1, 1.1), 0.03, nodes=1); cyl((x+0.25, -1.6, 0), (x+0.25, -1.1, 1.1), 0.03, nodes=1)
        for k in range(4):
            t = (k+0.5)/4; cyl((x-0.25, -1.6+0.5*t, 1.1*t), (x+0.25, -1.6+0.5*t, 1.1*t), 0.02)
    leuit(-1.2, 'l1')
    grup('l1')
    for k in range(3): ball((0.2+0.1*k, -1.3, 0.15), 0.18, hexc(0xc9b48a), (1, 0.8, 0.85))   # karung gabah
    leuit(1.8, 'l2')
    grup('l2')
    # penggilingan dedak (rumah mesin kecil)
    box((1.8, -2.2, 0.45), (1.4, 1.2, 0.9), hexc(0xc7c0aa))
    atap_seng(1.0, 2.6, -1.55, 1.0, -2.85, 0.92, SENG)
    cyl((1.4, -2.85, 0.6), (1.4, -2.85, 1.2), 0.12, 0.2, sides=8, col=hexc(0x8a8f96))
    box((2.15, -2.82, 0.4), (0.4, 0.06, 0.5), hexc(0x2f7a54))
    for k in range(4): ball((2.9, -2.2+0.35*k, 0.2), 0.2, hexc(0xe2d6b0), (0.8, 0.9, 1))

# ======================================================================
elif V == 'asap':
    grup('l1')
    box((0, 0, 0.05), (3.3, 2.7, 0.1), SEMEN)
    for i in range(10):                     # dinding papan kayu horizontal
        z = 0.15+i*0.19; c = jit(KAYU, 0.12)
        box((0, 0, z+0.08), (3.0, 2.4, 0.17), c, k=0)
    for (a, b) in ((-1.5, -1.2), (1.5, -1.2), (1.5, 1.2), (-1.5, 1.2)): box((a, b, 1.05), (0.12, 0.12, 2.0), KAYU_TUA)
    atap_seng(-1.85, 1.85, 1.5, 2.55, -1.6, 2.0, hexc(0x5a4a2a), hexc(0x3a3020))
    pintu(-0.6, -1.2, 0.1, 0.8, 1.6, KAYU_TUA)
    # tungku bata + cerobong
    kotak_pola((1.0, 0.5, 2.85), (0.5, 0.5, 1.7), 0.24, 0.08, acak_warna(hexc(0x7a6a5a), hexc(0x5a4a3a), 4), hexc(0x4a3a30))
    box((1.0, 0.5, 3.75), (0.62, 0.62, 0.1), hexc(0x3a3a3a))
    box((0.7, -1.22, 0.55), (0.8, 0.05, 0.6), hexc(0x3a2a20)); box((0.7, -1.25, 0.55), (0.6, 0.02, 0.4), hexc(0xe8702a))   # mulut tungku menyala
    for k in range(6): cyl((-1.35+k*0.12, -1.35, 0.1), (-1.35+k*0.12, -1.35, 0.55), 0.04, sides=5, col=hexc(0x8a6a3a))   # kayu bakar
    grup('l2')
    # para-para pengasapan/penjemuran ikan
    for x in (-3.0, -2.2):
        for y in (-0.8, 0.8): box((x, y, 0.8), (0.06, 0.06, 1.6), KAYU_TUA)
    for j in range(3):
        box((-2.6, 0, 0.5+j*0.45), (1.0, 1.8, 0.04), hexc(0x8a6a3a), fn=lambda co: mix(hexc(0x8a6a3a), hexc(0x6a4a2a), anyaman(co, co.x, co.y, 9)*0.5))
        for f in range(3): ikan((-2.6, -0.6+f*0.6, 0.56+j*0.45), 0.5, hexc(0xb5702f), 0)
    # gudang kemas
    tembok((3, 0, 0.9), (2.4, 2.0, 1.8), hexc(0xd9c7a0))
    atap_seng(1.7, 4.3, 1.2, 1.9, -1.2, 1.8, hexc(0x8a3b1f))
    pintu(3, -1.0, 0.0, 0.9, 1.5, hexc(0x6b4423))
    for k in range(3): box((2.0+k*0.4, -1.4, 0.15+0.0), (0.35, 0.3, 0.3), hexc(0xd9b27a))

# ======================================================================
elif V == 'lapak':
    def lapak(x, col, g):
        grup(g)
        box((x, -0.6, 0.45), (2.0, 1.0, 0.9), KAYU, fn=lambda co: mix(KAYU, KAYU_TUA, 0.4*(math.sin(co.z*40) > 0.6)))
        box((x, -0.6, 0.93), (1.8, 0.8, 0.06), hexc(0x6fb7d8))
        for k in range(14): ball((x-0.8+0.125*k, -0.6+0.25*((k*7) % 3-1), 0.97), 0.07, hexc(0xe6f4f8), (1, 1, 0.5))   # es batu
        for f in range(3): ikan((x-0.55+f*0.55, -0.6, 1.03), 0.42, [hexc(0x9aa6ae), hexc(0xc0603a), hexc(0x7a8a6a)][f], 0)
        for (a, b) in ((-0.95, -0.1), (0.95, -0.1), (-0.95, -1.1), (0.95, -1.1)): cyl((x+a, b, 0), (x+a, b, 2.2), 0.04, nodes=2)
        bm = bmesh.new(); vs = []
        for j in range(3):
            row = []
            for i in range(13):
                xx = x-1.15+2.3*i/12; row.append(bm.verts.new((xx, 0.15-1.5*j/2, 2.3-0.25*j/2)))
            vs.append(row)
        for j in range(2):
            for i in range(12): bm.faces.new((vs[j][i], vs[j][i+1], vs[j+1][i+1], vs[j+1][i]))
        add(bm, lambda co: col if math.floor((co.x-x)/0.38) % 2 == 0 else mix(col, (1, 1, 1, 1), 0.75))
        for i in range(7): box((x-1.0+i*0.33, -1.38, 2.08), (0.3, 0.01, 0.12), col if i % 2 == 0 else mix(col, (1, 1, 1, 1), 0.75))   # rumbai
        for k in range(2): cyl((x-0.8+k*1.6, -1.2, 0.0), (x-0.8+k*1.6, -1.2, 0.35), 0.2, 0.22, sides=10, col=hexc(0x2b7fbd))   # ember
    lapak(-1.2, hexc(0x2b7fbd), 'l1'); lapak(1.2, hexc(0xe0603a), 'l1')
    grup('l1'); cyl((-1.6, 0.3, 0), (-1.6, 0.3, 2.95), 0.04, nodes=2); cyl((1.6, 0.3, 0), (1.6, 0.3, 2.95), 0.04, nodes=2)   # tiang papan nama
    grup('l2')
    kotak_pola((0, 0, 0.06), (7.6, 4.0, 0.12), 0.4, 0.4, lambda r, i: hexc(0xd9d4c8) if (r+i) % 2 else hexc(0xbab3a4), SEMEN, sides=(1, 1, 1, 1, 1, 0), bond=False)
    for (a, b) in ((-3.6, -1.8), (3.6, -1.8), (3.6, 1.8), (-3.6, 1.8), (0, 1.8)):
        box((a, b, 1.5), (0.25, 0.25, 3.0), hexc(0xeeeeee))
    atap_limas(0, 0, 4.3, 2.5, 2.95, 4.2, rx=2.2, ry=0.0, layers=1, kind='genteng', n=180, cols=(hexc(0x8a3b1f), hexc(0x5e2412)))
    for sy in (-1, 1): box((0, sy*1.8, 2.95), (7.4, 0.15, 0.15), hexc(0xeeeeee))
    for sx in (-1, 1): box((sx*3.6, 0, 2.95), (0.15, 3.6, 0.15), hexc(0xeeeeee))
    lapak(-2.6, hexc(0x2f7a54), 'l2'); lapak(2.6, hexc(0xf2c230), 'l2')

# ======================================================================
elif V == 'terapi':
    grup('l1')
    kotak_pola((0, 0, 0.25), (4.6, 3.0, 0.5), 0.3, 0.15, acak_warna(hexc(0x9a948a), hexc(0x7a756c), 6), hexc(0x5e5a52), sides=(1, 1, 1, 1, 0, 0))
    for (c, s) in (((0, -1.375, 0.52), (4.6, 0.25, 0.05)), ((0, 1.375, 0.52), (4.6, 0.25, 0.05)), ((-2.175, 0, 0.52), (0.25, 3.0, 0.05)), ((2.175, 0, 0.52), (0.25, 3.0, 0.05))):
        box(c, s, hexc(0xd8cdb6))
    box((0, 0, 0.1), (4.1, 2.5, 0.05), hexc(0x2d6a78))                       # dasar kolam (air dibuat di game)
    for k in range(9): ball((-1.8+k*0.45, 1.25*((k % 2)*2-1)*0.9, 0.4), 0.08, hexc(0x7a8a6a), (1.2, 1, 0.6))   # batu kali di tepi
    for x in (-1.2, 1.2):                    # bangku kayu rendah untuk merendam kaki
        box((x, -1.7, 0.36), (1.4, 0.5, 0.06), KAYU)
        for lx in (-0.6, 0.6): box((x+lx, -1.7, 0.17), (0.08, 0.4, 0.34), KAYU_TUA)
    cyl((2.6, -1.6, 0), (2.6, -1.6, 2.4), 0.04, col=hexc(0xdddddd))
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=False, segments=12, radius1=1.2, radius2=0.05, depth=0.5)
    bmesh.ops.translate(bm, vec=Vector((2.6, -1.6, 2.5)), verts=bm.verts)
    add(bm, lambda co: hexc(0xe84393) if math.floor((math.atan2(co.y+1.6, co.x-2.6)+math.pi)/(math.pi/6)) % 2 else hexc(0xf6f0f4))
    for k in range(3): box((-2.7, -1.0+k*0.3, 0.06+0.0), (0.4, 0.25, 0.12), [hexc(0xf28c18), hexc(0x2b7fbd), hexc(0x34a853)][k])   # sandal
    grup('l2')
    for (a, b) in ((-2.3, -1.5), (2.3, -1.5), (2.3, 1.5), (-2.3, 1.5)):
        umpak(a, b, 0.14); tiang(a, b, 0.1, 2.6, 0.1, KAYU)
    for sy in (-1, 1): box((0, sy*1.5, 2.6), (4.8, 0.12, 0.14), KAYU)
    for sx in (-1, 1): box((sx*2.3, 0, 2.62), (0.12, 3.1, 0.12), KAYU)
    atap_limas(0, 0, 3.0, 2.15, 2.5, 4.0, rx=1.2, ry=0.0, layers=3, kind='alang', seed=17, n=150, jag=0.06)
    cyl((-1.3, 0, 4.03), (1.3, 0, 4.03), 0.1, sides=8, col=IJUK)
    for x in (-1.5, 1.5): cone((x, 0, 1.8), 0.12, 0.08, 0.3, hexc(0xf6e3a6)); cyl((x, 0, 2.1), (x, 0, 2.6), 0.008, sides=3, col=TALI)

# ======================================================================
elif V == 'homestay':
    grup('l1')
    # rumah panggung kayu (satu unit; level 2 memakai unit kedua di game)
    for (a, b) in ((-1.6, -1.5), (1.6, -1.5), (1.6, 1.5), (-1.6, 1.5), (0, -1.5), (0, 1.5)):
        umpak(a, b, 0.14); tiang(a, b, 0.1, 0.75, 0.09, KAYU_TUA)
    box((0, 0, 0.72), (3.6, 3.4, 0.12), KAYU_TUA)
    papan_lantai(0, -1.45, 3.6, 0.7, 0.8, n=14, col=PAPAN)                    # beranda
    for i in range(12):                     # dinding papan vertikal
        x = -1.7+i*(3.4/11); c = jit(hexc(0xc89a62), 0.08)
        box((x, 0.25, 1.85), (3.4/11*0.96, 2.5, 2.1), c, k=0)
    for x in (-1.1, 1.1):
        box((x, -1.0, 2.0), (0.62, 0.04, 0.62), hexc(0x7fa6b5))
        for dz in (-0.31, 0.31): box((x, -1.02, 2.0+dz), (0.7, 0.05, 0.06), hexc(0xf1ece0))
        for dx in (-0.31, 0, 0.31): box((x+dx, -1.02, 2.0), (0.05, 0.05, 0.68), hexc(0xf1ece0))
    pintu(0, -1.0, 0.8, 0.8, 1.55, hexc(0x6b4423))
    for x in (-1.75, -0.9, 0.9, 1.75): cyl((x, -1.75, 0.8), (x, -1.75, 1.6), 0.025, sides=5, col=hexc(0xf1ece0))   # pagar beranda
    box((-1.32, -1.75, 1.6), (0.9, 0.06, 0.05), hexc(0xf1ece0)); box((1.32, -1.75, 1.6), (0.9, 0.06, 0.05), hexc(0xf1ece0))
    for x in (-1.75, 1.75): tiang(x, -1.75, 0.8, 2.9, 0.06, hexc(0xf1ece0))
    for k in range(4): box((0, -2.0-k*0.22, 0.7-k*0.18), (0.8, 0.22, 0.05), PAPAN)          # tangga
    atap_limas(0, 0, 2.15, 2.25, 2.85, 4.4, rx=0.9, ry=0.0, layers=1, kind='genteng', n=160)
    box((0, 0, 4.45), (1.9, 0.18, 0.12), GENTENG_TUA)
    for x in (-1.2, 1.2):                    # pot gantung & lampu
        cyl((x, -1.6, 2.85), (x, -1.6, 2.45), 0.006, sides=3, col=TALI)
        ball((x, -1.6, 2.35), 0.12, hexc(0x4c8e3a), (1, 1, 0.8)); cone((x, -1.6, 2.2), 0.1, 0.12, 0.12, hexc(0xb5532f))
    box((1.25, -1.3, 1.0), (0.8, 0.35, 0.05), BAMBU)                                      # bangku beranda
    for lx in (-0.35, 0.35): box((1.25+lx, -1.3, 0.9), (0.05, 0.3, 0.2), BAMBU_TUA)

# ======================================================================
elif V == 'panggung':
    grup('l1')
    kotak_pola((0, 0, 0.5), (6.0, 3.6, 1.0), 0.3, 1.0, lambda r, i: jit(KAYU, 0.12), KAYU_TUA, sides=(1, 0, 1, 1, 0, 0), bond=False, gap=0.02)
    papan_lantai(0, 0, 6.0, 3.6, 1.02, n=20, col=PAPAN, axis='x')
    box((0, 1.7, 2.5), (6.0, 0.2, 3.0), hexc(0x8a2b3a), fn=lambda co: mix(hexc(0x9a3546), hexc(0x6a1f2a), 0.5+0.5*math.sin(co.x*9)))   # latar beludru
    box((0, 1.58, 3.95), (6.2, 0.1, 0.2), hexc(0xd8b24a))
    for k in range(13):                     # umbul-umbul/janur kecil di atas latar
        ball((-2.9+k*0.48, 1.55, 3.85), 0.07, [hexc(0xe5483b), hexc(0xffffff)][k % 2], (1, 0.5, 1.6))
    box((0, -2.1, 0.1), (1.4, 0.6, 0.2), KAYU_TUA); box((0, -2.0, 0.42), (1.4, 0.4, 0.2), KAYU_TUA); box((0, -1.9, 0.75), (1.4, 0.25, 0.2), KAYU_TUA)
    for x in (-2.6, 2.6):                    # pengeras suara
        box((x, 1.0, 1.6), (0.7, 0.6, 1.2), hexc(0x222222))
        for (dz, r) in ((0.25, 0.22), (-0.25, 0.12)): cyl((x, 0.69, 1.6+dz), (x, 0.68, 1.6+dz), r, sides=12, col=hexc(0x555555))
    cyl((0, -0.6, 1.02), (0, -0.6, 2.3), 0.015, sides=5, col=hexc(0x333333)); ball((0, -0.6, 2.33), 0.05, hexc(0x555555))
    cyl((-0.15, -0.6, 1.04), (0.15, -0.6, 1.04), 0.12, sides=8, col=hexc(0x333333))
    for k in range(3): cyl((-1.4+k*0.25, 0.9, 1.02), (-1.4+k*0.25, 0.9, 1.5), 0.13, sides=10, col=[hexc(0x8a5e34), hexc(0x6b4423), hexc(0x8a5e34)][k])   # kendang
    grup('l2')
    for (a, b) in ((-2.9, -1.6), (2.9, -1.6), (2.9, 1.6), (-2.9, 1.6)): tiang(a, b, 1.0, 4.6, 0.1, KAYU)
    for sy in (-1, 1): box((0, sy*1.6, 4.55), (6.1, 0.14, 0.18), KAYU_TUA)
    atap_seng(-3.3, 3.3, 2.0, 4.75, -2.0, 4.45, HIJAU, hexc(0x1f5a3c))
    for sx in (-1, 1):                      # lampu sorot
        cyl((sx*2.9, -1.5, 4.2), (sx*2.6, -1.2, 4.0), 0.1, 0.14, sides=8, col=hexc(0x2c2c2c))

selesai(V.capitalize(), cam=(7.5, -9.5, 4.5), target=(0, 0, 1.5))
