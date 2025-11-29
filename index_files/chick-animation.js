import { elvisFrames } from './elvisFrames.js';

const FRAME_INTERVAL_MS = 120;
const chickEl = document.getElementById('chick-loop');
let intervalId = null;

const preloadFrames = () =>
  Promise.all(
    elvisFrames.map(
      (dataUrl) =>
        new Promise((resolve) => {
          const img = new Image();
          img.decoding = 'async';
          img.onload = resolve;
          img.onerror = resolve;
          img.src = dataUrl;
        })
    )
  );

const startAnimation = () => {
  if (!chickEl || !elvisFrames.length) return;
  if (intervalId) return;

  let index = 0;
  chickEl.style.backgroundImage = `url(${elvisFrames[index]})`;
  index = (index + 1) % elvisFrames.length;

  intervalId = setInterval(() => {
    chickEl.style.backgroundImage = `url(${elvisFrames[index]})`;
    index = (index + 1) % elvisFrames.length;
  }, FRAME_INTERVAL_MS);
};

if (chickEl && elvisFrames.length) {
  preloadFrames().then(startAnimation).catch(startAnimation);
}

