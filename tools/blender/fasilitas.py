# Fasilitas kolam: Gudang Pakan, Bak Pemijahan (hatchery), Mushola (+ tempat wudu level 2). Depan = -Y.
# Papan nama & permukaan air tetap dibuat di game. Ukuran mengikuti versi lama.
# Jalankan: VARIAN=gudang DUMPDIR=folder blender -b -P fasilitas.py -- out.glb pratinjau.png
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

V = os.environ.get('VARIAN', 'gudang')
mulai(sum(map(ord, V)))
SEMEN = hexc(0xbfc5c8); KARUNG = hexc(0xe0cfa0); HIJAU = hexc(0x2f7a54); HIJAU_TUA = hexc(0x1f5a3c); PUTIH = hexc(0xf4f1e6)

def atap_seng(x0, x1, y0, z0, y1, z1, col, col2=None):
    nx = max(8, int(abs(x1-x0)/0.09)); bm = bmesh.new(); vs = []
    for j in range(5):
        t = j/4; row = []
        for i in range(nx+1):
            x = x0+(x1-x0)*i/nx; row.append(bm.verts.new((x, y0+(y1-y0)*t, z0+(z1-z0)*t + 0.025*(i % 2))))
        vs.append(row)
    for j in range(4):
        for i in range(nx): bm.faces.new((vs[j][i], vs[j][i+1], vs[j+1][i+1], vs[j+1][i]))
    c2 = col2 or mix(col, (0, 0, 0, 1), 0.3); add(bm, lambda co: mix(col, c2, 0.35*(0.5+0.5*math.sin(co.x*70))))

def karung(x, y, z, rz=0.0, col=KARUNG):
    ball((x, y, z+0.16), 0.3, col, (0.85, 0.6, 0.55), col2=mix(col, (0, 0, 0, 1), 0.2))

