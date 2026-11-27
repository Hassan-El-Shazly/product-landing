// ===== FizzUp - small JavaScript touches =====
// 1. Flavor picker: changes data-flavor on <html>, CSS variables do the rest
// 2. Mobile menu toggle
// 3. Reveal on scroll (IntersectionObserver)

// ----- 1. Flavor picker -----
// All the color logic lives in CSS. JavaScript only switches one attribute.
const flavorButtons = document.querySelectorAll('.flavor-btn');

flavorButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    flavorButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    document.documentElement.dataset.flavor = btn.dataset.flavor;
  });
});

// ----- 2. Mobile menu -----
const toggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

toggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  toggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    toggle.textContent = '☰';
  });
});

// ----- 3. Reveal on scroll -----
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
