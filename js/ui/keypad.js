/* ============================================================
   BRAMANA — Teclado numérico táctil para PIN (4 dígitos)
   Feedback háptico (navigator.vibrate) y visual.
   ============================================================ */

export const keypad = {
  container: null,
  onComplete: null,
  digits: [],

  mount(containerId, onComplete) {
    this.container = document.getElementById(containerId);
    this.onComplete = onComplete;
    this.digits = [];
    this.render();
    this.bindEvents();
  },

  render() {
    this.container.innerHTML = `
      <div class="pin-keypad">
        <button class="pin-key" data-digit="1">1</button>
        <button class="pin-key" data-digit="2">2</button>
        <button class="pin-key" data-digit="3">3</button>
        <button class="pin-key" data-digit="4">4</button>
        <button class="pin-key" data-digit="5">5</button>
        <button class="pin-key" data-digit="6">6</button>
        <button class="pin-key" data-digit="7">7</button>
        <button class="pin-key" data-digit="8">8</button>
        <button class="pin-key" data-digit="9">9</button>
        <button class="pin-key ghost" data-action="cancel">⌫</button>
        <button class="pin-key" data-digit="0">0</button>
        <button class="pin-key ghost" data-action="recover">Olvidé mi PIN</button>
      </div>
    `;
  },

  bindEvents() {
    this.container.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const digit = btn.getAttribute('data-digit');
      const action = btn.getAttribute('data-action');

      if (digit) {
        this.inputDigit(digit);
      } else if (action === 'cancel') {
        this.backspace();
      } else if (action === 'recover') {
        if (this.onRecover) this.onRecover();
      }
    });
  },

  inputDigit(d) {
    if (this.digits.length >= 4) return;
    this.digits.push(d);
    this.updateDots();
    this.haptic();
    if (this.digits.length === 4) {
      const pin = this.digits.join('');
      if (this.onComplete) this.onComplete(pin);
    }
  },

  backspace() {
    if (this.digits.length === 0) return;
    this.digits.pop();
    this.updateDots();
    this.haptic(10);
  },

  updateDots() {
    document.querySelectorAll('.pin-dot').forEach((dot, i) => {
      dot.classList.toggle('filled', i < this.digits.length);
    });
  },

  clear() {
    this.digits = [];
    this.updateDots();
  },

  focus() {
    // En móvil, no hay input real; el foco es visual
  },

  haptic(duration = 15) {
    if (navigator.vibrate) navigator.vibrate(duration);
  },

  setOnRecover(cb) {
    this.onRecover = cb;
  }
};