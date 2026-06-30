/* ============================================================
   script.js — Ujjawal Tiwari Portfolio (Editorial Red)
============================================================ */

// ─── URL CLEANUP (REMOVE .html) ──────────────────────────────
if (window.location.pathname.endsWith('index.html')) {
  const cleanUrl = window.location.href.replace('/index.html', '/');
  window.history.replaceState({}, document.title, cleanUrl);
}

// ─── PRELOADER ───────────────────────────────────────────────
const preloader = document.getElementById('preloader');
const preloaderCount = document.getElementById('preloader-count');
const preloaderProgress = document.getElementById('preloader-progress');

if (preloader && preloaderCount && preloaderProgress) {
  // Prevent scrolling while loading
  document.body.style.overflow = 'hidden';
  let count = 0;
  
  const int = setInterval(() => {
    count++; // Increment continuously by 1
    if (count >= 100) {
      count = 100;
      clearInterval(int);
      preloaderCount.textContent = count;
      preloaderProgress.style.width = count + '%';
      
      setTimeout(() => {
        preloader.classList.add('loaded');
        document.body.style.overflow = '';
      }, 400);
    } else {
      preloaderCount.textContent = count;
      preloaderProgress.style.width = count + '%';
    }
  }, 12); // ~1.2 seconds total to load
}

// ─── CURSOR ──────────────────────────────────────────────────
const cursor = document.getElementById('cursor');
const trail  = document.getElementById('cursor-trail');
let mx = 0, my = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
});
(function loop() {
  tx += (mx - tx) * 0.09;
  ty += (my - ty) * 0.09;
  trail.style.left = tx + 'px';
  trail.style.top  = ty + 'px';
  requestAnimationFrame(loop);
})();

document.querySelectorAll('a, button, .card, .contact-card, .skill-card, .project-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(3)';
    trail.style.opacity = '0.4';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    trail.style.opacity = '1';
  });
});

// ─── NAVBAR ──────────────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () =>
  navbar.classList.toggle('scrolled', window.scrollY > 40));

// ─── NAVBAR SMOOTH SCROLL (NO URL HASH) ─────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ─── MOBILE MENU ─────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('mobile-open');
});
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('mobile-open');
  }));

// ─── CANVAS PARTICLES ─────────────────────────────────────────
const canvas = document.getElementById('heroCanvas');
const ctx    = canvas.getContext('2d');
let particles = [];

const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
resize();
window.addEventListener('resize', () => { resize(); initP(); });

class P {
  reset() {
    this.x  = Math.random() * canvas.width;
    this.y  = Math.random() * canvas.height;
    this.r  = Math.random() * 1.2 + 0.2;
    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = (Math.random() - 0.5) * 0.3;
    this.life = 0;
    this.maxL = Math.random() * 0.5 + 0.3;
    this.isRed = Math.random() > 0.7;
    this.op = 0;
  }
  constructor() { this.reset(); this.life = Math.random(); }
  update() {
    this.x += this.vx; this.y += this.vy;
    this.life += 0.003;
    const h = this.maxL / 2;
    this.op = this.life < h
      ? (this.life / h) * 0.8
      : ((this.maxL - this.life) / h) * 0.8;
    if (this.life >= this.maxL) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.isRed
      ? `rgba(26,26,255,${Math.max(0, this.op)})`
      : `rgba(0,0,0,${Math.max(0, this.op * 0.3)})`;
    ctx.fill();
  }
}

const initP = () => {
  particles = [];
  const n = Math.min(80, Math.floor(canvas.width * canvas.height / 18000));
  for (let i = 0; i < n; i++) particles.push(new P());
};
initP();

(function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // vignette
  const g = ctx.createRadialGradient(canvas.width/2, canvas.height/2, 0, canvas.width/2, canvas.height/2, canvas.width * 0.7);
  g.addColorStop(0, 'rgba(240,240,255,0.2)');
  g.addColorStop(1, 'rgba(255,255,255,0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // connections
  particles.forEach((a, i) => {
    particles.slice(i + 1).forEach(b => {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 80) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(26,26,255,${(1 - d/80) * 0.06})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    });
    a.update(); a.draw();
  });
  requestAnimationFrame(animate);
})();

// ─── TYPING ───────────────────────────────────────────────────
const typedEl = document.getElementById('typed');
const phrases = [
  'Full-Stack Developer',
  'Smart Contract Architect',
  'Web3 Builder',
  'IIT Student',
  'DApp Developer',
];
let pI = 0, cI = 0, del = false;
const type = () => {
  const cur = phrases[pI];
  typedEl.textContent = del ? cur.slice(0, --cI) : cur.slice(0, ++cI);
  if (!del && cI === cur.length) { del = true; return setTimeout(type, 2200); }
  if (del && cI === 0)          { del = false; pI = (pI+1)%phrases.length; }
  setTimeout(type, del ? 40 : 80);
};
type();

