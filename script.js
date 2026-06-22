const worldsData = {
  seashell: {
    title: 'Sea Shell Core',
    subtitle: 'Coastal Linen Study',
    image: 'THE SMALL SIZE IMAGES/sea_shell_shirt.jpeg',
    accentGlow: 'rgba(220, 235, 245, 0.15)',
    cardGlow: 'rgba(210, 238, 245, 0.58)',
    note: 'Drawn from the unique textures and curves of seashells, this design celebrates the elegance hidden within simple natural forms.',
    detailImages: ['THE SMALL SIZE IMAGES/sea_shell_shirt.jpeg']
  },
  flame: {
    title: 'Chilean Flame',
    subtitle: 'Pyro-Anatomy Geometry',
    image: 'THE SMALL SIZE IMAGES/chilean_flame_2.jpeg',
    accentGlow: 'rgba(255, 90, 95, 0.12)',
    cardGlow: 'rgba(255, 112, 74, 0.62)',
    note: 'Drawn from the striking colors and energy of the Chilean flame flower. The design explores movement, intensity, and the way nature creates bold statements without saying a word.',
    detailImages: ['THE SMALL SIZE IMAGES/chilean flame 1.jpeg', 'THE SMALL SIZE IMAGES/Chilean flame 3.jpeg']
  },
  boug: {
    title: 'Bougainvillea Flux',
    subtitle: 'Chroma-Petal Flow',
    image: 'THE SMALL SIZE IMAGES/bougainvillea_flux.jpeg',
    accentGlow: 'rgba(255, 180, 200, 0.15)',
    cardGlow: 'rgba(242, 78, 156, 0.6)',
    note: 'Inspired by the vibrant bougainvillea that brightens everyday streets and walls. This design captures the contrast between delicate beauty and resilience, celebrating how something simple can transform its surroundings.',
    detailImages: ['THE SMALL SIZE IMAGES/filtered_boug 2.jpeg']
  },
  identity: {
    title: 'Identity',
    subtitle: 'Identity Study',
    image: 'THE SMALL SIZE IMAGES/identity 3.jpeg',
    accentGlow: 'rgba(185, 188, 205, 0.15)',
    cardGlow: 'rgba(205, 210, 230, 0.56)',
    note: 'Built around the uniqueness of a fingerprint, this design reflects individuality and self-expression. A reminder that every person carries a story, perspective, and mark that cannot be replicated.',
    detailImages: ['THE SMALL SIZE IMAGES/Identity 2.jpeg', 'THE SMALL SIZE IMAGES/identity 1.jpeg']
  },
  formal: {
    title: 'Formal Floral',
    subtitle: 'Floral Structure Study',
    image: 'THE SMALL SIZE IMAGES/514.jpeg',
    accentGlow: 'rgba(230, 205, 170, 0.14)',
    cardGlow: 'rgba(235, 210, 175, 0.58)',
    note: 'A blend of structure and nature. Geometric grids meet hibiscus forms, creating a balance between order and organic expression. The design explores how contrast can exist in harmony.',
    detailImages: ['THE SMALL SIZE IMAGES/513.jpeg']
  },
  dual: {
    title: 'Dual Nature',
    subtitle: 'Contrast Study',
    image: 'THE SMALL SIZE IMAGES/shirt_greek_floor_instagram_4k.jpeg',
    accentGlow: 'rgba(160, 205, 210, 0.14)',
    cardGlow: 'rgba(160, 210, 210, 0.56)',
    note: 'Combining the fluid movement of dolphins with the intensity of a snake, this design brings together two opposing energies. A study of contrast, adaptability, and coexistence.',
    detailImages: ['THE SMALL SIZE IMAGES/instagram_4k_post.jpeg', 'THE SMALL SIZE IMAGES/shirt_back_instagram_4k.jpeg']
  },
  drift: {
    title: 'Drift',
    subtitle: 'Motion Study',
    image: 'THE SMALL SIZE IMAGES/433 (1).jpeg',
    accentGlow: 'rgba(195, 215, 225, 0.14)',
    cardGlow: 'rgba(205, 224, 232, 0.58)',
    note: 'A utility-inspired piece softened by flowing embroidery and aquatic forms. The fish motif introduces movement and freedom, contrasting the structured nature of denim.',
    detailImages: ['THE SMALL SIZE IMAGES/431.jpeg', 'THE SMALL SIZE IMAGES/432.jpeg']
  },
  quiet: {
    title: 'Quiet Presence',
    subtitle: 'Presence Study',
    image: 'THE SMALL SIZE IMAGES/346.jpeg',
    accentGlow: 'rgba(220, 220, 220, 0.13)',
    cardGlow: 'rgba(230, 230, 230, 0.5)',
    note: 'Inspired by the overlooked beauty of small creatures. The soft color palette and bold form transform an ordinary insect into a calm yet striking visual statement.',
    detailImages: ['THE SMALL SIZE IMAGES/347.jpeg', 'THE SMALL SIZE IMAGES/process-5.jpeg']
  },
  originality: {
    title: 'Originality Is Alive',
    subtitle: 'Originality Study',
    image: 'THE SMALL SIZE IMAGES/org.jpeg',
    accentGlow: 'rgba(235, 210, 160, 0.13)',
    cardGlow: 'rgba(238, 216, 170, 0.55)',
    note: 'A fusion of human and animal features, celebrating individuality beyond conventional ideas of perfection. The design reflects the belief that uniqueness, flaws, and differences are what make us memorable.',
    detailImages: ['THE SMALL SIZE IMAGES/411.jpeg', 'THE SMALL SIZE IMAGES/ChatGPT Image Jun 13, 2026, 09_38_29 PM.jpeg']
  },
  openheart: {
    title: 'Open Heart',
    subtitle: 'Emotional Connection Study',
    image: 'THE SMALL SIZE IMAGES/899 2.jpeg',
    accentGlow: 'rgba(255, 130, 145, 0.13)',
    cardGlow: 'rgba(255, 130, 145, 0.56)',
    note: 'A heart emerging from the chest pocket symbolizes openness, honesty, and emotional connection. The heartbeat graphic on the back serves as a reminder to lead with curiosity, empathy, and authenticity.',
    detailImages: ['THE SMALL SIZE IMAGES/699 2.jpeg']
  }
};

