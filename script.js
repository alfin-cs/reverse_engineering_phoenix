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

// ================= 6-CARD 3D ORBITAL REEL CAROUSEL =================
const categories = [
  {
    index: '01 / 06',
    num: '01',
    category: 'smartphones',
    title: 'pocket-sized\nflagships',
    subtitle: 'Flagship cameras, titanium frames, all-day silicon',
    cta: 'shop smartphones',
    tag: 'Pro Series',
    gradient: 'radial-gradient(circle at 30% 20%, #3b82f6 0%, #1e1b4b 55%, #09090b 100%)'
  },
  {
    index: '02 / 06',
    num: '02',
    category: 'custom rigs',
    title: 'built for\nzero bottlenecks',
    subtitle: 'Liquid-cooled towers, overclocked GPUs, whisper-quiet airflow',
    cta: 'shop custom rigs',
    tag: 'RTX Ready',
    gradient: 'radial-gradient(circle at 70% 25%, #8b5cf6 0%, #1e1b4b 55%, #09090b 100%)'
  },
  {
    index: '03 / 06',
    num: '03',
    category: 'graphics cards',
    title: 'next-gen\nray tracing',
    subtitle: 'Frame-gen architecture, high-bandwidth VRAM, triple-fan cooling',
    cta: 'shop GPUs',
    tag: 'In Stock',
    gradient: 'radial-gradient(circle at 50% 20%, #10b981 0%, #064e3b 55%, #09090b 100%)'
  },
  {
    index: '04 / 06',
    num: '04',
    category: 'ultrabooks',
    title: 'featherweight\nworkstations',
    subtitle: '120Hz OLED displays, CNC aluminum chassis, 18-hour battery',
    cta: 'shop laptops',
    tag: 'Creator Pick',
    gradient: 'radial-gradient(circle at 25% 30%, #0ea5e9 0%, #0f172a 55%, #09090b 100%)'
  },
  {
    index: '05 / 06',
    num: '05',
    category: 'spatial audio',
    title: 'studio-grade\nimmersion',
    subtitle: 'Lossless wireless drivers, adaptive ANC, zero-latency DACs',
    cta: 'shop audio',
    tag: 'Hi-Res',
    gradient: 'radial-gradient(circle at 70% 20%, #f59e0b 0%, #451a03 55%, #09090b 100%)'
  },
  {
    index: '06 / 06',
    num: '06',
    category: 'oled monitors',
    title: '240Hz pure\ncontrast',
    subtitle: '0.03ms response time, true blacks, factory-calibrated color',
    cta: 'shop monitors',
    tag: 'UltraWide',
    gradient: 'radial-gradient(circle at 40% 20%, #ec4899 0%, #500724 55%, #09090b 100%)'
  }
];

const stage = document.getElementById('orbital-stage');
const ring = document.getElementById('orbital-ring');
const heroLeft = document.getElementById('hero-text-block');
const heroIndex = document.getElementById('hero-index');
const heroCategory = document.getElementById('hero-category');
const heroTitle = document.getElementById('hero-title');
const heroSubtitle = document.getElementById('hero-subtitle');
const heroPrimaryBtn = document.getElementById('hero-primary-btn').querySelector('span');

const totalCards = categories.length;
const angleStep = 360 / totalCards; // 60deg per card
const radius = 310; // Controls how strongly side cards curve backwards into depth

// Build the 6 Reel cards
const cardElements = categories.map((item, i) => {
  const card = document.createElement('div');
  card.className = 'reel-card';
  card.innerHTML = `
    <div class="reel-visual" style="background: ${item.gradient};"></div>
    <div class="reel-overlay">
      <span class="reel-top-tag">${item.tag}</span>
      <div class="reel-bottom">
        <span class="reel-label">${item.category}</span>
        <span class="reel-num">${item.num}</span>
      </div>
    </div>
  `;

  // Clicking a side card smoothly spins it to the front
  card.addEventListener('click', () => {
    if (Math.abs(dragDistance) > 6) return;
    snapToCard(i);
  });

  ring.appendChild(card);
  return card;
});

// Physics & rotation state
let currentAngle = 0;
let targetAngle = 0;
let velocity = 0;
let isDragging = false;
let startX = 0;
let lastX = 0;
let dragDistance = 0;
let activeIndex = 0;
let autoSpinPaused = false;

