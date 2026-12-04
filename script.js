const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeColor = document.querySelector('meta[name="theme-color"]');
const githubAvatar = document.querySelector('.github-avatar');
const appearanceWidget = document.getElementById('appearanceWidget');
const appearancePanel = document.getElementById('appearancePanel');
const appearanceExpand = document.getElementById('appearanceExpand');
const appearanceClose = document.getElementById('appearanceClose');
githubAvatar.addEventListener('error', () => {
  githubAvatar.hidden = true;
});
const themeNames = {
  midnight: 'Midnight Blue',
  crystal: 'Crystal Light',
  neon: 'Neon Purple',
  emerald: 'Emerald',
  crimson: 'Crimson',
  golden: 'Golden Glass'
};
const themeColors = {
  midnight: '#080914',
  crystal: '#f3f5fc',
  neon: '#10091b',
  emerald: '#071510',
  crimson: '#16090d',
  golden: '#15130e'
};
const cursorNames = {
  plasma: 'Plasma Trail',
  galaxy: 'Galaxy Particles',
  laser: 'Neon Laser',
  liquid: 'Liquid Flow',
  firefly: 'Firefly',
  magnetic: 'Magnetic Glow',
  none: 'None'
};
const cursorEffects = Object.keys(cursorNames);
const themes = Object.keys(themeNames);
let refreshCursorEffect = () => {};
let cursorEffect = cursorEffects.includes(localStorage.getItem('prachhit-cursor'))
  ? localStorage.getItem('prachhit-cursor')
  : 'plasma';
let themeTransitionTimeout;

function setTheme(theme, savePreference = false) {
  if (!themes.includes(theme)) return;
  root.classList.add('theme-transition');
  root.dataset.theme = theme;
  root.style.colorScheme = theme === 'crystal' ? 'light' : 'dark';
  themeIcon.textContent = theme === 'crystal' ? '☾' : '☼';
  themeToggle.setAttribute('aria-label', `Switch to ${theme === 'crystal' ? 'dark' : 'light'} theme`);
  themeToggle.title = `Switch to ${theme === 'crystal' ? 'dark' : 'light'} theme`;
  themeColor.content = themeColors[theme];
  document.getElementById('currentTheme').textContent = themeNames[theme];
  document.querySelectorAll('[data-theme-option]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.themeOption === theme));
  });
  if (savePreference) localStorage.setItem('prachhit-theme', theme);
  clearTimeout(themeTransitionTimeout);
  themeTransitionTimeout = setTimeout(() => root.classList.remove('theme-transition'), 500);
}

setTheme(root.dataset.theme);
themeToggle.addEventListener('click', () => {
  setTheme(root.dataset.theme === 'crystal' ? 'midnight' : 'crystal', true);
});

document.querySelectorAll('[data-theme-option]').forEach(button => {
  button.addEventListener('click', () => setTheme(button.dataset.themeOption, true));
});

function setAppearanceOpen(open) {
  appearanceWidget.classList.toggle('is-open', open);
  appearanceExpand.setAttribute('aria-expanded', String(open));
  appearancePanel.setAttribute('aria-hidden', String(!open));
  if (open) appearanceClose.focus();
}

appearanceExpand.addEventListener('click', () => setAppearanceOpen(!appearanceWidget.classList.contains('is-open')));
appearanceClose.addEventListener('click', () => {
  setAppearanceOpen(false);
  appearanceExpand.focus();
});
document.addEventListener('pointerdown', event => {
  if (!appearanceWidget.contains(event.target)) setAppearanceOpen(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && appearanceWidget.classList.contains('is-open')) {
    setAppearanceOpen(false);
    appearanceExpand.focus();
  }
});

function updateCursorSelection(effect, savePreference = false) {
  if (!cursorEffects.includes(effect)) return;
  cursorEffect = effect;
  document.getElementById('currentEffect').textContent = cursorNames[effect];
  document.querySelectorAll('[data-cursor-option]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.cursorOption === effect));
  });
  if (savePreference) localStorage.setItem('prachhit-cursor', effect);
  document.body.classList.toggle('plasma-enabled', enablePointerEffects && effect !== 'none');
  refreshCursorEffect();
}

