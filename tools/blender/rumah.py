# Rumah warga desa: badan bata berplester di atas pondasi batu kali, lis keramik bawah, jendela kayu berkisi + roster,
# pintu panel, teras berlantai tegel dengan dua tiang & emperan genteng, bale bambu, pot bunga, atap limasan genteng
# berbubungan, belakang: emperan seng, tong air, jemuran, tiang antena TV. Depan = -Y.
# Diekspor tiga grup: rumah (warna tetap), rumah_dinding & rumah_atap (warna netral, diwarnai per rumah di game).
# Jalankan: DUMPDIR=folder blender -b -P rumah.py -- out.glb pratinjau.png   (tanpa DUMPDIR, pratinjau berwarna)
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

mulai(41)
NETRAL = bool(os.environ.get('DUMPDIR'))
CAT = (0.93, 0.93, 0.93, 1) if NETRAL else hexc(0xe9dcc0)
GT0, GT1 = ((0.92, 0.92, 0.92, 1), (0.62, 0.62, 0.62, 1)) if NETRAL else (GENTENG, GENTENG_TUA)
BX, BY = 2.5, 2.0; Z0 = 0.35; ZW = 2.7; T = 0.15

# ---- dinding (diwarnai di game) ----
grup('dinding')
dfn = lambda co: mix(CAT, (CAT[0]*0.86, CAT[1]*0.86, CAT[2]*0.86, 1), ss(1.3, 0.4, co.z)*0.6 + 0.04*math.sin(co.x*7+co.y*5))
box((0, -BY+T/2, (Z0+ZW)/2), (2*BX, T, ZW-Z0), CAT, fn=dfn)
box((0, BY-T/2, (Z0+ZW)/2), (2*BX, T, ZW-Z0), CAT, fn=dfn)
for sx in (-1, 1): box((sx*(BX-T/2), 0, (Z0+ZW)/2), (T, 2*BY-0.02, ZW-Z0), CAT, fn=dfn)
# kolom teras plester
for x in (-2.4, 2.4):
    cyl((x, -3.5, 0.22), (x, -3.5, 2.22), 0.13, 0.11, sides=10, col=CAT, col2=CAT, k=0.0)

# ---- atap genteng (diwarnai di game) ----
grup('atap')
atap_limas(0, 0, BX+0.5, BY+0.5, ZW-0.05, 4.65, rx=1.25, ry=0.0, layers=1, kind='genteng', n=200, cols=(GT0, GT1))
def bidang_genteng(x0, x1, y0, z0, y1, z1, nx=30, ny=8):
    bm = bmesh.new(); vs = []
    for j in range(ny+1):
        t = j/ny; row = []
        for i in range(nx+1):
            x = x0+(x1-x0)*i/nx; row.append(bm.verts.new((x, y0+(y1-y0)*t, z0+(z1-z0)*t + 0.03*abs(math.sin(i*math.pi/2)))))
        vs.append(row)
    for j in range(ny):
        for i in range(nx): bm.faces.new((vs[j][i], vs[j][i+1], vs[j+1][i+1], vs[j+1][i]))
    add(bm, lambda co: mix(GT0, GT1, 0.3*(0.5+0.5*math.sin(co.x*math.pi*2/0.3*2)) + 0.25*ss(0.6, 1.0, (y0-co.y)/(y0-y1))))
bidang_genteng(-2.9, 2.9, -BY-0.1, 2.62, -3.9, 2.28)

# ---- bagian berwarna tetap ----
grup('')
box((0, -0.4, Z0/2), (2*BX+0.12, 2*BY+0.9, Z0), BATU, fn=lambda co: mix(hexc(0x9a948a), hexc(0x6e6a62), 0.5+0.5*math.sin(co.x*9)*math.sin(co.y*7+co.z*20)))
# lis keramik bawah dinding
for (c, u, W) in (((0, -BY-0.01, Z0+0.32), (1, 0, 0), 2*BX), ((0, BY+0.01, Z0+0.32), (-1, 0, 0), 2*BX),
                  ((-BX-0.01, 0, Z0+0.32), (0, -1, 0), 2*BY), ((BX+0.01, 0, Z0+0.32), (0, 1, 0), 2*BY)):
    muka_pola(c, u, (0, 0, 1), W, 0.64, 0.2, 0.2, acak_warna(hexc(0x9b6a48), hexc(0x7a4e34), int(W*10)), gap=0.015, bond=False)
