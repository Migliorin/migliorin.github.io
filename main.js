// Language: PT text lives in the HTML, EN in data-en (innerHTML) and data-en-<attr> attributes.
const ATTRS = ['aria-label', 'href', 'content', 'alt'];
const LABELS = {
  pt: { open: 'Abrir menu', close: 'Fechar menu' },
  en: { open: 'Open menu', close: 'Close menu' },
};
const translatable = document.querySelectorAll(
  '[data-en],' + ATTRS.map((a) => `[data-en-${a}]`).join(',')
);
const original = new Map();
translatable.forEach((el) => {
  const attrs = {};
  ATTRS.forEach((a) => { if (el.hasAttribute(`data-en-${a}`)) attrs[a] = el.getAttribute(a); });
  original.set(el, { html: el.hasAttribute('data-en') ? el.innerHTML : null, attrs });
});

let lang = 'pt';
const langButtons = document.querySelectorAll('.lang-switch button');

function setLang(next) {
  lang = next;
  const en = next === 'en';
  original.forEach((pt, el) => {
    if (pt.html !== null) el.innerHTML = en ? el.dataset.en : pt.html;
    for (const a in pt.attrs) el.setAttribute(a, en ? el.getAttribute(`data-en-${a}`) : pt.attrs[a]);
  });
  document.documentElement.lang = en ? 'en' : 'pt-BR';
  langButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === next)));
  toggle.setAttribute('aria-label', LABELS[next][links.classList.contains('is-open') ? 'close' : 'open']);
}

langButtons.forEach((b) => b.addEventListener('click', () => {
  setLang(b.dataset.lang);
  try { localStorage.setItem('lang', b.dataset.lang); } catch {}
}));

// Mobile menu: toggle, close on link click, Escape or resize to desktop.
const toggle = document.querySelector('.nav__toggle');
const links = document.getElementById('nav-links');
const icon = toggle.querySelector('use');

function setOpen(open) {
  links.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', LABELS[lang][open ? 'close' : 'open']);
  icon.setAttribute('href', open ? '#i-x' : '#i-menu');
}

toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
links.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && links.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
});
matchMedia('(min-width: 1100px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });

// Saved choice first; otherwise English for visitors whose browser isn't in Portuguese.
let saved = null;
try { saved = localStorage.getItem('lang'); } catch {}
const initial = saved || (navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en');
if (initial === 'en') setLang('en');
