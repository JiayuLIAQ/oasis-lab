const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('primary-nav');
const mobileLayout = window.matchMedia('(max-width: 760px)');

function setMenuOpen(isOpen) {
  header.dataset.menuOpen = String(isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.querySelector('span').textContent = isOpen ? '−' : '＋';
}

setMenuOpen(false);
header.classList.add('nav-ready');
menuToggle.hidden = false;

menuToggle.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
});

navigation.addEventListener('click', event => {
  if (event.target.closest('a') && mobileLayout.matches) {
    setMenuOpen(false);
    menuToggle.focus({ preventScroll: true });
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

document.addEventListener('click', event => {
  if (!header.contains(event.target)) setMenuOpen(false);
});

mobileLayout.addEventListener('change', () => setMenuOpen(false));
document.getElementById('yr').textContent = new Date().getFullYear();
