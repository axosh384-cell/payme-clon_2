'use strict';

// DOM Elements
const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

// Header elements
const appHeader = document.querySelector('header');
const headerBar = appHeader?.querySelector('div:first-child');

// Elements
const accountBtn = $('#btnAccount');
const accountModal = $('#accountModal');
const closeAccount = $('#closeAccount');
const bellBtn = $('#btnBell');
const messagesSection = $('#messagesSection');
const searchBtn = $('#btnSearch');
const searchOverlay = $('#searchOverlay');
const searchInput = $('#searchInput');
const toggleBalanceBtn = $('#btnToggleBalance');
const balanceText = $('#balanceText');
// Quick action buttons
const btnCards = $('#btnCards');
const btnGo = $('#btnGo');
const btnQR = $('#btnQR');
// Quick action sections
const cardsSection = $('#cardsSection');
const goSection = $('#goSection');
const qrSection = $('#qrSection');

let balanceHidden = false;

function show(el) {
  el.classList.remove('hidden');
}
function hide(el) {
  el.classList.add('hidden');
}

function showOnly(section) {
  const list = [messagesSection, cardsSection, goSection, qrSection];
  list.forEach((el) => el && hide(el));
  section && show(section);
  // scroll to top under fixed header
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Account modal
accountBtn?.addEventListener('click', () => show(accountModal));
closeAccount?.addEventListener('click', () => hide(accountModal));
accountModal?.addEventListener('click', (e) => {
  if (e.target === accountModal) hide(accountModal);
});

// Bell -> Messages section
bellBtn?.addEventListener('click', () => {
  showOnly(messagesSection);
});

// Search overlay
searchBtn?.addEventListener('click', () => {
  show(searchOverlay);
  setTimeout(() => searchInput?.focus(), 50);
});
searchOverlay?.addEventListener('click', (e) => {
  if (e.target === searchOverlay) hide(searchOverlay);
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    hide(searchOverlay);
    hide(accountModal);
  }
});

// Balance eye toggle
const realBalance = '265 621';
const hiddenBalance = '••• •••';

toggleBalanceBtn?.addEventListener('click', () => {
  balanceHidden = !balanceHidden;
  const suffix = " <span class=\"text-white/90 text-xl align-super\">so'm</span>";
  balanceText.innerHTML = (balanceHidden ? hiddenBalance : realBalance) + suffix;
});

// Optional: playful face wiggle intensify on hover
const face = document.querySelector('.animate-wiggle');
face?.addEventListener('mouseenter', () => {
  face.style.animationDuration = '0.9s';
});
face?.addEventListener('mouseleave', () => {
  face.style.animationDuration = '1.6s';
});

// Quick actions routing
btnCards?.addEventListener('click', () => showOnly(cardsSection));
btnGo?.addEventListener('click', () => showOnly(goSection));
btnQR?.addEventListener('click', () => showOnly(qrSection));

// Header effects completely removed as per user request
if (headerBar) {
  // Remove all background and effect classes
  headerBar.classList.remove('bg-slate-950/90', 'backdrop-blur-md', 'shadow-lg');
}

// =====================

