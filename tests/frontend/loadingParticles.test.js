import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  computeParticleOpacity,
  createLoadingParticlesController,
  createParticle,
  stepParticle
} from '../../frontend/js/components/loadingParticles.js';

function createMockCanvas() {
  const ctx = {
    globalAlpha: 1,
    fillStyle: '',
    setTransform() {},
    clearRect() {},
    save() {},
    restore() {},
    beginPath() {},
    arc() {},
    fill() {}
  };

  return {
    width: 0,
    height: 0,
    getContext(type) {
      return type === '2d' ? ctx : null;
    }
  };
}

function createMockWindow({ width = 1280, height = 720, dpr = 1, reducedMotion = false } = {}) {
  const listeners = new Map();
  let nextRafId = 1;
  const scheduled = new Map();
  const canceledIds = [];
  const mediaListeners = [];

  const mediaQuery = {
    matches: reducedMotion,
    addEventListener(event, fn) {
      if (event === 'change') mediaListeners.push(fn);
    },
    removeEventListener(event, fn) {
      if (event === 'change') {
        const idx = mediaListeners.indexOf(fn);
        if (idx >= 0) mediaListeners.splice(idx, 1);
      }
    }
  };

  return {
    windowObj: {
      innerWidth: width,
      innerHeight: height,
      devicePixelRatio: dpr,
      addEventListener(event, fn) {
        if (!listeners.has(event)) listeners.set(event, new Set());
        listeners.get(event).add(fn);
      },
      removeEventListener(event, fn) {
        listeners.get(event)?.delete(fn);
      },
      matchMedia() {
        return mediaQuery;
      }
    },
    rafFn(cb) {
      const id = nextRafId++;
      scheduled.set(id, cb);
      return id;
    },
    cancelRafFn(id) {
      canceledIds.push(id);
      scheduled.delete(id);
    },
    getListenerCount(event) {
      return listeners.get(event)?.size || 0;
    },
    getMediaListenerCount() {
      return mediaListeners.length;
    },
    getScheduledCount() {
      return scheduled.size;
    },
    getCanceledIds() {
      return canceledIds;
    }
  };
}

describe('Loading particles animation', () => {
  it('computes smooth fade-in at top, peak in middle, and fade-out at bottom', () => {
    assert.equal(computeParticleOpacity(0, 1000, 0.8), 0);
    assert.equal(computeParticleOpacity(500, 1000, 0.8), 0.8);
    assert.equal(computeParticleOpacity(1000, 1000, 0.8), 0);

    const topAlpha = computeParticleOpacity(90, 1000, 0.8);
    const bottomAlpha = computeParticleOpacity(890, 1000, 0.8);
    assert.ok(topAlpha > 0 && topAlpha < 0.8);
    assert.ok(bottomAlpha > 0 && bottomAlpha < 0.8);
  });

  it('advances particles downward and recycles them at the bottom edge', () => {
    const particle = createParticle(800, 600, { randomY: false });
    particle.x = 200;
    particle.y = 599;
    particle.speedY = 50;

    stepParticle(particle, 800, 600, 0.1);
    assert.ok(particle.y <= 0, 'particle should wrap back above the top edge');
  });

  it('prevents duplicate animation loops and cleans up listeners on stop()', () => {
    const canvas = createMockCanvas();
    const mock = createMockWindow({ width: 1024, height: 768, dpr: 2, reducedMotion: false });
    const controller = createLoadingParticlesController(canvas, {
      windowObj: mock.windowObj,
      rafFn: mock.rafFn,
      cancelRafFn: mock.cancelRafFn
    });

    controller.start();
    controller.start();
    controller.start();

    assert.equal(controller.isRunning(), true);
    assert.equal(mock.getScheduledCount(), 1);
    assert.equal(mock.getListenerCount('resize'), 1);
    assert.equal(mock.getMediaListenerCount(), 1);

    controller.stop();
    assert.equal(controller.isRunning(), false);
    assert.equal(mock.getScheduledCount(), 0);
    assert.deepEqual(mock.getCanceledIds(), [1]);
    assert.equal(mock.getListenerCount('resize'), 0);
    assert.equal(mock.getMediaListenerCount(), 0);
  });

  it('respects prefers-reduced-motion by scheduling zero animation frames', () => {
    const canvas = createMockCanvas();
    const mock = createMockWindow({ reducedMotion: true });
    const controller = createLoadingParticlesController(canvas, {
      windowObj: mock.windowObj,
      rafFn: mock.rafFn,
      cancelRafFn: mock.cancelRafFn
    });

    controller.start();
    assert.equal(controller.isReducedMotion(), true);
    assert.equal(mock.getScheduledCount(), 0);

    controller.stop();
    assert.equal(controller.isRunning(), false);
  });

  it('updates canvas pixel dimensions accurately on resize()', () => {
    const canvas = createMockCanvas();
    const mock = createMockWindow({ width: 1440, height: 900, dpr: 2 });
    const controller = createLoadingParticlesController(canvas, {
      windowObj: mock.windowObj,
      rafFn: mock.rafFn,
      cancelRafFn: mock.cancelRafFn
    });

    controller.start();
    assert.equal(canvas.width, 2880);
    assert.equal(canvas.height, 1800);

    mock.windowObj.innerWidth = 375;
    mock.windowObj.innerHeight = 812;
    controller.resize();
    assert.equal(canvas.width, 750);
    assert.equal(canvas.height, 1624);

    controller.stop();
  });
});
