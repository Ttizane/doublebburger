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
      btn.className = 'tap-filter-btn active pop-btn sticker-badge bg-pop-yellow text-ink-950 font-mono font-bold text-xs uppercase px-4 py-2 ink-border shadow-pop-sm';
    } else {
      btn.className = 'tap-filter-btn pop-btn bg-ink-900 border-2 border-pop-cream/40 text-pop-cream font-mono font-bold text-xs uppercase px-4 py-2 shadow-pop-sm hover:border-pop-yellow hover:text-pop-yellow transition-colors';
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
  if (typeof bind3DTiltCards === 'function') bind3DTiltCards();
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
    btn.className = 'food-tab-btn pop-btn px-2 sm:px-2.5 xl:px-3 py-2 font-mono font-bold text-[10.5px] sm:text-[11px] xl:text-xs uppercase tracking-tight transition-all text-pop-cream/70 hover:text-pop-yellow hover:bg-ink-800 border-2 border-transparent shrink-0 whitespace-nowrap';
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

  // Highlight active tab button and scroll into view smoothly only on mobile
  const targetBtn = document.getElementById(`tabBtn-${tabId}`);
  const scroller = document.getElementById('foodTabsScroller');
  if (targetBtn) {
    targetBtn.className = 'food-tab-btn active pop-btn px-2 sm:px-2.5 xl:px-3 py-2 font-mono font-bold text-[10.5px] sm:text-[11px] xl:text-xs uppercase tracking-tight transition-all bg-pop-yellow text-ink-950 ink-border shadow-pop-sm shrink-0 whitespace-nowrap';
    if (window.innerWidth < 1024) {
      targetBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    } else if (scroller) {
      scroller.scrollLeft = 0;
    }
  }

  if (typeof bind3DTiltCards === 'function') bind3DTiltCards();
}

// Reset food tabs horizontal scroll offset when switching to desktop
window.addEventListener('resize', () => {
  if (window.innerWidth >= 1024) {
    const scroller = document.getElementById('foodTabsScroller');
    if (scroller) scroller.scrollLeft = 0;
  }
});
window.addEventListener('DOMContentLoaded', () => {
  if (window.innerWidth >= 1024) {
    const scroller = document.getElementById('foodTabsScroller');
    if (scroller) scroller.scrollLeft = 0;
  }
});

