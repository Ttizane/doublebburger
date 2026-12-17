// ==========================================================================
// DOUBLE B. BURGERS & D.B. BREW - UTILITY FUNCTIONS
// Depends on: config.js (BUSINESS_CONFIG)
// ==========================================================================

/**
 * Show a toast notification at the bottom-right of the screen.
 * Auto-dismisses after 3.5 seconds.
 * @param {string} message - The message to display.
 */
function showToast(message) {
  const toast = document.getElementById('toastBox');
  const msgElem = document.getElementById('toastMessage');
  if (!toast || !msgElem) return;

  msgElem.innerText = message;
  toast.classList.remove('translate-y-24', 'opacity-0');
  toast.classList.add('translate-y-0', 'opacity-100');

  setTimeout(() => {
    toast.classList.remove('translate-y-0', 'opacity-100');
    toast.classList.add('translate-y-24', 'opacity-0');
  }, 3500);
}

/**
 * Copy the Wi-Fi password to clipboard and show toast feedback.
 */
function copyWifi() {
  navigator.clipboard.writeText(BUSINESS_CONFIG.wifiPassword).then(() => {
    showToast('Password Wi-Fi copiata: ' + BUSINESS_CONFIG.wifiPassword);
  }).catch(() => {
    showToast('Password Wi-Fi: ' + BUSINESS_CONFIG.wifiPassword);
  });
}

/**
 * Initialize scroll reveal animations via IntersectionObserver.
 * Targets elements with: .scroll-reveal, .scroll-reveal-left,
 * .scroll-reveal-right, .scroll-reveal-scale.
 * Supports data-delay attribute for staggered reveals.
 */
function initScrollReveal() {
  const revealItems = document.querySelectorAll(
    '.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale'
  );

  if (!('IntersectionObserver' in window)) {
    revealItems.forEach(el => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.getAttribute('data-delay');
        if (delay) {
          setTimeout(() => {
            el.classList.add('revealed');
          }, parseInt(delay, 10));
        } else {
          el.classList.add('revealed');
        }
        obs.unobserve(el);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  revealItems.forEach(el => observer.observe(el));
}

/**
 * Bind 3D mouse tilt interaction on .pop-card-3d elements.
 */
function bind3DTiltCards() {
  const cards = document.querySelectorAll('.pop-card-3d');
  cards.forEach(card => {
    if (card._tiltBound) return;
    card._tiltBound = true;
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;
      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

