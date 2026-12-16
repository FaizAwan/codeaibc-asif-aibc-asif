/* tilt.js — a tiny 3D effect: cards tilt toward the pointer.
   Applies to .card elements inside .tilt-scene containers.
   Skipped entirely on touch devices and when the user prefers
   reduced motion, so nothing moves for people who asked it not to. */
(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover)').matches;
  if (reduceMotion || !canHover) return;

  const MAX = 7; // max degrees of tilt

  function attach(card) {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = '1';
    card.classList.add('tilt');

    card.addEventListener('pointermove', e => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;   // -0.5..0.5
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform =
        'rotateY(' + (px * MAX).toFixed(2) + 'deg) rotateX(' +
        (-py * MAX).toFixed(2) + 'deg) translateZ(6px)';
      card.classList.add('lifted');
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
      card.classList.remove('lifted');
    });
  }

  /* Re-scan after every render: the app builds its screens with JS,
     so we watch the two containers the router fills. */
  function scan() {
    document.querySelectorAll('.tilt-scene .card').forEach(attach);
  }

  const observer = new MutationObserver(scan);
  const boot = () => {
    const appMain = document.getElementById('appMain');
    const pubMain = document.getElementById('main');
    if (appMain) observer.observe(appMain, { childList: true, subtree: true });
    if (pubMain) observer.observe(pubMain, { childList: true, subtree: true });
    scan();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();