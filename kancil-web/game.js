// Kancil Sang Petualang Cilik — Interactive Web Prototype Engine (v4)

const DIR_META = {
  U: { dx: 0, dy: -1, sprite: 'btn_up', label: 'Atas' },
  D: { dx: 0, dy: 1, sprite: 'btn_down', label: 'Bawah' },
  L: { dx: -1, dy: 0, sprite: 'btn_left', label: 'Kiri' },
  R: { dx: 1, dy: 0, sprite: 'btn_right', label: 'Kanan' },
  J: { dx: 0, dy: 0, sprite: 'btn_jump', label: 'Lompat' },
  S: { dx: 0, dy: 0, sprite: 'btn_jurus', label: 'Jurus' }
};

const COUNT_WORDS = ['', 'Satu!', 'Dua!', 'Tiga!', 'Empat!', 'Lima!', 'Enam!', 'Tujuh!', 'Delapan!', 'Sembilan!', 'Sepuluh!'];
const SAVE_KEY = 'kancil_petualang_v4_web';

let saveState = {
  done: {},
  mapPieces: [],
  stickers: [],
  seenWorlds: [],
  seenStory: false,
  words: [],
  debugSolved: 0,
  totalSteps: 0,
  lastLevel: 1,
  sessionLimit: 3,
  bedtimeHour: 20, // jam tidur anak; layar terkunci mulai 1 jam sebelumnya sampai 06.00
  dailyMin: 45,    // kuota harian (WHO/AAP/IDAI: <=1 jam/hari untuk 2-5 tahun)
  sessionMin: 15,  // satu sesi (China CDC: <=15 menit sekali pakai)
  advanced: false, // Tahap Lanjut (Dunia 10) dibuka orang tua
  health: { date: '', playedSec: 0, sessionSec: 0, cooldownUntil: 0, eyeDone: false, timeUpAt: 0 },
  obs: {} // { [levelId]: { runs, fails, hints } }
};

const STICKER_POOL = [
  { id: 'kancil', name: 'Kancil' }, { id: 'kukang', name: 'Kukang' }, { id: 'jalak', name: 'Jalak Bali' },
  { id: 'bekantan', name: 'Bekantan' }, { id: 'orangutan', name: 'Orangutan' }, { id: 'anoa', name: 'Anoa' },
  { id: 'komodo', name: 'Komodo' }, { id: 'tarsius', name: 'Tarsius' }, { id: 'gajah', name: 'Gajah' },
  { id: 'harimau', name: 'Harimau' }, { id: 'penyu', name: 'Penyu' }, { id: 'kakatua', name: 'Kakatua' },
  { id: 'pondok_bali', name: 'Pondok Bali' }, { id: 'perahu_pasar', name: 'Perahu Pasar' },
  { id: 'rumah_pohon', name: 'Rumah Pohon' }, { id: 'tongkonan', name: 'Tongkonan' },
  { id: 'rumah_gadang', name: 'Rumah Gadang' }, { id: 'gerbang_festival', name: 'Gerbang Festival' },
  { id: 'fruit_mix', name: 'Buah Tropis' }, { id: 'kerang', name: 'Kerang Hias' },
  { id: 'topi_purun', name: 'Topi Purun' }, { id: 'lampion_123', name: 'Lampion' },
  { id: 'tas_kancil', name: 'Tas Kancil' }, { id: 'trophy', name: 'Piala Nusantara' }
];

try {
  const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
  if (raw) saveState = Object.assign(saveState, raw);
} catch (e) { }

let currentLevelId = saveState.lastLevel || 1;
let playerPos = [0, 0];
let facingLeft = false;
let visitedCells = [];
let collectedIdx = [];
let queue = []; // array of { d: 'R', m: 1 }
let running = false;
let won = false;
let failCount = 0;
let activeStepIdx = -1;
let selectedSlotIdx = -1;
let lightCheckedToday = false;
let currentCountAudio = null;
let sessionLevels = 0;
let sessionTimerHandle = null;
let levelModalWorld = 1;

function spriteUrl(name) {
  return `assets/sprites/${name}.png`;
}

function persist() {
  saveState.lastLevel = currentLevelId;
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(saveState)); } catch (e) { }
}

// ==================== COZY KIDS AUDIO ENGINE (KALIMBA / MARIMBA + PENTATONIC BGM) ====================
let audioCtx = null;
let bgmGain = null;
let bgmEnabled = saveState.bgmEnabled !== false;
let bgmTimer = null;
let bgmStep = 0;

function ensureAudio() {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      bgmGain = audioCtx.createGain();
      bgmGain.gain.value = bgmEnabled ? 0.22 : 0;
      bgmGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    if (bgmEnabled && !bgmTimer) startBgmLoop();
    return audioCtx;
  } catch (e) {
    return null;
  }
}

// Warm wooden marimba / kalimba note (soft attack, zero harsh harmonics!)
function playMarimba(freq, dur = 0.28, vol = 0.12, dest = null, delay = 0) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const target = dest || ctx.destination;

  // Fundamental sine + gentle 2nd harmonic (warm wood tone)
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const g = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(freq, now);
  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(freq * 2, now);

  const g2 = ctx.createGain();
  g2.gain.setValueAtTime(0.18, now);
  g2.gain.exponentialRampToValueAtTime(0.001, now + dur * 0.45);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1600, now);

  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(vol, now + 0.016); // soft mallet attack
  g.gain.exponentialRampToValueAtTime(0.0008, now + dur);

  osc1.connect(filter);
  osc2.connect(g2);
  g2.connect(filter);
  filter.connect(g);
  g.connect(target);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + dur + 0.02);
  osc2.stop(now + dur + 0.02);
}

// Soft pitch-glide bubble / hop / gentle oops sound (never scary!)
function playGlide(startFreq, endFreq, dur = 0.16, vol = 0.10) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(startFreq, now);
  osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);

  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(vol, now + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0008, now + dur);

  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + dur + 0.02);
}

// Semantic cute kids SFX
function sfxCardTap() { playMarimba(587.33, 0.18, 0.11); } // D5 warm wood tap
function sfxDiceTap() { playMarimba(659.25, 0.18, 0.11); playMarimba(880, 0.22, 0.08, null, 0.06); }
function sfxRemove() { playGlide(480, 340, 0.13, 0.08); } // gentle bubble pop
function sfxHop(step) {
  const scale = [392, 440, 493.88, 523.25, 587.33, 659.25];
  const base = scale[(Math.max(1, step) - 1) % scale.length];
  playGlide(base * 0.85, base * 1.12, 0.14, 0.09);
}
function sfxCollect() {
  playMarimba(659.25, 0.22, 0.12, null, 0);
  playMarimba(987.77, 0.32, 0.11, null, 0.08);
}
function sfxOops() {
  // Cute cartoon wooden bonk (friendly & funny, NOT a buzzer!)
  playGlide(330, 215, 0.18, 0.10);
  playMarimba(261.63, 0.20, 0.06, null, 0.08);
}
function playWinFanfare() {
  // Joyful pentatonic kalimba celebration
  const notes = [523.25, 587.33, 659.25, 783.99, 1046.5];
  notes.forEach((f, i) => playMarimba(f, 0.42, 0.12, null, i * 0.09));
}

// Backwards-compatible helper mapped to warm sounds
function playTone(freq = 520, dur = 0.14, type = 'sine') {
  if (type === 'sawtooth' || freq < 260) {
    sfxOops();
  } else {
    playMarimba(freq, Math.max(0.18, dur), 0.10);
  }
}

// Cozy Nusantara Pentatonic BGM (C-D-E-G-A gentle kalimba lullaby)
const BGM_MELODY = [
  523.25, 0, 587.33, 659.25, 0, 783.99, 659.25, 0,
  587.33, 0, 523.25, 440.00, 0, 523.25, 0, 0,
  659.25, 0, 783.99, 880.00, 0, 783.99, 659.25, 0,
  587.33, 659.25, 523.25, 0, 392.00, 0, 0, 0
];
const BGM_BASS = [
  261.63, 0, 0, 0, 196.00, 0, 0, 0,
  220.00, 0, 0, 0, 196.00, 0, 0, 0,
  261.63, 0, 0, 0, 220.00, 0, 0, 0,
  196.00, 0, 0, 0, 261.63, 0, 0, 0
];

function startBgmLoop() {
  if (bgmTimer) return;
  bgmTimer = setInterval(() => {
    if (!bgmEnabled || !audioCtx || audioCtx.state !== 'running') return;
    const m = BGM_MELODY[bgmStep % BGM_MELODY.length];
    const b = BGM_BASS[bgmStep % BGM_BASS.length];
    if (m > 0) playMarimba(m, 0.55, 0.16, bgmGain);
    if (b > 0) playMarimba(b, 0.85, 0.10, bgmGain);
    bgmStep++;
  }, 390);
}

function updateBgmButton() {
  const btn = document.getElementById('btn-bgm');
  if (btn) {
    btn.textContent = bgmEnabled ? '🎵' : '🔇';
    btn.style.opacity = bgmEnabled ? '1' : '0.6';
  }
}

function toggleBgm() {
  bgmEnabled = !bgmEnabled;
  saveState.bgmEnabled = bgmEnabled;
  persist();
  const ctx = ensureAudio();
  if (ctx && bgmGain) {
    bgmGain.gain.setTargetAtTime(bgmEnabled ? 0.22 : 0, ctx.currentTime, 0.08);
  }
  updateBgmButton();
  if (bgmEnabled) sfxCardTap();
}

