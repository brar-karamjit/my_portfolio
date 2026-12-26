(function () {
  'use strict';

  const reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Sticky Navbar Hide-on-Scroll & Mobile Drawer ---- */
  function initNavbar() {
    const header = document.getElementById('site-navbar');
    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');

    if (header) {
      let lastY = window.scrollY;
      let ticking = false;

      window.addEventListener(
        'scroll',
        () => {
          if (ticking) return;
          ticking = true;
          window.requestAnimationFrame(() => {
            const y = Math.max(window.scrollY, 0);
            const drawerOpen = toggle && toggle.getAttribute('aria-expanded') === 'true';
            header.classList.toggle('sketch-navbar--scrolled', y > 16);

            if (y > 160 && y - lastY > 8 && !drawerOpen) {
              header.classList.add('sketch-navbar--hidden');
            } else if (lastY - y > 8 || y <= 60 || drawerOpen) {
              header.classList.remove('sketch-navbar--hidden');
            }

            lastY = y;
            ticking = false;
          });
        },
        { passive: true }
      );
    }

    if (!toggle || !drawer) return;

    function setOpen(open, restoreFocus) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      drawer.hidden = !open;
      if (open && header) header.classList.remove('sketch-navbar--hidden');
      if (!open && restoreFocus) toggle.focus();
    }

    toggle.addEventListener('click', () => {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true', false);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false, false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false, true);
      }
    });

    document.addEventListener('click', (e) => {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      if (header && !header.contains(e.target)) setOpen(false, false);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false, false);
      }
    });
  }

  /* ---- Hero Role Typewriter ---- */
  function initTypewriter() {
    const el = document.getElementById('hero-typewriter');
    if (!el) return;

    const roles = [
      'Platform Engineer',
      'DevOps Engineer',
      'Site Reliability Engineer',
      'Astronomy nerd'
    ];

    if (reducedMotion) {
      el.textContent = roles[0];
      return;
    }

    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    function tick() {
      const word = roles[roleIdx];
      if (deleting) {
        charIdx -= 1;
        el.textContent = word.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          window.setTimeout(tick, 320);
          return;
        }
        window.setTimeout(tick, 42);
      } else {
        charIdx += 1;
        el.textContent = word.slice(0, charIdx);
        if (charIdx === word.length) {
          deleting = true;
          window.setTimeout(tick, 1850);
          return;
        }
        window.setTimeout(tick, 75);
      }
    }

    el.textContent = roles[0];
    window.setTimeout(tick, 1600);
  }

  /* ---- Projects Category Filter & URL State ---- */
  function initProjectFilters() {
    const buttons = Array.from(document.querySelectorAll('[data-project-filter]'));
    const cards = Array.from(document.querySelectorAll('[data-project-category]'));
    const countEl = document.getElementById('projects-count');
    if (!buttons.length || !cards.length) return;

    const valid = new Set(buttons.map((b) => b.getAttribute('data-project-filter')));
    let active = 'all';

    try {
      const param = new URLSearchParams(window.location.search).get('category');
      if (param && valid.has(param)) active = param;
    } catch (e) {}

    function apply(syncUrl) {
      let visible = 0;
      buttons.forEach((btn) => {
        const isCurrent = btn.getAttribute('data-project-filter') === active;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-pressed', String(isCurrent));
      });

      cards.forEach((card) => {
        const show = active === 'all' || card.getAttribute('data-project-category') === active;
        card.hidden = !show;
        if (show) visible += 1;
      });

      if (countEl) {
        countEl.textContent = 'Showing ' + visible + ' of ' + cards.length + ' projects';
      }

      if (syncUrl) {
        try {
          const url = new URL(window.location.href);
          if (active === 'all') url.searchParams.delete('category');
          else url.searchParams.set('category', active);
          window.history.replaceState(null, '', url.toString());
        } catch (e) {}
      }
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        active = btn.getAttribute('data-project-filter') || 'all';
        apply(true);
      });
    });

    apply(false);
  }

  /* ---- Hold-X Matrix X-Ray Easter Egg ---- */
  function initXray() {
    const canvas = document.getElementById('xray-canvas');
    const button = document.getElementById('xray-button');
    if (!canvas || !button) return;

    let active = false;
    let timer = null;
    let drops = [];
    const ctx = canvas.getContext('2d');

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const cols = Math.floor(canvas.width / 20);
      drops = Array.from({ length: cols }, () => Math.random() * -80);
    }

    function draw() {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = 'rgba(0, 255, 0, 0.42)';
      ctx.font = '15px monospace';

      for (let i = 0; i < drops.length; i += 1) {
        const char = Math.random() > 0.5 ? '1' : '0';
        ctx.fillText(char, i * 20, drops[i] * 20);
        if (drops[i] * 20 > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i] += 1;
      }
    }

    function setXray(next) {
      if (active === next) return;
      active = next;
      document.body.classList.toggle('xray-active', active);
      document.documentElement.classList.toggle('xray-active', active);

      if (active) {
        resize();
        timer = window.setInterval(draw, 35);
      } else {
        window.clearInterval(timer);
        timer = null;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    window.addEventListener('resize', () => {
      if (active) resize();
    });

    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || (e.target && e.target.isContentEditable)) return;
      if ((e.key && e.key.toLowerCase() === 'x') || e.code === 'KeyX') {
        setXray(true);
      }
    });

    document.addEventListener('keyup', (e) => {
      if ((e.key && e.key.toLowerCase() === 'x') || e.code === 'KeyX') {
        setXray(false);
      }
    });

    button.addEventListener('mousedown', () => setXray(true));
    button.addEventListener('mouseup', () => setXray(false));
    button.addEventListener('mouseleave', () => setXray(false));
    button.addEventListener('touchstart', () => setXray(true), { passive: true });
    button.addEventListener('touchend', () => setXray(false));
  }

  /* ---- Shadowbox Diorama Subtle Parallax ---- */
  function initParallax() {
    if (reducedMotion) return;
    const stages = Array.from(document.querySelectorAll('[data-diorama-stage]'));
    if (!stages.length) return;

    stages.forEach((stage) => {
      const layers = Array.from(stage.querySelectorAll('[data-depth]'));
      if (!layers.length) return;

      stage.addEventListener('pointermove', (e) => {
        const rect = stage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;

        layers.forEach((layer) => {
          const depth = parseFloat(layer.getAttribute('data-depth') || '0');
          const tx = (-nx * depth * 18).toFixed(2);
          const ty = (-ny * depth * 12).toFixed(2);
          layer.style.transform = 'translate3d(' + tx + 'px, ' + ty + 'px, 0)';
        });
      });

      stage.addEventListener('pointerleave', () => {
        layers.forEach((layer) => {
          layer.style.transform = 'translate3d(0, 0, 0)';
        });
      });
    });
  }

  /* ---- Footer Year ---- */
  function initYear() {
    const el = document.getElementById('footer-year');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  initNavbar();
  initTypewriter();
  initProjectFilters();
  initParallax();
  initXray();
  initYear();
})();
