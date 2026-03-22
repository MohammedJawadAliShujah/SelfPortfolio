/* ══════════════════════════════════════════════════════
   PORTFOLIO — script.js
   Interactivity: smooth scroll, typed text, particles,
   nav behavior, fade-in, form validation
   ══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  /* ── DOM References ─────────────────────────────── */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  const allNavLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section, .hero');
  const typedEl = document.getElementById('typed-text');
  const form = document.getElementById('contact-form');

  /* ══════════════════════════════════════════════════
     1. NAVBAR — background on scroll
     ══════════════════════════════════════════════════ */
  const handleScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    highlightNavLink();
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ══════════════════════════════════════════════════
     2. HAMBURGER MENU
     ══════════════════════════════════════════════════ */
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile nav on link click
  allNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ══════════════════════════════════════════════════
     3. ACTIVE NAV LINK HIGHLIGHT ON SCROLL
     ══════════════════════════════════════════════════ */
  function highlightNavLink() {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) {
        current = sec.getAttribute('id');
      }
    });
    allNavLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }

  /* ══════════════════════════════════════════════════
     4. TYPED TEXT ANIMATION
     ══════════════════════════════════════════════════ */
  const words = [
    'Engineering Student',
    'Aspiring Developer',
    'Tech Enthusiast',
    'Problem Solver',
    'Quick Learner'
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const TYPE_SPEED = 90;
  const DELETE_SPEED = 50;
  const PAUSE_AFTER = 1800;

  function typeWriter() {
    const current = words[wordIndex];
    if (isDeleting) {
      typedEl.textContent = current.substring(0, charIndex--);
    } else {
      typedEl.textContent = current.substring(0, charIndex++);
    }

    let delay = isDeleting ? DELETE_SPEED : TYPE_SPEED;

    if (!isDeleting && charIndex > current.length) {
      delay = PAUSE_AFTER;
      isDeleting = true;
    } else if (isDeleting && charIndex < 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 400;
    }

    setTimeout(typeWriter, delay);
  }
  typeWriter();

  /* ══════════════════════════════════════════════════
     5. FLOATING PARTICLES (HERO)
     ══════════════════════════════════════════════════ */
  const particlesContainer = document.getElementById('hero-particles');
  const PARTICLE_COUNT = 35;

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = document.createElement('span');
    const size = Math.random() * 4 + 2;
    p.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      background: ${Math.random() > 0.5 ? 'var(--accent)' : 'var(--cyan)'};
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      bottom: -10px;
      opacity: 0;
      animation: float-particle ${Math.random() * 8 + 6}s linear ${Math.random() * 6}s infinite;
    `;
    particlesContainer.appendChild(p);
  }

  /* ══════════════════════════════════════════════════
     6. SCROLL-TRIGGERED FADE-IN (IntersectionObserver)
     ══════════════════════════════════════════════════ */
  const fadeEls = document.querySelectorAll('.fade-in');
  const fadeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          fadeObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  fadeEls.forEach(el => fadeObserver.observe(el));

  /* ══════════════════════════════════════════════════
     7. SKILL BARS — animate on scroll
     ══════════════════════════════════════════════════ */
  const skillFills = document.querySelectorAll('.skill-fill');
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          fill.style.width = fill.dataset.width + '%';
          skillObserver.unobserve(fill);
        }
      });
    },
    { threshold: 0.3 }
  );
  skillFills.forEach(fill => skillObserver.observe(fill));

  /* ══════════════════════════════════════════════════
     8. CONTACT FORM VALIDATION
     ══════════════════════════════════════════════════ */
  function showError(field, msg) {
    const input = document.getElementById(`form-${field}`);
    const error = document.getElementById(`${field}-error`);
    input.classList.add('error');
    error.textContent = msg;
  }

  function clearError(field) {
    const input = document.getElementById(`form-${field}`);
    const error = document.getElementById(`${field}-error`);
    input.classList.remove('error');
    error.textContent = '';
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Real-time clearing of errors
  ['name', 'email', 'message'].forEach(field => {
    const input = document.getElementById(`form-${field}`);
    input.addEventListener('input', () => clearError(field));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const message = document.getElementById('form-message').value.trim();

    // Clear previous errors
    ['name', 'email', 'message'].forEach(clearError);

    if (!name) {
      showError('name', 'Please enter your name.');
      valid = false;
    }
    if (!email) {
      showError('email', 'Please enter your email.');
      valid = false;
    } else if (!validateEmail(email)) {
      showError('email', 'Please enter a valid email address.');
      valid = false;
    }
    if (!message) {
      showError('message', 'Please enter a message.');
      valid = false;
    }

    if (!valid) return;

    // Simulate sending
    const btnText = form.querySelector('.btn-text');
    const btnLoading = form.querySelector('.btn-loading');
    const btnIcon = form.querySelector('.btn-submit .fa-paper-plane');
    const submitBtn = form.querySelector('.btn-submit');

    btnText.style.display = 'none';
    btnIcon.style.display = 'none';
    btnLoading.style.display = 'inline-flex';
    submitBtn.disabled = true;

    setTimeout(() => {
      btnLoading.style.display = 'none';
      btnText.textContent = 'Message Sent!';
      btnText.style.display = 'inline';
      submitBtn.classList.add('success');

      form.reset();

      setTimeout(() => {
        btnText.textContent = 'Send Message';
        btnIcon.style.display = 'inline';
        submitBtn.classList.remove('success');
        submitBtn.disabled = false;
      }, 2500);
    }, 1500);
  });
});
