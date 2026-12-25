# Saung lesehan di tepi kolam pancing: atap limasan alang-alang, lantai papan, tikar pandan, meja pendek + teko & gorengan,
# pagar bambu rendah di tiga sisi, lampu gantung, undakan kayu. Depan = -Y (menghadap kolam). Tapak sama dengan saung lama di game.
# Jalankan: DUMP=data.json blender -b -P saung_kolam.py -- out.glb pratinjau.png
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

mulai(21)
W, D = 2.6, 2.4; FLOOR = 0.8; PX, PY = 1.1, 1.0; EAVE = 2.35; TOP = 3.95

for sx in (-1, 1):
    for sy in (-1, 1):
        umpak(sx*PX, sy*PY, 0.19)
        cyl((sx*PX, sy*PY, 0.12), (sx*PX, sy*PY, EAVE+0.06), 0.085, 0.075, sides=8, col=KAYU, col2=KAYU_TUA)   # tiang kayu kelapa
# balok lantai
for sy in (-1, 1): box((0, sy*PY, FLOOR-0.1), (W+0.1, 0.12, 0.14), KAYU_TUA)
for sx in (-1, 1): box((sx*PX, 0, FLOOR-0.1), (0.12, D+0.1, 0.14), KAYU_TUA)
box((0, 0, FLOOR-0.1), (0.1, D, 0.12), KAYU_TUA)
papan_lantai(0, 0, W, D, FLOOR-0.01, n=16, col=PAPAN, axis='x')
# balok lis atap (pengeret & sunduk)
for sy in (-1, 1): box((0, sy*PY, EAVE), (2*PX+0.35, 0.11, 0.13), KAYU)
for sx in (-1, 1): box((sx*PX, 0, EAVE+0.02), (0.11, 2*PY+0.2, 0.12), KAYU)
# usuk memancar ke puncak (terlihat dari bawah)
for i in range(16):
    a = i/16*2*math.pi; ex, ey = math.cos(a), math.sin(a); k = 1/max(abs(ex)/1.62, abs(ey)/1.52)
    cyl((0, 0, TOP-0.12), (ex*k*0.98, ey*k*0.98, EAVE-0.12), 0.022, sides=5, col=BAMBU, col2=BAMBU_TUA)
# pagar bambu rendah: belakang + dua sisi (depan terbuka menghadap kolam)
for (x0, y0, x1, y1) in ((-PX, PY, PX, PY), (-PX, -PY+0.35, -PX, PY), (PX, -PY+0.35, PX, PY)):
    cyl((x0, y0, FLOOR+0.5), (x1, y1, FLOOR+0.5), 0.035, nodes=2)
    cyl((x0, y0, FLOOR+0.28), (x1, y1, FLOOR+0.28), 0.028, nodes=1)
    L = math.hypot(x1-x0, y1-y0); n = int(L/0.28)
    for k in range(1, n):
        t = k/n; cyl((x0+(x1-x0)*t, y0+(y1-y0)*t, FLOOR), (x0+(x1-x0)*t, y0+(y1-y0)*t, FLOOR+0.5), 0.018, sides=5)
# tikar pandan anyaman merah-kuning
bm = bmesh.new(); vs = [bm.verts.new(p) for p in ((-0.95, -0.85, FLOOR+0.035), (0.95, -0.85, FLOOR+0.035), (0.95, 0.75, FLOOR+0.035), (-0.95, 0.75, FLOOR+0.035))]
bm.faces.new(vs); bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=14, use_grid_fill=True)
add(bm, lambda co: mix(hexc(0xc8553d), hexc(0xe8c46a), anyaman(co, co.x, co.y, 6)) if abs(co.x) < 0.85 and -0.75 < co.y < 0.65 else hexc(0x9a3a2a))
# meja pendek + teko, gelas, piring gorengan
box((0, -0.05, FLOOR+0.27), (0.9, 0.55, 0.05), KAYU)
for sx in (-1, 1):
    for sy in (-1, 1): box((sx*0.38, -0.05+sy*0.22, FLOOR+0.13), (0.05, 0.05, 0.24), KAYU_TUA)
ball((-0.2, -0.05, FLOOR+0.38), 0.085, hexc(0xe9e4d4), (1, 1, 0.9))                           # teko
cyl((-0.2, -0.05, FLOOR+0.44), (-0.2, -0.05, FLOOR+0.48), 0.03, sides=8, col=hexc(0xe9e4d4))
cyl((-0.12, -0.05, FLOOR+0.38), (-0.06, -0.05, FLOOR+0.42), 0.012, sides=5, col=hexc(0xe9e4d4))
for gx in (0.05, 0.18): cyl((gx, -0.18, FLOOR+0.3), (gx, -0.18, FLOOR+0.39), 0.028, 0.032, sides=8, col=hexc(0xd6eef2))
cyl((0.2, 0.08, FLOOR+0.3), (0.2, 0.08, FLOOR+0.32), 0.12, sides=12, col=hexc(0xf2efe6))     # piring
for k in range(5): ball((0.2+0.06*math.cos(k*1.3), 0.08+0.06*math.sin(k*1.3), FLOOR+0.345), 0.035, hexc(0xd99a3a), (1.4, 0.8, 0.6))
# bantal duduk
for x in (-0.7, 0.7): box((x, 0.35, FLOOR+0.06), (0.45, 0.42, 0.07), hexc(0x6f8f3a), k=0.06)
# undakan kayu di depan
box((0, -PY-0.35, 0.25), (0.9, 0.38, 0.06), PAPAN); box((0, -PY-0.35, 0.12), (0.8, 0.3, 0.2), KAYU_TUA)
box((0, -PY-0.12, 0.52), (0.9, 0.3, 0.06), PAPAN); box((0, -PY-0.12, 0.38), (0.8, 0.22, 0.26), KAYU_TUA)
# lampu gantung (petromaks) di bawah puncak
cyl((0, 0, TOP-0.2), (0, 0, 2.35), 0.008, sides=4, col=TALI)
cone((0, 0, 2.05), 0.1, 0.06, 0.28, hexc(0xf6e3a6)); cone((0, 0, 2.33), 0.14, 0.03, 0.1, hexc(0x3c4a3c))
# atap limasan alang-alang + mustaka ijuk
atap_limas(0, 0, 1.62, 1.52, EAVE-0.12, TOP, rx=0.0, ry=0.0, layers=4, kind='alang', seed=5, n=144, jag=0.07)
mustaka((0, 0, TOP+0.06))
# caping digantung di tiang belakang
bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=14, radius1=0.28, radius2=0.02, depth=0.14)
bmesh.ops.rotate(bm, cent=(0, 0, 0), matrix=Matrix.Rotation(1.35, 3, 'Y'), verts=bm.verts)
bmesh.ops.translate(bm, vec=Vector((PX+0.12, PY-0.05, 1.7)), verts=bm.verts)
add(bm, lambda co: mix(hexc(0xd9b46a), hexc(0xa8844a), 0.5+0.5*math.sin(co.length*90)))

selesai('SaungKolam', cam=(4.4, -5.6, 2.6), target=(0, 0, 1.5))
