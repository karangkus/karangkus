# Prototipe Kancil Sang Petualang Cilik (Dunia 1–3) – Rencana Kerja

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Prototipe web yang bisa dimainkan untuk Dunia 1–3 (30 level), ditambah halaman mockup yang memperlihatkan layar-layar utamanya.

**Architecture:** Satu file HTML tanpa aset luar di `kancil-petualang/index.html`. Mesinnya diturunkan dari `langkah-uli/index.html` (suara id-ID, batas waktu, sensor cahaya, gerbang orang tua). Data level, mode main, peta, adegan cerita, dan Buku Jelajah ditulis ulang. Mockup diambil dari prototipe itu sendiri lewat Playwright, lalu disusun di `kancil-petualang/mockup.html`.

**Tech Stack:** HTML/CSS/JS vanilla, SVG inline, Web Speech API, WebAudio, localStorage, Playwright (uji dan tangkapan layar).

**Spec:** `konsep/Kancil Sang Petualang Cilik Konsep v4.docx` (bagian 3 "Alur cerita" dan 4 "Rincian level", Dunia 1–3).

## Global Constraints

- Semua teks untuk anak dibacakan dalam Bahasa Indonesia. Anak tidak perlu membaca.
- Tombol sentuh minimal 80 px (66 px di layar landscape pendek).
- Batas main tetap berlaku:
  - kuota harian 30/45/60 menit (bawaan 45);
  - sesi 10/15/20 menit (bawaan 15);
  - jeda antarsesi = lama main, minimal 10 menit;
  - layar terkunci mulai 1 jam sebelum jam tidur sampai 06.00;
  - jeda mata 20 detik;
  - layar gelap bila cahaya di bawah 50 lux; peringatan redup pada 50–150 lux.
- Tidak ada koin, toko, streak, iklan, akun, atau pelacakan. Data hanya di perangkat (`localStorage` key `kancilPetualang.v1`).
- Kancil selalu menjadi tokoh yang digerakkan. Tidak ada tokoh jahat.
- Satu sesi berisi 3 level (Plan & Play).
- Dunia 1 memakai Tap & Go 3×3. Dunia 2 memakai susun kartu, maksimal 4, dengan pondok bernomor 1–9. Dunia 3 memakai multi-tujuan dengan nampan; suku kata TA-HU/MA-DU/LA-BU/SO-TO dan lampion 1-2-3 harus diambil berurutan.

## Review Focus

1. **Dunia 1:** anak mengetuk panah ke arah tepi atau batu berkali-kali. Yang diharapkan: Kancil tidak bergerak, ada umpan balik "aduh", dan setelah 2 kali menabrak muncul tangan petunjuk. Diuji di `uji-kancil.js`.
2. **Dunia 2:** Kancil berhenti di pondok yang salah. Kukang/Jalak menyebut nomor pondok tempat Kancil berhenti dan nomor yang dicari. Diuji.
3. **Dunia 3:** suku kata diambil tidak berurutan (HU sebelum TA). Hasilnya `order`, Kancil berhenti, dan ada suara "ambil ta dulu". Diuji lewat `simulate`.
4. **Selesai level 10/20/30:** adegan kepingan peta muncul sekali, pulau menyala di peta, dan teman masuk Buku Jelajah. Diuji.
5. **Sesi habis di tengah adegan cerita:** waktu adegan tetap dihitung dan anak tidak bisa melewati batas waktu lewat adegan. Diuji dengan `tick`.

---

### Task 1: Mesin + data Dunia 1–3

**Files:** Create `kancil-petualang/index.html`. Test: `kancil-petualang/uji-kancil.js`.

**Interfaces (Produces):** `window.__kancil` = {S, session, current, L, prog, running, onLux, levels, simulate(L,prog)→{steps,result:'win'|'bump'|'order'|'missing'|'miss'|'empty',...}, hintFor(L,prog,from?), endSession, tick(n), tapMove(d)}

- [ ] Level dibentuk dengan field `mode:'tap'|'cards'`, `pick:[{t|e,p}]`, `ordered`, `huts` (grid string 'P' = kantor pos, '#' = batu, 'X' = tujuan khusus, '~' = air), `target`.
- [ ] Simulasi memakai keadaan (x, y, bitmask barang). BFS petunjuk ikut keadaan yang sama.
- [ ] Cek solvabilitas: setiap level punya solusi dengan panjang ≤ `max` (mode kartu). Di mode tap, tujuan bisa dicapai.
- [ ] Commit.

### Task 2: Layar cerita, Peta Nusantara, Buku Jelajah, kemah

- [ ] Peta: SVG pulau-pulau dengan 10 titik dunia. Dunia 1–3 terbuka sesuai progres; Dunia 4–10 terkunci ("segera").
- [ ] Layar dunia: 10 batu loncatan. Tiga level berikutnya terpilih otomatis dan bisa diganti.
- [ ] Adegan: pembuka (Kakatua dan peta sobek), awal dunia, akhir dunia (kepingan, teman bergabung). Bisa dilewati setelah sekali ditonton, dan waktunya dihitung dalam sesi.
- [ ] Buku Jelajah: kartu teman dibacakan (asal, makanan, cara menjaga).
- [ ] Uji alur penuh dengan Playwright, lalu commit.

### Task 3: Mockup

- [ ] `mockup-shots.js` mengambil sekitar 12 layar dalam ukuran tablet landscape dan ponsel.
- [ ] `mockup.html` menampilkan galeri dalam bingkai perangkat beserta keterangan.
- [ ] Buat artefak prototipe dan mockup, lalu commit dan push.
