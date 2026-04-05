/* =============================================
   UMAIMA SHAHZAD — FASHION DESIGNER WEBSITE
   Main JavaScript File
   ============================================= */

'use strict';

// ──── LOADER ────
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }, 2000);
});

// ──── AOS INIT ────
AOS.init({
  duration: 900,
  easing: 'ease-out-cubic',
  once: true,
  offset: 80,
});

// ──── CUSTOM CURSOR ────
const cursorDot  = document.getElementById('cursor-dot');
const cursorRing = document.getElementById('cursor-ring');

if (cursorDot && cursorRing) {
  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top  = mouseY + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover effects on interactive elements
  const hoverEls = document.querySelectorAll('a, button, .filter-btn, .portfolio-open-btn');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorDot.style.transform  = 'translate(-50%, -50%) scale(2.5)';
      cursorRing.style.transform = 'translate(-50%, -50%) scale(1.6)';
      cursorRing.style.borderColor = 'var(--gold)';
    });
    el.addEventListener('mouseleave', () => {
      cursorDot.style.transform  = 'translate(-50%, -50%) scale(1)';
      cursorRing.style.transform = 'translate(-50%, -50%) scale(1)';
      cursorRing.style.borderColor = 'var(--gold)';
    });
  });
}

// ──── NAVBAR SCROLL ────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ──── MOBILE HAMBURGER ────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ──── SMOOTH SCROLL FOR NAV LINKS ────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ──── STATS COUNTER ANIMATION ────
const counters = document.querySelectorAll('.stat-num');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el     = entry.target;
      const target = +el.getAttribute('data-target');
      const duration = 2000;
      const step   = target / (duration / 16);
      let current  = 0;

      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          el.textContent = target;
          clearInterval(timer);
        } else {
          el.textContent = Math.floor(current);
        }
      }, 16);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

// ──── SKILL BARS ANIMATION ────
const skillFills = document.querySelectorAll('.skill-fill');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el    = entry.target;
      const width = el.getAttribute('data-width');
      el.style.width = width + '%';
      skillObserver.unobserve(el);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(fill => skillObserver.observe(fill));

// ──── PORTFOLIO FILTER ────
const filterBtns  = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

// Initialize — show all
portfolioItems.forEach(item => item.classList.add('visible'));

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    portfolioItems.forEach(item => {
      const cat = item.getAttribute('data-category');
      if (filter === 'all' || cat === filter) {
        item.classList.remove('hidden');
        item.classList.add('visible');
      } else {
        item.classList.remove('visible');
        item.classList.add('hidden');
      }
    });
  });
});

// ──── LIGHTBOX ────
const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxDesc  = document.getElementById('lightboxDesc');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('.portfolio-open-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    lightboxImg.src         = btn.getAttribute('data-img');
    lightboxTitle.textContent = btn.getAttribute('data-title');
    lightboxDesc.textContent  = btn.getAttribute('data-desc');
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
  lightboxImg.src = '';
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

// ──── TESTIMONIALS SLIDER ────
const testiTrack = document.getElementById('testiTrack');
const testiDots  = document.getElementById('testiDots');
const cards      = document.querySelectorAll('.testi-card');
let currentSlide = 0;
let autoPlayTimer;

// Determine cards per view
function getCardsPerView() {
  if (window.innerWidth <= 768) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 3;
}

// Build dots
function buildDots() {
  testiDots.innerHTML = '';
  const total = Math.ceil(cards.length / getCardsPerView());
  for (let i = 0; i < total; i++) {
    const dot = document.createElement('div');
    dot.classList.add('testi-dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    testiDots.appendChild(dot);
  }
}

function goToSlide(index) {
  const perView   = getCardsPerView();
  const total     = Math.ceil(cards.length / perView);
  currentSlide    = Math.max(0, Math.min(index, total - 1));
  // Use the slider container width as the slide unit so it's
  // always pixel-perfect regardless of screen size.
  const sliderW   = testiTrack.parentElement.offsetWidth;
  testiTrack.style.transform  = `translateX(-${currentSlide * sliderW}px)`;
  testiTrack.style.transition = 'transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94)';
  document.querySelectorAll('.testi-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
}

function nextSlide() {
  const perView = getCardsPerView();
  const total   = Math.ceil(cards.length / perView);
  goToSlide((currentSlide + 1) % total);
}
function prevSlide() {
  const perView = getCardsPerView();
  const total   = Math.ceil(cards.length / perView);
  goToSlide((currentSlide - 1 + total) % total);
}

document.getElementById('testiNext').addEventListener('click', () => { nextSlide(); resetAutoPlay(); });
document.getElementById('testiPrev').addEventListener('click', () => { prevSlide(); resetAutoPlay(); });

function startAutoPlay() { autoPlayTimer = setInterval(nextSlide, 4500); }
function resetAutoPlay()  { clearInterval(autoPlayTimer); startAutoPlay(); }

buildDots();
startAutoPlay();
window.addEventListener('resize', () => { buildDots(); goToSlide(0); });

// ──── CONTACT FORM ────
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) return;

  // Simulate send
  const btn = contactForm.querySelector('button[type="submit"]');
  const originalText = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.disabled  = false;
    contactForm.reset();
    formSuccess.classList.add('show');
    setTimeout(() => formSuccess.classList.remove('show'), 5000);
  }, 1800);
});

// ──── BACK TO TOP ────
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ──── HERO PARTICLES ────
(function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const colors = ['255,255,255', '201,169,110'];
  for (let i = 0; i < 40; i++) {
    const particle = document.createElement('span');
    particle.style.cssText = `
      position: absolute;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      background: rgba(${colors[Math.floor(Math.random() * colors.length)]}, ${Math.random() * 0.5 + 0.1});
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation: floatParticle ${Math.random() * 10 + 8}s ease-in-out ${Math.random() * 5}s infinite alternate;
      pointer-events: none;
    `;
    container.appendChild(particle);
  }

  // Inject keyframes
  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatParticle {
      0%   { transform: translateY(0) translateX(0) scale(1); opacity: 0.3; }
      50%  { opacity: 0.8; }
      100% { transform: translateY(-${Math.random() * 60 + 20}px) translateX(${Math.random() * 40 - 20}px) scale(1.3); opacity: 0.1; }
    }
  `;
  document.head.appendChild(style);
})();

// ──── ACTIVE NAV LINK HIGHLIGHT ────
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(sec => sectionObserver.observe(sec));
