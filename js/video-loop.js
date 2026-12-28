// Vídeos das demonstrações. A rolagem e as setas podem mudar o quadro.
(() => {
  const visible = new Set();
  function play(video) {
    if (video.ended || video.dataset.scrub) return;
    if (video.matches('.genesis-video:not(.is-active)')) return;
    if (visible.has(video) && !document.hidden && video.paused && !video.error &&
        (video.currentSrc || video.hasAttribute('src') || video.querySelector('source'))) {
      video.play().catch(() => {});
    }
  }
  const observer = new IntersectionObserver(entries => {
    for (const {target:v,isIntersecting} of entries) {
      if (isIntersecting) { visible.add(v); play(v); }
      else { visible.delete(v); v.pause(); }
    }
  });
  for (const v of document.querySelectorAll('video')) {
    v.controls = false;
    v.loop = v.autoplay = false;
    v.muted = v.defaultMuted = v.playsInline = true;
    v.disablePictureInPicture = true;
    v.disableRemotePlayback = true;
    v.style.pointerEvents = 'none';
    v.tabIndex = -1;
    // O controlador da cena é o único responsável por avançar estes vídeos.
    if (v.matches('.opus-axis-animacao__retratil,.opus-gsap-video,.opus-scrub__video,.opus-scroll-story__video,.opus-mobile-story__video')) {
      v.autoplay = v.loop = false;
      v.pause();
      continue;
    }
    v.addEventListener('ended', () => { visible.delete(v); observer.unobserve(v); }, {once:true});
    v.addEventListener('loadeddata', () => play(v));
    v.addEventListener('lp-active', () => play(v));
    observer.observe(v);
  }
  document.addEventListener('visibilitychange', () => visible.forEach(v => document.hidden ? v.pause() : play(v)));
  document.addEventListener('pointerdown', () => visible.forEach(play), {passive:true});
})();
