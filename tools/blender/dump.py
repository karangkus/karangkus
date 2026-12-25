# Ekspor ringkas untuk game: posisi int16 (per sumbu, dengan pusat & skala), warna sRGB uint8, indeks uint16.
# Sumbu Blender (x, y, z) -> three.js (x, z, -y), sama seperti ekspor glTF Y-up.
import bmesh, base64, json, struct
def lin2srgb(c): return 12.92*c if c <= 0.0031308 else 1.055*(c**(1/2.4)) - 0.055
def dump(ob, path):
    bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.triangulate(bm, faces=bm.faces[:])
    bm.verts.ensure_lookup_table()
    col = ob.data.color_attributes['Col']
    P = [(v.co.x, v.co.z, -v.co.y) for v in bm.verts]
    lo = [min(p[k] for p in P) for k in range(3)]; hi = [max(p[k] for p in P) for k in range(3)]
    c = [(lo[k]+hi[k])/2 for k in range(3)]; s = [max((hi[k]-lo[k])/2, 1e-6) for k in range(3)]
    pos = b''.join(struct.pack('<3h', *[round((p[k]-c[k])/s[k]*32767) for k in range(3)]) for p in P)
    cols = b''.join(bytes(max(0, min(255, round(lin2srgb(max(0.0, ch))*255))) for ch in col.data[v.index].color[:3]) for v in bm.verts)
    idx = b''.join(struct.pack('<3H', *[v.index for v in f.verts]) for f in bm.faces)
    assert len(P) < 65536
    out = {'c': [round(x, 5) for x in c], 's': [round(x, 5) for x in s], 'p': base64.b64encode(pos).decode(),
           'k': base64.b64encode(cols).decode(), 'i': base64.b64encode(idx).decode(), 'nv': len(P), 'nt': len(bm.faces)}
    json.dump(out, open(path, 'w')); bm.free()
    print('DUMP', path, 'verts', len(P), 'tris', out['nt'], 'bytes', sum(len(out[x]) for x in 'pki'))