function updateHeroText(index) {
  if (index === activeIndex) return;
  activeIndex = index;
  const data = categories[index];

  heroLeft.classList.add('fade-swap');
  setTimeout(() => {
    heroIndex.textContent = data.index;
    heroCategory.textContent = data.category;
    heroTitle.innerHTML = data.title.replace('\n', '<br />');
    heroSubtitle.textContent = data.subtitle;
    heroPrimaryBtn.textContent = data.cta;
    heroLeft.classList.remove('fade-swap');
  }, 140);
}

function snapToCard(index) {
  const desired = -index * angleStep;
  // Take shortest rotational path
  const diff = ((desired - currentAngle + 540) % 360) - 180;
  targetAngle = currentAngle + diff;
  velocity = 0;
}

// Render loop for smooth 60fps 3D convex cylinder orbit
function animateOrbit() {
  if (!isDragging) {
    if (Math.abs(velocity) > 0.02) {
      targetAngle += velocity;
      velocity *= 0.92; // Friction damping
      // Snap cleanly once momentum slows down
      if (Math.abs(velocity) <= 0.15) {
        const nearestIndex = Math.round(-targetAngle / angleStep);
        targetAngle = -nearestIndex * angleStep;
        velocity = 0;
      }
    } else if (!autoSpinPaused) {
      // Gentle ambient drift when idle
      targetAngle -= 0.08;
    }
  }

  currentAngle += (targetAngle - currentAngle) * 0.12;

  let closestIndex = 0;
  let maxZ = -Infinity;

  cardElements.forEach((card, i) => {
    const thetaDeg = currentAngle + i * angleStep;
    const thetaRad = (thetaDeg * Math.PI) / 180;

    // Convex cylinder math: front card at +radius, side cards curve backwards (-Z)
    const x = Math.sin(thetaRad) * (radius * 1.12);
    const z = Math.cos(thetaRad) * radius - radius;
    const rotateY = thetaDeg * 0.85; // Curves card faces backward away from center

    // Depth-based scale & opacity (front card crisp, rear cards dimmed & blurred)
    const depthFactor = (Math.cos(thetaRad) + 1) / 2; // 1 at front, 0 at back
    const scale = 0.78 + depthFactor * 0.22;
    const opacity = 0.18 + Math.pow(depthFactor, 1.4) * 0.82;

    card.style.transform = `translate3d(${x}px, 0px, ${z}px) rotateY(${rotateY}deg) scale(${scale})`;
    card.style.opacity = opacity.toFixed(3);
    card.style.zIndex = Math.round(depthFactor * 100);

    if (z > maxZ) {
      maxZ = z;
      closestIndex = i;
    }
  });

  cardElements.forEach((card, i) => {
    card.classList.toggle('is-active', i === closestIndex);
  });

  updateHeroText(closestIndex);
  requestAnimationFrame(animateOrbit);
}

// Pointer / Touch drag-to-spin
stage.addEventListener('pointerdown', (e) => {
  isDragging = true;
  autoSpinPaused = true;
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
  targetAngle += dx * 0.35;
  velocity = dx * 0.25;
});

window.addEventListener('pointerup', () => {
  if (!isDragging) return;
  isDragging = false;
  if (Math.abs(velocity) < 0.2) {
    const nearestIndex = Math.round(-targetAngle / angleStep);
    targetAngle = -nearestIndex * angleStep;
  }
});

// Pause auto-drift while hovering so user can inspect cards
stage.addEventListener('mouseenter', () => { autoSpinPaused = true; });
stage.addEventListener('mouseleave', () => { if (!isDragging) autoSpinPaused = false; });

// Arrow buttons
document.getElementById('orbit-prev').addEventListener('click', () => {
  autoSpinPaused = true;
  const currentStep = Math.round(-targetAngle / angleStep);
  targetAngle = -(currentStep - 1) * angleStep;
});

document.getElementById('orbit-next').addEventListener('click', () => {
  autoSpinPaused = true;
  const currentStep = Math.round(-targetAngle / angleStep);
  targetAngle = -(currentStep + 1) * angleStep;
});

// Start animation
animateOrbit();