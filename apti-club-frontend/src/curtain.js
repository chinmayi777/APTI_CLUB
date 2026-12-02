(() => {
'use strict';
/* ====== CONFIG: set your real website address here ====== */
const WEBSITE_URL = 'http://localhost:5173/';
const LOGO_FILE = 'image.png'; // uses the Apti Club WhatsApp image
/* ======================================================= */

const $ = id => document.getElementById(id);
const stage = $('stage'), intro = $('intro'), numEl = $('num'), countEl = $('count');
const reveal = $('reveal'), back = $('backstage');
let timers = [], muted = false, AC = null, master, musicBus, musicTimer = null, running = false;

// Use the real logo if the file exists
const probe = new Image();
probe.onload = () => { $('logo').innerHTML = ''; probe.alt = 'Apti Club logo'; $('logo').appendChild(probe); };
probe.src = LOGO_FILE;

const later = (fn, ms) => timers.push(setTimeout(fn, ms));

/* ================= AUDIO (synthesised, fully offline) ================= */
function initAudio() {
  if (AC) { if (AC.state === 'suspended') AC.resume(); return; }
  AC = new (window.AudioContext || window.webkitAudioContext)();
  master = AC.createGain(); master.gain.value = muted ? 0 : 0.9;
  const comp = AC.createDynamicsCompressor();
  master.connect(comp); comp.connect(AC.destination);
  musicBus = AC.createGain(); musicBus.gain.value = 0.5; musicBus.connect(master);
}
const noiseBuf = () => { const b = AC.createBuffer(1, AC.sampleRate * 3, AC.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; };
function tone(f, t0, dur, type = 'sine', vol = .3, bus = master, f2) {
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t0);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + Math.min(.03, dur / 4));
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(bus); o.start(t0); o.stop(t0 + dur + .05);
}
function sweep(t0, dur, from, to, vol, q = 1.2) {
  const s = AC.createBufferSource(); s.buffer = noiseBuf();
  const f = AC.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = q;
  f.frequency.setValueAtTime(from, t0); f.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  const g = AC.createGain(); g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + dur * .45); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  s.connect(f); f.connect(g); g.connect(master); s.start(t0); s.stop(t0 + dur + .1);
}
function boom(n) { if (!AC) return; const t = AC.currentTime;
  tone(110 - n * 8, t, .9, 'sine', .9, master, 38); tone(55, t, 1.1, 'triangle', .5, master, 30);
  tone(440 + (5 - n) * 90, t, .5, 'triangle', .12); sweep(t, .5, 4000, 300, .25); }
function whoosh() { if (!AC) return; const t = AC.currentTime;
  sweep(t, 6.5, 200, 2500, .55, .7); tone(65, t, 6, 'sawtooth', .12, master, 130);
  for (let i = 0; i < 18; i++) tone(1200 + Math.random() * 3000, t + 1 + i * .3, .6, 'sine', .05); }
function sparkle() { if (!AC) return; const t = AC.currentTime;
  [784, 988, 1175, 1568, 1976, 2349].forEach((f, i) => tone(f, t + i * .07, 1.4, 'sine', .14)); }
function fanfare() { if (!AC) return; const t = AC.currentTime;
  const seq = [[392, 0, .25], [392, .25, .25], [392, .5, .25], [523, .75, .9], [659, 1.7, .25], [587, 1.95, .25], [659, 2.2, .25], [784, 2.5, 1.8]];
  seq.forEach(([f, o, d]) => { [1, 2, .5].forEach((m, k) => tone(f * m, t + o, d + .2, k === 2 ? 'triangle' : 'sawtooth', k === 1 ? .05 : .1)); });
  tone(98, t + 2.5, 2.2, 'sine', .7, master, 49); sweep(t + 2.5, 2, 6000, 800, .3); }
function startMusic() {
  stopMusic(); if (!AC) return;
  const chords = [[220, 261.6, 329.6], [174.6, 220, 261.6], [261.6, 329.6, 392], [196, 246.9, 293.7]];
  let i = 0;
  const play = () => { const t = AC.currentTime, c = chords[i++ % 4];
    c.forEach(f => { tone(f, t, 4.6, 'triangle', .13, musicBus); tone(f * 2.005, t, 4.6, 'sine', .05, musicBus); });
    tone(c[0] / 2, t, 4.6, 'sine', .22, musicBus);
    [0, 1, 2, 1].forEach((k, j) => tone(c[k] * 2, t + j + .5, 1.2, 'sine', .05, musicBus)); };
  play(); musicTimer = setInterval(play, 4000);
}
function stopMusic() { clearInterval(musicTimer); musicTimer = null; }
function duck(v, s) { if (musicBus) musicBus.gain.linearRampToValueAtTime(v, AC.currentTime + s); }

