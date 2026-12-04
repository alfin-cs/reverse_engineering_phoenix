// ================= NEXORA NAVBAR INTERACTIONS =================
function openShopDropdown() {
  try {
    const header = document.getElementById('mainNavbarHeader');
    const menu = document.getElementById('shopDropdownMenu');
    const chevron = document.getElementById('shopChevron');
    const btn = document.getElementById('shopMenuBtn');

    if (header) header.classList.add('shop-bar-inverted');
    if (menu) menu.classList.remove('hidden');
    if (chevron) chevron.classList.add('rotate-180');
    if (btn) btn.setAttribute('aria-expanded', 'true');
  } catch (err) {
    console.error('Failed to open Shop dropdown:', err);
  }
}

function closeShopDropdown() {
  try {
    const header = document.getElementById('mainNavbarHeader');
    const menu = document.getElementById('shopDropdownMenu');
    const chevron = document.getElementById('shopChevron');
    const btn = document.getElementById('shopMenuBtn');

    if (header) header.classList.remove('shop-bar-inverted');
    if (menu) menu.classList.add('hidden');
    if (chevron) chevron.classList.remove('rotate-180');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  } catch (err) {
    console.error('Failed to close Shop dropdown:', err);
  }
}

function toggleShopDropdown() {
  const menu = document.getElementById('shopDropdownMenu');
  if (!menu) return;

  if (menu.classList.contains('hidden')) {
    openShopDropdown();
  } else {
    closeShopDropdown();
  }
}

document.addEventListener('click', (event) => {
  const container = document.getElementById('shopDropdownContainer');
  if (container && !container.contains(event.target)) {
    closeShopDropdown();
  }
});

function handleSearchInput(val) {
  const clearBtn = document.getElementById('clearSearchBtn');
  if (clearBtn) {
    clearBtn.classList.toggle('hidden', val.trim().length === 0);
  }
  if (typeof window.onNexoraSearch === 'function') {
    window.onNexoraSearch(val);
  }
}

function clearSearch() {
  const input = document.getElementById('globalSearchInput');
  if (!input) return;

  input.value = '';
  handleSearchInput('');
  input.focus();
}

function selectCategory(category) {
  closeShopDropdown();
  const matchIdx = categories.findIndex(
    (c) => c.category.toLowerCase() === category.toLowerCase()
  );
  if (matchIdx !== -1) {
    goToIndex(matchIdx);
  }
  if (typeof window.onNexoraSelectCategory === 'function') {
    window.onNexoraSelectCategory(category);
  }
}

function filterByTag(tag) {
  closeShopDropdown();
  if (typeof window.onNexoraFilterTag === 'function') {
    window.onNexoraFilterTag(tag);
  }
}

function resetNavbarFilters() {
  closeShopDropdown();
  goToIndex(0);
  if (typeof window.onNexoraResetFilters === 'function') {
    window.onNexoraResetFilters();
  }
}

function openDrawer(type) {
  if (typeof window.onNexoraOpenDrawer === 'function') {
    window.onNexoraOpenDrawer(type);
  }
}

function openSignInModal() {
  if (typeof window.onNexoraOpenSignIn === 'function') {
    window.onNexoraOpenSignIn();
  }
}

// ================= ALIGN CAROUSEL WITH "OFFERS" =================
const offersLink = document.getElementById('nav-offers-link');
const heroRight = document.getElementById('hero-right');
const heroLeft = document.querySelector('.hero-left');

function alignCarouselToOffers() {
  if (window.innerWidth <= 1100 || !offersLink || !heroRight) {
    if (heroLeft) heroLeft.style.width = '';
    if (heroRight) {
      heroRight.style.width = '';
      heroRight.style.flex = '';
    }
    return;
  }

  const offersRect = offersLink.getBoundingClientRect();
  const gapAfterOffers = 24;
  const targetLeftEdge = offersRect.right + gapAfterOffers;
  const rightColumnWidth = Math.max(460, window.innerWidth - targetLeftEdge - 24);

  heroRight.style.flex = `0 0 ${rightColumnWidth}px`;
  heroRight.style.width = `${rightColumnWidth}px`;
}

window.addEventListener('resize', alignCarouselToOffers);
window.addEventListener('DOMContentLoaded', alignCarouselToOffers);
alignCarouselToOffers();

// ================= TWO-ROW MARQUEE POPULATION =================
const perkSentences = [
  'no-cost EMI on cards',
  'ships in 24 hours',
  '7-day replacement',
  'Genuine serial numbers',
  'Free express delivery over 50000'
];

