// ── DARK MODE TOGGLE ─────────────────────────
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;
const icon = themeToggle.querySelector('.toggle-icon');

const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
  root.setAttribute('data-theme', 'dark');
  icon.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
  const currentTheme = root.getAttribute('data-theme');
  if (currentTheme === 'dark') {
    root.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');
    icon.textContent = '🌙';
  } else {
    root.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
    icon.textContent = '☀️';
  }
});

// ── MOBILE NAV ──────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// ── SCROLL ANIMATIONS ─────────────────────────
const observerOptions = {
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show-on-scroll');
      observer.unobserve(entry.target); 
    }
  });
}, observerOptions);

document.querySelectorAll('.skill-card, .project-card, .timeline-item, .edu-card').forEach((el) => {
  el.classList.add('hidden-on-scroll');
  observer.observe(el);
});

// ── CONTACT FORM ──────────────────────────────
function sendMsg() {
  const name  = document.getElementById('cName').value.trim();
  const email = document.getElementById('cEmail').value.trim();
  const msg   = document.getElementById('cMsg').value.trim();

  if (!name || !email || !msg) {
    alert('Please fill in all fields before sending.');
    return;
  }

  const status = document.getElementById('formStatus');
  status.style.display = 'block';

  document.getElementById('cName').value  = '';
  document.getElementById('cEmail').value = '';
  document.getElementById('cMsg').value   = '';

  setTimeout(() => { status.style.display = 'none'; }, 4000);
}

// ── RESPONSIVE EXP/EDU GRID ───────────────────
function fixGrid() {
  const g = document.querySelector('.exp-edu-grid');
  if (!g) return;
  g.style.gridTemplateColumns = window.innerWidth < 800 ? '1fr' : '1fr 1fr';
}
window.addEventListener('resize', fixGrid);
fixGrid();

// ── SMOOTH SCROLL ─────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});