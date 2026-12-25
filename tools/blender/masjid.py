# Masjid desa: badan putih di atas pondasi, jendela & pintu lengkung berbingkai hijau, serambi depan bertiang,
# atap tajug tumpang dua (genteng hijau) dengan mustaka kubah kecil + bulan sabit, menara segi delapan bersusun,
# bedug & kentongan di serambi, tempat wudu di samping. Depan = -Y; menara di (4, -2) seperti versi lama.
# Jalankan: DUMP=data.json blender -b -P masjid.py -- out.glb pratinjau.png
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

mulai(51)
HIJAU = hexc(0x2f7a54); HIJAU_TUA = hexc(0x1f5a3c); EMAS = hexc(0xd8b24a); PUTIH = hexc(0xf4f1e6)
B = 3.0; Z0 = 0.45; ZW = 3.4

def lengkung(cx, cy, cz, w, h, axis, s, col, off):
    """Bidang lengkung (persegi + setengah lingkaran) menempel di dinding. axis 'y': dinding depan/belakang; 'x': samping."""
    bm = bmesh.new(); pts = [(-w/2, 0), (w/2, 0), (w/2, h-w/2)]
    for i in range(1, 12): a = math.pi*i/12; pts.append((w/2*math.cos(a), h-w/2+w/2*math.sin(a)))
    pts.append((-w/2, h-w/2))
    vs = [bm.verts.new((cx+u, cy+s*off, cz+v) if axis == 'y' else (cx+s*off, cy+u, cz+v)) for (u, v) in pts]
    bm.faces.new(vs); add(bm, lambda co: col)

def jendela(cx, cy, axis, s, pintu=False):
    w, h, z = (1.3, 2.3, Z0) if pintu else (0.9, 1.5, Z0+0.85)
    lengkung(cx, cy, z-0.06, w+0.22, h+0.14, axis, s, HIJAU, 0.012)
    lengkung(cx, cy, z, w, h, axis, s, hexc(0x5b3a1e) if pintu else hexc(0x7fb2c2), 0.02)
    if pintu:
        box((cx, cy+s*0.03, z+0.9) if axis == 'y' else (cx+s*0.03, cy, z+0.9), (0.04, 0.02, 1.8) if axis == 'y' else (0.02, 0.04, 1.8), hexc(0x3e2614))
    else:
        for dz in (0.5, 1.0): box((cx, cy+s*0.03, z+dz) if axis == 'y' else (cx+s*0.03, cy, z+dz), (w, 0.02, 0.04) if axis == 'y' else (0.02, w, 0.04), HIJAU_TUA)
        box((cx, cy+s*0.03, z+0.7) if axis == 'y' else (cx+s*0.03, cy, z+0.7), (0.04, 0.02, 1.4) if axis == 'y' else (0.02, 0.04, 1.4), HIJAU_TUA)

# pondasi + badan
box((0, -0.7, Z0/2), (2*B+0.3, 2*B+1.7, Z0), BATU, fn=lambda co: mix(hexc(0xa39d92), hexc(0x7a756c), 0.5+0.5*math.sin(co.x*8)*math.sin(co.y*6+co.z*18)))
box((0, 0, (Z0+ZW)/2), (2*B, 2*B, ZW-Z0), PUTIH, fn=lambda co: mix(PUTIH, hexc(0xd9d3c3), ss(1.2, 0.4, co.z)*0.7))
box((0, 0, ZW-0.12), (2*B+0.08, 2*B+0.08, 0.24), HIJAU)                         # lis atas
box((0, 0, Z0+0.18), (2*B+0.06, 2*B+0.06, 0.36), hexc(0x3c6e5a))                # plin bawah
jendela(0, -B, 'y', -1, pintu=True)
for x in (-1.9, 1.9): jendela(x, -B, 'y', -1)
for y in (-1.6, 1.6):
    for sx in (-1, 1): jendela(sx*B, y, 'x', sx)
box((0, B+0.25, 1.9), (1.6, 0.5, 2.9), PUTIH)                                    # mihrab menonjol di belakang
cone((0, B+0.25, 3.35), 0.9, 0.0, 0.7, HIJAU, seg=4)
for x in (-1.6, 1.6): jendela(x, B, 'y', 1)
# serambi: lantai, tiang, atap genteng
kotak_pola((0, -B-0.8, Z0+0.02), (2*B+0.2, 1.6, 0.04), 0.4, 0.4, lambda r, i: hexc(0xe6e1d4) if (r+i) % 2 else hexc(0xbcb6a6), hexc(0x9a948a), sides=(0, 0, 0, 0, 1, 0), bond=False, gap=0.02)
for x in (-2.8, -0.95, 0.95, 2.8):
    box((x, -B-1.45, Z0+0.05), (0.32, 0.32, 0.1), PUTIH)
    cyl((x, -B-1.45, Z0+0.1), (x, -B-1.45, 2.75), 0.12, sides=10, col=PUTIH, col2=PUTIH, k=0)
    box((x, -B-1.45, 2.78), (0.28, 0.28, 0.08), HIJAU)
box((0, -B-1.45, 2.85), (6.2, 0.14, 0.14), HIJAU_TUA)
bm = bmesh.new(); vs = []
for j in range(7):
    row = []
    for i in range(41):
        x = -3.3+6.6*i/40; t = j/6; row.append(bm.verts.new((x, -B+0.05-1.85*t, ZW-0.1-0.55*t + 0.025*abs(math.sin(i*math.pi/2)))))
    vs.append(row)