# lisplang (papan tepi atap)
ex, ey = BX+0.5, BY+0.5
for sy in (-1, 1): box((0, sy*ey, ZW-0.1), (2*ex+0.05, 0.05, 0.16), hexc(0xf1ece0))
for sx in (-1, 1): box((sx*ex, 0, ZW-0.1), (0.05, 2*ey, 0.16), hexc(0xf1ece0))
# bubungan + ujung
box((0, 0, 4.7), (2.6, 0.22, 0.14), GENTENG_TUA if not NETRAL else hexc(0x7e3520))
for sx in (-1, 1): cone((sx*1.3, 0, 4.7), 0.1, 0.02, 0.3, hexc(0x7e3520))

def jendela(cx, cy, cz, w, h, normal):
    """Jendela kayu dua daun berkisi + roster di atasnya. normal = 'x' atau 'y' (arah keluar dinding)."""
    def B(dx, dz, sw, sh, col, dep=0.05, off=0.0):
        if normal == 'y': box((cx+dx, cy+off, cz+dz), (sw, dep, sh), col)
        else: box((cx+off, cy+dx, cz+dz), (dep, sw, sh), col)
    s = -1 if (normal == 'y' and cy < 0) or (normal == 'x' and cx < 0) else 1
    B(0, 0, w, h, hexc(0x2f3d44), 0.03, s*0.005)                      # kaca gelap
    B(0, 0, w*0.92, h*0.9, hexc(0x7fa6b5), 0.03, s*0.012)
    for dx in (-w/2, 0, w/2): B(dx, 0, 0.07, h+0.07, KAYU_TUA, 0.06, s*0.02)
    for dz in (-h/2, h/2, h*0.18): B(0, dz, w+0.07, 0.07, KAYU_TUA, 0.06, s*0.02)
    B(0, -h/2-0.06, w+0.2, 0.05, hexc(0xf1ece0), 0.12, s*0.04)          # ambang
    # roster
    for i in range(4): B(-w*0.375+i*w*0.25, h/2+0.2, w*0.2, 0.14, hexc(0x5b5048), 0.03, s*0.006)

for x in (-1.5, 1.5): jendela(x, -BY, 1.55, 0.9, 1.0, 'y')
for x in (-1.4, 1.4): jendela(x, BY, 1.55, 0.8, 0.9, 'y')
for sx in (-1, 1): jendela(sx*BX, 0.2, 1.55, 0.9, 1.0, 'x')
# pintu depan & belakang
for (y, s, col) in ((-BY, -1, hexc(0x6b4423)), (BY, 1, hexc(0x5b3a1e))):
    box((0, y+s*0.01, Z0+0.95), (0.95, 0.04, 1.9), col)
    for dz in (0.5, 1.35): box((0, y+s*0.035, Z0+dz), (0.7, 0.02, 0.55), mix(col, (0, 0, 0, 1), 0.25))
    box((0, y+s*0.03, Z0+1.95), (1.1, 0.06, 0.08), KAYU_TUA)
    box((0.3, y+s*0.05, Z0+0.95), (0.08, 0.03, 0.03), hexc(0xd8b24a))
# teras: lantai tegel + undakan
kotak_pola((0, -2.85, 0.11), (5.4, 1.7, 0.22), 0.34, 0.34, lambda r, i: hexc(0xd8cdb6) if (r+i) % 2 else hexc(0xa8987a), hexc(0x8a8070), sides=(1, 0, 1, 1, 1, 0), bond=False, gap=0.02)
box((0, -3.85, 0.05), (1.4, 0.4, 0.1), hexc(0xb4a68a))
for x in (-2.4, 2.4):
    box((x, -3.5, 0.26), (0.34, 0.34, 0.1), hexc(0xd8cdb6)); box((x, -3.5, 2.22), (0.3, 0.3, 0.06), hexc(0xf1ece0))