// Start cozy BGM gently on first interaction
window.addEventListener('pointerdown', () => {
  if (bgmEnabled) ensureAudio();
}, { once: true });

function pickFriendlyIndonesianVoice() {
  const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
  const idVoices = voices.filter(v => (v.lang || '').toLowerCase().startsWith('id'));
  return (
    idVoices.find(v => /damayanti|google|natural|female/i.test(v.name)) ||
    idVoices[0] ||
    null
  );
}

let currentNarrationAudio = null;

function stopNarration() {
  if (currentNarrationAudio) {
    try {
      currentNarrationAudio.pause();
      currentNarrationAudio.currentTime = 0;
    } catch (e) { }
    currentNarrationAudio = null;
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (e) { }
  }
  if (audioCtx && bgmGain && bgmEnabled) {
    bgmGain.gain.setTargetAtTime(0.22, audioCtx.currentTime, 0.2);
  }
}

function playNarrationFile(filename, fallbackText = '') {
  stopNarration();
  const audio = new Audio(`assets/audio/${filename}`);
  audio.volume = 0.95;
  currentNarrationAudio = audio;

  if (audioCtx && bgmGain && bgmEnabled) {
    bgmGain.gain.setTargetAtTime(0.06, audioCtx.currentTime, 0.08);
  }
  const restoreBgm = () => {
    if (currentNarrationAudio === audio) currentNarrationAudio = null;
    if (audioCtx && bgmGain && bgmEnabled) {
      bgmGain.gain.setTargetAtTime(0.22, audioCtx.currentTime, 0.25);
    }
  };
  audio.onended = restoreBgm;
  audio.onerror = () => {
    restoreBgm();
    if (fallbackText) speakTextFallback(fallbackText);
  };
  audio.play().catch(() => {
    restoreBgm();
  });
}

function speakTextFallback(txt) {
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(txt);
    const v = pickFriendlyIndonesianVoice();
    if (v) u.voice = v;
    u.lang = 'id-ID';
    u.rate = 0.90;
    u.pitch = 1.14;
    u.volume = 0.88;
    window.speechSynthesis.speak(u);
  } catch (e) { }
}

function speakText(txt) {
  speakTextFallback(txt);
}

function playCountAudio(n) {
  if (n >= 1 && n <= 10) {
    if (currentCountAudio) {
      try { currentCountAudio.pause(); currentCountAudio.currentTime = 0; } catch (e) { }
    }
    const a = new Audio(`assets/audio/count-${n}.mp3`);
    a.volume = 0.95;
    currentCountAudio = a;
    a.play().catch(() => { });
  }
}

function recordObs(lvlId, field) {
  if (!saveState.obs) saveState.obs = {};
  if (!saveState.obs[lvlId]) saveState.obs[lvlId] = { runs: 0, fails: 0, hints: 0 };
  saveState.obs[lvlId][field] = (saveState.obs[lvlId][field] || 0) + 1;
}

function spawnSparkles(gridX, gridY, size) {
  const layer = document.getElementById('fx-layer');
  if (!layer) return;
  const cx = ((gridX + 0.5) / size) * 100;
  const cy = ((gridY + 0.5) / size) * 100;
  const icons = ['✨', '⭐', '🌟', '💫', '✨', '⭐'];
  icons.forEach((ic, i) => {
    const el = document.createElement('div');
    el.className = 'sparkle-dot';
    el.textContent = ic;
    const angle = (Math.PI * 2 * i) / icons.length + Math.random() * 0.4;
    const dist = 34 + Math.random() * 26;
    el.style.left = `${cx}%`;
    el.style.top = `${cy}%`;
    el.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
    el.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
    layer.appendChild(el);
    setTimeout(() => el.remove(), 700);
  });
}

function launchConfetti() {
  const layer = document.getElementById('confetti-layer');
  if (!layer) return;
  const colors = ['#ff5252', '#ffca28', '#4cd964', '#42a5f5', '#ab47bc', '#ff8a3d'];
  for (let i = 0; i < 42; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.left = `${Math.random() * 100}%`;
    p.style.background = colors[i % colors.length];
    p.style.setProperty('--dur', `${1.6 + Math.random() * 1.4}s`);
    p.style.animationDelay = `${Math.random() * 0.35}s`;
    layer.appendChild(p);
    setTimeout(() => p.remove(), 3200);
  }
}

function positionKancil(anim = '') {
  const lvl = getLevel(currentLevelId);
  const actor = document.getElementById('kancil-actor');
  if (!actor) return;
  const cellPct = 100 / lvl.size;
  actor.style.width = `${cellPct}%`;
  actor.style.height = `${cellPct}%`;
  actor.style.left = `${playerPos[0] * cellPct}%`;
  actor.style.top = `${playerPos[1] * cellPct}%`;
  actor.classList.toggle('face-left', facingLeft);
  actor.classList.remove('hop', 'bump', 'dance');
  if (anim) {
    void actor.offsetWidth; // reflow to restart animation
    actor.classList.add(anim);
  }
}

function speakMission() {
  const lvl = getLevel(currentLevelId);
  playNarrationFile(`lvl-${lvl.id}.mp3`, lvl.text);
}

// ==================== SESSION & EYE HEALTH TIMER ====================
// ==================== KESEHATAN: SESI, KUOTA, JEDA MATA, ISTIRAHAT ====================
function todayStr() { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }
function health() {
  if (!saveState.health) saveState.health = {};
  const h = saveState.health;
  for (const [k, v] of Object.entries({ date: '', playedSec: 0, sessionSec: 0, cooldownUntil: 0, eyeDone: false, timeUpAt: 0 })) if (h[k] === undefined) h[k] = v;
  if (h.date !== todayStr()) { h.date = todayStr(); h.playedSec = 0; h.sessionSec = 0; h.eyeDone = false; h.timeUpAt = 0; }
  return h;
}
function sessionLimitSec() { return (saveState.sessionMin || 15) * 60; }
function restMinutesFor(sec) { return Math.max(10, Math.ceil(sec / 60)); } // jeda = lama main, minimal 10 menit (semangat aturan 30-10)
function fmtClock(ms) { const d = new Date(ms); return `${String(d.getHours()).padStart(2, '0')}.${String(d.getMinutes()).padStart(2, '0')}`; }

// alasan layar terkunci: jam tidur, kuota habis, atau masih istirahat
function lockReason() {
  const h = health();
  if (isBedtimeNow()) return { why: 'bed' };
  if (h.playedSec >= (saveState.dailyMin || 45) * 60) return { why: 'daily' };
  if (Date.now() < h.cooldownUntil) return { why: 'cool', until: h.cooldownUntil };
  return null;
}
const BLOCKING_MODALS = ['rest-modal', 'bedtime-modal', 'parent-gate-modal', 'parent-modal', 'eye-modal'];
function isCounting() {
  if (document.hidden) return false;
  return !BLOCKING_MODALS.some(id => { const el = document.getElementById(id); return el && el.classList.contains('active'); });
}
function startSessionTimer() {
  if (sessionTimerHandle) return;
  sessionTimerHandle = setInterval(() => {
    if (!isCounting()) return;
    const h = health();
    h.playedSec++; h.sessionSec++;
    if (h.sessionSec % 5 === 0) persist();
    updateEyeBadge();
    const lim = sessionLimitSec();
    // jeda mata 20 detik di tengah sesi
    if (!h.eyeDone && h.sessionSec >= Math.floor(lim / 2) && !running) { h.eyeDone = true; persist(); openEyeBreak(); return; }
    // waktu habis: biarkan level ini selesai, paling lama 3 menit tambahan
    if (h.sessionSec >= lim && !h.timeUpAt) { h.timeUpAt = h.sessionSec; showHintBanner('☀️ Matahari hampir terbenam. Selesaikan level ini, lalu kita berkemah ya!'); }
    if (h.playedSec >= (saveState.dailyMin || 45) * 60 && !running) { startRest(); return; }
    if (h.timeUpAt && !running && h.sessionSec - h.timeUpAt >= 180) startRest();
  }, 1000);
}
function sessionTimeUp() { return Boolean(health().timeUpAt); }

function updateEyeBadge() {
  const left = Math.max(0, sessionLimitSec() - health().sessionSec);
  const el = document.getElementById('eye-timer-label');
  if (el) el.textContent = `${Math.ceil(left / 60)}m`;
}

let eyeHandle = null;
function openEyeBreak() {
  const modal = document.getElementById('eye-modal');
  const dots = document.getElementById('eye-dots');
  let n = 20;
  dots.innerHTML = '<i></i>'.repeat(20);
  modal.classList.add('active');
  speakText('Waktunya istirahat mata! Lihat benda jauh di luar jendela, ya. Kita hitung sampai dua puluh.');
  clearInterval(eyeHandle);
  eyeHandle = setInterval(() => {
    if (document.hidden) return;
    const done = 20 - (--n);
    if (dots.children[done - 1]) dots.children[done - 1].classList.add('on');
    if (n <= 0) { clearInterval(eyeHandle); modal.classList.remove('active'); speakText('Sip! Ayo lanjut.'); }
  }, 1000);
}

