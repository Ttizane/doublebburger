// ==========================================================================
// DOUBLE B. BURGERS & D.B. BREW - NAVIGATION & TAB SWITCHING
// No dependencies on other JS modules.
// ==========================================================================

// ---- Mobile Menu ----

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

/**
 * Close the mobile navigation drawer.
 * Called from onclick handlers on mobile menu links.
 */
function closeMobileMenu() {
  if (mobileMenu) mobileMenu.classList.add('hidden');
}

// ---- Tap List Filtering ----

/**
 * Filter tap list beer cards by category.
 * @param {string} category - 'all', 'spina', or 'pompa'.
 */
function filterTaps(category) {
  const buttons = document.querySelectorAll('.tap-filter-btn');
  buttons.forEach(btn => {
    if (btn.getAttribute('data-filter') === category) {
      btn.className = 'tap-filter-btn active sticker-badge bg-pop-yellow text-black text-xs font-extrabold uppercase px-3.5 py-2 rounded-lg';
    } else {
      btn.className = 'tap-filter-btn bg-pub-card border border-pub-border text-zinc-300 text-xs font-bold uppercase px-3.5 py-2 rounded-lg hover:border-pop-yellow transition-colors';
    }
  });

  const cards = document.querySelectorAll('.beer-card');
  let visibleIdx = 0;
  cards.forEach(card => {
    const cardCat = card.getAttribute('data-category');
    if (category === 'all' || cardCat === category) {
      card.style.display = 'flex';
      card.style.transitionDelay = `${visibleIdx * 50}ms`;
      card.classList.add('revealed');
      visibleIdx++;
    } else {
      card.style.display = 'none';
    }
  });
}

// ---- Food Menu Tab Switching ----

/**
 * Switch between food menu tab panels with staggered card animations.
 * @param {string} tabId - Tab identifier (burgers200, smash, sandwich, fritti, cucina, dolci, bar).
 */
function switchFoodTab(tabId) {
  // Hide all panels
  document.querySelectorAll('.food-panel').forEach(panel => {
    panel.classList.add('hidden');
  });

  // Reset all tab buttons to inactive state
  document.querySelectorAll('.food-tab-btn').forEach(btn => {
    btn.className = 'food-tab-btn px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all text-zinc-400 hover:text-white';
  });

  // Show target panel and animate cards
  const targetPanel = document.getElementById(`foodPanel-${tabId}`);
  if (targetPanel) {
    targetPanel.classList.remove('hidden');
    const cards = targetPanel.querySelectorAll('.scroll-reveal, .scroll-reveal-scale');
    cards.forEach((card, idx) => {
      card.classList.remove('revealed');
      card.style.transitionDelay = `${idx * 40}ms`;
      requestAnimationFrame(() => {
        card.classList.add('revealed');
      });
    });
  }

  // Highlight active tab button
  const targetBtn = document.getElementById(`tabBtn-${tabId}`);
  if (targetBtn) {
    targetBtn.className = 'food-tab-btn px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all bg-pop-yellow text-black shadow-pop-sm';
  }
}