document.querySelectorAll('[data-cursor-option]').forEach(button => {
  button.addEventListener('click', () => updateCursorSelection(button.dataset.cursorOption, true));
});
document.getElementById('currentEffect').textContent = cursorNames[cursorEffect];
document.querySelector(`[data-cursor-option="${cursorEffect}"]`).setAttribute('aria-pressed', 'true');

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('menu-open', isOpen);
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
}));
document.getElementById('year').textContent = new Date().getFullYear();

const roles = ['Flutter Developer', 'Web Developer', 'Python Programmer', 'Creative Problem Solver'];
let roleIndex = 0;
const roleNode = document.getElementById('roleWord');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let roleInterval = null;

function updateRoleAnimation() {
  if (reducedMotion.matches) {
    clearInterval(roleInterval);
    roleInterval = null;
    roleNode.getAnimations().forEach(animation => animation.cancel());
    return;
  }
  if (roleInterval !== null) return;
  roleInterval = setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleNode.animate([
      { opacity: 1, transform: 'translateY(0)' },
      { opacity: 0, transform: 'translateY(-7px)' },
      { opacity: 1, transform: 'translateY(0)' }
    ], { duration: 420 });
    roleNode.textContent = roles[roleIndex];
  }, 2600);
}

updateRoleAnimation();
reducedMotion.addEventListener('change', updateRoleAnimation);

const showcaseToggles = document.querySelectorAll('[data-showcase]');
const showcasePanels = document.querySelectorAll('[data-showcase-panel]');
showcaseToggles.forEach(button => button.addEventListener('click', () => {
  const selectedProject = button.dataset.showcase;
  showcaseToggles.forEach(toggle => {
    toggle.setAttribute('aria-pressed', String(toggle === button));
  });
  showcasePanels.forEach(panel => {
    panel.hidden = panel.dataset.showcasePanel !== selectedProject;
  });
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.querySelectorAll('a').forEach(link => {
      const active = link.hash === `#${entry.target.id}`;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-28% 0px -62% 0px', threshold: 0 });
document.querySelectorAll('main section[id]').forEach(section => navObserver.observe(section));

const galleryItems = Array.from(document.querySelectorAll('[data-gallery-item]'));
const galleryFilters = document.querySelectorAll('[data-gallery-filter]');
const galleryPlaceholder = document.querySelector('[data-gallery-placeholder]');
const galleryEmpty = document.getElementById('galleryEmpty');
const galleryResults = document.getElementById('galleryResults');
const galleryDialog = document.getElementById('galleryLightbox');
const galleryLightboxImage = document.getElementById('galleryLightboxImage');
const galleryLightboxTitle = document.getElementById('galleryLightboxTitle');
const galleryLightboxText = document.getElementById('galleryLightboxText');
const galleryLightboxCounter = document.getElementById('galleryLightboxCounter');
const galleryLightboxClose = galleryDialog.querySelector('.gallery-lightbox-close');
const galleryLightboxFigure = galleryDialog.querySelector('.gallery-lightbox-figure');
let activeGalleryIndex = 0;
let galleryReturnFocus = null;
let bodyOverflowBeforeGallery = '';

function showGalleryPhoto(index) {
  activeGalleryIndex = (index + galleryItems.length) % galleryItems.length;
  const trigger = galleryItems[activeGalleryIndex];
  const image = trigger.querySelector('img');
  galleryLightboxImage.src = image.currentSrc || image.src;
  galleryLightboxImage.alt = image.alt;
  galleryLightboxImage.width = image.naturalWidth || Number(image.getAttribute('width'));
  galleryLightboxImage.height = image.naturalHeight || Number(image.getAttribute('height'));
  galleryLightboxTitle.textContent = trigger.dataset.galleryTitle;
  galleryLightboxText.textContent = trigger.dataset.galleryCaption;
  galleryLightboxCounter.textContent = `${String(activeGalleryIndex + 1).padStart(2, '0')} / ${String(galleryItems.length).padStart(2, '0')}`;
}

galleryItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    galleryReturnFocus = item;
    bodyOverflowBeforeGallery = document.body.style.overflow;
    showGalleryPhoto(index);
    galleryDialog.showModal();
    document.body.style.overflow = 'hidden';
    galleryLightboxClose.focus();
  });
});

galleryFilters.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.galleryFilter;
  let visibleCount = 0;
  galleryFilters.forEach(filter => {
    const active = filter === button;
    filter.classList.toggle('is-active', active);
    filter.setAttribute('aria-pressed', String(active));
  });
  galleryItems.forEach(item => {
    const visible = category === 'all' || item.dataset.category.split(/\s+/).includes(category);
    item.hidden = !visible;
    if (visible) visibleCount++;
  });
  galleryPlaceholder.hidden = category !== 'all';
  galleryEmpty.hidden = visibleCount > 0;
  galleryResults.textContent = `${visibleCount} ${visibleCount === 1 ? 'photograph' : 'photographs'}${category === 'all' ? ' · one open frame' : ''}`;
}));