// ==================== NAVIGATION ====================
function getLevel(id) {
  return LEVELS.find(l => l.id === id) || LEVELS[0];
}

// Dunia terbuka setelah kepingan peta dunia sebelumnya didapat; Dunia 10 (Tahap Lanjut) butuh izin orang tua.
function isWorldOpen(wid) {
  const ids = Object.keys(WORLDS).map(Number).sort((a, b) => a - b);
  const i = ids.indexOf(wid);
  if (i <= 0) return true;
  const prev = ids[i - 1];
  const prevBoss = LEVELS.filter(l => l.w === prev).pop();
  const prevDone = saveState.mapPieces.includes(prev) || (prevBoss && saveState.done[prevBoss.id]);
  if (wid >= 8 && !saveState.advanced) return false;
  return Boolean(prevDone);
}
function isLevelOpen(lvl) {
  if (!lvl || !isWorldOpen(lvl.w)) return false;
  if (saveState.done[lvl.id]) return true;
  const idx = LEVELS.indexOf(lvl);
  const prev = LEVELS[idx - 1];
  return !prev || prev.w !== lvl.w || Boolean(saveState.done[prev.id]);
}
function resumeLevelId() {
  const last = getLevel(saveState.lastLevel);
  return last && !saveState.done[last.id] && isLevelOpen(last) ? last.id : firstOpenUndone().id;
}
function firstOpenUndone() {
  return LEVELS.find(l => !saveState.done[l.id] && isLevelOpen(l)) || LEVELS.find(l => isLevelOpen(l));
}

function renderStartScreen() {
  const friendsEl = document.getElementById('hero-friends-strip');
  friendsEl.innerHTML = Object.values(WORLDS).map(w => {
    const unlocked = saveState.mapPieces.includes(w.id) || w.id === 1;
    return `<div class="hero-friend-chip ${unlocked ? '' : 'locked'}" title="${w.friend} (${w.name})">
      <img src="${spriteUrl(w.friendSprite)}" alt="${w.friend}" />
    </div>`;
  }).join('');

  const gridEl = document.getElementById('world-grid');
  gridEl.innerHTML = Object.values(WORLDS).map(w => {
    const firstInWorld = LEVELS.find(l => l.w === w.id);
    const undone = LEVELS.find(l => l.w === w.id && !saveState.done[l.id] && isLevelOpen(l));
    const startId = undone ? undone.id : (firstInWorld ? firstInWorld.id : 1);
    const doneInWorld = LEVELS.filter(l => l.w === w.id && saveState.done[l.id]).length;
    const open = isWorldOpen(w.id);
    return `
      <button class="world-card ${open ? '' : 'world-locked'}" ${open ? `onclick="startGame(${startId})"` : `onclick="lockedWorldTap(${w.id})"`}>
        <img class="world-card-img" src="${spriteUrl(w.friendSprite)}" alt="${w.friend}" />
        <div>
          <div class="world-card-title">D${w.id} · ${w.name}</div>
          <div class="world-card-sub">${w.friend} · ${w.modeLabel}</div>
          <span class="world-card-prog">${open ? `${doneInWorld}/10 selesai ${saveState.mapPieces.includes(w.id) ? '· 🗺️' : ''}` : (w.id >= 8 ? '🔒 Tahap Lanjut' : '🔒 Terkunci')}</span>
        </div>
      </button>`;
  }).join('');

  const doneTotal = Object.keys(saveState.done).length;
  const playBtn = document.getElementById('btn-start-play');
  if (playBtn) {
    const next = resumeLevelId();
    playBtn.textContent = doneTotal > 0 ? `▶️ LANJUT LEVEL ${next}` : '▶️ MULAI PETUALANGAN';
  }
}

function lockedWorldTap(wid) {
  sfxOops();
  speakText(wid >= 8 && !saveState.advanced ? 'Petualangan ini untuk kakak. Tanya Ayah atau Bunda, ya.' : 'Kumpulkan kepingan peta dunia sebelumnya dulu, ya!');
}

function goHome() {
  running = false;
  document.getElementById('game-screen').classList.remove('active');
  document.getElementById('start-screen').classList.add('active');
  document.body.className = 'world-1';
  renderStartScreen();
}

function handleStartPlay() {
  if (showLockIfAny()) return;
  if (!saveState.seenStory && Object.keys(saveState.done).length === 0) {
    openStoryModal(true);
  } else {
    startGame(resumeLevelId());
  }
}

function startGame(lvlId) {
  // Cek kunci kesehatan dulu (jam tidur, kuota harian, masih istirahat)
  if (showLockIfAny()) return;
  if (lvlId && !isLevelOpen(getLevel(lvlId))) {
    sfxOops();
    showHintBanner('Selesaikan level sebelumnya dulu, ya!');
    return;
  }
  currentLevelId = lvlId || 1;
  persist();
  document.getElementById('start-screen').classList.remove('active');
  document.getElementById('game-screen').classList.add('active');
  startSessionTimer();
  const lvl = getLevel(currentLevelId);
  const showedIntro = maybeShowWorldIntro(lvl.w);
  loadLevel(!showedIntro);
  maybePromptLightCheck();
}

function isBedtimeNow() {
  const bh = Number(saveState.bedtimeHour || 0);
  if (!bh) return false;
  if (saveState.bedOverride === todayStr()) return false;
  const now = new Date(), mins = now.getHours() * 60 + now.getMinutes();
  return mins >= bh * 60 - 60 || now.getHours() < 6;
}

function maybePromptLightCheck() {
  if (lightCheckedToday) return;
  const h = new Date().getHours();
  if (h >= 17 || h < 6) {
    openLightCheckModal();
  }
}

let luxReadings = [];
function startLightSensor() {
  if (!('AmbientLightSensor' in window)) return;
  try {
    const sensor = new AmbientLightSensor({ frequency: 1 });
    sensor.addEventListener('reading', () => {
      luxReadings.push(sensor.illuminance); if (luxReadings.length > 5) luxReadings.shift();
      const avg = luxReadings.reduce((a, b) => a + b, 0) / luxReadings.length;
      if (luxReadings.length >= 5 && avg < 50) { lightCheckedToday = false; openLightCheckModal(); }
    });
    sensor.start();
  } catch (e) { }
}

function openLightCheckModal() {
  document.getElementById('light-check-modal').classList.add('active');
}

function confirmLightBright() {
  lightCheckedToday = true;
  closeModal('light-check-modal');
  sfxCardTap();
}

// ==================== STORY INTRO & WORLD INTRO ====================
const STORY_SLIDES = [
  {
    title: 'Peta Nusantara Ajaib Sobek!',
    imgs: ['peta_utuh', 'kancil'],
    text: 'Suatu pagi, angin kencang meniup Peta Nusantara Ajaib milik Kancil hingga sobek menjadi 7 kepingan yang terbang ke seluruh Indonesia!'
  },
  {
    title: 'Kabar dari Burung Kakatua!',
    imgs: ['kakatua', 'peta_1', 'peta_2'],
    text: 'Burung Kakatua datang membawa kabar: "Ayo Kancil, kumpulkan kepingan petanya dan ajak teman-teman hewan Nusantara menuju Festival!"'
  },
  {
    title: 'Ayo Bertualang Bersama Kancil!',
    imgs: ['kancil', 'kukang', 'jalak'],
    text: 'Bantu Kancil menyusun langkah, membilang, mengenal huruf, dan mengumpulkan semua stiker & kepingan peta!'
  }
];
let storySlideIdx = 0;
let storyAutoStart = false;

function openStoryModal(autoStartAfter = false) {
  storyAutoStart = autoStartAfter;
  storySlideIdx = 0;
  renderStorySlide();
  document.getElementById('story-modal').classList.add('active');
  playNarrationFile('story-intro.mp3');
}

function renderStorySlide() {
  const s = STORY_SLIDES[storySlideIdx];
  document.getElementById('story-title').textContent = s.title;
  document.getElementById('story-text').textContent = s.text;
  document.getElementById('story-stage').innerHTML = s.imgs.map(im => `<img src="${spriteUrl(im)}" alt="" />`).join('');
  document.getElementById('story-dots').innerHTML = STORY_SLIDES.map((_, i) => `<div class="story-dot ${i === storySlideIdx ? 'active' : ''}"></div>`).join('');
  document.getElementById('story-next-btn').textContent = storySlideIdx === STORY_SLIDES.length - 1 ? '▶️ Ayo Mulai!' : 'Lanjut ➡️';
}

function nextStorySlide() {
  sfxCardTap();
  if (storySlideIdx < STORY_SLIDES.length - 1) {
    storySlideIdx++;
    renderStorySlide();
  } else {
    skipStory();
  }
}

function skipStory() {
  stopNarration();
  saveState.seenStory = true;
  persist();
  closeModal('story-modal');
  if (storyAutoStart) {
    storyAutoStart = false;
    startGame(currentLevelId);
  }
}

function maybeShowWorldIntro(worldId) {
  if (saveState.seenWorlds.includes(worldId)) return false;
  saveState.seenWorlds.push(worldId);
  persist();
  const w = WORLDS[worldId];
  document.getElementById('wi-art').src = spriteUrl(w.friendSprite);
  document.getElementById('wi-title').textContent = `Dunia ${w.id}: ${w.name}!`;
  document.getElementById('wi-text').textContent = `Halo Kancil! Aku ${w.friend} dari ${w.region}. ${w.fact}`;
  document.getElementById('world-intro-modal').classList.add('active');
  playNarrationFile(`fact-${w.id}.mp3`);
  return true;
}

