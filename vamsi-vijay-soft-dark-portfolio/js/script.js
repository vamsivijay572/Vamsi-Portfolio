/* =========================================================
   VAMSI VIJAY — DARK PORTFOLIO SCRIPT
   Vanilla JS. Minimal, subtle interactions only.
   ========================================================= */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Navbar scroll state + scroll progress + back to top ---------- */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  const progressEl = document.getElementById('scrollProgress');

  function onScroll() {
    if (window.scrollY > 10) navbar.classList.add('is-scrolled');
    else navbar.classList.remove('is-scrolled');

    const doc = document.documentElement;
    const scrollTop = doc.scrollTop || document.body.scrollTop;
    const scrollHeight = (doc.scrollHeight || document.body.scrollHeight) - doc.clientHeight;
    const pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    if (progressEl) progressEl.style.width = pct + '%';

    if (backToTop) backToTop.classList.toggle('is-visible', scrollTop > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop && backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  /* ---------- Mobile nav ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger && hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    hamburger.classList.toggle('is-open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      hamburger.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Contact form validation ---------- */
  const form = document.getElementById('contactForm');
  if (form) {
    const successMsg = document.getElementById('formSuccess');
    const sendBtn = document.getElementById('sendBtn');

    function setError(field, message) {
      const row = field.closest('.form-row');
      const errorEl = row.querySelector('.form-error');
      if (message) {
        row.classList.add('has-error');
        errorEl.textContent = message;
      } else {
        row.classList.remove('has-error');
        errorEl.textContent = '';
      }
    }

    function validateField(field) {
      const value = field.value.trim();
      if (!value) { setError(field, 'This field is required.'); return false; }
      if (field.type === 'email') {
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRe.test(value)) { setError(field, 'Enter a valid email address.'); return false; }
      }
      setError(field, '');
      return true;
    }

    form.querySelectorAll('input, textarea').forEach(field => {
      field.addEventListener('blur', () => validateField(field));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fields = form.querySelectorAll('input, textarea');
      let allValid = true;
      fields.forEach(field => { if (!validateField(field)) allValid = false; });
      if (!allValid) return;

      // NOTE: This form does not send data anywhere yet — wire it up to
      // your backend, a service like Formspree, or an email API endpoint.
      sendBtn.disabled = true;
      sendBtn.querySelector('.btn__label').textContent = 'Sending…';

      setTimeout(() => {
        form.reset();
        sendBtn.disabled = false;
        sendBtn.querySelector('.btn__label').textContent = 'Send';
        successMsg.hidden = false;
        setTimeout(() => { successMsg.hidden = true; }, 5000);
      }, 800);
    });
  }

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
