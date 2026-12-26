// 🪑 SitOS: the operating system for sitting
const $ = (s) => document.querySelector(s); // copied from app.js because imports are scary
const items = [
  ['🪵', 'Stump', 15, 0.2, 'Organic, free-range seating.'],
  ['🧑‍💼', 'Unpaid Intern', 100, 1, 'Sits on your behalf.'],
  ['🎮', 'Gamer Chair', 600, 6, 'Racing stripes. Cannot race.'],
  ['🤖', 'Sitting Agent', 4000, 35, 'Autonomously sits in a loop.'],
  ['🏢', 'Chair Data Center', 25000, 200, 'Uses one lake per sit.'],
  ['👑', 'Second Nathan', 200000, 1500, 'The board did not approve this.'],
];
const news = ['BREAKING: Local spine disrupted', 'Nathan announces plan to announce a plan', 'Analysts: sitting "still mostly chairs"', 'Investors ask what the product is, get escorted out', 'Study: standing is just tall sitting', 'Chair refuses to comment'];
const fresh = (pivots = 0) => ({ sits: 0, owned: items.map(() => 0), pivots });
let s = fresh();
try {
  const old = JSON.parse(localStorage.getItem('sitos'));
  if (old && Number.isFinite(old.sits) && old.owned?.length === items.length) s = old;
} catch { /* 🚀 graceful error handling */ }

const mult = () => 2 ** s.pivots;
const cost = (i) => Math.ceil(items[i][2] * 1.15 ** s.owned[i]);
const rate = () => items.reduce((t, it, i) => t + it[3] * s.owned[i], 0) * mult();
const fmt = (n) => n.toLocaleString('en', { maximumFractionDigits: n < 100 ? 1 : 0 });
const save = () => { try { localStorage.setItem('sitos', JSON.stringify(s)); } catch { /* vibes only */ } };

const buttons = items.map(([icon, name, , per, joke], i) => {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `<i>${icon}</i><h3>${name} × <span>0</span></h3><p>${joke}<br><small>+${per}/s each</small></p><button></button>`;
  card.querySelector('button').onclick = () => {
    if (s.sits < cost(i)) return;
    s.sits -= cost(i);
    s.owned[i]++;
    $('#news').textContent = `Acquired: ${name}. Synergy increased.`;
    save(); draw();
  };
  $('#shop').append(card);
  return card;
});
function draw() {
  $('#sits').textContent = fmt(Math.floor(s.sits));
  $('#rate').textContent = fmt(rate());
  $('#pivots').textContent = s.pivots;
  $('#pivot').disabled = s.sits < 10000;
  buttons.forEach((c, i) => {
    c.querySelector('h3 span').textContent = s.owned[i];
    c.querySelector('button').textContent = `Buy: ${fmt(cost(i))} sits`;
    c.querySelector('button').disabled = s.sits < cost(i);
  });
}
$('#big').onclick = () => { s.sits += mult(); draw(); };
$('#pivot').onclick = () => {
  if (s.sits < 10000) return;
  s = fresh(s.pivots + 1);
  $('#news').textContent = 'We are now an AI company. Nothing has changed.';
  save(); draw();
};
$('#reset').onclick = () => { if (confirm('Rewrite in Rust? This deletes your entire save.')) { s = fresh(); save(); draw(); } };
let last = performance.now();
setInterval(() => { const n = performance.now(); s.sits += rate() * (n - last) / 1000; last = n; draw(); }, 100);
setInterval(save, 3000);
setInterval(() => { $('#news').textContent = news[Math.floor(Math.random() * news.length)]; }, 9000);
draw();
