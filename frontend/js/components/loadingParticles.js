/**
 * Multicoloured gentle falling particle controller for #loading-particles-canvas.
 * Designed for leak-free lifecycle management, resize safety, and reduced-motion accessibility.
 */

export const PARTICLE_COLORS = [
  '#60a5fa',
  '#38bdf8',
  '#34d399',
  '#fbbf24',
  '#f472b6',
  '#a78bfa',
  '#f87171'
];

const FADE_IN_RATIO = 0.18;
const FADE_OUT_START_RATIO = 0.78;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function getParticleCount(width) {
  return clamp(Math.round(width / 34), 24, 56);
}

/**
 * Compute smooth vertical fade-in near the top edge and fade-out near the bottom edge.
 * @param {number} y
 * @param {number} height
 * @param {number} baseAlpha
 * @returns {number}
 */
export function computeParticleOpacity(y, height, baseAlpha = 0.75) {
  if (height <= 0 || baseAlpha <= 0) {
    return 0;
  }

  const ratio = y / height;
  if (ratio <= 0 || ratio >= 1) {
    return 0;
  }

  let edgeFactor = 1;
  if (ratio < FADE_IN_RATIO) {
    edgeFactor = ratio / FADE_IN_RATIO;
  } else if (ratio > FADE_OUT_START_RATIO) {
    edgeFactor = (1 - ratio) / (1 - FADE_OUT_START_RATIO);
  }

  return clamp(baseAlpha * edgeFactor, 0, 1);
}

/**
 * Create a single particle with gentle downward velocity and subtle drift.
 * @param {number} width
 * @param {number} height
 * @param {{ randomY?: boolean }} [options]
 * @returns {object}
 */
export function createParticle(width, height, { randomY = true } = {}) {
  const safeWidth = Math.max(width, 1);
  const safeHeight = Math.max(height, 1);
  const radius = 1.2 + Math.random() * 1.6;

  return {
    x: Math.random() * safeWidth,
    y: randomY ? Math.random() * safeHeight : -radius - Math.random() * 24,
    radius,
    speedY: 16 + Math.random() * 22,
    driftAmplitude: 4 + Math.random() * 8,
    driftPhase: Math.random() * Math.PI * 2,
    driftSpeed: 0.6 + Math.random() * 0.6,
    baseAlpha: 0.45 + Math.random() * 0.35,
    color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)]
  };
}

/**
 * Advance a particle's position by deltaSeconds and recycle above the top edge when needed.
 * @param {object} particle
 * @param {number} width
 * @param {number} height
 * @param {number} deltaSeconds
 * @returns {object}
 */
export function stepParticle(particle, width, height, deltaSeconds) {
  const dt = clamp(deltaSeconds, 0, 0.1);
  const safeWidth = Math.max(width, 1);
  const safeHeight = Math.max(height, 1);

  particle.y += particle.speedY * dt;
  particle.driftPhase += particle.driftSpeed * dt;
  particle.x += Math.sin(particle.driftPhase) * particle.driftAmplitude * dt;

  if (particle.x < -particle.radius) {
    particle.x = safeWidth + particle.radius;
  } else if (particle.x > safeWidth + particle.radius) {
    particle.x = -particle.radius;
  }

  if (particle.y > safeHeight + particle.radius) {
    particle.y = -particle.radius;
    particle.x = Math.random() * safeWidth;
  }

  return particle;
}

/**
 * Create a self-contained animation controller for the loading particle canvas.
 * @param {HTMLCanvasElement|null} canvas
 * @param {object} [options]
 */
