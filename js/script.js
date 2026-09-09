/* jshint esversion: 6 */

function openNav() {
  document.getElementById('sidenav').classList.add('open');
  document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeNav() {
  document.getElementById('sidenav').classList.remove('open');
  document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

document.addEventListener('click', function(e) {
  if (!e.target.closest('.sidenav') && !e.target.closest('.menu-toggle')) {
    closeNav();
  }
});
