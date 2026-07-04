/* ============================================
   ANAS MUSA IBRAHIM — PORTFOLIO
   Shared behavior: animated node-grid bg, nav, reveal, skill bars, card glow
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Animated node-grid canvas background ---- */
  const canvas = document.getElementById('node-grid');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    let w, h, nodes;
    const NODE_COUNT_BASE = 60;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = Math.max(window.innerHeight, document.body.scrollHeight);
    }
    function initNodes() {
      const count = Math.min(NODE_COUNT_BASE, Math.floor((w * h) / 26000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25
      }));
    }
    resize();
    initNodes();
    window.addEventListener('resize', () => { resize(); initNodes(); });

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function tick() {
      ctx.clearRect(0, 0, w, h);
      const linkDist = 140;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReduced) {
          n.x += n.vx; n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
        }
      }
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < linkDist) {
            ctx.strokeStyle = `rgba(129,140,248,${(1 - dist / linkDist) * 0.18})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = 'rgba(34,211,238,0.45)';
        ctx.beginPath();
        ctx.arc(nodes[i].x, nodes[i].y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!prefersReduced) requestAnimationFrame(tick);
    }
    tick();
    if (prefersReduced) {
      // draw once, static
    }
  }

  /* ---- Mobile nav toggle ---- */
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', links.classList.contains('open'));
    });
    links.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => links.classList.remove('open'))
    );
  }

  /* ---- Active nav link ---- */
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === current) a.classList.add('active');
  });

  /* ---- Scroll reveal ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ---- Animated skill bars ---- */
  const skillFills = document.querySelectorAll('.skill-fill');
  if ('IntersectionObserver' in window && skillFills.length) {
    const skillIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.level + '%';
          skillIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    skillFills.forEach(el => skillIO.observe(el));
  } else {
    skillFills.forEach(el => { el.style.width = el.dataset.level + '%'; });
  }

  /* ---- Hero photo tilt/parallax ---- */
  const photoStage = document.querySelector('.hero-photo-stage');
  const photoCard = document.querySelector('.hero-photo-card');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (photoStage && photoCard && !prefersReducedMotion) {
    photoStage.addEventListener('mousemove', (e) => {
      const rect = photoStage.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateY = px * 14;
      const rotateX = -py * 14;
      photoCard.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg) translateY(0)`;
    });
    photoStage.addEventListener('mouseleave', () => {
      photoCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  /* ---- Card cursor-glow tracking ---- */
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((e.clientX - rect.left) / rect.width) * 100 + '%');
      card.style.setProperty('--my', ((e.clientY - rect.top) / rect.height) * 100 + '%');
    });
  });

  /* ---- Contact form (front-end demo only) ---- */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = document.getElementById('form-status');
      status.textContent = 'status: message ready — connect a backend (e.g. Formspree/EmailJS) to send this live.';
      status.style.color = 'var(--cyan)';
      form.reset();
    });
  }

  /* ---- Footer year ---- */
  document.querySelectorAll('.year').forEach(el => { el.textContent = new Date().getFullYear(); });
});