box((0, -3.5, 2.28), (5.2, 0.12, 0.1), hexc(0xf1ece0))
for sx in (-1, 1):
    for sy in (-1, 1): box((sx*(BX+0.02), sy*(BY+0.02), (Z0+ZW)/2), (0.2, 0.2, ZW-Z0), hexc(0xf1ece0))   # pilaster sudut     # balok emperan
# bale bambu di teras
box((1.25, -2.4, 0.62), (1.4, 0.55, 0.05), BAMBU)
for lx in (-0.62, 0.62):
    for ly in (-0.22, 0.22): cyl((1.25+lx, -2.4+ly, 0.22), (1.25+lx, -2.4+ly, 0.6), 0.03, nodes=1)
cyl((0.55, -2.15, 0.95), (1.95, -2.15, 0.95), 0.03, nodes=2)
for lx in (0.55, 1.95): cyl((lx, -2.15, 0.6), (lx, -2.15, 0.95), 0.025)
# pot bunga
for px in (-1.7, 1.7):
    cone((px, -3.35, 0.22), 0.18, 0.14, 0.32, hexc(0xb5532f), col2=hexc(0x8e3f22))
    ball((px, -3.35, 0.78), 0.3, hexc(0x4c8e3a), (1, 1, 0.9), col2=hexc(0x2f6a28))
    for j, c in enumerate((0xf3a6c4, 0xffd34d, 0xe8503a, 0xf3a6c4)):
        ball((px+0.16*math.cos(j*1.7), -3.35+0.16*math.sin(j*1.7), 0.98+0.05*(j % 2)), 0.06, hexc(c))
# meteran listrik di dinding depan
box((-0.8, -BY-0.06, 1.75), (0.22, 0.08, 0.3), hexc(0xe8e6e0)); box((-0.8, -BY-0.1, 1.8), (0.12, 0.02, 0.1), hexc(0x2f3d44))
# belakang: emperan seng, tiang, tong air, jemuran, antena
bm = bmesh.new(); vs = []
for j in range(5):
    row = []
    for i in range(25):
        x = -1.25+2.5*i/24; y = BY+1.3*j/4; row.append(bm.verts.new((x, y, 2.3-0.28*j/4 + 0.025*math.sin(i*math.pi/2))))
    vs.append(row)
for j in range(4):
    for i in range(24): bm.faces.new((vs[j][i], vs[j][i+1], vs[j+1][i+1], vs[j+1][i]))
add(bm, lambda co: mix(SENG, hexc(0x6f777b), 0.4*(0.5+0.5*math.sin(co.x*40))))
for x in (-1.05, 1.05): cyl((x, BY+1.15, 0), (x, BY+1.15, 2.05), 0.06, col=KAYU)
cyl((1.9, BY+0.5, 0), (1.9, BY+0.5, 0.75), 0.32, 0.36, sides=12, col=hexc(0x3f6fa0)); cyl((1.9, BY+0.5, 0.75), (1.9, BY+0.5, 0.79), 0.37, sides=12, col=hexc(0x2f5580))
for x in (-2.3, -0.1): cyl((x, BY+1.4, 0), (x, BY+1.4, 1.95), 0.04, nodes=3)
cyl((-2.3, BY+1.4, 1.9), (-0.1, BY+1.4, 1.9), 0.008, sides=4, col=hexc(0xdddddd))
for j, c in enumerate((0xe8503a, 0xf2c230, 0x3a8fd8)):
    box((-1.9+j*0.65, BY+1.4, 1.62), (0.42, 0.02, 0.52), hexc(c), fn=lambda co, c=c: mix(hexc(c), (1, 1, 1, 1), 0.15*(co.z % 0.1 > 0.05)))
cyl((-2.2, BY-0.3, 2.6), (-2.2, BY-0.3, 6.0), 0.035, nodes=5)
for k in range(5): cyl((-2.2-0.45+k*0.02, BY-0.3, 5.3+k*0.15), (-2.2+0.45-k*0.02, BY-0.3, 5.3+k*0.15), 0.01, sides=4, col=hexc(0xa0a4a8))
cyl((-2.2, BY-0.3-0.6, 5.6), (-2.2, BY-0.3+0.6, 5.6), 0.012, sides=4, col=hexc(0xa0a4a8))

selesai('Rumah', cam=(7.5, -9.5, 4.2), target=(0, 0, 1.8))
