/* ============================================
   CINEMAGIC — PREMIUM CELEBRATIONS WEBSITE JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ===== NAVBAR SCROLL EFFECT =====
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  const handleNavScroll = () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  };

  window.addEventListener('scroll', handleNavScroll, { passive: true });

  // ===== MOBILE MENU TOGGLE =====
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const mobileOverlay = document.getElementById('mobileOverlay');

  const toggleMobileMenu = () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
    mobileOverlay.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
  };

  navToggle.addEventListener('click', toggleMobileMenu);
  mobileOverlay.addEventListener('click', toggleMobileMenu);

  // Close mobile menu when a link is clicked
  document.querySelectorAll('.navbar__link').forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) {
        toggleMobileMenu();
      }
    });
  });

  // ===== SMOOTH SCROLL =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        const offset = navbar.offsetHeight + 20;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ===== SCROLL REVEAL ANIMATIONS =====
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0,
    rootMargin: '0px 0px 50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ===== COUNTER ANIMATION FOR STATS =====
  const animateValue = (element, start, end, duration, prefix = '', suffix = '') => {
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      const current = Math.floor(easeProgress * (end - start) + start);
      element.textContent = prefix + current.toLocaleString('en-IN') + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  };

  // ===== PARALLAX EFFECT FOR HERO =====
  const heroVisual = document.querySelector('.hero__visual');
  const heroAccent = document.querySelector('.hero__bg-accent');

  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    if (scrolled < window.innerHeight) {
      if (heroVisual) {
        heroVisual.style.transform = `translateY(${scrolled * 0.08}px)`;
      }
      if (heroAccent) {
        heroAccent.style.transform = `translate(${scrolled * 0.03}px, ${scrolled * 0.05}px)`;
      }
    }
  }, { passive: true });

  // ===== NAVBAR ACTIVE LINK HIGHLIGHT =====
  const sections = document.querySelectorAll('section[id]');

  const highlightNavLink = () => {
    const scrollPos = window.pageYOffset + 200;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        document.querySelectorAll('.navbar__link').forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNavLink, { passive: true });

  // ===== FRANCHISE CTA HOVER GLOW =====
  const franchiseCta = document.querySelector('.franchise-cta__card');
  if (franchiseCta) {
    franchiseCta.addEventListener('mousemove', (e) => {
      const rect = franchiseCta.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      franchiseCta.style.setProperty('--glow-x', `${x}%`);
      franchiseCta.style.setProperty('--glow-y', `${y}%`);
    });
  }

  // ===== WHY-US CARDS SEQUENTIAL GLOW =====
  const whyUsCards = document.querySelectorAll('.why-us__card');
  whyUsCards.forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.05}s`;
  });

  // ===== SERVICE CARDS IMAGE ZOOM on hover already in CSS =====
  // Additional: add keyboard accessibility
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
  });

  // ===== GALLERY ITEMS ACCESSIBILITY =====
  const galleryItems = document.querySelectorAll('.gallery__item');
  galleryItems.forEach(item => {
    item.setAttribute('tabindex', '0');
  });

  // ===== LOADING ANIMATION =====
  // Add a subtle page load transition
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.6s ease';
  
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.style.opacity = '1';
    });
  });

  console.log('🎬 Cinemagic — Premium Celebrations Website loaded successfully.');
});

