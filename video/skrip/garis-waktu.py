"""Menampilkan frame mulai dan selesai tiap potongan: python3 skrip/garis-waktu.py ep13"""
import json, sys
ep = sys.argv[1]
N = json.load(open(f"src/naskah-{ep}.json")); S = json.load(open(f"src/suara-{ep}.json")); t = 0
for a in N["adegan"]:
    m = t + a["jeda"]; t = m + (a.get("durasi") or S[a["id"]]["durasi"])
    print(a["id"][len(ep) - 1:], round(m * 30), round(t * 30), end=" | ")
print("total", round((t + N["akhir"]) * 30))
