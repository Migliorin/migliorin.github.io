// Mobile menu: toggle, close on link click, Escape or resize to desktop.
const toggle = document.querySelector('.nav__toggle');
const links = document.getElementById('nav-links');
const icon = toggle.querySelector('use');

function setOpen(open) {
  links.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  icon.setAttribute('href', open ? '#i-x' : '#i-menu');
}

toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
links.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && links.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
});
matchMedia('(min-width: 768px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