// ==================== LEVEL ENGINE ====================
function loadLevel(autoSpeak = true) {
  const lvl = getLevel(currentLevelId);
  const world = WORLDS[lvl.w];
  document.body.className = `world-${lvl.w}`;

  playerPos = [...lvl.start];
  facingLeft = false;
  visitedCells = [`${lvl.start[0]},${lvl.start[1]}`];
  collectedIdx = [];
  running = false;
  won = false;
  failCount = 0;
  activeStepIdx = -1;
  selectedSlotIdx = -1;

  if (lvl.mode === 'debug' && lvl.preset) {
    queue = lvl.preset.map(step => ({ d: step.d, m: step.m || 1 }));
  } else {
    queue = [];
  }

  // Update HUD & Ribbon
  document.getElementById('hud-level-txt').textContent = `LEVEL ${lvl.id}`;
  document.getElementById('world-ribbon-txt').textContent = `${world.name.toUpperCase()} — ${world.region.toUpperCase()}`;
  document.getElementById('hud-stars').textContent = `${Object.keys(saveState.done).length} / ${LEVELS.length}`;
  document.getElementById('hud-maps').textContent = `${saveState.mapPieces.length} / 7`;
  document.getElementById('companion-avatar').src = spriteUrl(world.friendSprite);
  document.getElementById('companion-name').textContent = `${world.friend} · ${world.modeLabel}`;
  document.getElementById('speech-world').textContent = `Dunia ${lvl.w} · Level ${lvl.id}`;
  document.getElementById('speech-text').textContent = lvl.text;
  hideHintBanner();

  // Show/hide controls based on mode
  const isTap = lvl.mode === 'tap';
  const showDice = lvl.mode === 'dice' || Boolean(lvl.allowDice);
  const showJump = Boolean(lvl.allowJump);
  const showJurus = Boolean(lvl.jurus && lvl.jurus.length);
  document.getElementById('ribbon-box').style.display = isTap ? 'none' : 'flex';
  document.getElementById('btn-undo').style.display = isTap ? 'none' : 'inline-flex';
  document.getElementById('btn-jalan').style.display = isTap ? 'none' : 'inline-flex';
  document.getElementById('dice-group').classList.toggle('show', showDice);
  const spGroup = document.getElementById('special-group');
  if (spGroup) {
    spGroup.classList.toggle('show', showJump || showJurus);
    document.getElementById('cmd-J').style.display = showJump ? 'inline-flex' : 'none';
    const sBtn = document.getElementById('cmd-S');
    sBtn.style.display = showJurus ? 'inline-flex' : 'none';
    if (showJurus) sBtn.title = `Jurus ⭐ (${lvl.jurusLabel || lvl.jurus.join(', ')})`;
  }
  document.getElementById('hud-maps').textContent = `${saveState.mapPieces.length} / ${Object.keys(WORLDS).length}`;

  document.getElementById('companion-avatar').classList.remove('cheer');
  renderBoard();
  positionKancil();
  renderTray();
  renderRibbon();
  updateHintVisuals();
  if (autoSpeak) {
    setTimeout(() => {
      if (!document.querySelector('.modal-bg.active')) speakMission();
    }, 260);
  }
}

function showHintBanner(msg) {
  const el = document.getElementById('speech-hint');
  el.textContent = msg;
  el.classList.add('show');
}
function hideHintBanner() {
  const el = document.getElementById('speech-hint');
  el.textContent = '';
  el.classList.remove('show');
}

function updateHintVisuals() {
  const lvl = getLevel(currentLevelId);
  ['U', 'D', 'L', 'R'].forEach(d => {
    const btn = document.getElementById(`cmd-${d}`);
    btn.classList.remove('hint-glow');
    const oldHand = btn.querySelector('.hint-hand');
    if (oldHand) oldHand.remove();
  });
  [2, 3, 4, 5].forEach(n => {
    const db = document.getElementById(`dice-${n}`);
    if (db) {
      db.classList.remove('hint-glow');
      const oldHand = db.querySelector('.hint-hand');
      if (oldHand) oldHand.remove();
    }
  });

  // 2-step visual guide for Dice intro (Dunia 6 L51-L52):
  if (lvl.hintDice && queue.length > 0 && queue[queue.length - 1].m === 1) {
    const db = document.getElementById(`dice-${lvl.hintDice}`);
    if (db) {
      db.classList.add('hint-glow');
      const hand = document.createElement('img');
      hand.src = spriteUrl('btn_tap');
      hand.className = 'hint-hand';
      db.appendChild(hand);
      return;
    }
  }

  // Auto-guide on Level 1, 2, 51, 52 or after 2 fails (anti-stress rule!)
  const suggestedDir = (lvl.hintDir && (lvl.mode === 'tap' || queue.length === 0))
    ? lvl.hintDir
    : (failCount >= 2 ? computeNextBestDir(lvl) : null);

  if (suggestedDir) {
    if (failCount >= 2) recordObs(lvl.id, 'hints');
    const btn = document.getElementById(`cmd-${suggestedDir}`);
    if (btn) {
      btn.classList.add('hint-glow');
      const hand = document.createElement('img');
      hand.src = spriteUrl('btn_tap');
      hand.className = 'hint-hand';
      btn.appendChild(hand);
    }
  }
}

function computeNextBestDir(lvl) {
  // Simple BFS from current playerPos (or start in card mode) to first uncollected item or goal
  const start = lvl.mode === 'tap' ? playerPos : lvl.start;
  const targetItem = lvl.items.find((_, i) => !collectedIdx.includes(i));
  const target = targetItem ? [targetItem.x, targetItem.y] : lvl.goal;
  const q = [[start[0], start[1], null]];
  const seen = new Set([`${start[0]},${start[1]}`]);
  while (q.length) {
    const [x, y, firstDir] = q.shift();
    if (x === target[0] && y === target[1]) return firstDir;
    for (const d of ['R', 'D', 'L', 'U']) {
      const nx = x + DIR_META[d].dx;
      const ny = y + DIR_META[d].dy;
      const key = `${nx},${ny}`;
      if (nx < 0 || nx >= lvl.size || ny < 0 || ny >= lvl.size) continue;
      if (seen.has(key)) continue;
      if (lvl.rocks.some(r => r[0] === nx && r[1] === ny)) continue;
      seen.add(key);
      q.push([nx, ny, firstDir || d]);
    }
  }
  return null;
}

function renderTray() {
  const lvl = getLevel(currentLevelId);
  const tray = document.getElementById('tray-bar');
  if (!lvl.items || lvl.items.length === 0) {
    tray.innerHTML = '';
    return;
  }
  tray.innerHTML = lvl.items.map((it, idx) => {
    const got = collectedIdx.includes(idx);
    const inner = it.syl
      ? `<span>${it.syl}</span>`
      : `<img src="${spriteUrl(it.sprite)}" alt="" /><span>${it.label || ''}</span>`;
    return `<div class="tray-chip ${got ? 'done' : 'pending'}">${got ? '✅' : ''}${inner}</div>`;
  }).join('');
}

function renderBoard(anim = '') {
  const lvl = getLevel(currentLevelId);
  const board = document.getElementById('board-grid');
  board.style.gridTemplateColumns = `repeat(${lvl.size}, minmax(0, 1fr))`;
  board.style.gridTemplateRows = `repeat(${lvl.size}, minmax(0, 1fr))`;

  let html = '';
  for (let y = 0; y < lvl.size; y++) {
    for (let x = 0; x < lvl.size; x++) {
      const isGoal = lvl.goal[0] === x && lvl.goal[1] === y;
      const rock = lvl.rocks.find(r => r[0] === x && r[1] === y);
      const isBridge = lvl.bridges && lvl.bridges.some(b => b[0] === x && b[1] === y);
      const itemIdx = lvl.items.findIndex((it, idx) => it.x === x && it.y === y && !collectedIdx.includes(idx));
      const isPlayer = playerPos[0] === x && playerPos[1] === y;
      const wasVisited = visitedCells.includes(`${x},${y}`) && !isPlayer;

      let cls = 'tile';
      if (isGoal) cls += ' goal';
      if (rock) cls += (rock[2] === 'river' ? ' river' : ' obstacle');
      if (isBridge) cls += ' bridge';
      if (wasVisited) cls += ' visited';

      let inner = '';
      if (rock && rock[2] !== 'river') {
        const rockSprite = rock[2] === 'puddle' ? 'genangan_air' : (rock[2] === 'coral' ? 'karang_laut' : 'batang_kayu');
        inner += `<img class="tile-sprite" src="${spriteUrl(rockSprite)}" alt="Rintangan" />`;
      } else if (isBridge) {
        const bSprite = lvl.crocBridge ? 'buaya_ramah' : 'jembatan_bambu';
        inner += `<img class="tile-sprite" src="${spriteUrl(bSprite)}" alt="Jembatan" />`;
      }
      if (wasVisited) {
        const stepIdx = visitedCells.indexOf(`${x},${y}`);
        if (stepIdx > 0) inner += `<span class="step-num">${stepIdx}</span>`;
      }

      if (isGoal) {
        inner += `<img class="tile-sprite" src="${spriteUrl(lvl.goalSprite)}" alt="Tujuan" />`;
        if (lvl.goalNum) inner += `<span class="tile-badge">${lvl.goalNum}</span>`;
      } else if (itemIdx >= 0) {
        const it = lvl.items[itemIdx];
        if (it.syl) {
          inner += `<div class="wood-tile-token">${it.syl}</div>`;
        } else {
          inner += `<img class="tile-sprite" src="${spriteUrl(it.sprite)}" alt="${it.label || ''}" />`;
          if (it.key) inner += `<span class="key-badge">🔑 ${it.key}</span>`;
        }
      }

      html += `<div class="${cls}">${inner}</div>`;
    }
  }
  board.innerHTML = html;
  positionKancil(anim);
}

