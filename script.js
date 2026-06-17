/* ============================================
   NELLORE ELECTRONICS — JavaScript
   Cinematic White Theme | Countdown + Particles
============================================ */

// ── LAUNCH DATE ───────────────────────────────
// Change this to your actual launch date
const LAUNCH_DATE = new Date('2026-06-24T00:00:00+05:30');

// ── COUNTDOWN TIMER ───────────────────────────
function updateCountdown() {
  const now = new Date();
  const diff = LAUNCH_DATE - now;

  if (diff <= 0) {
    // Site is live!
    document.getElementById('countdown').innerHTML =
      '<div class="countdown-unit"><div class="countdown-num" style="font-size:1.2rem">🎉 We\'re Live!</div></div>';
    return;
  }

  const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  updateUnit('days',    days);
  updateUnit('hours',   hours);
  updateUnit('minutes', minutes);
  updateUnit('seconds', seconds);
}

let prevValues = { days: -1, hours: -1, minutes: -1, seconds: -1 };

function updateUnit(id, val) {
  const el = document.getElementById(id);
  if (!el) return;
  const padded = String(val).padStart(2, '0');

  if (prevValues[id] !== val) {
    el.textContent = padded;
    el.classList.remove('num-flip');
    void el.offsetWidth; // Reflow trick
    el.classList.add('num-flip');
    prevValues[id] = val;
  }
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ── SUBSCRIBE FORM ────────────────────────────
function handleSubscribe(e) {
  e.preventDefault();
  const btn    = document.getElementById('subscribe-btn');
  const form   = document.getElementById('subscribe-form');
  const success = document.getElementById('subscribe-success');
  const input  = document.getElementById('email-input');

  if (!input.value || !input.checkValidity()) return;

  // Animate button
  btn.innerHTML = `<svg style="width:20px;height:20px;animation:spin 0.6s linear infinite" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
    <circle cx="12" cy="12" r="10" stroke-dasharray="60" stroke-dashoffset="20" stroke-linecap="round"/>
  </svg>`;
  btn.style.pointerEvents = 'none';

  // Simulate async save (replace with real API call)
  setTimeout(() => {
    form.style.display = 'none';
    success.style.display = 'flex';

    // Store locally
    try {
      const emails = JSON.parse(localStorage.getItem('ne_subscribers') || '[]');
      if (!emails.includes(input.value)) {
        emails.push(input.value);
        localStorage.setItem('ne_subscribers', JSON.stringify(emails));
      }
    } catch (_) {}
  }, 1200);
}

// ── PARTICLE SYSTEM ──────────────────────────
const canvas  = document.getElementById('particles-canvas');
const ctx     = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const PARTICLE_COUNT = 60;
const particles = [];

const COLORS = [
  'rgba(60, 60, 60, ',
  'rgba(130, 130, 130, ',
  'rgba(180, 180, 180, ',
];

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

class Particle {
  constructor() { this.reset(true); }

  reset(initial = false) {
    this.x  = randomBetween(0, canvas.width);
    this.y  = initial ? randomBetween(0, canvas.height) : canvas.height + 10;
    this.r  = randomBetween(1, 3.5);
    this.vx = randomBetween(-0.3, 0.3);
    this.vy = randomBetween(-0.6, -0.2);
    this.alpha = randomBetween(0.1, 0.5);
    this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    this.pulse = randomBetween(0, Math.PI * 2);
    this.pulseSpeed = randomBetween(0.01, 0.03);
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.pulse += this.pulseSpeed;
    const pAlpha = this.alpha * (0.7 + 0.3 * Math.sin(this.pulse));

    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.color + pAlpha + ')';
    ctx.fill();

    if (this.y < -10) this.reset();
  }
}

for (let i = 0; i < PARTICLE_COUNT; i++) {
  particles.push(new Particle());
}

// Connection lines between close particles
function drawConnections() {
  const maxDist = 100;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < maxDist) {
        const opacity = (1 - dist / maxDist) * 0.08;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(80, 80, 80, ${opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawConnections();
  particles.forEach(p => p.update());
  requestAnimationFrame(animate);
}

animate();

// ── MOUSE PARALLAX ON ORBS ───────────────────
document.addEventListener('mousemove', (e) => {
  const cx = window.innerWidth  / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;

  const orb1 = document.querySelector('.orb-1');
  const orb2 = document.querySelector('.orb-2');
  if (orb1) orb1.style.transform = `translate(${dx * 20}px, ${dy * 20}px)`;
  if (orb2) orb2.style.transform = `translate(${-dx * 15}px, ${-dy * 15}px)`;
});

// ── SPIN KEYFRAMES (dynamic) ─────────────────
const style = document.createElement('style');
style.textContent = `
  @keyframes spin {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
`;
document.head.appendChild(style);
