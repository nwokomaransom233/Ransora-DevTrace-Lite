import { createLoadingParticlesController } from './loadingParticles.js';

/**
 * User feedback notifications, loading overlay state, and API connection indicator.
 */

const notificationRegion = document.getElementById('notification-region');
const loadingOverlay = document.getElementById('loading-overlay');
const loadingMessage = document.getElementById('loading-message');
const loadingCanvas = document.getElementById('loading-particles-canvas');
const apiStatusBox = document.getElementById('api-status');
const apiStatusText = document.getElementById('api-status-text');

const loadingParticles = createLoadingParticlesController(loadingCanvas);
const MAX_NOTIFICATIONS = 4;

let activeLoadingCount = 0;

/**
 * Display a dismissible notification banner using safe textContent.
 * @param {string} message
 * @param {'info'|'success'|'error'} [type='info']
 */
export function showNotification(message, type = 'info') {
  if (!notificationRegion) {
    return;
  }

  while (notificationRegion.children.length >= MAX_NOTIFICATIONS) {
    notificationRegion.lastElementChild?.remove();
  }

  const banner = document.createElement('div');
  banner.className = `notification notification--${type}`;
  banner.setAttribute('role', type === 'error' ? 'alert' : 'status');

  const textSpan = document.createElement('span');
  textSpan.textContent = message;

  let dismissTimer = null;

  const dismissBtn = document.createElement('button');
  dismissBtn.type = 'button';
  dismissBtn.className = 'btn btn-ghost';
  dismissBtn.textContent = 'Dismiss';
  dismissBtn.setAttribute('aria-label', 'Dismiss notification');
  dismissBtn.addEventListener('click', () => {
    if (dismissTimer !== null) {
      window.clearTimeout(dismissTimer);
    }
    banner.remove();
  });

  banner.append(textSpan, dismissBtn);
  notificationRegion.prepend(banner);

  if (type !== 'error') {
    dismissTimer = window.setTimeout(() => {
      if (banner.isConnected) {
        banner.remove();
      }
    }, 4500);
  }
}

/**
 * Remove all active notification banners.
 */
export function clearNotifications() {
  if (notificationRegion) {
    notificationRegion.replaceChildren();
  }
}

/**
 * Show the loading overlay for genuine async operations (reference-counted).
 * @param {string} [message='Loading development tasks...']
 */
export function beginLoading(message = 'Loading development tasks...') {
  const wasIdle = activeLoadingCount === 0;
  activeLoadingCount += 1;

  if (!loadingOverlay) {
    return;
  }

  if (loadingMessage) {
    loadingMessage.textContent = message;
  }
  loadingOverlay.hidden = false;
  loadingOverlay.setAttribute('aria-busy', 'true');

  if (wasIdle) {
    loadingParticles.start();
  }
}

/**
 * Hide the loading overlay once all active async loads complete or fail.
 */
export function endLoading() {
  activeLoadingCount = Math.max(0, activeLoadingCount - 1);
  if (activeLoadingCount > 0 || !loadingOverlay) {
    return;
  }

  loadingOverlay.hidden = true;
  loadingOverlay.setAttribute('aria-busy', 'false');
  loadingParticles.stop();
}

/**
 * Update the sidebar API connection badge.
 * @param {boolean} isOnline
 * @param {string} label
 */
export function setApiStatus(isOnline, label) {
  if (!apiStatusBox || !apiStatusText) {
    return;
  }

  apiStatusBox.classList.toggle('is-online', Boolean(isOnline));
  apiStatusBox.classList.toggle('is-offline', !isOnline);
  apiStatusText.textContent = label;
}
