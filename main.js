const SHEET_URL = 'https://script.google.com/macros/s/AKfycbwlVn0Q6AD7aKkXaHNHWsYAETeOwPR_vjdkmOccNPEhluicmeRmyhRzarKKtsdLe0I3dw/exec';
const SPREADSHEET_ID = '16PjapoU1NyO6EmfUI-tSQI21XrRxQUPWUhFO0Nxw5Ak';

document.addEventListener('DOMContentLoaded', () => {

  // Loading Screen
  const loadingScreen = document.getElementById('loading-screen');
  setTimeout(() => {
    loadingScreen.style.opacity = '0';
    setTimeout(() => {
      loadingScreen.style.display = 'none';
    }, 700);
  }, 2000);

  // Navbar show/hide on scroll
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 100) {
      navbar.style.transform = 'translateY(0)';
    } else {
      navbar.style.transform = 'translateY(-120%)';
    }
    lastScroll = currentScroll;
  });

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // Countdown Timer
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
    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
  }
  if (daysEl) {
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // Scroll Reveal
  function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    reveals.forEach(el => {
      const windowHeight = window.innerHeight;
      const elementTop = el.getBoundingClientRect().top;
      const revealPoint = 120;
      if (elementTop < windowHeight - revealPoint) {
        el.classList.add('active');
      }
    });
  }
  window.addEventListener('scroll', revealOnScroll);
  window.addEventListener('load', revealOnScroll);

  // Back to top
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

  // Lightbox for gallery
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  document.querySelectorAll('#gallery .group').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img && lightbox && lightboxImg) {
        lightboxImg.src = img.src.replace('w=600', 'w=1600').replace('w=800', 'w=1600');
        lightboxImg.alt = img.alt;
        lightbox.classList.remove('hidden');
        lightbox.classList.add('flex');
        document.body.style.overflow = 'hidden';
      }
    });
  });
  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', () => {
      lightbox.classList.add('hidden');
      lightbox.classList.remove('flex');
      document.body.style.overflow = '';
    });
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.add('hidden');
        lightbox.classList.remove('flex');
        document.body.style.overflow = '';
      }
    });
  }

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

        rsvpForm.classList.add('hidden');
        if (rsvpSuccess) rsvpSuccess.classList.remove('hidden');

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

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const musicToggle = document.getElementById('music-toggle');
  const bgMusic = document.getElementById('bg-music');
  if (bgMusic) bgMusic.volume = 0.4;
  let isPlaying = false;
  if (musicToggle) {
    musicToggle.addEventListener('click', () => {
      isPlaying = !isPlaying;
      const icon = musicToggle.querySelector('i');
      if (icon) {
        icon.className = isPlaying ? 'fas fa-volume-up text-gold text-lg' : 'fas fa-volume-mute text-gold text-lg';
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

  // Active nav link on scroll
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
      link.classList.remove('text-gold');
      link.classList.add('text-text-dark');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('text-gold');
        link.classList.remove('text-text-dark');
      }
    });
  });

});
