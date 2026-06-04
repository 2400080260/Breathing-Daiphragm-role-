// ==========================================
// 1. SIMULATION LOGIC (Lungs & Diaphragm)
// ==========================================
const breathBtn = document.getElementById('breath-btn');
const chestCavity = document.getElementById('chest-cavity');
const statusText = document.getElementById('status-text');

breathBtn.addEventListener('click', () => {
    if (chestCavity.classList.contains('breathe-in')) {
        // Switch to Breathe Out state
        chestCavity.classList.remove('breathe-in');
        chestCavity.classList.add('breathe-out');
        breathBtn.textContent = "Breathe In";
        statusText.textContent = "Exhaling: Diaphragm moves UP (domes), squeezing air out!";
    } else {
        // Switch to Breathe In state
        chestCavity.classList.remove('breathe-out');
        chestCavity.classList.add('breathe-in');
        breathBtn.textContent = "Breathe Out";
        statusText.textContent = "Inhaling: Diaphragm moves DOWN (flattens), pulling air in!";
    }
});

// ==========================================
// 2. EXPANDING CARD LOGIC (Organ Explanations)
// ==========================================
const organCards = document.querySelectorAll('.organ-card');
const modal = document.getElementById('organ-modal');
const closeBtn = document.getElementById('close-btn');

const modalBadge = document.getElementById('modal-badge');
const modalTitle = document.getElementById('modal-title');
const modalFunTitle = document.getElementById('modal-fun-title');
const modalDesc = document.getElementById('modal-desc');

// Set up clicks for all your organ cards
organCards.forEach(card => {
    card.addEventListener('click', () => {
        // Capture attributes directly from HTML data tags
        const title = card.getAttribute('data-title');
        const icon = card.getAttribute('data-icon');
        const funTitle = card.getAttribute('data-fun');
        const description = card.getAttribute('data-desc');

        // Populate elements inside the modal window
        modalBadge.textContent = icon;
        modalTitle.textContent = title;
        modalFunTitle.textContent = `⚡ Role: ${funTitle} ⚡`;
        modalDesc.textContent = description;

        // Open the card overlay smoothly
        modal.classList.add('show');
    });
});

// Close popup logic
closeBtn.addEventListener('click', () => {
    modal.classList.remove('show');
});

// Close popup if background overlay layer gets clicked
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.classList.remove('show');
    }
});