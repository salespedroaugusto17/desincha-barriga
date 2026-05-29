/* ============================================
   DESINCHA BARRIGA 7 DIAS
   Mobile-First Landing Page — JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileCta();
  initScrollReveal();
  initFAQ();
});

/* -------- Navbar scroll effect -------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  let ticking = false;
  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
        ticking = false;
      });
      ticking = true;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* -------- Floating Mobile CTA Bar -------- */
function initMobileCta() {
  const ctaBar = document.getElementById('mobileCta');
  const heroSection = document.getElementById('hero');
  if (!ctaBar || !heroSection) return;

  let ticking = false;
  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const heroBottom = heroSection.getBoundingClientRect().bottom;
        ctaBar.classList.toggle('visible', heroBottom < 0);
        ticking = false;
      });
      ticking = true;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
}

/* -------- Scroll Reveal -------- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -20px 0px',
    }
  );

  reveals.forEach((el) => observer.observe(el));
}

/* -------- FAQ Accordion -------- */
function initFAQ() {
  const faqItems = document.querySelectorAll('[data-faq]');

  faqItems.forEach((item) => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all
      faqItems.forEach((i) => {
        i.classList.remove('active');
        const btn = i.querySelector('.faq-question');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });

      // Toggle current
      if (!isActive) {
        item.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* -------- Smooth scroll -------- */
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return;

  const offset = 60;
  const top = section.getBoundingClientRect().top + window.scrollY - offset;

  window.scrollTo({
    top: top,
    behavior: 'smooth',
  });
}