function buildMarqueeGroup() {
  const group = document.createElement('div');
  group.className = 'marquee-group';

  perkSentences.forEach((sentence) => {
    const span = document.createElement('span');
    span.className = 'marquee-item';
    span.textContent = sentence;
    group.appendChild(span);

    const dot = document.createElement('span');
    dot.className = 'marquee-dot';
    dot.setAttribute('aria-hidden', 'true');
    group.appendChild(dot);
  });

  return group;
}

const topTrack = document.getElementById('marquee-track-top');
const bottomTrack = document.getElementById('marquee-track-bottom');

if (topTrack && bottomTrack) {
  for (let i = 0; i < 4; i++) {
    topTrack.appendChild(buildMarqueeGroup());
    bottomTrack.appendChild(buildMarqueeGroup());
  }
}

// ================= TEXT SCROLL HIGHLIGHT SETUP =================
const highlightCopyEl = document.getElementById('scroll-highlight-copy');
let highlightWordSpans = [];

if (highlightCopyEl) {
  const rawText = highlightCopyEl.textContent.trim();
  const tokens = rawText.split(/\s+/);
  highlightCopyEl.innerHTML = tokens
    .map((token) => `<span class="scroll-word">${token}</span>`)
    .join(' ');
  highlightWordSpans = Array.from(highlightCopyEl.querySelectorAll('.scroll-word'));
}

// ================= SCROLL PROGRESS: HERO TEXT FADES, CARDS SHRINK & TEXT HIGHLIGHTS =================
const heroSection = document.querySelector('.hero-section');
const heroScrollText = document.getElementById('hero-scroll-text');
const countdownStripEl = document.getElementById('countdown-strip');

let scrollCardScale = 1;

function updateScrollEffects() {
  if (heroSection) {
    const rect = heroSection.getBoundingClientRect();
    const scrollableDistance = Math.max(1, heroSection.offsetHeight * 0.65);
    const scrolled = Math.min(scrollableDistance, Math.max(0, -rect.top));
    const progress = scrolled / scrollableDistance;

    const textOpacity = Math.max(0, 1 - progress * 1.45);
    const textShiftY = -progress * 28;
    if (heroScrollText) {
      heroScrollText.style.opacity = textOpacity.toFixed(3);
      heroScrollText.style.transform = `translate3d(0, ${textShiftY.toFixed(1)}px, 0)`;
    }

    if (countdownStripEl) {
      countdownStripEl.style.opacity = Math.max(0.15, 1 - progress * 0.85).toFixed(3);
    }

    scrollCardScale = Math.max(0.62, 1 - progress * 0.35);
  }

  if (highlightCopyEl && highlightWordSpans.length > 0) {
    const copyRect = highlightCopyEl.getBoundingClientRect();
    const viewportH = window.innerHeight;
    const startPoint = viewportH * 0.85;
    const endPoint = viewportH * 0.3;
    const rawProgress = (startPoint - copyRect.top) / Math.max(1, startPoint - endPoint);
    const clampedProgress = Math.max(0, Math.min(1, rawProgress));
    const litCount = Math.round(clampedProgress * highlightWordSpans.length);

    highlightWordSpans.forEach((wordSpan, idx) => {
      wordSpan.classList.toggle('is-lit', idx < litCount);
    });
  }
}

window.addEventListener('scroll', updateScrollEffects, { passive: true });
window.addEventListener('resize', updateScrollEffects);
updateScrollEffects();

