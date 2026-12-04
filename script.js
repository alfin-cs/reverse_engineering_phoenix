const shopBtn = document.getElementById('shop-dropdown-btn');
const shopMenu = document.getElementById('shop-dropdown-menu');
const shopChevron = document.getElementById('shop-chevron');

// Toggle Shop dropdown
shopBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const isHidden = shopMenu.classList.toggle('hidden');
  shopBtn.setAttribute('aria-expanded', String(!isHidden));
  shopChevron.classList.toggle('rotate', !isHidden);
});

// Close dropdown when clicking outside
document.addEventListener('click', () => {
  shopMenu.classList.add('hidden');
  shopBtn.setAttribute('aria-expanded', 'false');
  shopChevron.classList.remove('rotate');
});

// Toggle mobile menu
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});