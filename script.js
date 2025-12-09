// =========================
// Smooth Scroll Navigation
// =========================
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (!href || !href.startsWith('#')) return;

    e.preventDefault();

    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });

    // Auto close navbar on mobile
    const nav = document.getElementById('navMenu');
    if (nav && nav.classList.contains('show')) {
      new bootstrap.Collapse(nav).toggle();
    }
  });
});

// =========================
// Active Navbar on Scroll
// =========================
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 150;

  sections.forEach(sec => {
    if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
      document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active'));
      const activeLink = document.querySelector(`.nav-link[href='#${sec.id}']`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
});

// =========================
// Scroll to About Button
// =========================
const aboutBtn = document.getElementById('toAbout');
if (aboutBtn) {
  aboutBtn.addEventListener('click', () => {
    const aboutSec = document.querySelector('#about');
    if (aboutSec) aboutSec.scrollIntoView({ behavior: 'smooth' });
  });
}

// =========================
// Fade-in Animation (All Sections)
// =========================
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('fade-in');
  });
}, { threshold: 0.2 });

document.querySelectorAll('section').forEach(sec => observer.observe(sec));

document.querySelectorAll('.about-box, .skills-box').forEach(el => observer.observe(el));

// =========================
// Certificate Popup
// =========================
const popup = document.getElementById('certPopup');
const popupImg = document.getElementById('popupImg');
const closePopup = document.querySelector('.close-popup');

if (popup && popupImg) {
  document.querySelectorAll('.btn-cert-view').forEach(btn => {
    btn.addEventListener('click', () => {
      const imgSrc = btn.getAttribute('data-img');
      if (imgSrc) popupImg.src = imgSrc;
      popup.style.display = 'flex';
    });
  });

  if (closePopup) {
    closePopup.addEventListener('click', () => popup.style.display = 'none');
  }

  popup.addEventListener('click', e => {
    if (e.target === popup) popup.style.display = 'none';
  });
}