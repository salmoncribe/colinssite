// Mobile menu
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}

// Close mobile menu on outside click
document.addEventListener('click', (e) => {
  const menu = document.getElementById('mobileMenu');
  const hamburger = document.querySelector('.hamburger');
  if (menu && !menu.contains(e.target) && hamburger && !hamburger.contains(e.target)) {
    menu.classList.remove('open');
  }
});

// Scroll fade-in animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children of grids
      const delay = entry.target.classList.contains('why-card') ||
                    entry.target.classList.contains('package-card') ||
                    entry.target.classList.contains('testimonial-card') ||
                    entry.target.classList.contains('step')
        ? Array.from(entry.target.parentElement.children).indexOf(entry.target) * 80
        : 0;

      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);

      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
});

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Smooth nav color on scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (!nav) return;
  if (window.scrollY > 50) {
    nav.style.background = 'rgba(13, 13, 13, 0.98)';
  } else {
    nav.style.background = 'rgba(13, 13, 13, 0.92)';
  }
});
