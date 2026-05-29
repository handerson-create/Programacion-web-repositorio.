// ── CANVAS BACKGROUND ──────────────────────────────────────
function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;

  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);

  const particles = Array.from({ length: 80 }, () => ({
    x: Math.random() * 2000, y: Math.random() * 2000,
    r: Math.random() * 1.4 + 0.3,
    vx: (Math.random() - .5) * .12, vy: (Math.random() - .5) * .12,
    alpha: Math.random() * .45 + .1
  }));

  const PHI = (1 + Math.sqrt(5)) / 2;
  const nodes = Array.from({ length: 55 }, (_, i) => ({
    angle: i * PHI * Math.PI * 2,
    radius: Math.sqrt(i) * 26,
    size: Math.max(.8, 3 - i * .04),
    speed: 0.0003 + i * 0.000007,
    t: 0
  }));

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H / 2;

    particles.forEach(p => {
      p.x = (p.x + p.vx + W) % W;
      p.y = (p.y + p.vy + H) % H;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245,197,66,${p.alpha})`;
      ctx.fill();
    });

    nodes.forEach((n, i) => {
      n.t += n.speed;
      const a = n.angle + n.t;
      const nx = cx + Math.cos(a) * n.radius;
      const ny = cy + Math.sin(a) * n.radius;
      const alpha = Math.max(0, .55 - i * .008);
      ctx.beginPath(); ctx.arc(nx, ny, n.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(59,232,224,${alpha})`; ctx.fill();
      if (i < nodes.length - 1) {
        const nxt = nodes[i + 1], a2 = nxt.angle + nxt.t;
        const nx2 = cx + Math.cos(a2) * nxt.radius;
        const ny2 = cy + Math.sin(a2) * nxt.radius;
        ctx.beginPath(); ctx.moveTo(nx, ny); ctx.lineTo(nx2, ny2);
        ctx.strokeStyle = `rgba(59,232,224,${Math.max(0,.05 - i*.001)})`;
        ctx.lineWidth = .5; ctx.stroke();
      }
    });
    requestAnimationFrame(draw);
  }
  draw();
}

// ── NAVBAR ─────────────────────────────────────────────────
function initNavbar() {
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    }));
  }
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    if (a.getAttribute('href') === path || a.getAttribute('href') === '../pages/' + path) {
      a.classList.add('active');
    }
  });
}

// ── SCROLL REVEAL ───────────────────────────────────────────
function initScrollReveal() {
  const obs = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

// ── UTILS ───────────────────────────────────────────────────
function isPrime(n) {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i <= Math.sqrt(n); i += 2) if (n % i === 0) return false;
  return true;
}

function fibonacci(n) {
  const seq = [0, 1];
  for (let i = 2; i <= n; i++) seq.push(seq[i - 1] + seq[i - 2]);
  return seq.slice(0, n + 1);
}

function animateCount(el, to, duration = 800, decimals = 0) {
  const start = performance.now();
  const from = 0;
  const update = now => {
    const p = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = decimals > 0 ? (from + (to - from) * ease).toFixed(decimals) : Math.round(from + (to - from) * ease).toLocaleString();
    if (p < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

function setProgress(id, pct) {
  const el = document.getElementById(id);
  if (el) setTimeout(() => { el.style.width = Math.min(pct, 100) + '%'; }, 60);
}

function showToast(msg, dur = 2500) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => { t.style.transition = 'opacity .3s'; t.style.opacity = '0'; setTimeout(() => t.remove(), 300); }, dur);
}

function formatBs(n) { return 'Bs. ' + n.toLocaleString('es-BO', { minimumFractionDigits: 2 }); }

document.addEventListener('DOMContentLoaded', () => {
  initCanvas();
  initNavbar();
  initScrollReveal();
});