// ================= 6-CARD 3D ORBITAL REEL CAROUSEL (8s CYCLE) =================
const categories = [
  {
    index: '01 / 06',
    num: '01',
    category: 'smartphones',
    titleTop: 'pocket-sized',
    titleBottom: 'flagships',
    featuredTop: true,
    subtitle: 'Flagship cameras, titanium frames, all-day silicon',
    cta: 'shop smartphones',
    tag: 'Pro Series',
    accent: '#3b82f6',
    glow: 'rgba(59, 130, 246, 0.38)',
    gradient: 'radial-gradient(circle at 30% 20%, #3b82f6 0%, #1d4ed8 45%, #09090b 100%)'
  },
  {
    index: '02 / 06',
    num: '02',
    category: 'custom rigs',
    titleTop: 'built for',
    titleBottom: 'zero bottlenecks',
    featuredTop: false,
    subtitle: 'Liquid-cooled towers, overclocked GPUs, whisper-quiet airflow',
    cta: 'shop custom rigs',
    tag: 'RTX Ready',
    accent: '#a855f7',
    glow: 'rgba(168, 85, 247, 0.38)',
    gradient: 'radial-gradient(circle at 70% 25%, #a855f7 0%, #581c87 48%, #09090b 100%)'
  },
  {
    index: '03 / 06',
    num: '03',
    category: 'graphics cards',
    titleTop: 'next-gen',
    titleBottom: 'ray tracing',
    featuredTop: false,
    subtitle: 'Frame-gen architecture, high-bandwidth VRAM, triple-fan cooling',
    cta: 'shop GPUs',
    tag: 'In Stock',
    accent: '#10b981',
    glow: 'rgba(16, 185, 129, 0.38)',
    gradient: 'radial-gradient(circle at 50% 20%, #10b981 0%, #065f46 48%, #09090b 100%)'
  },
  {
    index: '04 / 06',
    num: '04',
    category: 'ultrabooks',
    titleTop: 'featherweight',
    titleBottom: 'workstations',
    featuredTop: false,
    subtitle: '120Hz OLED displays, CNC aluminum chassis, 18-hour battery',
    cta: 'shop laptops',
    tag: 'Creator Pick',
    accent: '#06b6d4',
    glow: 'rgba(6, 182, 212, 0.38)',
    gradient: 'radial-gradient(circle at 25% 30%, #06b6d4 0%, #155e75 48%, #09090b 100%)'
  },
  {
    index: '05 / 06',
    num: '05',
    category: 'spatial audio',
    titleTop: 'studio-grade',
    titleBottom: 'immersion',
    featuredTop: false,
    subtitle: 'Lossless wireless drivers, adaptive ANC, zero-latency DACs',
    cta: 'shop audio',
    tag: 'Hi-Res',
    accent: '#f59e0b',
    glow: 'rgba(245, 158, 11, 0.38)',
    gradient: 'radial-gradient(circle at 70% 20%, #f59e0b 0%, #92400e 48%, #09090b 100%)'
  },
  {
    index: '06 / 06',
    num: '06',
    category: 'oled monitors',
    titleTop: '240Hz pure',
    titleBottom: 'contrast',
    featuredTop: false,
    subtitle: '0.03ms response time, true blacks, factory-calibrated color',
    cta: 'shop monitors',
    tag: 'UltraWide',
    accent: '#ec4899',
    glow: 'rgba(236, 72, 153, 0.38)',
    gradient: 'radial-gradient(circle at 40% 20%, #ec4899 0%, #831843 48%, #09090b 100%)'
  }
];

const stage = document.getElementById('orbital-stage');
const ring = document.getElementById('orbital-ring');
const countdownStrip = document.getElementById('countdown-strip');
const heroTextBlock = document.getElementById('hero-text-block');
const heroIndex = document.getElementById('hero-index');
const heroCategory = document.getElementById('hero-category');
const heroTitleTop = document.getElementById('hero-title-top');
const heroTitleBottom = document.getElementById('hero-title-bottom');
const heroSubtitle = document.getElementById('hero-subtitle');
const heroPrimaryBtn = document.getElementById('hero-primary-btn').querySelector('span');

const totalCards = categories.length;
const angleStep = 360 / totalCards;
const radius = 360;
const forwardPushZ = 95;
const CYCLE_DURATION_MS = 8000;

const countdownSlots = categories.map((item, i) => {
  const slot = document.createElement('button');
  slot.type = 'button';
  slot.className = 'countdown-slot';
  slot.innerHTML = `
    <div class="countdown-bar-bg">
      <div class="countdown-bar-fill"></div>
    </div>
    <div class="countdown-meta">
      <span class="countdown-num">${item.num}</span>
      <span class="countdown-label">${item.category}</span>
    </div>
  `;
  slot.addEventListener('click', () => goToIndex(i));
  countdownStrip.appendChild(slot);
  return {
    slot,
    barFill: slot.querySelector('.countdown-bar-fill')
  };
});

const cardElements = categories.map((item, i) => {
  const card = document.createElement('div');
  card.className = 'reel-card';
  card.innerHTML = `
    <div class="reel-card-inner">
      <div class="reel-visual" style="background: ${item.gradient};"></div>
      <div class="reel-overlay">
        <span class="reel-top-tag">${item.tag}</span>
        <div class="reel-bottom">
          <span class="reel-label">${item.category}</span>
          <span class="reel-num">${item.num}</span>
        </div>
      </div>
    </div>
  `;

  card.addEventListener('click', () => {
    if (Math.abs(dragDistance) > 6) return;
    goToIndex(i);
  });

  ring.appendChild(card);
  return card;
});

