// ── SCROLL REVEAL ──────────────────────────────────────
const revealEls = document.querySelectorAll(
  '.skill-group, .edu-item, .project-card, .ach-card, .contact-item, .badge-card'
);

revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// ── NAVBAR SCROLL TINT ─────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.style.background = 'rgba(13,15,26,0.96)';
  } else {
    navbar.style.background = 'rgba(13,15,26,0.82)';
  }
});

// ── ACTIVE NAV LINK ────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.style.color = '');
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.style.color = '#a98aff';
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

// ── STAGGER BADGES ON LOAD ─────────────────────────────
window.addEventListener('load', () => {
  const badges = document.querySelectorAll('.badge-card');
  badges.forEach((b, i) => {
    setTimeout(() => {
      b.style.opacity = '1';
      b.style.transform = 'translateY(0)';
    }, 200 + i * 100);
  });
});

// Initial state for badges
document.querySelectorAll('.badge-card').forEach(b => {
  b.style.opacity = '0';
  b.style.transform = 'translateY(20px)';
  b.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.2s';
});