// ─── PHOTO 3D TILT ────────────────────────────────────────────
const frame = document.getElementById('photoFrame');
if (frame) {
  document.addEventListener('mousemove', e => {
    const r  = frame.getBoundingClientRect();
    const cx = r.left + r.width  / 2;
    const cy = r.top  + r.height / 2;
    const ry =  (e.clientX - cx) / window.innerWidth  * 14;
    const rx = -(e.clientY - cy) / window.innerHeight * 14;
    frame.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  frame.addEventListener('mouseleave', () => {
    frame.style.transform = '';
  });
}

// ─── SCROLL REVEAL ────────────────────────────────────────────
const revEls = document.querySelectorAll(
  '.card, .section-title, .section-eyebrow, .about-text, .contact-intro, .hero-stats, .skill-card, .project-card, .contact-card'
);
revEls.forEach(el => el.classList.add('reveal'));

const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
  });
}, { threshold: 0.08 });
revEls.forEach(el => obs.observe(el));

// stagger
[
  ['.about-cards',   '.about-card'   ],
  ['.skills-grid',   '.skill-card'   ],
  ['.contact-grid',  '.contact-card' ],
  ['.projects-grid', '.project-card' ],
  ['.timeline',      '.timeline-item'],
].forEach(([parent, child]) => {
  document.querySelector(parent)
    ?.querySelectorAll(child)
    .forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.1}s`;
      el.classList.add('reveal');
      obs.observe(el);
    });
});

// ─── ACTIVE NAV ───────────────────────────────────────────────
const sects    = document.querySelectorAll('section[id]');
const navAs    = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
  let cur = '';
  sects.forEach(s => { if (scrollY >= s.offsetTop - 130) cur = s.id; });
  navAs.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${cur}` ? 'var(--white)' : '';
  });
});

// ─── GLITCH on hero name hover ────────────────────────────────
const lastName = document.querySelector('.hero-name .last');
if (lastName) {
  let glitching = false;
  lastName.addEventListener('mouseenter', () => {
    if (glitching) return;
    glitching = true;
    let count = 0;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*';
    const orig  = 'TIWARI';
    const iv = setInterval(() => {
      lastName.textContent = orig.split('').map((c, i) =>
        count < 3 ? chars[Math.floor(Math.random() * chars.length)] : c
      ).join('');
      count++;
      if (count > 6) { lastName.textContent = 'Tiwari'; clearInterval(iv); glitching = false; }
    }, 60);
  });
}

// ─── CONTACT FORM SUBMISSION ──────────────────────────────────
function showToast(msg, type) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  const toastIcon = document.getElementById('toast-icon');
  
  if(!toast || !toastMsg || !toastIcon) return;

  toast.className = `toast-container ${type}`;
  toastMsg.textContent = msg;
  
  if (type === 'success') {
    toastIcon.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
  } else {
    toastIcon.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;
  }
  
  toast.classList.add('show');
  
  if(window.toastTimer) clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}

const feedbackForm = document.getElementById('feedback-form');
if (feedbackForm) {
  const submitBtn = feedbackForm.querySelector('button[type="submit"]');

  feedbackForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(feedbackForm);
    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (response.ok) {
        showToast("Success! Your message has been sent.", "success");
        feedbackForm.reset();
      } else {
        showToast("Error: " + data.message, "error");
      }

    } catch (error) {
      showToast("Something went wrong. Please try again.", "error");
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });
}

// ─── TESTIMONIAL MODAL & SUBMISSION ───────────────────────────
const testimoModal = document.getElementById('testimo-modal');
const openTestimoBtn = document.getElementById('open-testimo-btn');
const closeTestimoBtn = document.getElementById('close-testimo-btn');
const testimoForm = document.getElementById('testimo-form');

if (testimoModal && openTestimoBtn && closeTestimoBtn) {
  openTestimoBtn.addEventListener('click', () => {
    testimoModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  const closeModal = () => {
    testimoModal.classList.remove('open');
    document.body.style.overflow = '';
  };

  closeTestimoBtn.addEventListener('click', closeModal);
  testimoModal.addEventListener('click', (e) => {
    if(e.target === testimoModal) closeModal();
  });

  if (testimoForm) {
    const tSubmitBtn = testimoForm.querySelector('button[type="submit"]');
    testimoForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const originalText = tSubmitBtn.textContent;
      tSubmitBtn.textContent = "Submitting...";
      tSubmitBtn.disabled = true;

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: new FormData(testimoForm)
        });
        if (response.ok) {
          showToast("Success! Your review will be live on the website in ~10 mins.", "success");
          testimoForm.reset();
          closeModal();
        } else {
          showToast("Error submitting review.", "error");
        }
      } catch (error) {
        showToast("Something went wrong.", "error");
      } finally {
        tSubmitBtn.textContent = originalText;
        tSubmitBtn.disabled = false;
      }
    });
  }
}
