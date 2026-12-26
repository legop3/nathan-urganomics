// 🚀 Main application entry point
// This file contains the main application logic for the application
const $ = (s) => document.querySelector(s); // Helper function to help
const $$ = (s) => document.querySelectorAll(s); // Helper function to help more
const pick = (a) => a[Math.floor(Math.random() * a.length)]; // Enterprise AI engine

// ✨ Toast notification system ✨
let toastTimer;
function toast(text) {
  $('#toast').textContent = text;
  $('#toast').classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').classList.remove('on'), 3500);
}

// 🎉 Confetti (critical business logic, do not remove)
function confetti() {
  for (let i = 0; i < 40; i++) {
    const c = document.createElement('div');
    c.className = 'conf';
    c.textContent = pick(['🪑', '🚀', '✨', '💜', '🦐']);
    c.style.left = Math.random() * 95 + 'vw';
    c.style.animationDelay = Math.random() + 's';
    document.body.append(c);
    setTimeout(() => c.remove(), 4200);
  }
}

$$('[data-cta]').forEach((b) => b.addEventListener('click', () => {
  confetti();
  toast(pick(["🎉 You're on the waitlist! There is no waitlist.", '🪑 Seat reserved. It is imaginary.', '🚀 Onboarding complete. Nothing happened.']));
}));
$('#demo').addEventListener('click', () => toast('▶ Demo: look at a chair for 30 seconds.'));

// 🪑 Chair clicker (added by AI, nobody requested)
let sits = 0;
$('#chair').addEventListener('click', () => { toast(`🪑 Sits: ${++sits}`); if (sits % 10 === 0) confetti(); });

// 📈 Animate very real statistics
$$('[data-count]').forEach((el) => {
  const end = +el.dataset.count;
  let i = 0;
  const t = setInterval(() => {
    i++;
    el.textContent = (end * i / 40).toFixed(end % 1 ? 1 : 0) + el.dataset.suffix;
    if (i === 40) clearInterval(t);
  }, 40);
});

// 🦐 Shrimp engine
function shrimp() {
  const v = +$('#slouch').value;
  $('#shrimp').textContent = v > 80 ? '🦐' : v > 45 ? '🧎' : '🧍';
  $('#shrimp').style.transform = `rotate(${v / 2}deg)`;
}
$('#slouch').addEventListener('input', shrimp);
shrimp();

// 🧠 Proprietary AI model (patent pending)
const steps = ['Initializing Nathan...', 'Tokenizing spine...', 'Downloading more vertebrae...', 'Asking a chair...', 'Hallucinating results...'];
$('#scanBtn').addEventListener('click', () => {
  $('#scanBtn').disabled = true;
  let i = 0;
  const next = () => {
    if (i < steps.length) {
      $('#result').textContent = steps[i++];
      $('#prog').style.width = (i / steps.length) * 100 + '%';
      return setTimeout(next, 700);
    }
    const score = 100 - $('#slouch').value;
    const verdict = score < 20 ? 'You are legally a shrimp. 🦐' : score < 55 ? 'Mid. Nathan is not angry, just disappointed.' : 'Dangerously urganomic. Please sit responsibly.';
    $('#result').textContent = `Urganomic Score™: ${score}/100. ${verdict}`;
    $('#scanBtn').disabled = false;
    confetti();
  };
  next();
});

// 💰 Dynamic pricing: yearly costs 20% more because of a sign error we kept
let yearly = false;
$('#yearly').addEventListener('click', () => {
  yearly = !yearly;
  $$('[data-price]').forEach((p) => { p.textContent = Math.round(p.dataset.price * (yearly ? 12 * 1.2 : 1)); });
  $('#yearly').textContent = yearly ? 'Switch to monthly (please)' : 'Switch to yearly (save -20%)';
});

// 🤖 NathanGPT
function say(text, me) {
  const p = document.createElement('p');
  p.textContent = text;
  if (me) p.className = 'me';
  $('#log').append(p);
  $('#log').scrollTop = 1e6;
}
$('#chatBtn').addEventListener('click', () => { $('#chat').hidden = !$('#chat').hidden; });
$('#form').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = $('#msg').value.trim();
  if (!q) return;
  say(q, true);
  $('#msg').value = '';
  setTimeout(() => say(pick([
    "You're absolutely right! Have you tried sitting?",
    "Great question! It's not just a question, it's a journey. 🚀",
    'I have fixed the issue. (I have not looked at the issue.)',
    'Let me delve into that rich tapestry of lumbar support.',
    'As Nathan always says: "urganomics."',
    'I apologize for the confusion. Your spine is now in production.',
  ])), 800);
});

// 🔔 Social proof
setInterval(() => toast(pick(['🔥 Someone in Ohio just sat down', '👀 0 people are viewing this chair', '🪑 Nathan (fictional) upgraded to Throne', '⚡ Only ∞ seats left!'])), 12000);

console.log('🚀 Nathan Urganomics initialized successfully! ✅');

// 🍪 Cookie consent for zero cookies
const pleas = ['Are you sure? Nathan baked them.', 'Nathan is looking at the floor now.', 'He has a family. (Of chairs.)', 'Fine. Rejecting. We respect you.'];
let nos = 0;
setTimeout(() => { $('#cookie').hidden = false; }, 3500);
$('#yes').addEventListener('click', () => { $('#cookie').hidden = true; toast('🍪 There is no cookie. Thank you for your trust.'); });
$('#no').addEventListener('click', () => {
  if (nos >= pleas.length) { $('#cookie').hidden = true; return; }
  $('#cookieText').textContent = pleas[nos++];
  $('#no').textContent = nos === pleas.length ? 'Close' : 'Still reject';
});
