"""Membuat ulang suara/*.mp3 dari naskah.js.
Pakai: python buat-suara.py <berkas id_ID-news_tts-medium.onnx> [kunci ...]
Butuh: pip install piper-tts==1.9.2, serta node dan ffmpeg."""
import json, re, subprocess, sys, pathlib
from piper_tts import PiperVoice, SynthesisConfig
# Nama huruf ditulis sesuai bunyinya; "é" mencegah bunyi pepet.
HURUF = dict(zip("ABCDEFGHIJKLMNOPQRSTUVWXYZ", "a bé cé dé é éf gé ha i jé ka él ém én o pé ki ér és té u fé wé éks yé zét".split()))
# Kata yang salah dibaca oleh pengubah fonem bawaan.
FONEM = {"é": "[[ˈe]]", "és": "[[ˈɛs]]", "enam": "[[ənˈam]]", "empat": "[[əmpˈat]]", "jeruk": "[[dʒərˈuk]]", "gelas": "[[ɡəlˈas]]"}
akar = pathlib.Path(__file__).resolve().parent.parent
pilih = sys.argv[2:]
naskah = json.loads(subprocess.check_output(["node", "-p", "JSON.stringify(require(process.argv[1]))", str(akar / "naskah.js")]))
suara = PiperVoice.load(sys.argv[1])
gaya = SynthesisConfig(length_scale=1.15, noise_scale=0.5, noise_w_scale=0.6)
def lafal(t):
    t = re.sub(r"\bSD\b", "es de", t)
    t = re.sub(r"\b([A-Z])\b", lambda m: HURUF[m[1]], t)
    return re.sub(r"\w+", lambda m: FONEM.get(m[0].lower(), m[0]), t)
(akar / "suara").mkdir(exist_ok=True)
for k, t in naskah.items():
    if pilih and k not in pilih: continue
    potong = list(suara.synthesize(lafal(t), syn_config=gaya))
    hz = potong[0].sample_rate
    jeda = b"\0\0" * int(hz * 0.3)
    pcm = jeda.join(p.audio_int16_bytes for p in potong)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(hz), "-ac", "1", "-i", "-",
        "-af", "loudnorm=I=-17:TP=-2,adelay=80,apad=pad_dur=0.12", "-ar", "24000", "-b:a", "48k", str(akar / "suara" / f"{k}.mp3")], input=pcm, check=True)
