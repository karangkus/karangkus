# Pondok dagang bambu (Warung Bu Siti / Toko Pancing versi kampung): lantai panggung rendah, tiang bambu beruas,
# dinding bilik, etalase depan dari bilah bambu, rak toples, renceng jajanan tergantung, atap limasan alang-alang.
# Depan = -Y (menghadap jalan). Ukuran mengikuti fungsi hut() lama di game: VARIAN=warung (4,2 x 3,0) atau toko (3,0 x 2,2).
# Jalankan: VARIAN=warung DUMP=data.json blender -b -P pondok.py -- out.glb pratinjau.png
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

VAR = os.environ.get('VARIAN', 'warung')
W, D, H = (4.2, 3.0, 2.3) if VAR == 'warung' else (3.0, 2.2, 2.0)
mulai(31 if VAR == 'warung' else 37)
FL = 0.42; PX, PY = W/2-0.1, D/2-0.1; EAVE = H+0.4; OV = 0.7
TOP = EAVE + (D/2+OV)*0.72

# umpak + tiang bambu
for sx in (-1, 1):
    for sy in (-1, 1):
        umpak(sx*PX, sy*PY, 0.16)
        cyl((sx*PX, sy*PY, 0.1), (sx*PX, sy*PY, EAVE+0.05), 0.085, 0.075, nodes=3)
cyl((0, PY, 0.1), (0, PY, EAVE+0.05), 0.075, nodes=5)
# lantai panggung papan
box((0, 0, FL-0.12), (W, D, 0.16), KAYU_TUA)
papan_lantai(0, 0, W, D, FL-0.02, n=int(W/0.25), col=PAPAN, axis='x')
# dinding bilik: belakang penuh, samping penuh sampai 30 cm dari depan
bil = lambda co: mix(BILIK, BILIK_GELAP, 0.42*anyaman(co, co.x+co.y, co.z, 9))
panel(-PX, PY+0.02, PX, PY+0.02, FL, EAVE-0.05, bil, nx=24, nz=10)
for sx in (-1, 1): panel(sx*(PX+0.02), -PY+0.3, sx*(PX+0.02), PY, FL, EAVE-0.05, bil, nx=16, nz=10)
# bingkai bambu dinding
for z in (FL+0.05, (FL+EAVE)/2, EAVE-0.08):
    cyl((-PX, PY+0.05, z), (PX, PY+0.05, z), 0.03, nodes=2)
# jendela kecil di dinding samping (lubang gelap + kusen)
for sx in (-1, 1):
    box((sx*(PX+0.03), 0.1, (FL+EAVE)/2+0.15), (0.02, 0.55, 0.42), hexc(0x2c2218))
    for dz in (-0.23, 0.23): cyl((sx*(PX+0.05), -0.2, (FL+EAVE)/2+0.15+dz), (sx*(PX+0.05), 0.4, (FL+EAVE)/2+0.15+dz), 0.025)
# etalase depan: bilah bambu tegak + papan atas
CZ = FL+0.85
for i in range(int((W-0.4)/0.09)):
    x = -W/2+0.25+i*0.09; cyl((x, -PY-0.12, FL), (x, -PY-0.12, CZ), 0.028, sides=5, caps=False)
box((0, -PY-0.12, CZ+0.04), (W-0.3, 0.55, 0.07), PAPAN)
box((0, -PY-0.12, CZ-0.35), (W-0.4, 0.4, 0.04), KAYU)
# toples kerupuk di atas etalase
for i, c in enumerate((0xe8b04a, 0xd9773a, 0xf2e1a0, 0xc94a3a, 0xe8b04a)[:(5 if VAR == 'warung' else 3)]):
    x = -W/2+0.6+i*0.5
    cyl((x, -PY-0.15, CZ+0.08), (x, -PY-0.15, CZ+0.36), 0.12, sides=10, col=hexc(c), col2=mix(hexc(c), (1, 1, 1, 1), 0.3))
    cyl((x, -PY-0.15, CZ+0.36), (x, -PY-0.15, CZ+0.42), 0.09, sides=10, col=hexc(0xc0392b) if i % 2 else hexc(0x2b7fbd))
# rak dinding belakang: 3 papan berisi botol/kaleng warna-warni
for k in range(3):
    z = FL+0.75+k*0.42; box((0, PY-0.14, z), (W-0.5, 0.26, 0.04), PAPAN)
    for i in range(int((W-0.7)/0.17)):
        x = -W/2+0.45+i*0.17; c = [0xd94b3d, 0x2b7fbd, 0x34a853, 0xf2c230, 0xe67e22, 0xf4f1e6][(i+k*2) % 6]
        cyl((x, PY-0.14, z+0.02), (x, PY-0.14, z+0.2+0.06*((i+k) % 2)), 0.05, sides=5, col=hexc(c), caps=False)
# renceng jajanan/kopi sachet tergantung di lis depan
for i in range(int((W-0.6)/0.22)):
    x = -W/2+0.4+i*0.22; c = [0xd94b3d, 0xf2c230, 0x2b7fbd, 0x34a853, 0xe67e22][i % 5]
    cyl((x, -PY-0.02, EAVE-0.05), (x, -PY-0.02, EAVE-0.55), 0.005, sides=3, col=TALI)
    for j in range(3): box((x, -PY-0.02, EAVE-0.15-j*0.11), (0.1, 0.01, 0.09), hexc(c), k=0.15)
# balok lis + atap limasan alang-alang + bubungan ijuk
for sy in (-1, 1): box((0, sy*PY, EAVE), (W+0.2, 0.1, 0.12), KAYU)
for sx in (-1, 1): box((sx*PX, 0, EAVE+0.02), (0.1, D, 0.1), KAYU)
ex, ey = W/2+OV*0.8, D/2+OV; rx = ex*0.55
atap_limas(0, 0, ex, ey, EAVE-0.1, TOP, rx=rx, ry=0.0, layers=4, kind='alang', seed=9 if VAR == 'warung' else 13, n=160, jag=0.07)
cyl((-rx-0.15, 0, TOP+0.08), (rx+0.15, 0, TOP+0.08), 0.12, sides=9, col=IJUK, col2=hexc(0x1e1a16))
for i in range(5): lashing((-rx+2*rx*(i+0.5)/5, 0, TOP+0.08), (1, 0, 0), 0.12)
# undakan
box((0, -PY-0.62, 0.12), (0.9, 0.35, 0.06), PAPAN); box((0, -PY-0.62, 0.05), (0.8, 0.28, 0.1), KAYU_TUA)
selesai('Pondok_'+VAR, cam=(W*1.1+2.5, -D*1.8-3, 2.6), target=(0, 0, 1.4))
