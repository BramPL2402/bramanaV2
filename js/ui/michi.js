/* ============================================================
   BRAMANA — Michi: avatar SVG puro animado y expresivo
   Estados: idle, tracking, eyes-covered, celebrate, alert, writing
   Tracking de ojos con trigonometría (Math.atan2).
   ============================================================ */

export const michi = {
  container: null,
  svg: null,
  elements: {},
  state: 'idle',
  eyeCenterX: 100,
  eyeCenterY: 86,
  targetX: 0,
  targetY: 0,
  currentX: 0,
  currentY: 0,
  rafId: null,
  blinkId: null,

  mount(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;
    this.container.innerHTML = '';
    this.renderSVG();
    this.bindTracking();
    this.setState('idle');
    this.startBlinking();
  },

  renderSVG() {
    this.container.innerHTML = `
      <svg class="michi-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" style="width:140px;height:140px;display:block;margin:0 auto;">
        <defs>
          <radialGradient id="michi-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(124, 58, 237, 0.35)" stop-opacity="1"/>
            <stop offset="100%" stop-color="rgba(124, 58, 237, 0)" stop-opacity="1"/>
          </radialGradient>
        </defs>
        <!-- Sombra suave -->
        <ellipse id="michi-shadow" cx="100" cy="168" rx="34" ry="10" fill="rgba(0,0,0,0.25)"/>
        <!-- Cuerpo -->
        <path id="michi-body" d="M80 120 Q100 142 120 120 L120 165 L80 165 Z" fill="var(--color-michi-fur, #161224)" stroke="var(--color-border)" stroke-width="2"/>
        <!-- Cola -->
        <path id="michi-tail" d="M120 148 Q145 138 140 165" fill="none" stroke="var(--color-michi-fur, #161224)" stroke-width="5" stroke-linecap="round"/>
        <!-- Cabeza -->
        <circle id="michi-head" cx="100" cy="90" r="28" fill="var(--color-michi-fur, #161224)" stroke="var(--color-border)" stroke-width="2"/>
        <!-- Orejas -->
        <path id="michi-ear-l" d="M76 72 Q68 52 84 68" fill="none" stroke="var(--color-michi-fur, #161224)" stroke-width="6" stroke-linecap="round"/>
        <path id="michi-ear-r" d="M124 72 Q132 52 116 68" fill="none" stroke="var(--color-michi-fur, #161224)" stroke-width="6" stroke-linecap="round"/>
        <!-- Interior orejas -->
        <path id="michi-ear-l-in" d="M76 72 Q68 52 84 68" fill="none" stroke="var(--color-accent, #7C3AED)" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
        <path id="michi-ear-r-in" d="M124 72 Q132 52 116 68" fill="none" stroke="var(--color-accent, #7C3AED)" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
        <!-- Ojos (blanco) -->
        <circle id="michi-eye-l" cx="88" cy="86" r="8" fill="var(--color-michi-eye, #FFFFFF)"/>
        <circle id="michi-eye-r" cx="112" cy="86" r="8" fill="var(--color-michi-eye, #FFFFFF)"/>
        <!-- Pestañas -->
        <path id="michi-lash-l" d="M84 82 Q88 80 92 82" fill="none" stroke="#1A1233" stroke-width="1.5" stroke-linecap="round"/>
        <path id="michi-lash-r" d="M108 82 Q112 80 116 82" fill="none" stroke="#1A1233" stroke-width="1.5" stroke-linecap="round"/>
        <!-- Pupilas (seguimiento) -->
        <circle id="michi-pupil-l" cx="88" cy="86" r="3.5" fill="var(--color-michi-pupil, #0D0A14)"/>
        <circle id="michi-pupil-r" cx="112" cy="86" r="3.5" fill="var(--color-michi-pupil, #0D0A14)"/>
        <!-- Brillo en ojos -->
        <circle id="michi-eye-shine-l" cx="89.5" cy="84.5" r="1.5" fill="#FFFFFF" opacity="0.9"/>
        <circle id="michi-eye-shine-r" cx="113.5" cy="84.5" r="1.5" fill="#FFFFFF" opacity="0.9"/>
        <!-- Nariz -->
        <circle id="michi-nose" cx="100" cy="94" r="3" fill="#3A324A"/>
        <!-- Boca -->
        <path id="michi-mouth" d="M95 100 Q100 104 105 100" fill="none" stroke="#3A324A" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Mejillas / sonrojo -->
        <circle id="michi-cheek-l" cx="74" cy="100" r="5" fill="#F472B6" opacity="0"/>
        <circle id="michi-cheek-r" cx="126" cy="100" r="5" fill="#F472B6" opacity="0"/>
        <!-- Brillo celebración -->
        <g id="michi-celebration" opacity="0">
          <circle id="michi-shine" cx="100" cy="60" r="22" fill="#FBBF24" opacity="0.9"/>
          <circle cx="78" cy="70" r="4" fill="#F43F5E" opacity="0.9"/>
          <circle cx="122" cy="70" r="4" fill="#10B981" opacity="0.9"/>
          <circle cx="90" cy="55" r="3" fill="#A855F7" opacity="0.9"/>
          <circle cx="110" cy="55" r="3" fill="#F59E0B" opacity="0.9"/>
        </g>
      </svg>
      <style>
        .michi-svg { transition: filter var(--transition-fast), transform var(--transition-fast); }
        #michi-pupil-l, #michi-pupil-r { transition: cx 0.12s linear, cy 0.12s linear; }
        #michi-body { transition: transform var(--transition-fast), d 0.3s ease; }
        #michi-head { transition: transform var(--transition-fast); }
        #michi-tail { transition: d 0.4s ease; }
        #michi-mouth { transition: d 0.3s ease; }
        #michi-cheek-l, #michi-cheek-r { transition: opacity 0.3s ease, r 0.3s ease; }
        #michi-celebration { transition: opacity 0.3s ease; }
        #michi-eye-l, #michi-eye-r { transition: r 0.2s ease, cy 0.2s ease; }
      </style>
    `;

    this.elements = {
      body: this.container.querySelector('#michi-body'),
      head: this.container.querySelector('#michi-head'),
      eyeL: this.container.querySelector('#michi-eye-l'),
      eyeR: this.container.querySelector('#michi-eye-r'),
      pupilL: this.container.querySelector('#michi-pupil-l'),
      pupilR: this.container.querySelector('#michi-pupil-r'),
      eyeShineL: this.container.querySelector('#michi-eye-shine-l'),
      eyeShineR: this.container.querySelector('#michi-eye-shine-r'),
      earL: this.container.querySelector('#michi-ear-l'),
      earR: this.container.querySelector('#michi-ear-r'),
      mouth: this.container.querySelector('#michi-mouth'),
      cheekL: this.container.querySelector('#michi-cheek-l'),
      cheekR: this.container.querySelector('#michi-cheek-r'),
      tail: this.container.querySelector('#michi-tail'),
      celebration: this.container.querySelector('#michi-celebration'),
      shine: this.container.querySelector('#michi-shine'),
      shadow: this.container.querySelector('#michi-shadow'),
      lashL: this.container.querySelector('#michi-lash-l'),
      lashR: this.container.querySelector('#michi-lash-r')
    };
  },

  bindTracking() {
    const handler = (e) => {
      if (this.state === 'eyes-covered' || this.state === 'alert') return;
      const rect = this.container.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      this.track(x, y);
    };
    this.container.addEventListener('pointermove', handler);
    this.container.addEventListener('touchmove', (ev) => {
      ev.preventDefault();
      handler(ev);
    }, { passive: false });
  },

  startBlinking() {
    this.blinkId = setInterval(() => {
      if (this.state !== 'eyes-covered' && this.state !== 'alert') {
        this.blink();
      }
    }, 3500);
  },

  blink() {
    const { eyeL, eyeR } = this.elements;
    eyeL.setAttribute('r', '8');
    eyeR.setAttribute('r', '8');
    eyeL.setAttribute('cy', '86');
    eyeR.setAttribute('cy', '86');
    setTimeout(() => {
      eyeL.setAttribute('r', '1.5');
      eyeR.setAttribute('r', '1.5');
      eyeL.setAttribute('cy', '86');
      eyeR.setAttribute('cy', '86');
      setTimeout(() => {
        eyeL.setAttribute('r', '8');
        eyeR.setAttribute('r', '8');
      }, 120);
    }, 100);
  },

  track(x, y) {
    const scale = 200 / 140;
    const dx = (x * scale) - this.eyeCenterX;
    const dy = (y * scale) - this.eyeCenterY;
    const angle = Math.atan2(dy, dx);
    const dist = Math.min(Math.sqrt(dx * dx + dy * dy), 24) / 24;
    const offset = dist * 3.5;

    this.targetX = Math.cos(angle) * offset;
    this.targetY = Math.sin(angle) * offset;
    this.animateEyes();
  },

  animateEyes() {
    const step = () => {
      this.currentX += (this.targetX - this.currentX) * 0.18;
      this.currentY += (this.targetY - this.currentY) * 0.18;
      const cxL = 88 + this.currentX;
      const cyL = 86 + this.currentY;
      const cxR = 112 + this.currentX;
      const cyR = 86 + this.currentY;
      this.elements.pupilL.setAttribute('cx', cxL);
      this.elements.pupilL.setAttribute('cy', cyL);
      this.elements.pupilR.setAttribute('cx', cxR);
      this.elements.pupilR.setAttribute('cy', cyR);
      // Brillo de ojos sigue a la pupila ligeramente
      this.elements.eyeShineL.setAttribute('cx', cxL + 1.5);
      this.elements.eyeShineL.setAttribute('cy', cyL - 1.5);
      this.elements.eyeShineR.setAttribute('cx', cxR + 1.5);
      this.elements.eyeShineR.setAttribute('cy', cyR - 1.5);
      this.rafId = requestAnimationFrame(step);
    };
    if (!this.rafId) step();
  },

  setState(state) {
    this.state = state;
    const { body, head, mouth, cheekL, cheekR, tail, celebration, shine, earL, earR } = this.elements;

    // Reset visual
    [cheekL, cheekR].forEach((c) => c.setAttribute('opacity', '0'));
    celebration.setAttribute('opacity', '0');
    shine.setAttribute('r', '0');
    shine.setAttribute('opacity', '0');
    tail.setAttribute('d', 'M120 148 Q145 138 140 165');
    mouth.setAttribute('d', 'M95 100 Q100 104 105 100');
    body.setAttribute('transform', '');
    head.setAttribute('transform', '');
    earL.setAttribute('stroke-opacity', '1');
    earR.setAttribute('stroke-opacity', '1');

    const svg = this.container.querySelector('.michi-svg');
    if (svg) svg.style.filter = '';

    switch (state) {
      case 'idle':
        body.classList.add('michi-idle');
        head.classList.add('michi-idle');
        break;
      case 'tracking':
        body.classList.add('michi-idle');
        break;
      case 'eyes-covered':
        mouth.setAttribute('d', 'M95 99 Q100 97 105 99');
        cheekL.setAttribute('opacity', '0.55');
        cheekR.setAttribute('opacity', '0.55');
        earL.setAttribute('stroke-opacity', '0.5');
        earR.setAttribute('stroke-opacity', '0.5');
        break;
      case 'writing':
        mouth.setAttribute('d', 'M96 101 Q100 103 104 101');
        cheekL.setAttribute('opacity', '0.35');
        cheekR.setAttribute('opacity', '0.35');
        break;
      case 'celebrate':
        mouth.setAttribute('d', 'M93 102 Q100 110 107 102');
        cheekL.setAttribute('opacity', '0.85');
        cheekR.setAttribute('opacity', '0.85');
        cheekL.setAttribute('r', '7');
        cheekR.setAttribute('r', '7');
        celebration.setAttribute('opacity', '1');
        shine.setAttribute('r', '22');
        shine.setAttribute('opacity', '0.9');
        tail.setAttribute('d', 'M120 148 Q130 115 140 140');
        body.classList.add('michi-celebrate');
        break;
      case 'alert':
        mouth.setAttribute('d', 'M98 96 Q100 98 102 96');
        tail.setAttribute('d', 'M120 148 Q110 160 115 165');
        body.classList.add('michi-alert');
        svg.style.filter = 'drop-shadow(0 0 10px rgba(244, 63, 94, 0.6))';
        break;
    }
  },

  celebrate() {
    this.setState('celebrate');
    setTimeout(() => this.setState('idle'), 1400);
  },

  alert() {
    this.setState('alert');
    setTimeout(() => {
      const svg = this.container.querySelector('.michi-svg');
      if (svg) svg.style.filter = '';
      this.setState('idle');
    }, 900);
  },

  writing() {
    this.setState('writing');
  },

  idle() {
    this.setState('idle');
  },

  destroy() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    if (this.blinkId) clearInterval(this.blinkId);
    this.container = null;
    this.elements = {};
  }
};