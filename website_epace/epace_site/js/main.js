// ePace Technologies — Main JavaScript

document.addEventListener('DOMContentLoaded', function () {

  // ===== HAMBURGER =====
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('nav');
  if (hamburger && nav) {
    hamburger.addEventListener('click', () => nav.classList.toggle('open'));
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !nav.contains(e.target)) {
        nav.classList.remove('open');
        document.querySelectorAll('.has-dropdown').forEach(li => li.classList.remove('open'));
      }
    });
  }

  // ===== MOBILE DROPDOWN TOGGLE =====
  document.querySelectorAll('.has-dropdown > a').forEach(link => {
    link.addEventListener('click', function (e) {
      if (window.innerWidth <= 1100) {
        e.preventDefault();
        const li = this.parentElement;
        const isOpen = li.classList.contains('open');
        document.querySelectorAll('.has-dropdown').forEach(el => el.classList.remove('open'));
        if (!isOpen) li.classList.add('open');
      }
    });
  });

  // ===== ACTIVE NAV LINK =====
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ===== COUNTER ANIMATION =====
  function animateCounter(el, target, suffix) {
    let start = 0;
    const duration = 2000;
    const isLarge = target >= 1000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      let display = Math.floor(start);
      if (isLarge) {
        display = (display >= 1000)
          ? (display / 1000).toFixed(display % 1000 === 0 ? 0 : 1) + 'K'
          : display;
      }
      el.textContent = display + suffix;
      if (start >= target) clearInterval(timer);
    }, 16);
  }

  const counters = document.querySelectorAll('.stat-col h3[data-count]');
  if (counters.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          animateCounter(el, parseInt(el.dataset.count), el.dataset.suffix || '');
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => observer.observe(c));
  }

  // ===== MODAL =====
  document.querySelectorAll('[data-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = document.getElementById(btn.dataset.modal);
      if (modal) { modal.classList.add('open'); document.body.style.overflow = 'hidden'; }
    });
  });

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) { overlay.classList.remove('open'); document.body.style.overflow = ''; }
    });
  });

  document.querySelectorAll('.modal').forEach(m => m.addEventListener('click', e => e.stopPropagation()));

  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('open'));
      document.body.style.overflow = '';
    });
  });

  // ===== CONTACT FORM =====
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const original = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = '✓ Message Sent!';
        btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        contactForm.reset();
        setTimeout(() => {
          btn.textContent = original;
          btn.style.background = '';
          btn.disabled = false;
        }, 3500);
      }, 1200);
    });
  }

  // ===== JOB APPLICATION FORM =====
  const jobForm = document.getElementById('jobApplicationForm');
  if (jobForm) {
    jobForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = jobForm.querySelector('button[type="submit"]');
      btn.textContent = 'Submitting...';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = '✓ Application Submitted!';
        btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        setTimeout(() => {
          document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('open'));
          document.body.style.overflow = '';
          btn.textContent = 'Submit Application';
          btn.style.background = '';
          btn.disabled = false;
          jobForm.reset();
        }, 2000);
      }, 1200);
    });
  }

  // ===== SCROLL REVEAL =====
  const revealEls = document.querySelectorAll(
    '.service-card, .testimonial-card, .team-card, .position-card, .ai-feature, .benefit-item, .process-step, .svc-card, .t-card, .p-step, .loc-row, .ai-feat, .g-stat, .check-row'
  );

  if ('IntersectionObserver' in window && revealEls.length > 0) {
    revealEls.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    });

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, 70 * i);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    revealEls.forEach(el => revealObserver.observe(el));
  }

  // ===== HEADER SCROLL EFFECT =====
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        header.style.boxShadow = '0 4px 30px rgba(0,0,0,0.1)';
      } else {
        header.style.boxShadow = '0 1px 0 #e2e8f0, 0 4px 24px rgba(0,0,0,0.05)';
      }
    });
  }

  // ===== SMOOTH ANCHOR SCROLL =====
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ===== BACK TO TOP BUTTON =====
  const backToTop = document.createElement('button');
  backToTop.id = 'backToTop';
  backToTop.innerHTML = '↑';
  backToTop.setAttribute('aria-label', 'Scroll to top');
  document.body.appendChild(backToTop);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ===== FLOATING PHONE CTA =====
  const floatCta = document.createElement('a');
  floatCta.id = 'floatCta';
  floatCta.href = 'contact.html';
  floatCta.innerHTML = '💬 <span>Get a Free Consultation</span>';
  floatCta.setAttribute('aria-label', 'Get a free consultation');
  document.body.appendChild(floatCta);

  // Hide float CTA when contact section is in view
  const contactSection = document.querySelector('.contact-section');
  if (contactSection && 'IntersectionObserver' in window) {
    const ctaObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        floatCta.style.opacity = entry.isIntersecting ? '0' : '1';
        floatCta.style.pointerEvents = entry.isIntersecting ? 'none' : 'auto';
      });
    }, { threshold: 0.1 });
    ctaObserver.observe(contactSection);
  }

});