galleryDialog.querySelector('.gallery-lightbox-prev').addEventListener('click', () => showGalleryPhoto(activeGalleryIndex - 1));
galleryDialog.querySelector('.gallery-lightbox-next').addEventListener('click', () => showGalleryPhoto(activeGalleryIndex + 1));
galleryLightboxClose.addEventListener('click', () => galleryDialog.close());
galleryDialog.addEventListener('click', event => {
  if (event.target === galleryDialog) galleryDialog.close();
});
galleryDialog.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    galleryDialog.close();
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault();
    showGalleryPhoto(activeGalleryIndex - 1);
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    showGalleryPhoto(activeGalleryIndex + 1);
  }
});
galleryDialog.addEventListener('cancel', event => {
  event.preventDefault();
  galleryDialog.close();
});
galleryDialog.addEventListener('close', () => {
  document.body.style.overflow = bodyOverflowBeforeGallery;
  galleryReturnFocus?.focus();
});

let galleryTouchStart = null;
galleryLightboxFigure.addEventListener('touchstart', event => {
  if (event.touches.length !== 1) return;
  galleryTouchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
}, { passive: true });
galleryLightboxFigure.addEventListener('touchend', event => {
  if (!galleryTouchStart || event.changedTouches.length !== 1) return;
  const deltaX = event.changedTouches[0].clientX - galleryTouchStart.x;
  const deltaY = event.changedTouches[0].clientY - galleryTouchStart.y;
  if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY)) {
    showGalleryPhoto(activeGalleryIndex + (deltaX < 0 ? 1 : -1));
  }
  galleryTouchStart = null;
}, { passive: true });

const galleryFinePointer = matchMedia('(hover: hover) and (pointer: fine)').matches
  && navigator.maxTouchPoints === 0
  && window.innerWidth > 780
  && !reducedMotion.matches;

if (galleryFinePointer) {
  galleryItems.forEach(item => {
    item.addEventListener('pointermove', event => {
      if (window.innerWidth <= 780 || navigator.maxTouchPoints > 0 || reducedMotion.matches) return;
      const bounds = item.getBoundingClientRect();
      const relativeX = (event.clientX - bounds.left) / bounds.width - .5;
      const relativeY = (event.clientY - bounds.top) / bounds.height - .5;
      item.style.setProperty('--gallery-tilt-x', `${-relativeY * 3}deg`);
      item.style.setProperty('--gallery-tilt-y', `${relativeX * 3}deg`);
      item.style.setProperty('--gallery-magnet-x', `${relativeX * 6}px`);
      item.style.setProperty('--gallery-magnet-y', `${relativeY * 6}px`);
    });
    item.addEventListener('pointerleave', () => {
      item.style.removeProperty('--gallery-tilt-x');
      item.style.removeProperty('--gallery-tilt-y');
      item.style.removeProperty('--gallery-magnet-x');
      item.style.removeProperty('--gallery-magnet-y');
    });
  });
}

