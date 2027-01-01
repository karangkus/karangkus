# Mencari kedip di video jadi: python3 skrip/cek-kedip.py out/<nama>.mp4 ...   (butuh numpy dan ffmpeg)
# Angka = jumlah frame yang berbeda dari kedua tetangganya. Belasan ke bawah biasanya guncangan kamera yang disengaja;
# ratusan di satu bagian layar berarti ada dua permukaan yang berebut tampil.
import os
import subprocess
import sys

import numpy as np
# Kedip = frame yang berbeda dari kedua tetangganya, padahal kedua tetangga itu mirip (atau sebaliknya dua keadaan bergantian)
def cek(f):
    w,h=90,160
    b=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-vf',f'scale={w}:{h}','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE).stdout
    x=np.frombuffer(b,np.uint8).reshape(-1,h,w,3).astype(np.float32)
    o=[]
    for a,z in((0,.4),(.4,.8),(.8,1)):
        s=x[:,int(h*a):int(h*z)]
        d1=np.abs(s[1:-1]-s[:-2]).mean((1,2,3));d2=np.abs(s[2:]-s[1:-1]).mean((1,2,3));d=np.abs(s[2:]-s[:-2]).mean((1,2,3))
        t=np.where((np.minimum(d1,d2)>1.2)&(d<.5*np.minimum(d1,d2)))[0]+1
        o.append((len(t),[int(i) for i in t[:6]]))
    return f"{os.path.basename(f):34s} {len(x):5d} atas {o[0]} tengah {o[1]} bawah {o[2]}"
from concurrent.futures import ThreadPoolExecutor
for r in ThreadPoolExecutor(4).map(cek,sys.argv[1:]): print(r)
