/*
 * BLUE PARTICLES v1.2 | Canvas 2D + requestAnimationFrame
 * Não precisa de GSAP, Three.js, CDN, servidor nem instalação.
 *
 * Uso: const fx = BlueParticles.mount(document.getElementById('particles'));
 * API: fx.pause(), fx.play(), fx.update({speed: 1.5}), fx.destroy().
 */
(function () {
  'use strict';

  const DEFAULTS = Object.freeze({
    speed: 2.8,       // Velocidade: 2.8x
    density: 570,    // Quantidade: 570 partículas
    size: 1.15,      // Tamanho: 115%
    glow: 1.90,      // Brilho: 190%
    fog: 0.30,       // Névoa: 30%
    trails: 0.75,    // Rastros: 75%
    color: '#167BFF', // Azul do original
    background: '#000107',
    maxDpr: 1.5
  });

  function mount(container, customConfig = {}) {
    if (typeof container === 'string') container = document.querySelector(container);
    if (!container) throw new Error('BlueParticles: elemento não encontrado.');

    const config = { ...DEFAULTS, ...customConfig };
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) throw new Error('BlueParticles: Canvas 2D indisponível.');
    container.appendChild(canvas);

    let W = 1, H = 1, dpr = 1;
    let particles = [], motes = [], sprite;
    let running = !config.startPaused, destroyed = false, raf = 0;
    let simTime = 0, last = performance.now();
    let mouseX = 0, mouseY = 0, px = 0, py = 0;
    let blue = hexRgb(config.color);
    const rand = (a, b) => a + Math.random() * (b - a);
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    function hexRgb(hex) {
      const h = hex.replace('#', '').trim();
      if (!/^([0-9a-f]{6})$/i.test(h)) return [22, 123, 255];
      return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
    }
    const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${clamp(a, 0, 1)})`;

    function buildSprite() {
      const c = document.createElement('canvas');
      c.width = c.height = 128;
      const g = c.getContext('2d');
      const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      r.addColorStop(0, 'rgba(244,253,255,1)');
      r.addColorStop(0.045, 'rgba(167,228,255,.96)');
      r.addColorStop(0.14, rgba(blue, .71));
      r.addColorStop(0.31, rgba(blue, .26));
      r.addColorStop(0.63, rgba(blue, .045));
      r.addColorStop(1, rgba(blue, 0));
      g.fillStyle = r;
      g.fillRect(0, 0, 128, 128);
      sprite = c;
    }

    function particle(initial = true) {
      const z = Math.pow(Math.random(), .7);
      const mostlyLow = Math.random() < .75;
      return {
        x: rand(-.06, 1.06),
        y: initial ? (mostlyLow ? rand(.58, 1.05) : rand(.035, .60)) : rand(.96, 1.10),
        z,
        vx: rand(-.004, .004),
        vy: rand(.019, .067) * (.36 + .96 * z),
        radius: rand(.45, 1.48) * (.48 + z * 1.05),
        phase: rand(0, Math.PI * 2),
        frequency: rand(1, 3.1),
        brightness: rand(.34, 1),
        streak: Math.random() < .225,
        tall: Math.random() < .055
      };
    }
    function mote(initial = true) {
      return {
        x: rand(0, 1), y: initial ? rand(.47, 1.05) : rand(.92, 1.05),
        z: rand(.2, 1), seed: rand(0, 8), speed: rand(.004, .022)
      };
    }
    function seed() {
      particles = Array.from({ length: Math.max(0, Math.round(config.density)) }, () => particle());
      motes = Array.from({ length: 340 }, () => mote());
    }

    function resize() {
      if (destroyed) return;
      const rect = container.getBoundingClientRect();
      W = Math.max(1, rect.width);
      H = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, config.maxDpr, Math.sqrt((config.maxPixels||Infinity)/(W*H)));
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render();
    }

    function background(t) {
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = config.background;
      ctx.fillRect(0, 0, W, H);
      if (config.fog <= 0) return;

      const base = ctx.createLinearGradient(0, H * .32, 0, H);
      base.addColorStop(0, rgba(blue, 0));
      base.addColorStop(.40, rgba(blue, .025 * config.fog));
      base.addColorStop(.72, rgba(blue, .11 * config.fog));
      base.addColorStop(1, rgba(blue, .27 * config.fog));
      ctx.fillStyle = base;
      ctx.fillRect(0, H * .30, W, H * .70);
      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 11; i++) {
        const u = i / 10;
        const drift = Math.sin(t * .13 + i * 1.87) * .07;
        const x = W * (u + drift);
        const y = H * (.91 + Math.cos(i * 1.67 + t * .105) * .09);
        const radius = Math.max(W * .13, H * .20) * (i % 3 === 0 ? 1.8 : 1.1);
        const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
        const power = (i % 2 === 0 ? .105 : .08) * config.fog;
        grad.addColorStop(0, rgba(blue, power));
        grad.addColorStop(.5, rgba(blue, power * .29));
        grad.addColorStop(1, rgba(blue, 0));
        ctx.fillStyle = grad;
        ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      }
      for (let layer = 0; layer < 4; layer++) {
        const y = H * (.74 + layer * .074);
        const amp = H * (.018 + layer * .006);
        const grad = ctx.createLinearGradient(0, y - amp * 4, 0, H);
        grad.addColorStop(0, rgba(blue, 0));
        grad.addColorStop(.55, rgba(blue, (.018 + layer * .009) * config.fog));
        grad.addColorStop(1, rgba(blue, (.02 + layer * .01) * config.fog));
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (let x = 0; x <= W + 20; x += 18) {
          const wobble = Math.sin(x / W * 11 + t * (.21 + layer * .07) + layer * 1.33) * amp;
          const wobble2 = Math.sin(x / W * 25 - t * .19 + layer) * amp * .37;
          ctx.lineTo(x, y + wobble + wobble2);
        }
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fill();
      }
    }

    function advance(dt) {
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y -= p.vy * dt * config.speed;
        p.x += p.vx * dt * config.speed;
        if (p.y < -.13 || p.x < -.12 || p.x > 1.12) particles[i] = particle(false);
      }
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.y -= m.speed * dt * config.speed;
        if (m.y < .38) motes[i] = mote(false);
      }
      px += (mouseX - px) * Math.min(1, dt * 1.7);
      py += (mouseY - py) * Math.min(1, dt * 1.7);
    }

    function render() {
      background(simTime);
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = 1;
      for (const m of motes) {
        const x = m.x * W + px * 6 * m.z;
        const y = m.y * H + py * 4 * m.z;
        const twinkle = .6 + .4 * Math.sin(simTime * m.z * 1.1 + m.seed);
        const alpha = (.015 + .10 * m.z) * twinkle * config.glow * Math.pow(clamp(m.y, 0, 1), 2);
        ctx.fillStyle = rgba(blue, alpha);
        ctx.fillRect(x, y, m.z * .95, m.z * .95);
      }
      for (const p of particles) {
        const twinkle = clamp(.69 + .31 * Math.sin(simTime * p.frequency + p.phase), .25, 1);
        const lowerBoost = .48 + Math.max(0, p.y) * .62;
        const alpha = clamp(p.brightness * twinkle * lowerBoost * config.glow, 0, 1);
        if (alpha < .008) continue;
        const wave = Math.sin(simTime * .6 + p.phase) * (.003 + p.z * .0025);
        const x = (p.x + wave) * W + px * 18 * p.z;
        const y = p.y * H + py * 7 * p.z;
        const r = p.radius * config.size * (.75 + W / 1450 * .32);
        const glowR = Math.max(6, r * (p.tall ? 21 : 12));
        ctx.globalAlpha = alpha * .60;
        ctx.drawImage(sprite, x - glowR, y - glowR, glowR * 2, glowR * 2);
        ctx.globalAlpha = alpha;
        if (p.streak && config.trails > 0) {
          const seed = .25 + .75 * Math.abs(Math.sin(p.phase * 4.71));
          const length = (p.tall ? seed * 26 + 17 : seed * 8 + 5) * p.z * config.trails * config.size;
          const grad = ctx.createLinearGradient(x, y - length, x, y + length * .6);
          grad.addColorStop(0, rgba(blue, 0));
          grad.addColorStop(.40, rgba(blue, .45 * alpha));
          grad.addColorStop(.63, `rgba(220,248,255,${Math.min(.98, .91 * alpha)})`);
          grad.addColorStop(1, rgba(blue, 0));
          ctx.fillStyle = grad;
          ctx.fillRect(x - Math.max(.5, r * .5), y - length, Math.max(1.1, r), length * 1.6);
        }
        if (p.z > .34 && alpha > .15) {
          ctx.fillStyle = `rgba(224,246,255,${Math.min(1, alpha * (p.tall ? 1 : .73))})`;
          ctx.beginPath();
          ctx.arc(x, y, Math.max(.32, r * (p.tall ? .40 : .54)), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }

    function tick(now) {
      raf = 0;
      if (destroyed || !running) return;
      if(now-last < 1000/(config.maxFps||60)-1){raf=requestAnimationFrame(tick);return;}
      const dt = clamp((now - last) / 1000, 0, .10);
      last = now;
      if (running) {
        simTime += dt * config.speed;
        advance(dt);
        render();
      }
      raf = window.requestAnimationFrame(tick);
    }
    function move(e) {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / Math.max(1, rect.width) - .5) * 2;
      mouseY = ((e.clientY - rect.top) / Math.max(1, rect.height) - .5) * 2;
    }
    function update(changes = {}) {
      const prevDensity = config.density;
      const resolutionChanged = (changes.maxDpr !== undefined && changes.maxDpr !== config.maxDpr) || (changes.maxPixels !== undefined && changes.maxPixels !== config.maxPixels);
      Object.assign(config, changes);
      if (changes.color) { blue = hexRgb(config.color); buildSprite(); }
      if (changes.density !== undefined && config.density !== prevDensity) {
        const desired = Math.max(0, Math.round(config.density));
        while (particles.length < desired) particles.push(particle());
        particles.length = desired;
      }
      if (resolutionChanged) resize();
      else if (!running) render();
    }
    function onVisibility() { last = performance.now(); }
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
    buildSprite();
    seed();
    resize();
    ro?.observe(container);
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    if (running) raf = requestAnimationFrame(tick);

    return {
      pause() { running = false; cancelAnimationFrame(raf); raf = 0; },
      play() { if (destroyed || running) return; running = true; last = performance.now(); raf = requestAnimationFrame(tick); },
      update,
      destroy() {
        if (destroyed) return;
        destroyed = true;
        cancelAnimationFrame(raf);
        ro?.disconnect();
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointermove', move);
        document.removeEventListener('visibilitychange', onVisibility);
        canvas.remove();
      },
      getConfig() { return { ...config }; },
      stats() { return { running, frameTime: simTime, particleCount: particles.length, width: W, height: H }; }
    };
  }

  window.BlueParticles = { mount, DEFAULTS };
})();