for j in range(6):
    for i in range(40): bm.faces.new((vs[j][i], vs[j][i+1], vs[j+1][i+1], vs[j+1][i]))
add(bm, lambda co: mix(HIJAU, HIJAU_TUA, 0.3*(0.5+0.5*math.sin(co.x*42))))
# atap tajug tumpang dua
atap_limas(0, 0, B+0.55, B+0.55, ZW-0.05, 5.0, rx=1.35, ry=1.35, layers=1, kind='genteng', n=200, cols=(HIJAU, HIJAU_TUA))
box((0, 0, 5.25), (2.8, 2.8, 0.5), PUTIH)                                         # leher (lubang angin)
for k in range(4):
    a = k*math.pi/2
    for i in range(5):
        u = -1.0+i*0.5; x, y = (u, -1.41) if k == 0 else (1.41, u) if k == 1 else (u, 1.41) if k == 2 else (-1.41, u)
        box((x, y, 5.25), (0.22 if k % 2 == 0 else 0.02, 0.02 if k % 2 == 0 else 0.22, 0.28), hexc(0x2f3d44))
atap_limas(0, 0, 2.0, 2.0, 5.45, 6.8, rx=0.0, ry=0.0, layers=1, kind='genteng', n=160, cols=(HIJAU, HIJAU_TUA))
ball((0, 0, 6.95), 0.38, HIJAU, (1, 1, 1.05), col2=HIJAU_TUA)
cyl((0, 0, 7.25), (0, 0, 7.75), 0.025, sides=6, col=EMAS)
bm = bmesh.new(); pts = []
for i in range(13):
    a = math.pi*0.15 + math.pi*1.7*i/12; pts.append((0.18*math.cos(a), 0.18*math.sin(a)))
for i in range(12, -1, -1):
    a = math.pi*0.35 + math.pi*1.3*i/12; pts.append((0.05+0.13*math.cos(a), 0.13*math.sin(a)))
vs = [bm.verts.new((u, 0, 7.92+v)) for (u, v) in pts]
for i in range(12): bm.faces.new((vs[i], vs[i+1], vs[len(pts)-2-i], vs[len(pts)-1-i]))
add(bm, lambda co: EMAS)
# menara segi delapan
MX, MY = 4.0, -2.0
cyl((MX, MY, 0), (MX, MY, 0.6), 0.75, sides=8, col=BATU)
cyl((MX, MY, 0.6), (MX, MY, 5.4), 0.55, 0.48, sides=8, col=PUTIH, col2=hexc(0xe6e0d0), k=0)
for z in (1.8, 3.4): cyl((MX, MY, z), (MX, MY, z+0.12), 0.56, sides=8, col=HIJAU)
for k in range(8):
    a = k*math.pi/4+math.pi/8; box((MX+0.52*math.cos(a), MY+0.52*math.sin(a), 4.4), (0.12, 0.12, 0.5), hexc(0x2f3d44), rot_z=a)
cyl((MX, MY, 5.4), (MX, MY, 5.55), 0.85, sides=8, col=HIJAU)                     # balkon
for k in range(16):
    a = k*math.pi/8; cyl((MX+0.8*math.cos(a), MY+0.8*math.sin(a), 5.55), (MX+0.8*math.cos(a), MY+0.8*math.sin(a), 5.95), 0.025, sides=4, col=PUTIH)
cyl((MX, MY, 5.95), (MX, MY, 6.0), 0.82, sides=16, col=HIJAU_TUA, caps=True)
cyl((MX, MY, 5.55), (MX, MY, 6.9), 0.36, sides=8, col=PUTIH, k=0)
cone((MX, MY, 6.9), 0.52, 0.0, 1.3, HIJAU, seg=8, col2=HIJAU_TUA)
cyl((MX, MY, 8.2), (MX, MY, 8.6), 0.02, sides=5, col=EMAS); ball((MX, MY, 8.62), 0.06, EMAS)
cone((MX, MY, 5.0), 0.2, 0.15, 0.25, hexc(0x8a8f96))                              # pengeras suara
# bedug & kentongan di serambi
cyl((-2.2, -B-0.8, Z0+0.75), (-1.4, -B-0.8, Z0+0.75), 0.36, 0.36, sides=14, col=KAYU, col2=KAYU_TUA)
for x in (-2.2, -1.4): cyl((x-0.005 if x < -2 else x+0.005, -B-0.8, Z0+0.75), (x-0.03 if x < -2 else x+0.03, -B-0.8, Z0+0.75), 0.33, sides=14, col=hexc(0xe6d7b0))
for x in (-2.15, -1.45):
    for dy in (-0.25, 0.25): cyl((x, -B-0.8+dy, Z0), (x, -B-0.8+dy*0.5, Z0+0.55), 0.04, col=KAYU_TUA)
cyl((2.25, -B-1.4, 1.7), (2.25, -B-1.4, 2.4), 0.08, sides=8, col=BAMBU_TUA)
# tempat wudu di samping kiri
box((-B-0.6, 0.8, 0.45), (0.5, 2.2, 0.9), hexc(0x9aa7a8))
for k in range(4): cyl((-B-0.38, -0.1+k*0.6, 0.85), (-B-0.2, -0.1+k*0.6, 0.85), 0.025, sides=5, col=hexc(0xc8c8c8))
box((-B-0.9, 0.8, 0.07), (0.5, 2.4, 0.14), hexc(0x7a8a8c))

selesai('Masjid', cam=(11.5, -13.5, 6.5), target=(0.5, -0.8, 3.0))