function renderRibbon() {
  const lvl = getLevel(currentLevelId);
  if (lvl.mode === 'tap') return;
  const max = lvl.maxQ || 4;
  const box = document.getElementById('ribbon-box');
  let html = '';
  for (let i = 0; i < max; i++) {
    const item = queue[i];
    const isActive = i === activeStepIdx;
    const isSelected = i === selectedSlotIdx;
    const isBugHint = (lvl.mode === 'debug' && failCount >= 2 && lvl.bugIdx === i);
    const cls = `r-slot ${item ? 'filled' : ''} ${isActive ? 'active-step' : ''} ${isSelected ? 'selected-edit' : ''} ${isBugHint ? 'bug-highlight' : ''}`;
    if (item) {
      html += `<div class="${cls}" onclick="selectOrEditSlot(${i})" title="Ketuk untuk ubah kartu di tempat">
        <img src="${spriteUrl(DIR_META[item.d].sprite)}" alt="${item.d}" />
        ${item.m > 1 ? `<span class="mult-tag">×${item.m}</span>` : ''}
        ${isSelected ? `<span class="r-slot-del" onclick="event.stopPropagation(); removeAt(${i})" title="Hapus kartu ini">×</span>` : ''}
      </div>`;
    } else {
      html += `<div class="${cls}" onclick="selectedSlotIdx=-1; renderRibbon()"></div>`;
    }
  }
  box.innerHTML = html;
}

function selectOrEditSlot(idx) {
  if (running || won) return;
  if (selectedSlotIdx === idx) {
    selectedSlotIdx = -1;
    hideHintBanner();
  } else {
    selectedSlotIdx = idx;
    sfxCardTap();
    showHintBanner(`Kartu ke-${idx + 1} dipilih! Ketuk panah baru untuk mengganti di tempat, atau ketuk × merah untuk menghapus.`);
  }
  renderRibbon();
}

// ==================== INPUT HANDLERS ====================
function handleDir(d) {
  if (running || won) return;
  const lvl = getLevel(currentLevelId);
  if (lvl.mode === 'tap') {
    stepOnce(d, 1);
  } else {
    if (selectedSlotIdx >= 0 && selectedSlotIdx < queue.length) {
      // In-place replace!
      queue[selectedSlotIdx].d = d;
      selectedSlotIdx = -1;
      sfxCardTap();
      hideHintBanner();
      renderRibbon();
      updateHintVisuals();
      return;
    }
    const max = lvl.maxQ || 4;
    if (queue.length < max) {
      queue.push({ d, m: 1 });
      sfxCardTap();
      renderRibbon();
      updateHintVisuals();
    } else {
      sfxOops();
      showHintBanner('Pita sudah penuh! Ketuk kartu di pita untuk mengganti/menghapus, atau tekan JALAN!');
    }
  }
}

function handleDice(mult) {
  if (running || won) return;
  if (queue.length === 0) {
    sfxOops();
    showHintBanner('Pilih kartu arah (⬆️ ⬇️ ⬅️ ➡️) dulu, lalu ketuk dadu ×' + mult + '!');
    return;
  }
  const targetIdx = (selectedSlotIdx >= 0 && selectedSlotIdx < queue.length) ? selectedSlotIdx : (queue.length - 1);
  queue[targetIdx].m = mult;
  selectedSlotIdx = -1;
  sfxDiceTap();
  hideHintBanner();
  renderRibbon();
  updateHintVisuals();
}

function removeAt(idx) {
  if (running || won) return;
  if (idx < queue.length) {
    queue.splice(idx, 1);
    selectedSlotIdx = -1;
    sfxRemove();
    hideHintBanner();
    renderRibbon();
    updateHintVisuals();
  }
}

function undoLast() {
  if (running || won) return;
  if (queue.length > 0) {
    queue.pop();
    sfxRemove();
    renderRibbon();
  }
}

function stepOnce(d, stepNumber, deferWinCheck = false) {
  const lvl = getLevel(currentLevelId);
  const meta = DIR_META[d];
  if (d === 'L') facingLeft = true;
  if (d === 'R') facingLeft = false;

  const nx = playerPos[0] + meta.dx;
  const ny = playerPos[1] + meta.dy;
  const blocked =
    nx < 0 || nx >= lvl.size || ny < 0 || ny >= lvl.size ||
    lvl.rocks.some(r => r[0] === nx && r[1] === ny);

  if (blocked) {
    sfxOops();
    failCount++;
    recordObs(lvl.id, 'fails');
    positionKancil('bump');
    showHintBanner('Ups, ada rintangan! Coba arah lain ya, Kancil pasti bisa!');
    updateHintVisuals();
    renderRibbon();
    return false;
  }

  playerPos = [nx, ny];
  visitedCells.push(`${nx},${ny}`);
  saveState.totalSteps++;
  sfxHop(stepNumber);

  // Auto-collect item on tile
  lvl.items.forEach((it, idx) => {
    if (it.x === nx && it.y === ny && !collectedIdx.includes(idx)) {
      collectedIdx.push(idx);
      sfxCollect();
      spawnSparkles(nx, ny, lvl.size);
      if (it.syl) speakText(it.syl);
    }
  });

  if ((lvl.w === 1 || lvl.crocBridge) && stepNumber <= 10) {
    showHintBanner(`${lvl.crocBridge ? '🐊' : '👣'} ${COUNT_WORDS[stepNumber] || stepNumber}`);
    playCountAudio(stepNumber);
  }

  renderBoard('hop');
  renderTray();
  if (!deferWinCheck) checkWin();
  return true;
}

function handleSpecial(code) {
  handleDir(code);
}

function jumpOnce(lastDir, stepNumber) {
  const lvl = getLevel(currentLevelId);
  const meta = DIR_META[lastDir] || DIR_META.R;
  const nx = playerPos[0] + meta.dx * 2;
  const ny = playerPos[1] + meta.dy * 2;
  const blocked =
    nx < 0 || nx >= lvl.size || ny < 0 || ny >= lvl.size ||
    lvl.rocks.some(r => r[0] === nx && r[1] === ny);
  if (blocked) {
    sfxOops();
    failCount++;
    recordObs(lvl.id, 'fails');
    positionKancil('bump');
    showHintBanner('Ups, tempat mendarat Lompat terhalang! Cek arah sebelum Lompat ya!');
    return false;
  }
  playerPos = [nx, ny];
  visitedCells.push(`${nx},${ny}`);
  saveState.totalSteps += 2;
  sfxDiceTap();
  lvl.items.forEach((it, idx) => {
    if (it.x === nx && it.y === ny && !collectedIdx.includes(idx)) {
      collectedIdx.push(idx);
      sfxCollect();
      spawnSparkles(nx, ny, lvl.size);
    }
  });
  renderBoard('hop');
  renderTray();
  return true;
}

async function runProgram() {
  if (running || won) return;
  if (queue.length === 0) {
    showHintBanner('Taruh kartu panah di pita kayu dulu, lalu tekan JALAN!');
    playTone(230, 0.1, 'sine');
    return;
  }

  running = true;
  selectedSlotIdx = -1;
  hideHintBanner();
  const lvl = getLevel(currentLevelId);
  recordObs(lvl.id, 'runs');
  playerPos = [...lvl.start];
  facingLeft = false;
  visitedCells = [`${lvl.start[0]},${lvl.start[1]}`];
  collectedIdx = [];
  renderBoard();
  renderTray();

  let totalStepCounter = 0;
  let lastDir = 'R';
  for (let i = 0; i < queue.length; i++) {
    activeStepIdx = i;
    renderRibbon();
    const cmd = queue[i];
    for (let rep = 0; rep < (cmd.m || 1); rep++) {
      if (cmd.d === 'S' && lvl.jurus) {
        for (const jd of lvl.jurus) {
          await new Promise(r => setTimeout(r, 340));
          totalStepCounter++;
          lastDir = jd;
          const ok = stepOnce(jd, totalStepCounter, true);
          if (!ok) {
            running = false; activeStepIdx = -1; renderRibbon(); return;
          }
        }
      } else if (cmd.d === 'J') {
        await new Promise(r => setTimeout(r, 380));
        totalStepCounter++;
        const ok = jumpOnce(lastDir, totalStepCounter);
        if (!ok) {
          running = false; activeStepIdx = -1; renderRibbon(); return;
        }
      } else {
        await new Promise(r => setTimeout(r, 360));
        totalStepCounter++;
        lastDir = cmd.d;
        const ok = stepOnce(cmd.d, totalStepCounter, true);
        if (!ok) {
          running = false; activeStepIdx = -1; renderRibbon(); return;
        }
      }
    }
  }

  running = false;
  activeStepIdx = -1;
  renderRibbon();
  checkWin();
  if (!won) {
    failCount++;
    playTone(240, 0.14, 'sine');
    showHintBanner(
      lvl.mode === 'debug'
        ? 'Belum tepat nih! Ketuk kartu yang salah di pita kayu lalu perbaiki ya!'
        : 'Belum sampai tujuan. Yuk tambah atau ubah kartumu!'
    );
    updateHintVisuals();
    renderRibbon();
  }
}