if V == 'gudang':
    grup('l1')
    box((0, 0, 0.06), (3.7, 2.9, 0.12), SEMEN)
    # bawah bata berplester, atas papan kayu
    box((0, 0, 0.62), (3.4, 2.6, 1.0), hexc(0xc9bfa6), fn=lambda co: mix(hexc(0xc9bfa6), hexc(0x9a907a), ss(0.9, 0.12, co.z)*0.7))
    for i in range(5):
        z = 1.12+i*0.2; box((0, 0, z+0.1), (3.36, 2.56, 0.19), jit(hexc(0xb08a5a), 0.1), k=0)
    for (a, b) in ((-1.7, -1.3), (1.7, -1.3), (1.7, 1.3), (-1.7, 1.3)): box((a, b, 1.1), (0.14, 0.14, 2.0), KAYU_TUA)
    atap_seng(-2.0, 2.0, 1.55, 2.5, -1.6, 2.18, hexc(0x8a4a2e), hexc(0x5e2e1a))
    # pintu ganda besar dengan palang silang
    for sx in (-1, 1):
        x = sx*0.28; box((x, -1.31, 0.92), (0.54, 0.04, 1.6), KAYU_TUA)
        for (p, q) in (((x-0.25, 0.15), (x+0.25, 1.65)), ((x+0.25, 0.15), (x-0.25, 1.65))):
            cyl((p[0], -1.34, p[1]+0.0), (q[0], -1.34, q[1]), 0.025, sides=4, col=hexc(0x4a3020))
    box((0, -1.35, 0.95), (0.08, 0.03, 0.1), hexc(0x9a9a9a))
    for sx in (-1, 1): box((sx*1.15, -1.31, 1.75), (0.5, 0.03, 0.3), hexc(0x3a3a3a))     # lubang angin
    # palet + tumpukan karung pakan
    for (px, py, n) in ((-1.25, -1.75, 3), (1.3, -1.7, 2), (2.15, 0.2, 3)):
        box((px, py, 0.07), (0.9, 0.7, 0.12), KAYU)
        for k in range(n):
            karung(px-0.2+0.4*(k % 2), py, 0.13+0.3*(k//2), col=[KARUNG, hexc(0xd9c48a), hexc(0xeae0c0)][k % 3])
    # gerobak dorong
    box((-0.95, -2.35, 0.45), (0.5, 0.7, 0.25), hexc(0x3a6ea5))
    cyl((-1.15, -2.75, 0.2), (-0.75, -2.75, 0.2), 0.18, sides=10, col=hexc(0x2c2c2c))
    for sx in (-1, 1): cyl((-0.95+sx*0.2, -2.0, 0.45), (-0.95+sx*0.22, -1.6, 0.55), 0.02, col=hexc(0x8a8f96))
    cyl((1.7, -1.2, 0.0), (1.7, -1.2, 0.85), 0.28, sides=12, col=hexc(0x2b7fbd), col2=hexc(0x1f5f90))   # drum biru

elif V == 'hatchery':
    grup('l1')
    for x in (-0.9, 0.9):                   # bak beton bertepi keramik
        kotak_pola((x, 0, 0.3), (1.5, 2.2, 0.6), 0.25, 0.15, acak_warna(hexc(0xcfcac0), hexc(0xa8a398), int(x*10)+20), hexc(0x8a867c), sides=(1, 1, 1, 1, 0, 0))
        for (c, s) in (((x, -1.04, 0.62), (1.54, 0.14, 0.05)), ((x, 1.04, 0.62), (1.54, 0.14, 0.05)), ((x-0.7, 0, 0.62), (0.14, 2.2, 0.05)), ((x+0.7, 0, 0.62), (0.14, 2.2, 0.05))):
            box(c, s, hexc(0x8fc4e0))
        box((x, 0, 0.12), (1.3, 2.0, 0.04), hexc(0x2d6a78))
        for k in range(3):                  # selang aerasi + batu udara
            y = -0.6+k*0.6; cyl((x, y, 0.62), (x, y, 0.3), 0.01, sides=3, col=hexc(0xdddddd))
        box((x, 0.2, 0.68), (0.06, 1.9, 0.04), hexc(0xdddddd))
    # pipa udara utama + blower
    cyl((-1.65, 1.2, 0.68), (1.65, 1.2, 0.68), 0.04, col=hexc(0xdddddd))
    box((2.05, 1.0, 0.25), (0.5, 0.4, 0.5), hexc(0x2f6f9f)); cyl((2.05, 0.78, 0.25), (2.05, 0.74, 0.25), 0.14, sides=10, col=hexc(0x2c2c2c))
    cyl((1.8, 1.0, 0.45), (1.65, 1.2, 0.68), 0.03, col=hexc(0xdddddd))
    # rangka bambu + paranet hitam
    for (a, b) in ((-1.7, -1.3), (1.7, -1.3), (1.7, 1.3), (-1.7, 1.3), (0, -1.3), (0, 1.3)):
        cyl((a, b, 0), (a, b, 1.95), 0.05, nodes=2)
    for b in (-1.3, 1.3): cyl((-1.75, b, 1.9), (1.75, b, 1.9), 0.04, nodes=3)
    for a in (-1.7, 0, 1.7): cyl((a, -1.35, 1.92), (a, 1.35, 1.92), 0.035, nodes=2)
    bm = bmesh.new(); vs = []
    for j in range(9):
        row = []
        for i in range(13):
            x = -1.8+3.6*i/12; y = -1.4+2.8*j/8; row.append(bm.verts.new((x, y, 1.97-0.06*math.sin(math.pi*j/8)*math.sin(math.pi*i/12)*0+0.0)))
        vs.append(row)
    for j in range(8):
        for i in range(12): bm.faces.new((vs[j][i], vs[j][i+1], vs[j+1][i+1], vs[j+1][i]))
    add(bm, lambda co: mix(hexc(0x2a3a30), hexc(0x1a241e), anyaman(co, co.x, co.y, 6)*0.5))
    # hapa (jaring) di sisi & ember induk
    for k in range(3): cyl((-2.15, -0.8+k*0.5, 0), (-2.15, -0.8+k*0.5, 0.35), 0.18, 0.2, sides=10, col=[hexc(0x3f8fd8), hexc(0x34a853), hexc(0xf2c230)][k])
    box((0, -1.55, 0.3), (1.2, 0.3, 0.05), KAYU)

elif V == 'mushola':
    grup('l1')
    box((0, 0, 0.12), (3.4, 3.4, 0.24), BATU, fn=lambda co: mix(hexc(0xa39d92), hexc(0x7a756c), 0.5+0.5*math.sin(co.x*9)*math.sin(co.y*8)))
    box((0, 0, 1.32), (3.0, 3.0, 2.16), PUTIH, fn=lambda co: mix(PUTIH, hexc(0xd9d3c3), ss(1.0, 0.3, co.z)*0.7))
    box((0, 0, 0.4), (3.04, 3.04, 0.3), hexc(0x3c6e5a)); box((0, 0, 2.32), (3.06, 3.06, 0.16), HIJAU)
    def lengkung(cx, cy, cz, w, h, axis, s, col, off):
        bm = bmesh.new(); pts = [(-w/2, 0), (w/2, 0), (w/2, h-w/2)]
        for i in range(1, 10): a = math.pi*i/10; pts.append((w/2*math.cos(a), h-w/2+w/2*math.sin(a)))
        pts.append((-w/2, h-w/2))
        vs = [bm.verts.new((cx+u, cy+s*off, cz+v) if axis == 'y' else (cx+s*off, cy+u, cz+v)) for (u, v) in pts]
        bm.faces.new(vs); add(bm, lambda co: col)
    lengkung(0, -1.5, 0.24, 0.95, 1.85, 'y', -1, HIJAU, 0.012); lengkung(0, -1.5, 0.27, 0.8, 1.75, 'y', -1, hexc(0x5b3a1e), 0.02)
    for sx in (-1, 1):
        lengkung(sx*1.5, 0, 0.95, 0.75, 1.1, 'x', sx, HIJAU, 0.012); lengkung(sx*1.5, 0, 1.0, 0.6, 1.0, 'x', sx, hexc(0x7fb2c2), 0.02)
    for x in (-0.95, 0.95): lengkung(x, -1.5, 0.95, 0.5, 0.9, 'y', -1, HIJAU, 0.012); lengkung(x, -1.5, 1.0, 0.38, 0.8, 'y', -1, hexc(0x7fb2c2), 0.02)
    box((0, -1.75, 0.08), (1.2, 0.5, 0.16), hexc(0xd6d0c0))
    atap_limas(0, 0, 1.95, 1.95, 2.35, 3.35, rx=0.55, ry=0.55, layers=1, kind='genteng', n=128, cols=(HIJAU, HIJAU_TUA))
    ball((0, 0, 3.55), 0.55, HIJAU, (1, 1, 0.85), col2=HIJAU_TUA)
    cyl((0, 0, 3.95), (0, 0, 4.35), 0.025, sides=6, col=hexc(0xd8b24a)); ball((0, 0, 4.38), 0.06, hexc(0xd8b24a))
    for k in range(3): box((-1.05+k*0.25, -1.75, 0.2), (0.18, 0.28, 0.06), [hexc(0x6b4423), hexc(0x2b2b2b), hexc(0x8a5e34)][k])   # sandal
    grup('l2')
    # tempat wudu: dinding keramik setengah, keran berjajar, atap seng biru
    box((2.9, -0.3, 0.06), (2.4, 2.0, 0.12), SEMEN)
    box((2.9, 0.62, 0.75), (2.4, 0.16, 1.3), PUTIH)
    muka_pola((2.9, 0.53, 0.75), (1, 0, 0), (0, 0, 1), 2.4, 1.3, 0.2, 0.2, acak_warna(hexc(0x8fc4e0), hexc(0x6aa8cc), 9), bond=False)
    box((2.9, 0.4, 0.55), (2.2, 0.3, 0.08), hexc(0x9aa7a8))
    for k in range(5): cyl((2.1+k*0.4, 0.52, 0.95), (2.1+k*0.4, 0.36, 0.95), 0.02, sides=5, col=hexc(0xc8c8c8))
    for x in (1.75, 4.05): cyl((x, -1.2, 0.12), (x, -1.2, 2.0), 0.05, col=hexc(0x9a9a9a))
    atap_seng(1.55, 4.25, 0.8, 2.12, -1.4, 1.95, hexc(0x2b5f8a), hexc(0x1d4466))
    cyl((4.25, 0.3, 0.12), (4.25, 0.3, 1.3), 0.35, sides=12, col=hexc(0xf28c18))           # tandon air

selesai(V.capitalize(), cam=(6.0, -7.5, 3.6), target=(0, 0, 1.0))
