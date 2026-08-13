/* website/js/slider.js */
document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.slider-container');
  if (!container) return;

  const afterImg = container.querySelector('.slider-after');
  const bar = container.querySelector('.slider-bar');
  const handle = container.querySelector('.slider-handle');

  let isDragging = false;

  const updateSlider = (xPosition) => {
    const rect = container.getBoundingClientRect();
    let posX = xPosition - rect.left;

    // Constrain within container bounds
    if (posX < 0) posX = 0;
    if (posX > rect.width) posX = rect.width;

    const percentage = (posX / rect.width) * 100;

    // Update clipping mask and handle position
    afterImg.style.clipPath = `polygon(0 0, ${percentage}% 0, ${percentage}% 100%, 0 100%)`;
    bar.style.left = `${percentage}%`;
    handle.style.left = `${percentage}%`;
  };

  const onPointerDown = (e) => {
    isDragging = true;
    updateSlider(e.clientX || (e.touches && e.touches[0].clientX));
  };

  const onPointerMove = (e) => {
    if (!isDragging) return;
    updateSlider(e.clientX || (e.touches && e.touches[0].clientX));
  };

  const onPointerUp = () => {
    isDragging = false;
  };

  // Mouse Events
  container.addEventListener('mousedown', onPointerDown);
  window.addEventListener('mousemove', onPointerMove);
  window.addEventListener('mouseup', onPointerUp);

  // Touch Events
  container.addEventListener('touchstart', onPointerDown, { passive: true });
  window.addEventListener('touchmove', onPointerMove, { passive: true });
  window.addEventListener('touchend', onPointerUp);

  // Keyboard accessibility
  handle.setAttribute('tabindex', '0');
  handle.setAttribute('role', 'slider');
  handle.setAttribute('aria-valuenow', '50');
  handle.setAttribute('aria-valuemin', '0');
  handle.setAttribute('aria-valuemax', '100');
  handle.setAttribute('aria-label', 'Feature wall comparison slider');

  handle.addEventListener('keydown', (e) => {
    const rect = container.getBoundingClientRect();
    let currentPct = parseFloat(handle.style.left) || 50;

    if (e.key === 'ArrowLeft') {
      currentPct = Math.max(0, currentPct - 5);
      const newX = rect.left + (rect.width * currentPct) / 100;
      updateSlider(newX);
      handle.setAttribute('aria-valuenow', currentPct);
    } else if (e.key === 'ArrowRight') {
      currentPct = Math.min(100, currentPct + 5);
      const newX = rect.left + (rect.width * currentPct) / 100;
      updateSlider(newX);
      handle.setAttribute('aria-valuenow', currentPct);
    }
  });
});
