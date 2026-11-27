// FizzUp - the small JavaScript parts
// 1. Flavor picker: switches ONE attribute (data-flavor) and updates some text.
//    All the colors are CSS variables that react to that attribute.
// 2. Mobile menu toggle
// 3. Reveal on scroll

// ----- 1. Flavor picker -----
const descriptions = {
  berry: 'Dark blackcurrant and blueberry, with a sharp finish. Best over ice.',
  citrus: 'Lemon, orange and a little grapefruit. Bright, sour, wide awake.',
  melon: 'Watermelon with a hint of mint. Tastes like a hot afternoon, in a good way.',
};

const buttons = document.querySelectorAll('.flavor-btn');
const word = document.getElementById('flavor-word');
const canFlavor = document.getElementById('can-flavor');
const desc = document.getElementById('flavor-desc');

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    buttons.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');

    const flavor = btn.dataset.flavor;
    document.documentElement.dataset.flavor = flavor;
    word.textContent = btn.dataset.word;
    canFlavor.textContent = btn.dataset.name;
    desc.textContent = descriptions[flavor];
  });
});

// ----- 2. Mobile menu -----
const toggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

toggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    toggle.setAttribute('aria-expanded', false);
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
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
