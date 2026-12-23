"""Membuat ulang suara/*.mp3 dari naskah.js.
Pakai: python buat-suara.py <berkas id_ID-news_tts-medium.onnx> [kunci ...]
Butuh: pip install piper-tts==1.9.2, serta node dan ffmpeg."""
import json, re, subprocess, sys, pathlib
from piper_tts import PiperVoice, SynthesisConfig
akar = pathlib.Path(__file__).resolve().parent.parent
pilih = sys.argv[2:]
naskah = json.loads(subprocess.check_output(["node", "-p", "JSON.stringify(require(process.argv[1]))", str(akar / "naskah.js")]))
suara = PiperVoice.load(sys.argv[1])
gaya = SynthesisConfig(length_scale=1.15, noise_scale=0.5, noise_w_scale=0.6)
(akar / "suara").mkdir(exist_ok=True)
for k, t in naskah.items():
    if pilih and k not in pilih: continue
    potong = list(suara.synthesize(re.sub(r"\bSD\b", "es de", t), syn_config=gaya))
    hz = potong[0].sample_rate
    jeda = b"\0\0" * int(hz * 0.3)
    pcm = jeda.join(p.audio_int16_bytes for p in potong)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(hz), "-ac", "1", "-i", "-",
        "-af", "loudnorm=I=-17:TP=-2,adelay=80,apad=pad_dur=0.12", "-ar", "24000", "-b:a", "48k", str(akar / "suara" / f"{k}.mp3")], input=pcm, check=True)