const modal = document.getElementById('projectModal');
const modalCloseButton = modal.querySelector('.modal-close');
const projects = {
  dairy: {
    label: '01 / MANAGEMENT PLATFORM',
    title: 'Dairy Management System',
    description: 'A Flutter-based dairy management platform with farmer records, milk collection, payments, buyer workflows and inventory management, supported by Supabase. The preview artwork is illustrative; replace it with screenshots from the actual application.'
  },
  career: {
    label: '02 / EDUCATION & GUIDANCE',
    title: 'CareerPath',
    description: 'An offline-first Flutter application concept for +2 students in Nepal. It helps students explore colleges, courses and education pathways using locally stored structured data. The preview artwork is illustrative; replace it with screenshots from the actual application.'
  }
};
let modalTrigger = null;

document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => {
  const project = projects[button.dataset.open];
  if (!project) return;
  modalTrigger = button;
  document.getElementById('modalLabel').textContent = project.label;
  document.getElementById('modalTitle').textContent = project.title;
  document.getElementById('modalDescription').textContent = project.description;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  modalCloseButton.focus();
}));

function closeModal() {
  if (!modal.classList.contains('is-open')) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  modalTrigger?.focus();
}

modal.querySelectorAll('[data-close]').forEach(element => element.addEventListener('click', closeModal));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeModal();
});

const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches
  && navigator.maxTouchPoints === 0
  && window.innerWidth > 780;
const enablePointerEffects = finePointer && !reducedMotion.matches;
const canvas = document.getElementById('plasmaCanvas');
const context = canvas.getContext('2d');
const heroVisual = document.querySelector('.hero-visual');
const prismTilt = document.querySelector('.prism-tilt');