export function createLoadingParticlesController(canvas, options = {}) {
  const win = options.windowObj || (typeof window !== 'undefined' ? window : null);
  const matchMediaFn =
    options.matchMediaFn ||
    (win && typeof win.matchMedia === 'function' ? win.matchMedia.bind(win) : null);
  const rafFn =
    options.rafFn ||
    (win && typeof win.requestAnimationFrame === 'function' ? win.requestAnimationFrame.bind(win) : null);
  const cancelRafFn =
    options.cancelRafFn ||
    (win && typeof win.cancelAnimationFrame === 'function' ? win.cancelAnimationFrame.bind(win) : null);

  let particles = [];
  let viewportWidth = 0;
  let viewportHeight = 0;
  let running = false;
  let rafId = null;
  let lastTimestamp = 0;
  let mediaQuery = null;

  function prefersReducedMotion() {
    if (!matchMediaFn) {
      return false;
    }
    if (!mediaQuery) {
      mediaQuery = matchMediaFn('(prefers-reduced-motion: reduce)');
    }
    return Boolean(mediaQuery?.matches);
  }

  function clearCanvas(ctx) {
    if (!ctx || !canvas) {
      return;
    }
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
  }

  function renderFrame() {
    if (!canvas) {
      return;
    }
    const ctx = typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
    if (!ctx) {
      return;
    }

    clearCanvas(ctx);

    for (const particle of particles) {
      const alpha = computeParticleOpacity(particle.y, viewportHeight, particle.baseAlpha);
      if (alpha <= 0.01) {
        continue;
      }

      ctx.globalAlpha = alpha;
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
  }

  function resize() {
    if (!canvas || !win) {
      return;
    }

    viewportWidth = Math.max(win.innerWidth || 0, 320);
    viewportHeight = Math.max(win.innerHeight || 0, 320);
    const dpr = Math.min(win.devicePixelRatio || 1, 2);

    canvas.width = Math.round(viewportWidth * dpr);
    canvas.height = Math.round(viewportHeight * dpr);

    const ctx = typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
    if (ctx && typeof ctx.setTransform === 'function') {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const desiredCount = getParticleCount(viewportWidth);
    if (particles.length === 0) {
      particles = Array.from({ length: desiredCount }, () =>
        createParticle(viewportWidth, viewportHeight, { randomY: true })
      );
    } else {
      for (const particle of particles) {
        particle.x = clamp(particle.x, 0, viewportWidth);
        particle.y = clamp(particle.y, 0, viewportHeight);
      }
      while (particles.length < desiredCount) {
        particles.push(createParticle(viewportWidth, viewportHeight, { randomY: true }));
      }
      if (particles.length > desiredCount) {
        particles.length = desiredCount;
      }
    }

    if (running && prefersReducedMotion()) {
      renderFrame();
    }
  }

  function cancelActiveLoop() {
    if (rafId !== null && cancelRafFn) {
      cancelRafFn(rafId);
    }
    rafId = null;
    lastTimestamp = 0;
  }

  function tick(timestamp) {
    if (!running || prefersReducedMotion()) {
      cancelActiveLoop();
      return;
    }

    const deltaSeconds = lastTimestamp ? (timestamp - lastTimestamp) / 1000 : 1 / 60;
    lastTimestamp = timestamp;

    for (const particle of particles) {
      stepParticle(particle, viewportWidth, viewportHeight, deltaSeconds);
    }

    renderFrame();
    rafId = rafFn ? rafFn(tick) : null;
  }

  function handleResize() {
    resize();
  }

  function handleMotionPreferenceChange() {
    if (!running) {
      return;
    }

    if (prefersReducedMotion()) {
      cancelActiveLoop();
      renderFrame();
    } else if (rafId === null && rafFn) {
      lastTimestamp = 0;
      rafId = rafFn(tick);
    }
  }

  function start() {
    if (!canvas || running) {
      return;
    }

    running = true;
    resize();

    win?.addEventListener?.('resize', handleResize);
    if (mediaQuery && typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleMotionPreferenceChange);
    }

    if (prefersReducedMotion()) {
      renderFrame();
      return;
    }

    if (rafFn) {
      lastTimestamp = 0;
      rafId = rafFn(tick);
    }
  }

  function stop() {
    if (!running && rafId === null) {
      return;
    }

    running = false;
    cancelActiveLoop();

    win?.removeEventListener?.('resize', handleResize);
    if (mediaQuery && typeof mediaQuery.removeEventListener === 'function') {
      mediaQuery.removeEventListener('change', handleMotionPreferenceChange);
    }

    const ctx = canvas && typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
    clearCanvas(ctx);
  }

  return {
    start,
    stop,
    resize,
    isRunning: () => running,
    isReducedMotion: () => prefersReducedMotion()
  };
}
