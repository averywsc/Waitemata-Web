// Waitematā Web motion, interactive stage, counters & controls
document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll progress bar, nav state & subtle hero parallax
  const progressBar = document.getElementById('scrollProgress');
  const navPill = document.getElementById('navPill');
  const heroImg = document.getElementById('heroParallaxImg');

  const onScroll = () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, (scrollY / docHeight) * 100)}%`;
    }
    if (navPill) {
      navPill.classList.toggle('scrolled', scrollY > 30);
    }
    if (heroImg && scrollY < 1000) {
      const offset = scrollY * 0.055;
      heroImg.style.transform = `scale(1.06) translateY(${offset}px)`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2. Mobile menu toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.textContent = isOpen ? 'Close' : 'Menu';
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.textContent = 'Menu';
      });
    });
  }

  // 3. Scroll reveals + animated stat counters
  const animateCounter = (el) => {
    const target = Number(el.dataset.count || 0);
    const suffix = el.dataset.suffix || '';
    const duration = 1050;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
        const counter = entry.target.querySelector('[data-count]');
        if (counter && !counter.dataset.animated) {
          counter.dataset.animated = '1';
          animateCounter(counter);
        }
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // 4. Interactive Live Demo Stage with sliding pill indicator
  const tabsWrap = document.getElementById('demoTabs');
  const indicator = document.getElementById('segIndicator');
  const desktopFrame = document.getElementById('desktopFrame');
  const mobileFrame = document.getElementById('mobileFrame');
  const stageDomain = document.getElementById('stageDomain');
  const stageTitle = document.getElementById('stageTitle');
  const stageDesc = document.getElementById('stageDesc');
  const openFullBtn = document.getElementById('openFullDemoBtn');

  const moveIndicator = (btn) => {
    if (!indicator || !tabsWrap || !btn) return;
    const wrapRect = tabsWrap.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const pad = 6;
    indicator.style.width = `${btnRect.width}px`;
    indicator.style.height = `${btnRect.height}px`;
    indicator.style.transform = `translate(${btnRect.left - wrapRect.left - pad}px, ${btnRect.top - wrapRect.top - pad}px)`;
  };

  if (tabsWrap) {
    const buttons = tabsWrap.querySelectorAll('.seg-btn');
    const activeBtn = tabsWrap.querySelector('.seg-btn.active');
    requestAnimationFrame(() => moveIndicator(activeBtn));
    window.addEventListener('resize', () => moveIndicator(tabsWrap.querySelector('.seg-btn.active')));

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.classList.contains('active')) return;
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        moveIndicator(btn);

        const url = btn.dataset.url;
        if (stageDomain) stageDomain.textContent = btn.dataset.domain;
        if (stageTitle) stageTitle.textContent = btn.dataset.title;
        if (stageDesc) stageDesc.textContent = btn.dataset.desc;
        if (openFullBtn) openFullBtn.href = url;

        [desktopFrame, mobileFrame].forEach((frame) => {
          if (!frame) return;
          frame.classList.add('fading');
          setTimeout(() => {
            frame.src = url;
            frame.onload = () => frame.classList.remove('fading');
            setTimeout(() => frame.classList.remove('fading'), 450);
          }, 160);
        });
      });
    });
  }

  // 5. Interactive Pricing Updates Toggle
  const careToggle = document.getElementById('careToggle');
  if (careToggle) {
    const toggleCare = () => {
      const active = careToggle.classList.toggle('active');
      careToggle.setAttribute('aria-checked', String(active));
      document.querySelectorAll('.tier-recurring').forEach((el) => {
        el.style.opacity = '0';
        setTimeout(() => {
          el.textContent = active ? el.dataset.care : el.dataset.base;
          el.style.opacity = '1';
        }, 140);
      });
    };
    careToggle.addEventListener('click', toggleCare);
    careToggle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleCare();
      }
    });
  }

  // 6. Smooth FAQ Accordion
  document.querySelectorAll('.faq-q').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((el) => el.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // 7. Copy email helper
  const copyBtn = document.getElementById('copyEmailBtn');
  const emailText = document.getElementById('contactEmail');
  const copyFeedback = document.getElementById('copyFeedback');
  if (copyBtn && emailText && copyFeedback) {
    copyBtn.addEventListener('click', async () => {
      const email = emailText.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        copyFeedback.textContent = 'Copied to clipboard.';
      } catch {
        copyFeedback.textContent = 'Copy manually: ' + email;
      }
      setTimeout(() => {
        copyFeedback.textContent = '';
      }, 3200);
    });
  }

  // 8. One-time tasteful Christmas confetti burst when scrolling to Pricing
  const pricingSection = document.getElementById('pricing');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const launchChristmasConfetti = () => {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.inset = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '90';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const colors = ['#B63B2E', '#1E6B69', '#D99B26', '#162B3A', '#E76F51', '#2A9D8F'];
    const w = window.innerWidth;
    const h = window.innerHeight;
    const count = w < 640 ? 55 : 95;
    const particles = [];

    for (let i = 0; i < count; i++) {
      const fromLeft = i % 2 === 0;
      const angle = fromLeft
        ? (-Math.PI / 3) + (Math.random() - 0.5) * 0.7
        : (-2 * Math.PI / 3) + (Math.random() - 0.5) * 0.7;
      const speed = 7 + Math.random() * 8.5;
      particles.push({
        x: fromLeft ? w * 0.12 : w * 0.88,
        y: h * 0.35 + (Math.random() - 0.5) * 80,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        sizeW: 6 + Math.random() * 5,
        sizeH: 4 + Math.random() * 4,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        life: 1
      });
    }

    const startTime = performance.now();
    const duration = 2600;

    const frame = (now) => {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      let active = false;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.vx *= 0.99;
        p.rot += p.vRot;

        const fadeStart = duration * 0.65;
        if (elapsed > fadeStart) {
          p.life = Math.max(0, 1 - (elapsed - fadeStart) / (duration - fadeStart));
        }

        if (p.life > 0 && p.y < window.innerHeight + 40) {
          active = true;
          ctx.save();
          ctx.globalAlpha = p.life;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.sizeW / 2, -p.sizeH / 2, p.sizeW, p.sizeH);
          ctx.restore();
        }
      });

      if (active && elapsed < duration + 200) {
        requestAnimationFrame(frame);
      } else {
        canvas.remove();
      }
    };
    requestAnimationFrame(frame);
  };

  if (pricingSection && !reducedMotion) {
    const confettiObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            launchChristmasConfetti();
            confettiObserver.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    confettiObserver.observe(pricingSection);
  }
});
