const SHEET_URL = 'https://script.google.com/macros/s/AKfycbwlVn0Q6AD7aKkXaHNHWsYAETeOwPR_vjdkmOccNPEhluicmeRmyhRzarKKtsdLe0I3dw/exec';
const SPREADSHEET_ID = '16PjapoU1NyO6EmfUI-tSQI21XrRxQUPWUhFO0Nxw5Ak';

document.addEventListener('DOMContentLoaded', () => {

  // Loading Screen with explosive animations
  const loadingScreen = document.getElementById('loading-screen');
  setTimeout(() => {
    loadingScreen.style.opacity = '0';
    loadingScreen.style.transform = 'scale(1.2)';
    setTimeout(() => {
      loadingScreen.style.display = 'none';
      // Trigger hero animations after loading
      document.querySelectorAll('#home .animate-fade-in-up').forEach(el => {
        el.style.opacity = '1';
      });
    }, 700);
  }, 2500);

  // Create floating particles
  function createParticles() {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      const particleContainer = document.createElement('div');
      particleContainer.className = 'sparkle-container';
      section.appendChild(particleContainer);

      // Add random sparkles
      for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle-dot';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDelay = Math.random() * 5 + 's';
        sparkle.style.animationDuration = (3 + Math.random() * 3) + 's';
        particleContainer.appendChild(sparkle);
      }
    });
  }
  createParticles();

  // Floating hearts background
  function createFloatingHearts() {
    const sections = ['#story', '#event', '#rsvp', '#qrcode'];
    sections.forEach(sectionId => {
      const section = document.querySelector(sectionId);
      if (!section) return;

      for (let i = 0; i < 5; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '0';
        heart.style.animationDuration = (8 + Math.random() * 8) + 's';
        heart.style.animationDelay = Math.random() * 10 + 's';
        section.appendChild(heart);
      }
    });
  }
  createFloatingHearts();

  // Navbar show/hide on scroll with enhanced animation
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;
  let navbarVisible = false;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    const scrollDirection = currentScroll > lastScroll ? 'down' : 'up';

    if (currentScroll > 100) {
      if (scrollDirection === 'down' || !navbarVisible) {
        navbar.style.transform = 'translateY(0)';
        navbar.style.opacity = '1';
        navbarVisible = true;
      }
    } else {
      navbar.style.transform = 'translateY(-120%)';
      navbar.style.opacity = '0';
      navbarVisible = false;
    }

    // Add shadow on scroll
    if (currentScroll > 50) {
      navbar.style.boxShadow = '0 10px 40px rgba(201, 169, 110, 0.2)';
    } else {
      navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
  });

  // Mobile menu toggle with animation
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      // Animate menu items
      if (!mobileMenu.classList.contains('hidden')) {
        mobileMenu.style.animation = 'slideUpFade 0.4s ease forwards';
        const links = mobileMenu.querySelectorAll('a');
        links.forEach((link, index) => {
          link.style.opacity = '0';
          link.style.transform = 'translateX(-20px)';
          setTimeout(() => {
            link.style.transition = 'all 0.3s ease';
            link.style.opacity = '1';
            link.style.transform = 'translateX(0)';
          }, 100 + (index * 50));
        });
      }
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // Countdown Timer with flip animation effect
  const weddingDate = new Date('2026-09-12T18:00:00');
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  function updateCountdown() {
    const now = new Date();
    const diff = weddingDate - now;
    if (diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    // Add animation class when number changes
    const updateWithAnimation = (el, value) => {
      const paddedValue = String(value).padStart(2, '0');
      if (el.textContent !== paddedValue) {
        el.style.transform = 'scale(1.2)';
        el.style.transition = 'transform 0.2s ease';
        setTimeout(() => {
          el.textContent = paddedValue;
          el.style.transform = 'scale(1)';
        }, 100);
      }
    };

    updateWithAnimation(daysEl, days);
    updateWithAnimation(hoursEl, hours);
    updateWithAnimation(minutesEl, minutes);
    updateWithAnimation(secondsEl, seconds);
  }

  if (daysEl) {
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // Enhanced Scroll Reveal with stagger
  function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    reveals.forEach((el, index) => {
      const windowHeight = window.innerHeight;
      const elementTop = el.getBoundingClientRect().top;
      const revealPoint = 100;

      if (elementTop < windowHeight - revealPoint) {
        // Add stagger delay based on index
        const delay = (index % 5) * 100;
        setTimeout(() => {
          el.classList.add('active');
        }, delay);
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll);
  window.addEventListener('load', revealOnScroll);

  // Parallax effect for hero spotlight
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const spotlights = document.querySelectorAll('.spotlight');
    spotlights.forEach((spotlight, index) => {
      const speed = 0.3 + (index * 0.1);
      spotlight.style.transform = `translateY(${scrolled * speed}px)`;
    });
  });

  // Back to top with enhanced animation
  const backToTop = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 600) {
      backToTop.style.opacity = '1';
      backToTop.style.transform = 'translateY(0)';
    } else {
      backToTop.style.opacity = '0';
      backToTop.style.transform = 'translateY(16px)';
    }
  });
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Lightbox for gallery with animation
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('#gallery .gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img && lightbox && lightboxImg) {
        lightboxImg.src = img.src.replace('w=600', 'w=1600').replace('w=800', 'w=1600');
        lightboxImg.alt = img.alt;
        lightbox.classList.remove('hidden');
        lightbox.classList.add('flex');
        lightbox.style.animation = 'fadeIn 0.3s ease';
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', () => {
      lightbox.style.animation = 'fadeIn 0.2s ease reverse';
      setTimeout(() => {
        lightbox.classList.add('hidden');
        lightbox.classList.remove('flex');
        document.body.style.overflow = '';
      }, 200);
    });
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.style.animation = 'fadeIn 0.2s ease reverse';
        setTimeout(() => {
          lightbox.classList.add('hidden');
          lightbox.classList.remove('flex');
          document.body.style.overflow = '';
        }, 200);
      }
    });
  }

  // RSVP Form
  const rsvpForm = document.getElementById('rsvp-form');
  const rsvpSuccess = document.getElementById('rsvp-success');
  const submitBtn = document.getElementById('submit-btn');
  const submitBtnText = submitBtn ? submitBtn.querySelector('span') : null;

  if (rsvpForm) {
    rsvpForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';
        submitBtn.style.cursor = 'not-allowed';
        if (submitBtnText) submitBtnText.textContent = 'Đang gửi...';
      }

      const formData = new FormData(rsvpForm);
      const data = {
        fullName: formData.get('fullName'),
        phone: formData.get('phone') || '',
        email: formData.get('email') || '',
        attendance: formData.get('attendance') || '',
        guests: formData.get('guests') || '',
        message: formData.get('message') || '',
        submittedAt: new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })
      };

      try {
        await fetch(SHEET_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });

        rsvpForm.style.animation = 'fadeIn 0.5s ease reverse';
        setTimeout(() => {
          rsvpForm.classList.add('hidden');
          rsvpSuccess.classList.remove('hidden');
          rsvpSuccess.style.animation = 'scaleIn 0.5s ease forwards';
        }, 500);

      } catch (error) {
        console.error('Lỗi gửi form:', error);
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.style.opacity = '1';
          submitBtn.style.cursor = 'pointer';
          if (submitBtnText) submitBtnText.textContent = 'Thử lại';
        }
      }
    });
  }

  // Smooth scroll for anchor links with offset
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

  // Music toggle with animation
  const musicToggle = document.getElementById('music-toggle');
  const bgMusic = document.getElementById('bg-music');
  if (bgMusic) bgMusic.volume = 0.4;
  let isPlaying = false;

  if (musicToggle) {
    musicToggle.addEventListener('click', () => {
      isPlaying = !isPlaying;
      const icon = musicToggle.querySelector('i');
      if (icon) {
        if (isPlaying) {
          icon.className = 'fas fa-music text-gold text-lg';
          musicToggle.classList.add('playing');
        } else {
          icon.className = 'fas fa-volume-mute text-gold text-lg';
          musicToggle.classList.remove('playing');
        }
      }
      if (bgMusic) {
        if (isPlaying) {
          bgMusic.play().catch(() => {});
        } else {
          bgMusic.pause();
        }
      }
    });
  }

  // Active nav link on scroll with enhanced highlighting
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (window.pageYOffset >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });
    document.querySelectorAll('nav a').forEach(link => {
      link.classList.remove('text-gold', 'active');
      link.classList.add('text-text-dark');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('text-gold', 'active');
        link.classList.remove('text-text-dark');
      }
    });
  });

  // Enhanced hover effects for event cards
  const eventCards = document.querySelectorAll('.event-card');
  eventCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-12px) scale(1.02)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) scale(1)';
    });
  });

  // Timeline image rotation on hover
  const timelineImages = document.querySelectorAll('#story .rounded-3xl img');
  timelineImages.forEach(img => {
    img.parentElement.addEventListener('mouseenter', () => {
      img.style.transform = 'scale(1.1)';
    });
    img.parentElement.addEventListener('mouseleave', () => {
      img.style.transform = 'scale(1)';
    });
  });

  // Gallery 3D tilt effect
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach(item => {
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      item.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });

    item.addEventListener('mouseleave', () => {
      item.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
  });

  // Add mouse move parallax to hero
  const hero = document.getElementById('home');
  if (hero) {
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      const decorations = hero.querySelectorAll('.absolute.animate-float, .absolute.animate-float-slow');
      decorations.forEach((dec, index) => {
        const speed = (index + 1) * 10;
        dec.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
      });
    });
  }

  // Counter animation for stats (if any)
  function animateCounter(el, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current);
      }
    }, 30);
  }

  // Intersection Observer for lazy loading animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
    observer.observe(el);
  });

  // Add ripple effect to buttons
  const buttons = document.querySelectorAll('.submit-btn, .btn-gold');
  buttons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute;
        width: 0;
        height: 0;
        background: rgba(255, 255, 255, 0.4);
        border-radius: 50%;
        transform: translate(-50%, -50%);
        left: ${x}px;
        top: ${y}px;
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
      `;

      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Form input focus animations
  const formInputs = document.querySelectorAll('.form-input input, .form-input textarea, .form-input select');
  formInputs.forEach(input => {
    input.addEventListener('focus', () => {
      input.parentElement.classList.add('focused');
    });
    input.addEventListener('blur', () => {
      input.parentElement.classList.remove('focused');
    });
  });

  // Auto-generate some decorative elements
  function generateDecorations() {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      // Add corner decorations
      const corners = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];
      corners.forEach(corner => {
        const decorative = document.createElement('div');
        decorative.className = `absolute ${corner} opacity-5 pointer-events-none`;
        decorative.innerHTML = `
          <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
            <path d="M50 10 C60 30 80 35 80 50 C80 65 60 70 50 90 C40 70 20 65 20 50 C20 35 40 30 50 10Z"
                  fill="#C9A96E" opacity="0.3"/>
          </svg>
        `;
        section.appendChild(decorative);
      });
    });
  }
  generateDecorations();

});