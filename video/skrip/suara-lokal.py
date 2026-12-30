"""Membuat suara dialog tanpa kunci API dengan Supertonic 3 (lokal) -> rekaman/<id>.wav.

Pakai: python skrip/suara-lokal.py <naskah.json> <folder model Supertonic> [folder Whisper] [id ...]
Butuh: pip install sherpa-onnx numpy soundfile. Model diunduh dari rilis "tts-models" dan
"asr-models" sherpa-onnx. Dengan Whisper, tiap baris dibuat beberapa kali lalu dipilih yang
paling cocok dengan naskah. Lanjutkan dengan `npm run suara`.
"""

import glob
import json
import os
import re
import subprocess
import sys

import numpy as np
import sherpa_onnx as so
import soundfile as sf

AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
naskah = json.load(open(sys.argv[1], encoding="utf8"))
M = sys.argv[2].rstrip("/") + "/"
sisa = sys.argv[3:]
whisper = sisa.pop(0).rstrip("/") + "/" if sisa and os.path.isdir(sisa[0]) else None
AMBILAN = 5 if whisper else 1

tts = so.OfflineTts(
    so.OfflineTtsConfig(
        model=so.OfflineTtsModelConfig(
            supertonic=so.OfflineTtsSupertonicModelConfig(
                duration_predictor=M + "duration_predictor.int8.onnx",
                text_encoder=M + "text_encoder.int8.onnx",
                vector_estimator=M + "vector_estimator.int8.onnx",
                vocoder=M + "vocoder.int8.onnx",
                tts_json=M + "tts.json",
                unicode_indexer=M + "unicode_indexer.bin",
                voice_style=M + "voice.bin",
            ),
            num_threads=2,
        )
    )
)
asr = None
if whisper:
    cari = lambda p: glob.glob(whisper + p)[0]
    asr = so.OfflineRecognizer.from_whisper(
        encoder=cari("*encoder.int8.onnx"),
        decoder=cari("*decoder.int8.onnx"),
        tokens=cari("*tokens.txt"),
        language="id",
        num_threads=2,
    )

bersih = lambda t: re.sub(r"[^a-z ]", "", t.lower())


def jarak(a, b):
    d = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        lalu, d[0] = d[0], i
        for j, y in enumerate(b, 1):
            lalu, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, lalu + (x != y))
    return d[-1] / max(1, len(a))


for b in naskah["adegan"]:
    if not b.get("teks") or (sisa and b["id"] not in sisa):
        continue
    s = naskah["suara"][b["tokoh"]]["lokal"]
    calon = []
    for _ in range(AMBILAN):
        g = so.GenerationConfig()
        g.sid, g.num_steps = s["sid"], 16
        # nada diubah dengan memutar lebih cepat/lambat, jadi lajunya dikompensasi di sini
        g.speed = b.get("laju", 1) / s["nada"]
        g.extra["lang"] = "id"
        # "ucapan" = ejaan khusus supaya dibaca benar (mis. lélé); subtitel tetap memakai "teks"
        a = tts.generate(b.get("ucapan", b["teks"]), g)
        x, sr = np.array(a.samples, dtype="float32"), a.sample_rate
        dengar = ""
        if asr:
            st = asr.create_stream()
            st.accept_waveform(sr, np.concatenate([x, np.zeros(sr // 2, "float32")]))
            asr.decode_stream(st)
            dengar = st.result.text
        calon.append((jarak(bersih(b["teks"]), bersih(dengar)), len(calon), x, sr, dengar))
    skor, _, x, sr, dengar = min(calon, key=lambda c: c[:2])
    tujuan = os.path.join(AKAR, "rekaman", b["id"] + ".wav")
    sf.write(tujuan + ".tmp.wav", x, sr, subtype="PCM_16")
    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-i", tujuan + ".tmp.wav", "-af",
         f"asetrate={round(sr * s['nada'])},aresample=24000,highpass=f=70", "-ac", "1", tujuan],
        check=True,
    )
    os.remove(tujuan + ".tmp.wav")
    print(f"{b['id']:9} {len(x) / sr / s['nada']:.2f} dtk  beda {skor:.2f}  | {b['teks']}  ->  {dengar.strip()}", flush=True)