function checkWin() {
  const lvl = getLevel(currentLevelId);
  if (playerPos[0] !== lvl.goal[0] || playerPos[1] !== lvl.goal[1]) return;
  if (lvl.items && collectedIdx.length < lvl.items.length) {
    showHintBanner('Jangan lupa ambil semua barang / kunci di jalan dulu ya!');
    return;
  }

  // Validate syllable order (e.g. TA -> HU, not HU -> TA!)
  const sylItems = (lvl.items || []).filter(it => it.syl);
  if (sylItems.length >= 2) {
    const inOrder = collectedIdx.every((val, i) => val === i);
    if (!inOrder) {
      sfxOops();
      failCount++;
      recordObs(lvl.id, 'fails');
      const expected = sylItems.map(s => s.syl).join(' lalu ');
      showHintBanner(`Ups, suku katanya kebalik! Ambil ${expected} supaya jadi kata ${lvl.word} ya!`);
      return;
    }
  }

  won = true;
  saveState.done[lvl.id] = true;
  if (lvl.mapPiece && !saveState.mapPieces.includes(lvl.mapPiece)) {
    saveState.mapPieces.push(lvl.mapPiece);
  }
  if (lvl.word && !saveState.words.includes(lvl.word)) {
    saveState.words.push(lvl.word);
  }
  if (lvl.mode === 'debug') saveState.debugSolved++;
  sessionLevels++;

  // Award a collectible sticker!
  const earnedSticker = unlockNextSticker();
  persist();

  document.getElementById('hud-stars').textContent = `${Object.keys(saveState.done).length} / ${LEVELS.length}`;
  document.getElementById('hud-maps').textContent = `${saveState.mapPieces.length} / 7`;
  positionKancil('dance');
  spawnSparkles(lvl.goal[0], lvl.goal[1], lvl.size);
  document.getElementById('companion-avatar').classList.add('cheer');
  launchConfetti();

  const stPill = document.getElementById('win-sticker-pill');
  if (earnedSticker && stPill) {
    stPill.style.display = 'inline-flex';
    document.getElementById('win-sticker-img').src = spriteUrl(earnedSticker.id);
    document.getElementById('win-sticker-txt').textContent = `🎁 Stiker Baru: ${earnedSticker.name}!`;
  } else if (stPill) {
    stPill.style.display = 'none';
  }

  setTimeout(() => {
    playWinFanfare();
    const world = WORLDS[lvl.w];
    const art = document.getElementById('win-art');
    const title = document.getElementById('win-title');
    const msg = document.getElementById('win-msg');

    if (lvl.id === 100) {
      art.src = spriteUrl('trophy');
      title.textContent = '🎉 Petualang Cilik Nusantara!';
      msg.textContent = 'Festival Nusantara di Raja Ampat dimulai! Kepingan Peta 10 menyala dan seluruh Nusantara merayakan petualangan Kancil!';
      playNarrationFile('win-finale.mp3', 'Luar biasa! Festival Nusantara di Raja Ampat dimulai!');
    } else if (lvl.id === 70) {
      art.src = spriteUrl('sertifikat');
      title.textContent = 'Selamat! Petualang Cilik Junior!';
      msg.textContent = 'Semua 7 Kepingan Peta Tahap Inti menyala! Kancil dan 7 teman Nusantara siap berpesta kecil di Tangkoko!';
      playNarrationFile('win-cert.mp3', 'Hebat sekali! Kamu mendapat Sertifikat Petualang Cilik Junior!');
    } else if (lvl.mapPiece) {
      art.src = spriteUrl(world.mapSprite);
      title.textContent = `Kepingan Peta ${lvl.mapPiece} Terbuka!`;
      msg.textContent = `${world.friend} bergabung ke rombongan Kancil! ${world.fact}`;
      playNarrationFile(`map-${lvl.mapPiece}.mp3`, `Hore! Kepingan Peta ${lvl.mapPiece} ditemukan! ${world.friend} ikut bergabung!`);
    } else if (lvl.word) {
      art.src = spriteUrl(world.friendSprite);
      title.textContent = `Kata ${lvl.word}!`;
      msg.textContent = `Hebat! Kancil berhasil menyusun ${lvl.word} di ${world.name}!`;
      playNarrationFile('win-general.mp3', `Hebat! ${lvl.word}!`);
    } else {
      art.src = spriteUrl('kancil');
      title.textContent = 'Hebat, Kancil!';
      msg.textContent = `Level ${lvl.id} di ${world.name} berhasil diselesaikan!`;
      playNarrationFile('win-general.mp3', 'Hebat sekali, Kancil!');
    }

    document.getElementById('win-modal').classList.add('active');
  }, 240);
}

function nextLevel() {
  closeModal('win-modal');
  const idx = LEVELS.findIndex(l => l.id === currentLevelId);
  const prevWorld = getLevel(currentLevelId).w;
  if (sessionLevels >= (saveState.sessionLimit || 3) || sessionTimeUp()) {
    if (sessionTimeUp()) { startRest(); return; }
    openMiniGame(true); // mini-game singkat sebelum berkemah
    return;
  }
  if (idx >= 0 && idx < LEVELS.length - 1 && isLevelOpen(LEVELS[idx + 1])) {
    currentLevelId = LEVELS[idx + 1].id;
    persist();
    loadLevel();
    const nextW = getLevel(currentLevelId).w;
    if (nextW !== prevWorld) maybeShowWorldIntro(nextW);
  } else {
    goHome();
  }
}

// ==================== BUKU STIKER & PETA MENYALA ====================
function unlockNextSticker() {
  if (!Array.isArray(saveState.stickers)) saveState.stickers = [];
  const next = STICKER_POOL.find(s => !saveState.stickers.includes(s.id));
  if (next) {
    saveState.stickers.push(next.id);
    return next;
  }
  return null;
}

function openJournalModal(tab = 'map') {
  const grid = document.getElementById('map-pieces-grid');
  grid.innerHTML = Object.values(WORLDS).map(w => {
    const got = saveState.mapPieces.includes(w.id);
    return `<div class="map-piece-card ${got ? 'glow-unlocked' : 'locked'}" onclick="playNarrationFile('fact-${w.id}.mp3', '${w.friend}. ${w.fact.replace(/'/g, '')}')" style="cursor:pointer;">
      <img src="${spriteUrl(got ? w.mapSprite : w.friendSprite)}" alt="${w.name}" />
      <b>${got ? '✨ ' : '🔒 '}D${w.id}: ${w.region}</b>
      <span>${w.friend}</span>
    </div>`;
  }).join('');

  const sGrid = document.getElementById('sticker-grid');
  const unlocked = saveState.stickers || [];
  document.getElementById('sticker-count-lbl').textContent = `${unlocked.length}/${STICKER_POOL.length}`;
  sGrid.innerHTML = STICKER_POOL.map(st => {
    const has = unlocked.includes(st.id);
    return `<div class="sticker-slot ${has ? '' : 'locked'}">
      <img src="${spriteUrl(st.id)}" alt="${st.name}" />
      <span>${has ? st.name : '???'}</span>
    </div>`;
  }).join('');

  switchJournalTab(tab);
  document.getElementById('journal-modal').classList.add('active');
}

function switchJournalTab(tab) {
  const isMap = tab === 'map';
  document.getElementById('journal-map-pane').style.display = isMap ? 'block' : 'none';
  document.getElementById('journal-sticker-pane').style.display = isMap ? 'none' : 'block';
  document.getElementById('jtab-map').classList.toggle('active', isMap);
  document.getElementById('jtab-sticker').classList.toggle('active', !isMap);
  document.getElementById('journal-art').src = spriteUrl(isMap ? 'peta_utuh' : 'buku_stiker');
}

// ==================== MINI-GAME: PESANAN TEMAN (PASAR TERAPUNG) ====================
const MG_ITEMS = [
  { key: 'kerang', sprite: 'kerang', name: 'kerang' },
  { key: 'topi', sprite: 'topi_purun', name: 'topi' },
  { key: 'tas', sprite: 'tas_kancil', name: 'tas' },
  { key: 'lentera', sprite: 'lantern_green', name: 'lentera' }
];
const MG_FRIENDS = [
  { sprite: 'bekantan', name: 'Bekantan' }, { sprite: 'orangutan', name: 'Orangutan' },
  { sprite: 'jalak', name: 'Jalak Bali' }, { sprite: 'komodo', name: 'Komodo' },
  { sprite: 'kukang', name: 'Kukang' }, { sprite: 'anoa', name: 'Anoa' }, { sprite: 'tarsius', name: 'Tarsius' }
];
// Tiap ronde jumlahnya naik dan mulai muncul barang pengecoh
const MG_ROUNDS = [
  { min: 2, max: 3, distract: 0 },
  { min: 3, max: 4, distract: 1 },
  { min: 4, max: 5, distract: 2 }
];

