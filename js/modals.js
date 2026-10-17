// ==========================================================================
// DOUBLE B. BURGERS & D.B. BREW - MODAL DIALOGS
// Depends on: config.js (ALLERGEN_NAMES, BUSINESS_CONFIG), utils.js (showToast)
// ==========================================================================

// ---- Booking / Reservation Modal ----

const bookingModal = document.getElementById('bookingModal');
const resDateInput = document.getElementById('resDate');

// Set minimum selectable date to today
if (resDateInput) {
  const today = new Date().toISOString().split('T')[0];
  resDateInput.min = today;
  resDateInput.value = today;
}

/**
 * Open the booking/reservation modal.
 * @param {string|null} subject - Optional subject context (unused, kept for API compat).
 */
function openBookingModal(subject = null) {
  if (bookingModal) bookingModal.classList.remove('hidden');
}

/**
 * Close the booking/reservation modal.
 */
function closeBookingModal() {
  if (bookingModal) bookingModal.classList.add('hidden');
}

// Close booking modal on backdrop click
if (bookingModal) {
  bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal) closeBookingModal();
  });
}

/**
 * Handle reservation form submission.
 * Formats the data and redirects to WhatsApp with a prefilled message.
 * @param {Event} e - The form submit event.
 */
function handleReservationSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('resName').value.trim();
  const date = document.getElementById('resDate').value;
  const guests = document.getElementById('resGuests').value;
  const time = document.getElementById('resTime').value;

  const dateParts = date ? date.split('-') : [];
  const formattedDate = dateParts.length === 3
    ? `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`
    : date;

  const whatsappText = encodeURIComponent(
    `RICHIESTA PRENOTAZIONE TAVOLO // DOUBLE B. BURGERS\n\nNOME: ${name.toUpperCase()}\nDATA: ${formattedDate}\nORARIO: ${time}\nPERSONE: ${guests}\n\nIn attesa di conferma da parte dello staff. Grazie!`
  );

  closeBookingModal();
  showToast('Apertura WhatsApp per la conferma...');

  setTimeout(() => {
    window.open(`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${whatsappText}`, '_blank');
  }, 400);
}

// ---- Allergen / Dish Detail Modal ----

const allergenModal = document.getElementById('allergenModal');

/**
 * Open the allergen/dish detail modal with the given information.
 * @param {string} title - Dish name.
 * @param {string} desc - Description and ingredients.
 * @param {string} price - Formatted price string (e.g. "€15.00").
 * @param {string[]} allergens - Array of allergen code strings (e.g. ["1", "3", "7"]).
 */
function openAllergenModal(title, desc, price, allergens = []) {
  document.getElementById('modalDishTitle').textContent = title;
  document.getElementById('modalDishPrice').textContent = price;
  document.getElementById('modalDishDesc').textContent = desc;

  const listContainer = document.getElementById('modalAllergenList');
  if (allergens.length === 0) {
    listContainer.innerHTML = '<p class="text-zinc-500 italic">Nessun allergene primario segnalato per questo piatto.</p>';
  } else {
    listContainer.innerHTML = allergens.map(code => `
      <div class="flex items-center gap-2 p-1.5 rounded bg-black/40 border border-white/5">
        <span class="text-pop-yellow font-mono font-bold">[${code}]</span>
        <span>${ALLERGEN_NAMES[code] || 'Altro allergene'}</span>
      </div>
    `).join('');
  }

  if (allergenModal) allergenModal.classList.remove('hidden');
}

/**
 * Close the allergen/dish detail modal.
 */
function closeAllergenModal() {
  if (allergenModal) allergenModal.classList.add('hidden');
}

// Close allergen modal on backdrop click
if (allergenModal) {
  allergenModal.addEventListener('click', (e) => {
    if (e.target === allergenModal) closeAllergenModal();
  });
}
