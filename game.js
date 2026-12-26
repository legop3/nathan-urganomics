// 🦐 Shrimp Dash: AAA game engine (Array, Array, Array)
const c = document.querySelector('#c'), g = c.getContext('2d');
const GROUND = 250;
let y, vy, foes, score, next, running = false, last = 0, diedAt = -1e9, best = 0;
try { best = +localStorage.getItem('shrimp') || 0; } catch { /* ok */ }
document.querySelector('#best').textContent = best;
const status = document.querySelector('#status');
const deaths = ['You were made to sit up straight.', 'HR sent you a standing desk.', 'Your chiropractor found you.', 'Lumbar support acquired. Game over.'];

function start() { y = 0; vy = 0; foes = []; score = 0; next = 1; running = true; last = performance.now(); status.textContent = 'Stay shrimp.'; requestAnimationFrame(loop); }
function jump() {
  if (!running) { if (performance.now() - diedAt > 400) start(); return; }
  if (y === 0) vy = 720;
}
function die() {
  running = false; diedAt = performance.now();
  const n = Math.floor(score);
  if (n > best) { best = n; try { localStorage.setItem('shrimp', n); } catch { /* ok */ } document.querySelector('#best').textContent = n; }
  status.textContent = `${deaths[Math.floor(Math.random() * deaths.length)]} Score: ${n}. Tap to retry.`;
}
function draw() {
  g.fillStyle = '#12052a'; g.fillRect(0, 0, 800, 300);
  g.fillStyle = '#7c3aed'; g.fillRect(0, GROUND, 800, 3);
  g.font = '46px sans-serif'; g.textAlign = 'center'; g.fillStyle = '#fff';
  g.fillText('🦐', 100, GROUND - 6 - (y || 0));
  (foes || []).forEach((f) => g.fillText(f.e, f.x, GROUND - 6));
  g.font = '20px sans-serif'; g.fillText(Math.floor(score || 0), 750, 34);
}
function loop(t) {
  if (!running) return;
  const dt = Math.max(0, Math.min((t - last) / 1000, 0.04)); last = t;
  const speed = 300 + Math.min(score * 2, 400);
  score += dt * 10;
  vy -= 2000 * dt; y = Math.max(0, y + vy * dt); if (y === 0 && vy < 0) vy = 0;
  next -= dt;
  if (next <= 0) { foes.push({ x: 840, e: ['🪑', '🧘', '🧑‍⚕️', '📏'][Math.floor(Math.random() * 4)] }); next = 0.95 + Math.random() * 0.9; }
  foes.forEach((f) => { f.x -= speed * dt; });
  foes = foes.filter((f) => f.x > -40);
  if (foes.some((f) => Math.abs(f.x - 100) < 32 && y < 36)) die();
  draw();
  requestAnimationFrame(loop);
}
c.addEventListener('pointerdown', (e) => { e.preventDefault(); c.focus({ preventScroll: true }); jump(); });
addEventListener('keydown', (e) => { if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) jump(); } });
draw();
