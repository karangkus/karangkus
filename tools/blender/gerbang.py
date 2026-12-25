# Gapura masuk desa: dua tugu bata merah di atas umpak batu, topi genteng kecil + kemuncak, lampu dinding,
# janur melengkung dan pot bunga di kaki. Papan "KOLAM PANCING SUKAMAJU" tetap mesh bertekstur di game
# (teksnya bisa diganti), dipasang di antara kedua tugu. Pusat di (0,0), tugu di x = +-2.9.
# Jalankan: DUMP=data.json blender -b -P gerbang.py -- out.glb pratinjau.png
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

mulai(61)
BATA = hexc(0xa84c30); BATA_TUA = hexc(0x7c3420); NAT = hexc(0xd9c9b0)
def bata(co):
    r = math.floor(co.z/0.09); u = (co.x if abs(co.x) % 2.9 > 0.2 else co.y) + (0.11 if r % 2 else 0)
    if (co.z % 0.09) < 0.012 or (u % 0.22) < 0.014: return NAT
    return mix(BATA, BATA_TUA, 0.35*(0.5+0.5*math.sin(r*12.9+math.floor(u/0.22)*7.3)))

for sx in (-1, 1):
    x = sx*2.9
    box((x, 0, 0.25), (0.8, 0.8, 0.5), BATU, fn=lambda co: mix(hexc(0x9a948a), hexc(0x6e6a62), 0.5+0.5*math.sin(co.x*13)*math.sin(co.y*11+co.z*9)))
    box((x, 0, 0.55), (0.7, 0.7, 0.1), hexc(0xd8cdb6))
    # tiang bata dengan relief (dibagi beberapa kotak agar pola bata terbentuk)
    kotak_pola((x, 0, 2.6), (0.48, 0.48, 4.0), 0.24, 0.085, acak_warna(BATA, BATA_TUA, 3+sx), NAT)
    for z in (1.6, 3.3): box((x, 0, z), (0.56, 0.56, 0.08), hexc(0xd8cdb6))
    box((x, 0, 4.66), (0.62, 0.62, 0.12), hexc(0xd8cdb6))
    atap_limas(x, 0, 0.5, 0.5, 4.72, 5.3, layers=1, kind='genteng', n=48)
    cone((x, 0, 5.28), 0.08, 0.0, 0.42, hexc(0xd8b24a)); ball((x, 0, 5.32), 0.09, hexc(0xd8b24a))
    # lampu dinding di kedua muka
    for sy in (-1, 1):
        box((x, sy*0.27, 2.45), (0.14, 0.06, 0.06), hexc(0x2c2c2c))
        box((x, sy*0.34, 2.38), (0.16, 0.16, 0.24), hexc(0xffe7a0)); box((x, sy*0.34, 2.53), (0.2, 0.2, 0.05), hexc(0x2c2c2c))
    # janur melengkung dari puncak tugu ke luar
    for sy in (-1, 1):
        bm = bmesh.new(); prev = None
        for i in range(13):
            t = i/12; px = x + sx*(0.05+0.9*t); pz = 4.6 + 1.0*math.sin(t*math.pi*0.85) - 1.9*t*t; py = sy*0.12
            a = bm.verts.new((px, py-0.05, pz)); b = bm.verts.new((px, py+0.05, pz))
            if prev: bm.faces.new((prev[0], prev[1], b, a))
            prev = (a, b)
        add(bm, lambda co: mix(hexc(0xe9d98a), hexc(0xc9b55a), 0.5+0.5*math.sin(co.z*20)))
        for j in range(4):   # rumbai janur
            t = 0.35+j*0.15; px = x + sx*(0.05+0.9*t); pz = 4.6 + 1.0*math.sin(t*math.pi*0.85) - 1.9*t*t
            box((px, sy*0.12, pz-0.18), (0.04, 0.04, 0.34), hexc(0xe9d98a), k=0.1)
    # pot bunga di kaki luar
    px = x + sx*0.75
    cone((px, 0, 0.0), 0.22, 0.17, 0.38, hexc(0xb5532f), col2=hexc(0x8e3f22))
    ball((px, 0, 0.62), 0.3, hexc(0x4c8e3a), (1, 1, 0.9), col2=hexc(0x2f6a28))
    for j, c in enumerate((0xe8503a, 0xffd34d, 0xf3a6c4)):
        ball((px+0.15*math.cos(j*2.1), 0.15*math.sin(j*2.1), 0.85), 0.06, hexc(c))

selesai('Gerbang', cam=(4.5, -9.0, 3.0), target=(0, 0, 2.6), ground=12)