let activeIndex = 0;
let currentAngle = 0;
let targetAngle = 0;
let velocity = 0;
let isDragging = false;
let lastX = 0;
let dragDistance = 0;
let cycleElapsedMs = 0;
let lastTimestamp = performance.now();

function applyCategoryTheme(index) {
  const data = categories[index];

  document.documentElement.style.setProperty('--active-color', data.accent);
  document.documentElement.style.setProperty('--active-glow', data.glow);

  countdownSlots.forEach((entry, idx) => {
    entry.slot.classList.toggle('is-active', idx === index);
    if (idx !== index) {
      entry.barFill.style.width = '0%';
    }
  });

  heroTextBlock.classList.add('fade-swap');
  setTimeout(() => {
    heroIndex.textContent = data.index;
    heroCategory.textContent = data.category;
    heroTitleTop.textContent = data.titleTop;
    heroTitleTop.classList.toggle('title-top--featured', Boolean(data.featuredTop));
    heroTitleBottom.textContent = data.titleBottom;
    heroSubtitle.textContent = data.subtitle;
    heroPrimaryBtn.textContent = data.cta;
    heroTextBlock.classList.remove('fade-swap');
  }, 140);
}

function goToIndex(index) {
  const normalized = ((index % totalCards) + totalCards) % totalCards;
  activeIndex = normalized;
  cycleElapsedMs = 0;

  countdownSlots.forEach((entry) => {
    entry.barFill.style.width = '0%';
  });

  const desired = -normalized * angleStep;
  const diff = ((desired - targetAngle + 540) % 360) - 180;
  targetAngle = targetAngle + diff;
  velocity = 0;

  applyCategoryTheme(activeIndex);
}

applyCategoryTheme(0);

function animateOrbit(now) {
  const dt = Math.min(100, now - lastTimestamp);
  lastTimestamp = now;

  if (!isDragging) {
    cycleElapsedMs += dt;
    const progressPct = Math.min(100, (cycleElapsedMs / CYCLE_DURATION_MS) * 100);
    if (countdownSlots[activeIndex]) {
      countdownSlots[activeIndex].barFill.style.width = `${progressPct}%`;
    }

    if (cycleElapsedMs >= CYCLE_DURATION_MS) {
      goToIndex(activeIndex + 1);
    }
  }

  if (!isDragging && Math.abs(velocity) > 0.02) {
    targetAngle += velocity;
    velocity *= 0.9;
  }

  currentAngle += (targetAngle - currentAngle) * 0.11;

  cardElements.forEach((card, i) => {
    const thetaDeg = currentAngle + i * angleStep;
    const thetaRad = (thetaDeg * Math.PI) / 180;

    const x = Math.sin(thetaRad) * (radius * 1.28);
    const z = Math.cos(thetaRad) * radius - radius + forwardPushZ;

    const faceTiltY = Math.max(-32, Math.min(32, Math.sin(thetaRad) * 32));
    const depthFactor = (Math.cos(thetaRad) + 1) / 2;
    const scale = (0.78 + depthFactor * 0.24) * scrollCardScale;
    const opacity = 0.16 + Math.pow(depthFactor, 1.5) * 0.84;

    const rearLiftY = -(1 - depthFactor) * 14;
    const bounceY = Math.sin(now * 0.0024 + i * 1.1) * 3;
    const y = rearLiftY + bounceY;
    const tiltDeg = -2;

    card.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${faceTiltY}deg) rotateZ(${tiltDeg}deg) scale(${scale.toFixed(4)})`;
    card.style.opacity = opacity.toFixed(3);
    card.style.zIndex = Math.round(depthFactor * 100);
    card.classList.toggle('is-active', i === activeIndex);
  });

  requestAnimationFrame(animateOrbit);
}

stage.addEventListener('pointerdown', (e) => {
  isDragging = true;
  lastX = e.clientX;
  dragDistance = 0;
  velocity = 0;
});

window.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const dx = e.clientX - lastX;
  dragDistance += Math.abs(dx);
  lastX = e.clientX;
  targetAngle += dx * 0.32;
  velocity = dx * 0.2;
});

window.addEventListener('pointerup', () => {
  if (!isDragging) return;
  isDragging = false;
  const nearest = Math.round(-targetAngle / angleStep);
  goToIndex(nearest);
});

requestAnimationFrame(animateOrbit);