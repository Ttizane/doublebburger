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
