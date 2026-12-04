// ================= NAVBAR INTERACTIONS =================
const shopBtn = document.getElementById('shop-dropdown-btn');
const shopMenu = document.getElementById('shop-dropdown-menu');
const shopChevron = document.getElementById('shop-chevron');

shopBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const isHidden = shopMenu.classList.toggle('hidden');
  shopBtn.setAttribute('aria-expanded', String(!isHidden));
  shopChevron.classList.toggle('rotate', !isHidden);
});

document.addEventListener('click', () => {
  shopMenu.classList.add('hidden');
  shopBtn.setAttribute('aria-expanded', 'false');
  shopChevron.classList.remove('rotate');
});

const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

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
const heroTextBlock = document.getElementById('hero-text-block');
const heroIndex = document.getElementById('hero-index');
const heroCategory = document.getElementById('hero-category');
const heroTitleTop = document.getElementById('hero-title-top');
const heroTitleBottom = document.getElementById('hero-title-bottom');
const heroSubtitle = document.getElementById('hero-subtitle');
const heroPrimaryBtn = document.getElementById('hero-primary-btn').querySelector('span');

const cycleProgressFill = document.getElementById('cycle-progress-fill');
const cycleCurrentNum = document.getElementById('cycle-current-num');
const cycleCurrentName = document.getElementById('cycle-current-name');
const cycleNextNum = document.getElementById('cycle-next-num');
const cycleNextName = document.getElementById('cycle-next-name');
const cycleNextBtn = document.getElementById('cycle-next-btn');

const totalCards = categories.length;
const angleStep = 360 / totalCards; // 60deg per card
const radius = 360;
const forwardPushZ = 95;
const CYCLE_DURATION_MS = 8000; // 8 seconds per card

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
  const nextData = categories[(index + 1) % totalCards];

  document.documentElement.style.setProperty('--active-color', data.accent);
  document.documentElement.style.setProperty('--active-glow', data.glow);

  heroTextBlock.classList.add('fade-swap');
  setTimeout(() => {
    heroIndex.textContent = data.index;
    heroCategory.textContent = data.category;
    heroTitleTop.textContent = data.titleTop;
    heroTitleTop.classList.toggle('title-top--featured', Boolean(data.featuredTop));
    heroTitleBottom.textContent = data.titleBottom;
    heroSubtitle.textContent = data.subtitle;
    heroPrimaryBtn.textContent = data.cta;

    cycleCurrentNum.textContent = data.num;
    cycleCurrentName.textContent = data.category;
    cycleNextNum.textContent = nextData.num;
    cycleNextName.textContent = nextData.category;

    heroTextBlock.classList.remove('fade-swap');
  }, 140);
}

function goToIndex(index) {
  const normalized = ((index % totalCards) + totalCards) % totalCards;
  activeIndex = normalized;
  cycleElapsedMs = 0;
  cycleProgressFill.style.width = '0%';

  // Shortest angular step to bring normalized card to front (0deg)
  const desired = -normalized * angleStep;
  const diff = ((desired - targetAngle + 540) % 360) - 180;
  targetAngle = targetAngle + diff;
  velocity = 0;

  applyCategoryTheme(activeIndex);
}

// Initialize theme on load
applyCategoryTheme(0);

function animateOrbit(now) {
  const dt = Math.min(100, now - lastTimestamp);
  lastTimestamp = now;

  // Advance 8-second timer & progress bar when not dragging
  if (!isDragging) {
    cycleElapsedMs += dt;
    const progressPct = Math.min(100, (cycleElapsedMs / CYCLE_DURATION_MS) * 100);
    cycleProgressFill.style.width = `${progressPct}%`;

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

    // Curve along orbital path + push forward toward viewer
    const x = Math.sin(thetaRad) * (radius * 1.28);
    const z = Math.cos(thetaRad) * radius - radius + forwardPushZ;

    // Keep card text un-mirrored while giving subtle leftward tilt + gentle vertical bounce
    const faceTiltY = Math.max(-32, Math.min(32, Math.sin(thetaRad) * 32));
    const depthFactor = (Math.cos(thetaRad) + 1) / 2;
    const scale = 0.78 + depthFactor * 0.24;
    const opacity = 0.16 + Math.pow(depthFactor, 1.5) * 0.84;

    // Gentle vertical bounce (no turning in place)
    const bounceY = Math.sin(now * 0.0024 + i * 1.1) * 7;
    const leftTiltZ = -6.5 + depthFactor * 2.0;

    card.style.transform = `translate3d(${x}px, ${bounceY}px, ${z}px) rotateY(${faceTiltY}deg) rotateZ(${leftTiltZ}deg) scale(${scale})`;
    card.style.opacity = opacity.toFixed(3);
    card.style.zIndex = Math.round(depthFactor * 100);
    card.classList.toggle('is-active', i === activeIndex);
  });

  requestAnimationFrame(animateOrbit);
}

// Drag to spin & snap to nearest card
stage.addEventListener('pointerdown', (e) => {
  isDragging = true;
  startX = e.clientX;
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

cycleNextBtn.addEventListener('click', () => goToIndex(activeIndex + 1));
document.getElementById('orbit-prev').addEventListener('click', () => goToIndex(activeIndex - 1));
document.getElementById('orbit-next').addEventListener('click', () => goToIndex(activeIndex + 1));

requestAnimationFrame(animateOrbit);