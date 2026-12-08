/**
 * SHAIK SAMI HASSAN — CYBERSECURITY PORTFOLIO
 * Main Client Script (main.js)
 * Clean Vanilla ES6+, Zero External Dependencies, Accessible & Performant
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. Sticky Header Shadow on Scroll
  // --------------------------------------------------------------------------
  const header = document.querySelector('.site-header');
  function handleScroll() {
    if (window.scrollY > 20) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // --------------------------------------------------------------------------
  // 2. Accessible Mobile Drawer Navigation
  // --------------------------------------------------------------------------
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    function toggleMobileMenu(forceClose = false) {
      const isOpen = forceClose ? false : navMenu.classList.toggle('open');
      if (forceClose) navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      if (isOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    }

    navToggle.addEventListener('click', () => toggleMobileMenu());

    // Close when clicking a nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('open')) {
          toggleMobileMenu(true);
        }
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && 
          !navMenu.contains(e.target) && 
          !navToggle.contains(e.target)) {
        toggleMobileMenu(true);
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        toggleMobileMenu(true);
        navToggle.focus();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 3. Active Nav Link Scroll Spy (IntersectionObserver)
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');

  if (sections.length > 0 && navLinks.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -65% 0px',
      threshold: 0
    };

    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${currentId}`) {
              link.classList.add('active');
            } else if (href && href.startsWith('#')) {
              link.classList.remove('active');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach(sec => navObserver.observe(sec));
  }

  // --------------------------------------------------------------------------
  // 4. Accessible Certificate Lightbox Modal
  // --------------------------------------------------------------------------
  const certModal = document.getElementById('certModal');
  const modalImg = document.getElementById('modalImg');
  const modalCaption = document.getElementById('modalCaption');
  const closeModalBtn = document.getElementById('closeModal');
  const prevCertBtn = document.getElementById('prevCert');
  const nextCertBtn = document.getElementById('nextCert');

  const certCards = document.querySelectorAll('.cert-card');
  let certData = [];
  let currentCertIndex = 0;

  // Build certificate inventory from DOM
  certCards.forEach((card, idx) => {
    const imgEl = card.querySelector('.cert-thumbnail img');
    const nameEl = card.querySelector('.cert-name');
    const issuerEl = card.querySelector('.cert-issuer');
    const dateEl = card.querySelector('.cert-date');

    const fullSrc = card.getAttribute('data-cert-full') || imgEl?.src || '';
    const caption = `${nameEl?.textContent.trim() || ''} — ${issuerEl?.textContent.trim() || ''} (${dateEl?.textContent.trim() || ''})`;

    certData.push({
      src: fullSrc,
      caption: caption
    });

    // Make whole card and view button trigger lightbox
    card.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(idx);
    });
  });

  // Wire external certificate trigger buttons (e.g., Experience section) to open exact certificate in lightbox
  const certTriggerLinks = document.querySelectorAll('[data-cert-trigger]');
  certTriggerLinks.forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      const targetPath = trigger.getAttribute('data-cert-trigger');
      if (!targetPath) return;
      const matchIdx = certData.findIndex((item) => item.src.endsWith(targetPath) || item.src === targetPath);
      if (matchIdx !== -1) {
        e.preventDefault();
        openModal(matchIdx);
      }
    });
  });

  function openModal(index) {
    if (!certModal || !modalImg || certData.length === 0) return;
    currentCertIndex = (index + certData.length) % certData.length;
    updateModalContent();
    certModal.classList.add('active');
    certModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalImg.classList.remove('zoomed');
    closeModalBtn?.focus();
  }

  function closeModal() {
    if (!certModal) return;
    certModal.classList.remove('active');
    certModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    modalImg?.classList.remove('zoomed');
  }

  function updateModalContent() {
    const item = certData[currentCertIndex];
    if (!item) return;
    modalImg.src = item.src;
    modalImg.alt = item.caption;
    if (modalCaption) {
      modalCaption.textContent = item.caption;
    }
  }

  function nextCert(e) {
    if (e) e.stopPropagation();
    currentCertIndex = (currentCertIndex + 1) % certData.length;
    updateModalContent();
    modalImg?.classList.remove('zoomed');
  }

  function prevCert(e) {
    if (e) e.stopPropagation();
    currentCertIndex = (currentCertIndex - 1 + certData.length) % certData.length;
    updateModalContent();
    modalImg?.classList.remove('zoomed');
  }

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (prevCertBtn) prevCertBtn.addEventListener('click', prevCert);
  if (nextCertBtn) nextCertBtn.addEventListener('click', nextCert);

  // Background click to close
  if (certModal) {
    certModal.addEventListener('click', (e) => {
      if (e.target === certModal) closeModal();
    });
  }

  // Click to zoom toggle
  if (modalImg) {
    modalImg.addEventListener('click', (e) => {
      e.stopPropagation();
      modalImg.classList.toggle('zoomed');
    });
  }

  // Keyboard controls for modal
  document.addEventListener('keydown', (e) => {
    if (!certModal || !certModal.classList.contains('active')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') nextCert();
    if (e.key === 'ArrowLeft') prevCert();
  });

  // Touch Swipe on Modal
  let touchStartX = 0;
  let touchEndX = 0;
  if (certModal) {
    certModal.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    certModal.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const swipeDistance = touchEndX - touchStartX;
      if (Math.abs(swipeDistance) > 40) {
        if (swipeDistance < 0) {
          nextCert(); // Swiped left -> next
        } else {
          prevCert(); // Swiped right -> prev
        }
      }
    }, { passive: true });
  }

  // --------------------------------------------------------------------------
  // 5. Copy Email Action with Feedback Tooltip
  // --------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = 'samihzs249@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        const originalText = copyEmailBtn.innerHTML;
        copyEmailBtn.innerHTML = `
          <svg viewBox="0 0 24 24" class="btn-icon" style="fill:#10b981"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
          Copied to Clipboard!
        `;
        setTimeout(() => {
          copyEmailBtn.innerHTML = originalText;
        }, 2500);
      }).catch(() => {
        window.location.href = `mailto:${email}`;
      });
    });
  }

  // --------------------------------------------------------------------------
  // 6. Dynamic Year in Footer
  // --------------------------------------------------------------------------
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