let mg = null;
let mgTriggerRestAfter = false;

function mgShuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function openMiniGame(restAfter = false) {
  if (!restAfter && showLockIfAny()) return;
  startSessionTimer();
  mgTriggerRestAfter = restAfter;
  stopMgSpawning();
  mg = {
    id: Date.now(),
    round: 0,
    friends: mgShuffle([...MG_FRIENDS]).slice(0, MG_ROUNDS.length),
    spawnTimer: null,
    sinceTarget: 0,
    busy: true
  };
  document.getElementById('mg-river').innerHTML = '';
  document.getElementById('mg-slots').innerHTML = '';
  document.getElementById('mg-result').classList.remove('show');
  document.getElementById('mg-intro').classList.add('show');
  renderMgStars();
  document.getElementById('minigame-modal').classList.add('active');
  playNarrationFile('mg-intro.mp3');
}

function beginMgRounds() {
  if (!mg) return;
  sfxCardTap();
  document.getElementById('mg-intro').classList.remove('show');
  startMgRound();
}

function renderMgStars() {
  const el = document.getElementById('mg-stars');
  if (!el || !mg) return;
  el.innerHTML = MG_ROUNDS.map((_, i) => `<span class="${i < mg.round ? '' : 'off'}">⭐</span>`).join('');
}

function setMgFeedback(txt, tone = '') {
  const el = document.getElementById('mg-feedback');
  el.textContent = txt;
  el.className = `mg-feedback ${tone}`;
}

function startMgRound() {
  if (!mg) return;
  const cfg = MG_ROUNDS[mg.round];
  const pool = mgShuffle([...MG_ITEMS]);
  mg.target = pool[0];
  mg.distractors = pool.slice(1, 1 + cfg.distract);
  mg.need = cfg.min + Math.floor(Math.random() * (cfg.max - cfg.min + 1));
  mg.got = 0;
  mg.busy = false;
  mg.sinceTarget = 0;
  mg.friend = mg.friends[mg.round];

  const friendEl = document.getElementById('mg-friend');
  friendEl.src = spriteUrl(mg.friend.sprite);
  friendEl.classList.remove('cheer');
  document.getElementById('mg-num').textContent = mg.need;
  document.getElementById('mg-order-img').src = spriteUrl(mg.target.sprite);
  document.getElementById('mg-order-txt').textContent = `${mg.friend.name}: "Aku mau ${mg.need} ${mg.target.name}!"`;
  document.getElementById('mg-boat-wrap').classList.remove('sail');

  // Slot kosong di perahu = jumlah yang harus dikumpulkan, jadi tujuannya kelihatan
  document.getElementById('mg-slots').innerHTML = Array.from({ length: mg.need }, (_, i) =>
    `<div class="mg-slot" id="mg-slot-${i}"><img src="${spriteUrl(mg.target.sprite)}" alt="" class="ghost" /></div>`
  ).join('');

  setMgFeedback(`Ketuk ${mg.target.name} yang lewat di sungai! (0 dari ${mg.need})`);

  const river = document.getElementById('mg-river');
  river.classList.remove('fade');
  river.innerHTML = '';
  // Sungai langsung terisi barang hanyut sejak awal
  [-8, -5.5, -3, -0.5].forEach(d => spawnMgItem(d));
  stopMgSpawning();
  mg.spawnTimer = setInterval(() => spawnMgItem(0), 1500);

  replayMgOrder();
}

function replayMgOrder() {
  if (!mg || !mg.target) return;
  playNarrationFile(`order-${mg.target.key}-${mg.need}.mp3`, `Aku mau ${mg.need} ${mg.target.name}`);
}

function stopMgSpawning() {
  if (mg && mg.spawnTimer) {
    clearInterval(mg.spawnTimer);
    mg.spawnTimer = null;
  }
}

function spawnMgItem(delaySec = 0) {
  if (!mg || mg.busy) return;
  const river = document.getElementById('mg-river');
  if (river.children.length >= 7) return;

  const useTarget = mg.distractors.length === 0 || mg.sinceTarget >= 2 || Math.random() < 0.55;
  const item = useTarget ? mg.target : mg.distractors[Math.floor(Math.random() * mg.distractors.length)];
  mg.sinceTarget = useTarget ? 0 : mg.sinceTarget + 1;

  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'mg-float';
  el.style.top = Math.random() < 0.5 ? '6px' : '62px';
  el.style.animationDelay = `${delaySec}s`;
  el.innerHTML = `<img src="${spriteUrl(item.sprite)}" alt="${item.name}" />`;
  el.addEventListener('pointerdown', e => {
    e.preventDefault();
    tapMgItem(el, item);
  });
  el.addEventListener('animationend', e => {
    if (e.animationName === 'mgDrift') el.remove();
  });
  river.appendChild(el);
}

function flyMgItem(fromEl, toEl, src, onDone) {
  const a = fromEl.getBoundingClientRect();
  const b = toEl.getBoundingClientRect();
  const f = document.createElement('img');
  f.src = src;
  f.className = 'mg-fly';
  f.style.left = `${a.left}px`;
  f.style.top = `${a.top}px`;
  f.style.width = `${a.width}px`;
  f.style.height = `${a.height}px`;
  document.body.appendChild(f);
  const dx = (b.left + b.width / 2) - (a.left + a.width / 2);
  const dy = (b.top + b.height / 2) - (a.top + a.height / 2);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      f.style.transform = `translate(${dx}px, ${dy}px) scale(0.5)`;
    });
  });
  setTimeout(() => {
    f.remove();
    if (onDone) onDone();
  }, 520);
}

function tapMgItem(el, item) {
  if (!mg || mg.busy) return;

  // Barang salah: goyang lembut + diberi tahu, tanpa hukuman
  if (item.key !== mg.target.key) {
    el.classList.remove('mg-wrong');
    void el.offsetWidth;
    el.classList.add('mg-wrong');
    setTimeout(() => el.classList.remove('mg-wrong'), 450);
    sfxOops();
    setMgFeedback(`Itu ${item.name}. ${mg.friend.name} mau ${mg.target.name}, ya!`, 'warn');
    return;
  }

  if (mg.got >= mg.need) return;
  mg.got++;
  const n = mg.got;
  const slot = document.getElementById(`mg-slot-${n - 1}`);
  const img = el.querySelector('img');
  if (slot && img) {
    flyMgItem(img, slot, spriteUrl(item.sprite), () => {
      slot.classList.add('filled');
      slot.innerHTML = `<img src="${spriteUrl(item.sprite)}" alt="" /><span>${n}</span>`;
    });
  }
  el.remove();
  sfxCollect();
  playCountAudio(n);
  setMgFeedback(`${COUNT_WORDS[n] || n} (${n} dari ${mg.need})`, 'ok');

  if (n === mg.need) {
    mg.busy = true;
    const id = mg.id;
    setTimeout(() => {
      if (mg && mg.id === id) completeMgRound();
    }, 750);
  }
}

function completeMgRound() {
  if (!mg) return;
  stopMgSpawning();
  document.getElementById('mg-river').classList.add('fade');
  document.getElementById('mg-friend').classList.add('cheer');
  document.getElementById('mg-boat-wrap').classList.add('sail');
  playWinFanfare();
  playNarrationFile('mg-thanks.mp3');
  setMgFeedback(`Pas ${mg.need} ${mg.target.name}! Terima kasih, Kancil! 🎉`, 'ok');
  mg.round++;
  renderMgStars();

  const id = mg.id;
  setTimeout(() => {
    if (!mg || mg.id !== id) return;
    if (mg.round >= MG_ROUNDS.length) finishMiniGame();
    else startMgRound();
  }, 2300);
}

function finishMiniGame() {
  if (!mg) return;
  stopMgSpawning();
  launchConfetti();
  const st = unlockNextSticker();
  persist();
  document.getElementById('mg-result-art').src = spriteUrl(st ? st.id : 'trophy');
  document.getElementById('mg-result-txt').textContent = st
    ? `Semua teman senang belanja bersama Kancil! Kamu dapat stiker baru: ${st.name}!`
    : 'Semua teman senang belanja bersama Kancil! Kamu jago berhitung!';
  document.getElementById('mg-result').classList.add('show');
  playNarrationFile('minigame-win.mp3');
}

function closeMiniGame() {
  stopMgSpawning();
  mg = null;
  document.getElementById('mg-river').innerHTML = '';
  document.querySelectorAll('.mg-fly').forEach(f => f.remove());
  stopNarration();
  closeModal('minigame-modal');
  if (mgTriggerRestAfter) {
    mgTriggerRestAfter = false;
    startRest();
  }
}

