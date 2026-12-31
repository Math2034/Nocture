/* Navigation is a non-modal disclosure. */
const nav = document.getElementById('sidenav');
const toggle = document.querySelector('.menu-toggle');
const close = nav.querySelector('.closebtn');

function setMenuOpen(open, restoreFocus = false) {
  nav.inert = !open;
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  if (open) close.focus();
  else if (restoreFocus) toggle.focus();
}

toggle.addEventListener('click', () => {
  setMenuOpen(!nav.classList.contains('open'), nav.classList.contains('open'));
});
close.addEventListener('click', () => setMenuOpen(false, true));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenuOpen(false, true);
  }
});
nav.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  const target = document.getElementById(link.getAttribute('href').slice(1));
  setMenuOpen(false, !target);
  if (target) {
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }
});
document.addEventListener('click', (event) => {
  if (nav.classList.contains('open') && !nav.contains(event.target) && !toggle.contains(event.target)) {
    setMenuOpen(false, nav.contains(document.activeElement));
  }
});

// Enable the demo form only after a real endpoint has been configured.
const form = document.querySelector('.contact-form');
const endpoint = form.dataset.endpoint.trim();
if (/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint)) {
  form.method = 'POST';
  form.action = endpoint;
  form.querySelector('.contact-fields').disabled = false;
  form.querySelector('.form-note').hidden = true;
}