const cursor = document.getElementById('custom-cursor');
const homepageWorld = document.getElementById('homepage-world');
const universeDimension = document.getElementById('shirt-universe-dimension');
const dimensionContent = document.getElementById('dimension-dynamic-content');
const exitButton = document.querySelector('.exit-dimension-btn');
const portals = document.querySelectorAll('.interactive-portal');
const hoverTargets = document.querySelectorAll('a, button, .process-image');

const root = document.documentElement;
const pointer = {
  x: window.innerWidth / 2,
  y: window.innerHeight / 2
};

portals.forEach((portal) => {
  const targetWorld = worldsData[portal.dataset.shirt];
  const image = portal.querySelector('img');

  if (targetWorld && image) {
    image.src = targetWorld.image;
    portal.style.setProperty('--card-glow', targetWorld.cardGlow);
  }
});

document.addEventListener('mousemove', (event) => {
  pointer.x = event.clientX;
  pointer.y = event.clientY;
}, { passive: true });

function renderPointerMotion() {
  root.style.setProperty('--cursor-screen-x', `${pointer.x}px`);
  root.style.setProperty('--cursor-screen-y', `${pointer.y}px`);

  requestAnimationFrame(renderPointerMotion);
}

renderPointerMotion();

hoverTargets.forEach((target) => {
  target.addEventListener('mouseenter', () => cursor?.classList.add('hover-active'));
  target.addEventListener('mouseleave', () => cursor?.classList.remove('hover-active'));
  target.addEventListener('focus', () => cursor?.classList.add('hover-active'));
  target.addEventListener('blur', () => cursor?.classList.remove('hover-active'));
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

function openWorld(worldKey) {
  const targetWorld = worldsData[worldKey];
  if (!targetWorld || !dimensionContent || !universeDimension) return;
  const detailImages = targetWorld.detailImages?.map((imagePath) => `
        <figure class="dimension-detail-image">
          <img src="${imagePath}" alt="${targetWorld.title}">
        </figure>
      `).join('') ?? '';

  dimensionContent.innerHTML = `
    <div class="dimension-hero-layout" style="background-image: url('${targetWorld.image}');">
      <div class="dim-title-block">
        <p class="dim-kicker">${targetWorld.subtitle}</p>
        <h1>${targetWorld.title}</h1>
      </div>
    </div>
    <div class="dimension-details" style="box-shadow: 0 -100px 100px ${targetWorld.accentGlow};">
      <p>${targetWorld.note}</p>
      <div class="dimension-image-grid ${targetWorld.detailImages?.length === 1 ? 'single-image' : ''}">
        ${detailImages}
      </div>
    </div>
  `;

  universeDimension.scrollTop = 0;
  universeDimension.classList.add('active');
  universeDimension.setAttribute('aria-hidden', 'false');
  homepageWorld?.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = 'hidden';
  exitButton?.focus();
}

function closeWorld() {
  if (!universeDimension) return;

  universeDimension.classList.remove('active');
  universeDimension.setAttribute('aria-hidden', 'true');
  homepageWorld?.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'auto';
}

portals.forEach((portal) => {
  portal.addEventListener('click', () => openWorld(portal.dataset.shirt));
});

exitButton?.addEventListener('click', closeWorld);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && universeDimension?.classList.contains('active')) {
    closeWorld();
  }
});