/* ================= PARTICLES / CONFETTI ================= */
const cv = $('fx'), cx = cv.getContext('2d');
let W = 0, H = 0, dust = [], conf = [], raf = null;
function size() { const r = stage.getBoundingClientRect(); W = cv.width = r.width; H = cv.height = r.height; }
window.addEventListener('resize', size); size();
for (let i = 0; i < 70; i++) dust.push({ x: Math.random(), y: Math.random(), r: Math.random() * 2 + .5, s: Math.random() * .0004 + .0001, p: Math.random() * 6 });
function burst(n, y0 = .25) {
  const cols = ['#ffe17a', '#f3c94f', '#fff6c4', '#d9a62e', '#c01c26', '#ffffff'];
  for (let i = 0; i < n; i++) conf.push({ x: Math.random() * W, y: -Math.random() * H * y0, vx: (Math.random() - .5) * 4, vy: Math.random() * 3 + 2,
    w: Math.random() * 10 + 5, h: Math.random() * 6 + 3, a: Math.random() * 6, va: (Math.random() - .5) * .3, c: cols[i % cols.length], t: Math.random() * 6 }); }
function frame(ts) {
  cx.clearRect(0, 0, W, H);
  cx.globalCompositeOperation = 'lighter';
  dust.forEach(d => { d.y -= d.s * 16; if (d.y < 0) { d.y = 1; d.x = Math.random(); }
    const a = .35 + .35 * Math.sin(ts / 700 + d.p), g = cx.createRadialGradient(d.x * W, d.y * H, 0, d.x * W, d.y * H, d.r * 4);
    g.addColorStop(0, `rgba(255,225,130,${a})`); g.addColorStop(1, 'rgba(255,200,80,0)');
    cx.fillStyle = g; cx.beginPath(); cx.arc(d.x * W, d.y * H, d.r * 4, 0, 7); cx.fill(); });
  cx.globalCompositeOperation = 'source-over';
  conf = conf.filter(p => p.y < H + 30);
  conf.forEach(p => { p.x += p.vx + Math.sin(p.t += .05) * 1.2; p.y += p.vy; p.vy = Math.min(p.vy + .03, 5); p.a += p.va;
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.scale(1, Math.cos(p.a * 2)); cx.fillStyle = p.c; cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cx.restore(); });
  raf = requestAnimationFrame(frame);
}
raf = requestAnimationFrame(frame);

/* ================= SEQUENCE ================= */
function countdown() {
  intro.classList.add('hide'); duck(.3, 1);
  [5, 4, 3, 2, 1].forEach((n, i) => later(() => {
    numEl.textContent = n; numEl.classList.remove('tick'); countEl.classList.remove('ring');
    void numEl.offsetWidth; numEl.classList.add('tick'); countEl.classList.add('ring'); boom(n);
    if (n === 1) later(openCurtains, 900);
  }, 600 + i * 1000));
}
function openCurtains() {
  stage.classList.add('open'); back.classList.add('lit'); whoosh(); duck(.55, 3);
  later(sparkle, 2200); later(() => burst(40, .1), 3000);
  later(showReveal, 6200);
}
function showReveal() {
  reveal.classList.add('show'); fanfare(); duck(.7, 1);
  burst(220); later(() => burst(160), 1200); later(() => burst(160), 2600); later(() => burst(120), 4500);
}
function begin() { initAudio(); startMusic(); running = true; later(countdown, 400); }
function reset() {
  timers.forEach(clearTimeout); timers = []; stopMusic(); conf = [];
  stage.classList.remove('open'); back.classList.remove('lit'); reveal.classList.remove('show');
  intro.classList.remove('hide'); numEl.classList.remove('tick'); $('site').classList.remove('on'); $('frame').src = 'about:blank';
  // restart the intro CSS animations
  intro.querySelectorAll('*').forEach(el => { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; });
  running = false;
}

/* ================= UI ================= */
$('startBtn').addEventListener('click', () => { if (!running) begin(); });
$('replayBtn').addEventListener('click', () => { reset(); initAudio(); setTimeout(() => { running = true; startMusic(); later(countdown, 600); }, 100); });
$('muteBtn').addEventListener('click', e => { initAudio(); muted = !muted; master.gain.value = muted ? 0 : .9; e.currentTarget.textContent = muted ? '🔇' : '🔊'; });
$('exploreBtn').addEventListener('click', () => { window.location.href = WEBSITE_URL; });
$('previewBtn').addEventListener('click', () => { $('frame').src = WEBSITE_URL; $('site').classList.add('on'); });
$('closeSite').addEventListener('click', () => { $('site').classList.remove('on'); $('frame').src = 'about:blank'; });
const fs = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {});
$('fsBtn').addEventListener('click', fs);
document.addEventListener('keydown', e => {
  if (e.key === 'f' || e.key === 'F') fs();
  if ((e.key === 'Enter' || e.key === ' ') && !running && document.activeElement.tagName !== 'BUTTON') { e.preventDefault(); begin(); }
  if (e.key === 'm' || e.key === 'M') $('muteBtn').click();
  if (e.key === 'r' || e.key === 'R') $('replayBtn').click();
});
document.addEventListener('fullscreenchange', size);
})();