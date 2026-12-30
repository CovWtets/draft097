// Navigation: oben durchsichtig, beim Scrollen schwarz
const nav = document.getElementById('nav'), burger = document.getElementById('burger'), menu = document.getElementById('menu');
const navPruefen = () => nav.classList.toggle('fest', scrollY > 60 || menu.classList.contains('open'));
addEventListener('scroll', navPruefen, { passive: true });
navPruefen();

// Mobilmenü
const menuSetzen = offen => {
  menu.classList.toggle('open', offen);
  burger.setAttribute('aria-expanded', offen);
  burger.setAttribute('aria-label', offen ? 'Close menu' : 'Open menu');
  navPruefen();
};
burger.addEventListener('click', () => menuSetzen(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menuSetzen(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') menuSetzen(false); });

// Oberfläche wählen: Hintergrundbild wechseln und im Formular übernehmen
const form = document.getElementById('form');
const wahl = [...document.querySelectorAll('#finishWahl button')], bilder = document.querySelectorAll('.fi-bilder img');
wahl.forEach((b, i) => b.addEventListener('click', () => {
  wahl.forEach(x => x.setAttribute('aria-pressed', x === b));
  bilder.forEach((x, n) => x.classList.toggle('an', n === i));
  form.elements.was.value = b.dataset.was;
}));

// Räume wählen im Formular gleich den passenden Raum aus
document.querySelectorAll('[data-raum]').forEach(a => a.addEventListener('click', () => { form.elements.raum.value = a.dataset.raum; }));

// Galerie-Pfeile
const band = document.getElementById('band');
document.getElementById('zurueck').addEventListener('click', () => band.scrollBy({ left: -innerWidth * .7, behavior: 'smooth' }));
document.getElementById('weiter').addEventListener('click', () => band.scrollBy({ left: innerWidth * .7, behavior: 'smooth' }));

// Video nur abspielen, wenn es sichtbar ist
const resin = document.getElementById('resin');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
  new IntersectionObserver(([e]) => { e.isIntersecting ? resin.play().catch(() => {}) : resin.pause(); }).observe(resin);

// Entwurf: Formular sendet nichts
form.addEventListener('submit', e => {
  e.preventDefault();
  form.reset();
  document.getElementById('ok').textContent = 'Thank you! This is a design concept, so nothing was sent.';
});