if (enablePointerEffects && context) {
  document.body.classList.toggle('plasma-enabled', cursorEffect !== 'none');
  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  const segments = Array.from({ length: 19 }, () => ({ x: 0, y: 0 }));
  const sparks = [];
  const ripples = [];
  const effectParticles = [];
  const pointer = { x: 0, y: 0, previousX: 0, previousY: 0, initialized: false };
  let interactive = false;
  let pointerEffectsActive = true;
  let lastMoveAt = 0;
  let lastSparkAt = 0;
  let lastEffectAt = 0;
  let frameId = 0;
  let scrollFrameId = 0;

  function resizeCanvas() {
    canvas.width = Math.round(window.innerWidth * dpr);
    canvas.height = Math.round(window.innerHeight * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawTrail(points, width, colors, alpha, blur) {
    if (alpha <= 0 || points.length < 2) return;
    const head = points[0];
    const tail = points[points.length - 1];
    const gradient = context.createLinearGradient(head.x, head.y, tail.x, tail.y);
    colors.forEach(([stop, color]) => gradient.addColorStop(stop, color));

    context.save();
    context.globalCompositeOperation = 'lighter';
    context.globalAlpha = alpha;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.lineWidth = width;
    context.shadowBlur = blur;
    context.shadowColor = colors[1][1];
    context.strokeStyle = gradient;
    context.beginPath();
    context.moveTo(head.x, head.y);
    for (let index = 1; index < points.length - 1; index++) {
      const point = points[index];
      const next = points[index + 1];
      context.quadraticCurveTo(point.x, point.y, (point.x + next.x) / 2, (point.y + next.y) / 2);
    }
    context.lineTo(tail.x, tail.y);
    context.stroke();
    context.restore();
  }

  function drawSpark(spark, now) {
    const progress = (now - spark.bornAt) / spark.life;
    if (progress >= 1) return false;
    spark.x += spark.vx;
    spark.y += spark.vy;
    spark.vx *= .975;
    spark.vy *= .975;
    spark.vy += .012;

    const radius = spark.size * (1 - progress);
    const glow = context.createRadialGradient(spark.x, spark.y, 0, spark.x, spark.y, radius * 4);
    glow.addColorStop(0, `rgba(255,255,255,${.9 * (1 - progress)})`);
    glow.addColorStop(.24, `${spark.color}${(.72 * (1 - progress)).toFixed(2)})`);
    glow.addColorStop(1, `${spark.color}00`);
    context.save();
    context.globalCompositeOperation = 'lighter';
    context.fillStyle = glow;
    context.beginPath();
    context.arc(spark.x, spark.y, radius * 4, 0, Math.PI * 2);
    context.fill();
    context.restore();
    return true;
  }

  function drawRipple(ripple, now) {
    const progress = (now - ripple.startedAt) / 640;
    if (progress >= 1) return false;
    context.save();
    context.globalCompositeOperation = 'lighter';
    context.globalAlpha = 1 - progress;
    context.lineWidth = 1.5 * (1 - progress) + .4;
    for (let ring = 0; ring < 3; ring++) {
      const radius = 13 + progress * 56 + ring * 10;
      const gradient = context.createLinearGradient(ripple.x - radius, ripple.y, ripple.x + radius, ripple.y);
      gradient.addColorStop(0, 'rgba(80,224,255,0)');
      gradient.addColorStop(.35, 'rgba(108,235,255,.92)');
      gradient.addColorStop(.7, 'rgba(178,124,255,.82)');
      gradient.addColorStop(1, 'rgba(240,110,220,0)');
      context.strokeStyle = gradient;
      context.shadowColor = '#7ce9ff';
      context.shadowBlur = 18 * (1 - progress);
      context.beginPath();
      context.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
      context.stroke();
    }
    context.restore();
    return true;
  }

  function renderPlasma(now) {
    if (!pointerEffectsActive || cursorEffect === 'none') {
      frameId = 0;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      return;
    }
    frameId = requestAnimationFrame(renderPlasma);
    if (document.hidden) return;
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);

    let velocityX = 0;
    let velocityY = 0;
    if (pointer.initialized) {
      velocityX = pointer.x - pointer.previousX;
      velocityY = pointer.y - pointer.previousY;
      pointer.previousX = pointer.x;
      pointer.previousY = pointer.y;
      segments[0].x += (pointer.x - segments[0].x) * .34;
      segments[0].y += (pointer.y - segments[0].y) * .34;
      for (let index = 1; index < segments.length; index++) {
        segments[index].x += (segments[index - 1].x - segments[index].x) * .29;
        segments[index].y += (segments[index - 1].y - segments[index].y) * .29;
      }

      const idleFade = Math.max(0, 1 - (now - lastMoveAt) / 520);
      if (cursorEffect === 'plasma') {
      drawTrail(segments, 27, [
        [0, 'rgba(255,255,255,.06)'],
        [.18, 'rgba(76,220,255,.32)'],
        [.58, 'rgba(101,114,255,.22)'],
        [1, 'rgba(207,89,255,0)']
      ], idleFade, 25);
      drawTrail(segments, 10, [
        [0, 'rgba(255,255,255,.58)'],
        [.2, 'rgba(86,231,255,.84)'],
        [.6, 'rgba(105,134,255,.65)'],
        [1, 'rgba(216,103,255,0)']
      ], idleFade, 16);
      drawTrail(segments, 2.2, [
        [0, 'rgba(255,255,255,1)'],
        [.24, 'rgba(181,250,255,.98)'],
        [.62, 'rgba(117,165,255,.78)'],
        [1, 'rgba(218,119,255,0)']
      ], idleFade, 12);

      if (now - lastMoveAt < 90 && now - lastSparkAt > 43 && sparks.length < 24) {
        const colors = ['rgba(91,225,255,', 'rgba(255,255,255,', 'rgba(157,122,255,', 'rgba(241,113,224,'];
        const speed = Math.min(1, Math.hypot(velocityX, velocityY) / 24);
        sparks.push({
          x: segments[0].x + (Math.random() - .5) * 9,
          y: segments[0].y + (Math.random() - .5) * 9,
          vx: -velocityX * .035 + (Math.random() - .5) * (1.3 + speed * 2),
          vy: -velocityY * .035 + (Math.random() - .5) * (1.3 + speed * 2),
          size: 1 + Math.random() * 2.1,
          life: 360 + Math.random() * 310,
          bornAt: now,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
        lastSparkAt = now;
      }

      const cursorRadius = interactive ? 13 : 4.5;
      const headGlow = context.createRadialGradient(segments[0].x, segments[0].y, 0, segments[0].x, segments[0].y, cursorRadius * 3.2);
      headGlow.addColorStop(0, 'rgba(255,255,255,.98)');
      headGlow.addColorStop(.16, 'rgba(202,249,255,.9)');
      headGlow.addColorStop(.45, 'rgba(72,218,255,.42)');
      headGlow.addColorStop(1, 'rgba(146,93,255,0)');
      context.save();
      context.globalCompositeOperation = 'lighter';
      context.fillStyle = headGlow;
      context.beginPath();
      context.arc(segments[0].x, segments[0].y, cursorRadius * 3.2, 0, Math.PI * 2);
      context.fill();
      if (interactive) {
        context.strokeStyle = 'rgba(171,226,255,.84)';
        context.lineWidth = 1;
        context.shadowBlur = 14;
        context.shadowColor = '#72dcff';
        context.beginPath();
        context.arc(segments[0].x, segments[0].y, cursorRadius + 6, 0, Math.PI * 2);
        context.stroke();
      }
      context.restore();
      } else if (cursorEffect === 'laser') {
        drawTrail(segments.slice(0, 11), 9, [
          [0, 'rgba(255,255,255,.92)'],
          [.24, 'rgba(91,245,255,.88)'],
          [.7, 'rgba(89,154,255,.7)'],
          [1, 'rgba(188,74,255,0)']
        ], idleFade, 22);
        drawTrail(segments.slice(0, 8), 2, [
          [0, 'rgba(255,255,255,1)'],
          [.45, 'rgba(111,245,255,.96)'],
          [1, 'rgba(159,101,255,0)']
        ], idleFade, 11);
      } else if (cursorEffect === 'liquid') {
        const flowSegments = segments.map((point, index) => ({
          x: point.x + Math.sin(now / 170 + index * .62) * (index * .42),
          y: point.y + Math.cos(now / 190 + index * .58) * (index * .34)
        }));
        drawTrail(flowSegments, 31, [
          [0, 'rgba(96,244,255,.7)'],
          [.34, 'rgba(80,151,255,.5)'],
          [.7, 'rgba(181,93,255,.34)'],
          [1, 'rgba(255,102,210,0)']
        ], idleFade, 25);
        drawTrail(flowSegments.slice(0, 13), 8, [
          [0, 'rgba(255,255,255,.9)'],
          [.45, 'rgba(91,237,255,.8)'],
          [1, 'rgba(195,115,255,0)']
        ], idleFade, 14);
      } else if (cursorEffect === 'magnetic') {
        const radius = interactive ? 20 : 6;
        const glow = context.createRadialGradient(segments[0].x, segments[0].y, 0, segments[0].x, segments[0].y, radius * 2.5);
        glow.addColorStop(0, 'rgba(255,255,255,.82)');
        glow.addColorStop(.24, 'rgba(103,220,255,.46)');
        glow.addColorStop(1, 'rgba(119,111,255,0)');
        context.fillStyle = glow;
        context.beginPath();
        context.arc(segments[0].x, segments[0].y, radius * 2.5, 0, Math.PI * 2);
        context.fill();
        if (interactive) {
          context.strokeStyle = 'rgba(142,227,255,.8)';
          context.lineWidth = 1;
          context.beginPath();
          context.arc(segments[0].x, segments[0].y, radius + 5, 0, Math.PI * 2);
          context.stroke();
        }
      } else if ((cursorEffect === 'galaxy' || cursorEffect === 'firefly')
        && now - lastEffectAt > (cursorEffect === 'galaxy' ? 45 : 125)
        && effectParticles.length < 36
        && now - lastMoveAt < 120) {
        const galaxy = cursorEffect === 'galaxy';
        const colors = galaxy
          ? ['rgba(113,225,255,', 'rgba(192,147,255,', 'rgba(255,255,255,', 'rgba(255,126,222,']
          : ['rgba(255,209,94,', 'rgba(255,242,172,', 'rgba(255,158,76,'];
        const spread = galaxy ? 18 : 10;
        effectParticles.push({
          x: segments[0].x + (Math.random() - .5) * spread,
          y: segments[0].y + (Math.random() - .5) * spread,
          vx: -velocityX * .018 + (Math.random() - .5) * (galaxy ? 1.4 : .7),
          vy: -velocityY * .018 + (Math.random() - .5) * (galaxy ? 1.4 : .7) - (galaxy ? 0 : .25),
          size: galaxy ? 1 + Math.random() * 2 : 1.5 + Math.random() * 2.5,
          life: galaxy ? 780 + Math.random() * 500 : 1150 + Math.random() * 600,
          bornAt: now,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
        lastEffectAt = now;
      }

      if (cursorEffect !== 'plasma' && cursorEffect !== 'galaxy' && cursorEffect !== 'firefly' && cursorEffect !== 'magnetic') {
        const glow = context.createRadialGradient(segments[0].x, segments[0].y, 0, segments[0].x, segments[0].y, 18);
        glow.addColorStop(0, 'rgba(255,255,255,.9)');
        glow.addColorStop(.28, 'rgba(103,220,255,.55)');
        glow.addColorStop(1, 'rgba(146,93,255,0)');
        context.fillStyle = glow;
        context.beginPath();
        context.arc(segments[0].x, segments[0].y, 18, 0, Math.PI * 2);
        context.fill();
      }
    }

    if (cursorEffect === 'plasma') {
      for (let index = sparks.length - 1; index >= 0; index--) {
        if (!drawSpark(sparks[index], now)) sparks.splice(index, 1);
      }
      for (let index = ripples.length - 1; index >= 0; index--) {
        if (!drawRipple(ripples[index], now)) ripples.splice(index, 1);
      }
    }
    if (cursorEffect === 'galaxy' || cursorEffect === 'firefly') {
      for (let index = effectParticles.length - 1; index >= 0; index--) {
        if (!drawSpark(effectParticles[index], now)) effectParticles.splice(index, 1);
      }
    }
  }

  function startAnimation() {
    if (pointerEffectsActive && cursorEffect !== 'none' && !document.hidden && !frameId) frameId = requestAnimationFrame(renderPlasma);
  }

  function stopAnimation() {
    cancelAnimationFrame(frameId);
    frameId = 0;
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }

  reducedMotion.addEventListener('change', event => {
    if (event.matches) {
      pointerEffectsActive = false;
      document.body.classList.remove('plasma-enabled');
      stopAnimation();
      refreshCursorEffect();
    } else if (window.innerWidth > 780) {
      pointerEffectsActive = true;
      document.body.classList.toggle('plasma-enabled', cursorEffect !== 'none');
      startAnimation();
    }
  });

  refreshCursorEffect = () => {
    sparks.length = 0;
    ripples.length = 0;
    effectParticles.length = 0;
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    if (cursorEffect === 'none') {
      cancelAnimationFrame(frameId);
      frameId = 0;
      document.querySelectorAll('.button, .project-open').forEach(element => {
        ['--magnetic-x', '--magnetic-y', '--magnetic-rotate-x', '--magnetic-rotate-y'].forEach(property => {
          element.style.removeProperty(property);
        });
      });
      document.querySelectorAll('.project-card, .github-project-card').forEach(card => {
        card.style.transform = '';
      });
      prismTilt.style.setProperty('--tilt-x', '0deg');
      prismTilt.style.setProperty('--tilt-y', '0deg');
    } else {
      startAnimation();
    }
  };

  resizeCanvas();
  startAnimation();
  window.addEventListener('resize', () => {
    resizeCanvas();
    if (window.innerWidth <= 780 && pointerEffectsActive) {
      pointerEffectsActive = false;
      document.body.classList.remove('plasma-enabled');
      stopAnimation();
      prismTilt.style.setProperty('--tilt-x', '0deg');
      prismTilt.style.setProperty('--tilt-y', '0deg');
    } else if (window.innerWidth > 780 && !pointerEffectsActive) {
      pointerEffectsActive = true;
      document.body.classList.toggle('plasma-enabled', cursorEffect !== 'none');
      startAnimation();
    }
  }, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAnimation();
    else startAnimation();
  });
  window.addEventListener('mousemove', event => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    lastMoveAt = performance.now();
    if (!pointer.initialized) {
      segments.forEach(point => {
        point.x = pointer.x;
        point.y = pointer.y;
      });
      pointer.initialized = true;
    }
  }, { passive: true });
  document.addEventListener('pointerover', event => {
    if (event.target instanceof Element) interactive = Boolean(event.target.closest('a, button'));
  });
  document.addEventListener('pointerout', event => {
    if (event.target instanceof Element && event.target.matches('a, button')) interactive = false;
  });
  document.addEventListener('pointerdown', event => {
    ripples.push({ x: event.clientX, y: event.clientY, startedAt: performance.now() });
    if (ripples.length > 3) ripples.shift();
  });

  document.querySelectorAll('.button, .project-open').forEach(element => {
    element.addEventListener('mousemove', event => {
      if (cursorEffect === 'none' || reducedMotion.matches) return;
      const rect = element.getBoundingClientRect();
      const offsetX = event.clientX - (rect.left + rect.width / 2);
      const offsetY = event.clientY - (rect.top + rect.height / 2);
      element.style.setProperty('--magnetic-x', `${offsetX * .055}px`);
      element.style.setProperty('--magnetic-y', `${offsetY * .1}px`);
      element.style.setProperty('--magnetic-rotate-x', `${-offsetY / rect.height * 5}deg`);
      element.style.setProperty('--magnetic-rotate-y', `${offsetX / rect.width * 5}deg`);
    });
    element.addEventListener('mouseleave', () => {
      element.style.removeProperty('--magnetic-x');
      element.style.removeProperty('--magnetic-y');
      element.style.removeProperty('--magnetic-rotate-x');
      element.style.removeProperty('--magnetic-rotate-y');
    });
  });

  document.querySelectorAll('.project-card, .github-project-card').forEach(card => {
    card.addEventListener('mousemove', event => {
      if (cursorEffect === 'none' || reducedMotion.matches) return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      card.style.transform = `perspective(1200px) rotateX(${(0.5 - y) * 4}deg) rotateY(${(x - 0.5) * 5}deg) translateY(-3px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  heroVisual.addEventListener('mousemove', event => {
    if (cursorEffect === 'none' || reducedMotion.matches) return;
    const rect = heroVisual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    prismTilt.style.setProperty('--tilt-x', `${-y * 14}deg`);
    prismTilt.style.setProperty('--tilt-y', `${x * 20}deg`);
  });
  heroVisual.addEventListener('mouseleave', () => {
    prismTilt.style.setProperty('--tilt-x', '0deg');
    prismTilt.style.setProperty('--tilt-y', '0deg');
  });

  const updateHeroParallax = () => {
    scrollFrameId = 0;
    heroVisual.style.setProperty('--scroll-drift', `${Math.min(window.scrollY, 500) * .025}px`);
  };
  window.addEventListener('scroll', () => {
    if (!scrollFrameId) scrollFrameId = requestAnimationFrame(updateHeroParallax);
  }, { passive: true });
  updateHeroParallax();
}