const REST_MSG = 'Kancil dan teman-teman berkemah dulu. Yuk istirahatkan mata, minum air, dan main di luar. Coba cari 3 benda bulat di sekitarmu!';
let restHandle = null;
// mulai istirahat: jeda = lama main sesi ini (minimal 10 menit), lalu sesi baru
function startRest(message) {
  const h = health();
  if (!(Date.now() < h.cooldownUntil)) {
    h.cooldownUntil = Date.now() + restMinutesFor(h.sessionSec) * 60000;
    h.sessionSec = 0; h.eyeDone = false; h.timeUpAt = 0;
    sessionLevels = 0;
    persist();
  }
  openRestModal(message || REST_MSG);
}
function showLockIfAny() {
  const r = lockReason();
  if (!r) return false;
  if (r.why === 'bed') document.getElementById('bedtime-modal').classList.add('active');
  else openRestModal(r.why === 'daily' ? 'Waktu main hari ini sudah habis. Kancil dan teman-teman tidur dulu. Sampai besok, ya!' : REST_MSG);
  return true;
}
function openRestModal(message) {
  document.querySelectorAll('.modal-bg.active').forEach(m => { if (m.id !== 'rest-modal') m.classList.remove('active'); });
  document.getElementById('rest-msg').textContent = message || REST_MSG;
  document.getElementById('rest-modal').classList.add('active');
  playNarrationFile('rest.mp3', 'Waktunya istirahat dulu ya! Kancil dan Kukang berkemah sebentar.');
  renderRestStatus();
  clearInterval(restHandle);
  restHandle = setInterval(renderRestStatus, 5000);
}
function renderRestStatus() {
  const r = lockReason();
  const btn = document.getElementById('rest-done-btn');
  const wake = document.getElementById('rest-wake');
  if (!r || r.why === 'bed') {
    btn.disabled = false; btn.classList.remove('locked-btn');
    wake.textContent = 'Istirahat selesai. Ayo lanjut bertualang!';
    clearInterval(restHandle);
    return;
  }
  btn.disabled = true; btn.classList.add('locked-btn');
  wake.textContent = r.why === 'daily'
    ? 'Petualangan lanjut besok pagi.'
    : `Petualangan lanjut pukul ${fmtClock(r.until)}.`;
}
function finishRest() {
  if (lockReason()) { renderRestStatus(); sfxOops(); return; }
  clearInterval(restHandle);
  sessionLevels = 0;
  updateEyeBadge();
  closeModal('rest-modal');
  goHome();
}

// ==================== MODALS: LEVEL SELECT, BUKU JELAJAH, PARENT PANEL ====================
function openLevelModal() {
  levelModalWorld = getLevel(currentLevelId).w;
  renderLevelModal();
  document.getElementById('level-modal').classList.add('active');
}

function renderLevelModal() {
  const tabs = document.getElementById('lvl-world-tabs');
  tabs.innerHTML = Object.values(WORLDS).map(w => `
    <button class="lvl-tab ${w.id === levelModalWorld ? 'active' : ''}" onclick="levelModalWorld=${w.id}; renderLevelModal()">D${w.id} ${w.region}</button>
  `).join('');

  const grid = document.getElementById('lvl-grid');
  const wLevels = LEVELS.filter(l => l.w === levelModalWorld);
  grid.innerHTML = wLevels.map(l => {
    const open = isLevelOpen(l);
    return `
    <button class="lvl-btn ${saveState.done[l.id] ? 'done' : ''} ${l.id === currentLevelId ? 'current' : ''} ${open ? '' : 'lvl-locked'}"
      ${open ? `onclick="closeModal('level-modal'); startGame(${l.id})"` : 'disabled'}>
      ${open ? l.id : '🔒'}${saveState.done[l.id] ? ' ⭐' : ''}
    </button>`;
  }).join('');
}



let gateAnswer = 0;
function openParentGate() {
  const a = 6 + Math.floor(Math.random() * 4), b = 3 + Math.floor(Math.random() * 7);
  gateAnswer = a * b;
  document.getElementById('gate-q').textContent = `${a} × ${b} = ?`;
  document.getElementById('gate-input').value = '';
  document.getElementById('parent-gate-modal').classList.add('active');
}

function checkParentGate() {
  if (gateAnswer && Number(document.getElementById('gate-input').value) === gateAnswer) {
    closeModal('parent-gate-modal');
    document.getElementById('p-done-count').textContent = `${Object.keys(saveState.done).length} / ${LEVELS.length} level`;
    document.getElementById('p-map-count').textContent = `${saveState.mapPieces.length} / 7 kepingan`;
    document.getElementById('p-steps-count').textContent = `${saveState.totalSteps} langkah dibilang`;
    document.getElementById('p-words-count').textContent = saveState.words.length ? saveState.words.join(', ') : 'Belum ada';
    document.getElementById('p-debug-count').textContent = `${saveState.debugSolved} program diperbaiki`;
    document.getElementById('p-session-sel').value = String(saveState.sessionLimit || 3);
    document.getElementById('p-bedtime-sel').value = String(saveState.bedtimeHour || 0);
    renderParentHealth();
    renderObsSummary();
    document.getElementById('parent-modal').classList.add('active');
  } else {
    playTone(170, 0.14, 'sawtooth');
  }
}

function changeBedtime(val) {
  saveState.bedtimeHour = Number(val) || 0;
  persist();
}
function changeHealthSetting(key, val) {
  saveState[key] = key === 'advanced' ? val === 'true' : Number(val);
  persist();
  renderParentHealth();
  renderStartScreen();
}
function renderParentHealth() {
  const h = health(), r = lockReason();
  document.getElementById('p-daily-sel').value = String(saveState.dailyMin || 45);
  document.getElementById('p-sessmin-sel').value = String(saveState.sessionMin || 15);
  document.getElementById('p-adv-sel').value = String(Boolean(saveState.advanced));
  const status = !r ? 'Bisa main sekarang' : r.why === 'cool' ? `Istirahat sampai pukul ${fmtClock(r.until)}` : r.why === 'daily' ? 'Kuota hari ini habis' : 'Terkunci jam tidur';
  document.getElementById('p-today').textContent = `${Math.floor(h.playedSec / 60)} dari ${saveState.dailyMin || 45} menit · ${status}`;
}
function parentUnlockNow() {
  const h = health();
  h.cooldownUntil = 0;
  h.playedSec = Math.min(h.playedSec, ((saveState.dailyMin || 45) - 10) * 60);
  saveState.bedOverride = todayStr();
  persist();
  clearInterval(restHandle);
  closeModal('rest-modal'); closeModal('bedtime-modal');
  renderParentHealth();
}

function renderObsSummary() {
  const el = document.getElementById('p-obs-summary');
  if (!el) return;
  const obs = saveState.obs || {};
  const entries = Object.entries(obs);
  if (entries.length === 0) {
    el.textContent = 'Belum ada data percobaan. Data akan tercatat otomatis saat anak bermain.';
    return;
  }
  const totalFails = entries.reduce((s, [, v]) => s + (v.fails || 0), 0);
  const totalHints = entries.reduce((s, [, v]) => s + (v.hints || 0), 0);
  const hardest = entries.sort((a, b) => (b[1].fails || 0) - (a[1].fails || 0))[0];
  el.textContent = `Diobservasi ${entries.length} level · Total salah: ${totalFails} · Petunjuk muncul: ${totalHints} · Paling menantang: Level ${hardest[0]} (${hardest[1].fails || 0}× salah)`;
}

function copyTestReport() {
  const obs = saveState.obs || {};
  const lines = [
    '=== Laporan Uji Orang Tua: Kancil Sang Petualang Cilik v4 ===',
    `Level selesai: ${Object.keys(saveState.done).length}/${LEVELS.length}`,
    `Kepingan Peta: ${saveState.mapPieces.length}/7`,
    `Stiker terkumpul: ${(saveState.stickers || []).length}/${STICKER_POOL.length}`,
    `Kata/vokal: ${(saveState.words || []).join(', ') || '-'}`,
    'Detail per level (runs/fails/hints):',
    ...Object.entries(obs).map(([id, v]) => `- L${id}: coba=${v.runs || 0}, salah=${v.fails || 0}, petunjuk=${v.hints || 0}`)
  ].join('\n');
  if (navigator.clipboard) {
    navigator.clipboard.writeText(lines).then(() => {
      sfxCollect();
      document.getElementById('p-obs-summary').textContent = '✅ Laporan berhasil disalin ke clipboard!';
    }).catch(() => { });
  }
}

function changeSessionLimit(val) {
  saveState.sessionLimit = Number(val) || 3;
  persist();
}

function resetAllProgress() {
  saveState = Object.assign(saveState, { done: {}, mapPieces: [], stickers: [], seenWorlds: [], seenStory: false, words: [], debugSolved: 0, totalSteps: 0, lastLevel: 1, obs: {} });
  sessionLevels = 0;
  persist();
  closeModal('parent-modal');
  currentLevelId = 1;
  if (document.getElementById('game-screen').classList.contains('active')) {
    loadLevel();
  } else {
    renderStartScreen();
  }
}

function closeModal(id) {
  document.getElementById(id).classList.remove('active');
}

// Keyboard support for desktop testing
window.addEventListener('keydown', e => {
  if (!document.getElementById('game-screen').classList.contains('active')) return;
  if (document.querySelector('.modal-bg.active')) return;
  if (e.key === 'ArrowUp') handleDir('U');
  else if (e.key === 'ArrowDown') handleDir('D');
  else if (e.key === 'ArrowLeft') handleDir('L');
  else if (e.key === 'ArrowRight') handleDir('R');
  else if (e.key === 'Enter' || e.key === ' ') runProgram();
  else if (e.key === 'Backspace') undoLast();
});

// Register PWA Service Worker (offline-ready on tablet/mobile)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => { });
  });
}

// Init
startSessionTimer();
startLightSensor();
renderStartScreen();
showLockIfAny();
updateEyeBadge();
updateBgmButton();
