// ✍️ Content engine. Fully automated, like the readers.
const p = (a) => a[Math.floor(Math.random() * a.length)];
const thing = ['sitting', 'lumbar support', 'the stool', 'your spine', 'Nathan', 'the armrest', 'being a shrimp', 'the swivel'];
const T = [
  () => `Why ${p(thing)} is the new ${p(['oil', 'coding', 'sleep', 'gluten', 'blockchain'])}`,
  () => `I quit ${p(['my job', 'standing', 'Python', 'breakfast'])} to focus on ${p(thing)}. Here's what happened.`,
  () => `${2 + Math.floor(Math.random() * 40)} lessons about B2B sales I learned from ${p(thing)}`,
  () => `${p(thing).replace(/^./, (x) => x.toUpperCase())} is dead. Long live ${p(thing)}.`,
];
const S = [
  () => `In today's fast-paced world, ${p(thing)} is more important than ever.`,
  () => `It's not just ${p(thing)}. It's ${p(['a movement', 'a mindset', 'a tapestry', 'a lawsuit'])}.`,
  () => `Let that sink in. Then let ${p(thing)} sink in.`,
  () => `My ${p(['toddler', 'barista', 'Uber driver', 'chair'])} asked me about ${p(thing)}. I cried. Then I raised a seed round.`,
  () => `Studies show that ${Math.floor(Math.random() * 300)}% of leaders ignore ${p(thing)}.`,
  () => `Here's the kicker: ${p(thing)} was inside us all along.`,
  () => `Let's delve into ${p(thing)}. Actually, let's not.`,
  () => `Certainly! Here is a paragraph about ${p(thing)}:`,
];
function post() {
  const a = document.createElement('article');
  a.className = 'card wide';
  const h = document.createElement('h3'), b = document.createElement('p'), m = document.createElement('span');
  h.textContent = p(T)();
  b.textContent = [...S].sort(() => Math.random() - 0.5).slice(0, 4).map((f) => f()).join(' ');
  m.className = 'muted';
  m.textContent = `${1 + Math.floor(Math.random() * 90)} min read · 0 readers · Agree? 👇`;
  a.append(h, b, m);
  document.querySelector('#posts').append(a);
}
const more = () => { for (let i = 0; i < 5; i++) post(); };
document.querySelector('#more').onclick = more;
new IntersectionObserver((e) => e[0].isIntersecting && more(), { rootMargin: '300px' }).observe(document.querySelector('#more'));
