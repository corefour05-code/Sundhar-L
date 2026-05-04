// ── HAMBURGER MENU ───────────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open');
  document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
});
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ── LOADER ──────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    animateSkillBars();
  }, 1200);
});

// ── CUSTOM CURSOR ────────────────────────────────────
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mx = 0, my = 0, fx = 0, fy = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
function animCursor() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
  follower.style.left = fx + 'px';
  follower.style.top = fy + 'px';
  requestAnimationFrame(animCursor);
}
animCursor();
document.querySelectorAll('a,button,.btn-primary,.btn-outline,.filter-btn,.nav-cta,.work-card').forEach(el => {
  el.addEventListener('mouseenter', () => { follower.style.width = '56px'; follower.style.height = '56px'; });
  el.addEventListener('mouseleave', () => { follower.style.width = '36px'; follower.style.height = '36px'; });
});

// ── NAVBAR SCROLL ────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ── CANVAS BACKGROUND ────────────────────────────────
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
let W, H, stars = [];
function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', () => { resize(); initStars(); });
function initStars() {
  stars = [];
  for (let i = 0; i < 180; i++) {
    stars.push({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      alpha: Math.random()
    });
  }
}
initStars();
function drawCanvas() {
  ctx.clearRect(0, 0, W, H);
  // Gradient background blobs
  const blobs = [
    { x: W * 0.15, y: H * 0.2, r: 300, c: 'rgba(99,102,241,0.07)' },
    { x: W * 0.85, y: H * 0.5, r: 350, c: 'rgba(168,85,247,0.07)' },
    { x: W * 0.5, y: H * 0.85, r: 280, c: 'rgba(240,171,252,0.05)' }
  ];
  blobs.forEach(b => {
    const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
    g.addColorStop(0, b.c);
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
  });
  // Stars
  stars.forEach(s => {
    s.x += s.vx; s.y += s.vy;
    if (s.x < 0) s.x = W; if (s.x > W) s.x = 0;
    if (s.y < 0) s.y = H; if (s.y > H) s.y = 0;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(168,85,247,${s.alpha * 0.7})`;
    ctx.fill();
  });
  requestAnimationFrame(drawCanvas);
}
drawCanvas();

// ── TYPEWRITER ────────────────────────────────────────
const roles = ['Video Editor', 'CapCut Expert', 'Cinematic Creator', 'Content Specialist'];
let ri = 0, ci = 0, del = false;
const roleEl = document.getElementById('roleText');
function typeWriter() {
  const current = roles[ri];
  if (!del) {
    roleEl.textContent = current.slice(0, ++ci);
    if (ci === current.length) { del = true; setTimeout(typeWriter, 1800); return; }
  } else {
    roleEl.textContent = current.slice(0, --ci);
    if (ci === 0) { del = false; ri = (ri + 1) % roles.length; }
  }
  setTimeout(typeWriter, del ? 60 : 100);
}
typeWriter();

// ── SKILL BARS ────────────────────────────────────────
function animateSkillBars() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.skill-fill').forEach(bar => {
          bar.style.width = bar.dataset.width + '%';
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.skills-grid').forEach(g => observer.observe(g));
}

// ── SCROLL REVEAL ─────────────────────────────────────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.glass-card, .work-card, .skill-card, .about-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(40px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease, border-color 0.3s, box-shadow 0.3s';
  revealObserver.observe(el);
});



// ── 3D TILT ON HERO VISUAL ────────────────────────────
const wrapper = document.querySelector('.profile-3d-wrapper');
if (wrapper) {
  document.addEventListener('mousemove', e => {
    const rx = (e.clientY / window.innerHeight - 0.5) * 15;
    const ry = (e.clientX / window.innerWidth - 0.5) * -15;
    wrapper.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
}
