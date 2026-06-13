 /* =============================================
   QUICK DELIVERY — script.js
   ============================================= */

(() => {
  'use strict';

  /* ── 1. Enrich the HTML with extra markup ── */
  function enrichMarkup() {
    // Hero: add eyebrow + gradient word + stats
    const heroContainer = document.querySelector('.hero .container');
    if (heroContainer) {
      const h2 = heroContainer.querySelector('h2');
      const p  = heroContainer.querySelector('p');
      const btn = heroContainer.querySelector('.btn');

      // Eyebrow line
      const eyebrow = document.createElement('div');
      eyebrow.className = 'hero-eyebrow';
      eyebrow.textContent = 'Delivering across India';
      heroContainer.insertBefore(eyebrow, h2);

      // Highlight keyword in heading
      if (h2) {
        h2.innerHTML = h2.innerHTML.replace(
          'Fast and reliable',
          '<span>Fast and reliable</span>'
        );
      }

      // Stats row
      const statsHTML = `
        <div class="hero-stats">
          <div>
            <div class="stat-num">50<span>K+</span></div>
            <div class="stat-label">Orders delivered</div>
          </div>
          <div>
            <div class="stat-num">2<span>hr</span></div>
            <div class="stat-label">Avg. same-day window</div>
          </div>
          <div>
            <div class="stat-num">98<span>%</span></div>
            <div class="stat-label">On-time rate</div>
          </div>
        </div>`;
      heroContainer.insertAdjacentHTML('beforeend', statsHTML);
    }

    // Services: wrap grid + add icons + tags + section label
    const servicesContainer = document.querySelector('.services .container');
    if (servicesContainer) {
      const h2 = servicesContainer.querySelector('h2');

      // Section label above heading
      const label = document.createElement('span');
      label.className = 'section-label';
      label.textContent = 'What we offer';
      servicesContainer.insertBefore(label, h2);

      // Wrap service items in a grid div
      const items = Array.from(servicesContainer.querySelectorAll('.service-item'));
      const grid = document.createElement('div');
      grid.className = 'services-grid';
      items.forEach(item => grid.appendChild(item));
      servicesContainer.appendChild(grid);

      // Add icons and tags
      const iconMap = ['⚡', '📦', '🌍'];
      const tagMap  = ['Order by 2 PM', 'Guaranteed next AM', '120+ countries'];
      items.forEach((item, i) => {
        const iconEl = document.createElement('div');
        iconEl.className = 'service-icon';
        iconEl.textContent = iconMap[i] || '🚀';
        item.prepend(iconEl);

        const tagEl = document.createElement('span');
        tagEl.className = 'service-tag';
        tagEl.textContent = tagMap[i] || 'Learn more →';
        item.appendChild(tagEl);

        // Mark for scroll-reveal
        item.classList.add('reveal');
        item.style.transitionDelay = `${i * 0.1}s`;
      });
    }

    // Contact: section label + subtitle + restructure form
    const contactContainer = document.querySelector('.contact .container');
    if (contactContainer) {
      const h2   = contactContainer.querySelector('h2');
      const form = contactContainer.querySelector('#contact-form');

      const label = document.createElement('span');
      label.className = 'section-label';
      label.textContent = 'Get in touch';
      contactContainer.insertBefore(label, h2);

      const sub = document.createElement('p');
      sub.className = 'contact-sub';
      sub.textContent = 'Questions about a shipment? We reply within one business hour.';
      h2.insertAdjacentElement('afterend', sub);

      // Add success message + full-width submit row
      if (form) {
        const msgDiv = `
          <div class="form-row-full">
            <button type="submit" class="btn">Send Message</button>
            <span class="form-success" id="form-success">
              ✓ Message sent — we'll be in touch shortly!
            </span>
          </div>`;
        // Remove old submit button first (it's a child of form)
        const oldBtn = form.querySelector('button[type="submit"]');
        if (oldBtn) oldBtn.remove();
        form.insertAdjacentHTML('beforeend', msgDiv);
      }
    }

    // Footer: add orange heart
    const footerP = document.querySelector('footer p');
    if (footerP) {
      footerP.innerHTML = footerP.innerHTML.replace(
        'Quick delivery',
        'Quick <span>delivery</span>'
      );
    }
  }

  /* ── 2. Sticky header ── */
  function initStickyHeader() {
    const header = document.querySelector('header');
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 30);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ── 3. Mobile nav toggle ── */
  function initMobileNav() {
    const header = document.querySelector('header');
    const nav    = document.querySelector('nav');
    if (!header || !nav) return;

    const toggle = document.createElement('button');
    toggle.className = 'nav-toggle';
    toggle.setAttribute('aria-label', 'Toggle navigation');
    toggle.innerHTML = '<span></span><span></span><span></span>';
    header.querySelector('.container').appendChild(toggle);

    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      nav.classList.toggle('open');
    });

    // Close on link click
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('open');
        nav.classList.remove('open');
      });
    });
  }

  /* ── 4. Scroll-reveal ── */
  function initScrollReveal() {
    const targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    targets.forEach(el => io.observe(el));
  }

  /* ── 5. Animated counter ── */
  function animateCounters() {
    const nums = document.querySelectorAll('.stat-num');
    if (!nums.length) return;

    const parseNum = el => {
      const text = el.textContent;
      const match = text.match(/[\d.]+/);
      return match ? parseFloat(match[0]) : 0;
    };

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el    = entry.target;
        const span  = el.querySelector('span');
        const suffix = span ? span.textContent : '';
        const target = parseNum(el);
        const isInt  = Number.isInteger(target);
        const duration = 1400;
        const start  = performance.now();

        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3); // ease-out cubic
          const value = target * ease;
          el.innerHTML = (isInt ? Math.round(value) : value.toFixed(1))
            + `<span>${suffix}</span>`;
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        io.unobserve(el);
      });
    }, { threshold: 0.5 });

    nums.forEach(el => io.observe(el));
  }

  /* ── 6. Contact form ── */
  function initContactForm() {
    const form    = document.querySelector('#contact-form');
    const success = document.querySelector('#form-success');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      form.querySelectorAll('input, textarea').forEach(field => {
        field.classList.remove('input-error');
        if (!field.value.trim()) {
          field.classList.add('input-error');
          valid = false;
          // Remove class after animation
          field.addEventListener('animationend', () => {
            field.classList.remove('input-error');
          }, { once: true });
        }
      });

      if (!valid) return;

      const btn = form.querySelector('.btn');
      const originalText = btn.textContent;
      btn.textContent = 'Sending…';
      btn.disabled = true;

      // Simulate async send
      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
        form.reset();
        if (success) {
          success.classList.add('visible');
          setTimeout(() => success.classList.remove('visible'), 4000);
        }
      }, 1200);
    });
  }

  /* ── 7. Service card tilt micro-interaction ── */
  function initCardTilt() {
    const cards = document.querySelectorAll('.service-item');
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 8;
        const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -8;
        card.style.transform = `translateY(-4px) rotateX(${y}deg) rotateY(${x}deg)`;
        card.style.transition = 'none';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = '';
      });
    });
  }

  /* ── Init ── */
  document.addEventListener('DOMContentLoaded', () => {
    enrichMarkup();
    initStickyHeader();
    initMobileNav();
    initScrollReveal();
    animateCounters();
    initContactForm();
    initCardTilt();
  });

})();