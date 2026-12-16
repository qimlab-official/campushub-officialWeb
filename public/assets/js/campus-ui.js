/**
 * Campus Hub — Interactive Micro-Interactions, Navigation & Delight Engine
 */
(function () {
  'use strict';

  // ─── 1. Safe Progressive Scroll Reveal Observer ──────────────────────────
  function initReveals() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('active'));
      return;
    }

    document.documentElement.classList.add('js-reveal-armed');

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('active');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('active');
      } else {
        observer.observe(el);
      }
    });
  }

  // ─── 2. Global Navbar Interactions (works for inline or Web Component) ───
  window.initCampusNavbar = function (root = document) {
    const mobileMenuBtn = root.querySelector('#mobile-menu-btn');
    const mobileMenu = root.querySelector('#mobile-menu');
    const menuIcon = root.querySelector('#menu-icon');

    if (mobileMenuBtn && mobileMenu && !mobileMenuBtn.dataset.wired) {
      mobileMenuBtn.dataset.wired = 'true';

      const closeMobile = () => {
        if (mobileMenu.classList.contains('hidden')) return;
        mobileMenu.classList.add('opacity-0');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        if (menuIcon) {
          menuIcon.classList.remove('fa-xmark');
          menuIcon.classList.add('fa-bars');
        }
        setTimeout(() => {
          mobileMenu.classList.add('hidden');
          mobileMenu.classList.remove('flex');
        }, 180);
      };

      const openMobile = () => {
        mobileMenu.classList.remove('hidden');
        mobileMenu.classList.add('flex');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
        requestAnimationFrame(() => {
          mobileMenu.classList.remove('opacity-0');
          if (menuIcon) {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-xmark');
          }
        });
      };

      mobileMenuBtn.addEventListener('click', () => {
        if (mobileMenu.classList.contains('hidden')) openMobile();
        else closeMobile();
      });

      mobileMenu.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', closeMobile);
      });
    }

    const wireDropdown = (wrapperId, btnId, panelId, chevronId) => {
      const wrapper = root.querySelector(`#${wrapperId}`);
      const btn = root.querySelector(`#${btnId}`);
      const panel = root.querySelector(`#${panelId}`);
      const chevron = root.querySelector(`#${chevronId}`);
      if (!wrapper || !btn || !panel || btn.dataset.wired) return;
      btn.dataset.wired = 'true';

      const open = () => {
        panel.classList.add('open');
        if (chevron) chevron.style.transform = 'rotate(180deg)';
        btn.setAttribute('aria-expanded', 'true');
      };
      const close = () => {
        panel.classList.remove('open');
        if (chevron) chevron.style.transform = '';
        btn.setAttribute('aria-expanded', 'false');
      };

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (panel.classList.contains('open')) close();
        else open();
      });
      wrapper.addEventListener('mouseenter', open);
      wrapper.addEventListener('mouseleave', close);
      document.addEventListener('click', (e) => {
        if (!wrapper.contains(e.target)) close();
      });
    };

    wireDropdown('ecosystem-dropdown-wrapper', 'ecosystem-btn', 'ecosystem-dropdown', 'ecosystem-chevron');
    wireDropdown('solution-dropdown-wrapper', 'solution-btn', 'solution-dropdown', 'solution-chevron');

    const wireAccordion = (btnId, subId, chevId) => {
      const btn = root.querySelector(`#${btnId}`);
      const sub = root.querySelector(`#${subId}`);
      const chev = root.querySelector(`#${chevId}`);
      if (!btn || !sub || btn.dataset.wired) return;
      btn.dataset.wired = 'true';

      btn.addEventListener('click', () => {
        const isHidden = sub.classList.contains('hidden');
        sub.classList.toggle('hidden', !isHidden);
        sub.classList.toggle('flex', isHidden);
        if (chev) chev.style.transform = isHidden ? 'rotate(180deg)' : '';
        btn.setAttribute('aria-expanded', String(isHidden));
      });
    };

    wireAccordion('mob-ecosystem-btn', 'mob-ecosystem-submenu', 'mob-ecosystem-chevron');
    wireAccordion('mob-solution-btn', 'mob-solution-submenu', 'mob-solution-chevron');
  };

  // ─── 3. Doodle Sparkle Burst Utility ─────────────────────────────────────
  window.spawnDoodleBurst = function (x, y, symbols = ['✦', '★', '●', '✿', '⚡']) {
    const colors = ['#7C3AED', '#059669', '#EA580C', '#DB2777', '#EAB308', '#0284C7'];
    for (let i = 0; i < 10; i++) {
      const p = document.createElement('span');
      p.className = 'sparkle-particle';
      p.textContent = symbols[i % symbols.length];
      p.style.left = `${x}px`;
      p.style.top = `${y}px`;
      p.style.color = colors[i % colors.length];
      p.style.fontWeight = '800';
      document.body.appendChild(p);

      const angle = (Math.PI * 2 * i) / 10 + (Math.random() - 0.5) * 0.4;
      const dist = 42 + Math.random() * 56;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 18;
      const rot = (Math.random() - 0.5) * 180;

      requestAnimationFrame(() => {
        p.style.transform = `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(1.2)`;
        p.style.opacity = '0';
      });

      setTimeout(() => p.remove(), 950);
    }
  };

  // ─── 4. Floating Pop Label Utility ───────────────────────────────────────
  window.spawnPopLabel = function (parentEl, text, colorClass = 'text-[#6D28D9]') {
    if (!parentEl) return;
    const pop = document.createElement('div');
    pop.className = `pop-feedback font-doodle text-lg ${colorClass} bg-white border-2 border-[#1E1B2E] px-2.5 py-0.5 rounded-full shadow-sm`;
    pop.textContent = text;
    pop.style.left = '50%';
    pop.style.top = '10%';
    parentEl.style.position = parentEl.style.position || 'relative';
    parentEl.appendChild(pop);
    setTimeout(() => pop.remove(), 980);
  };

  // ─── 5. Subtle Parallax on Hero Floating Stickers ────────────────────────
  function initParallaxStickers() {
    const stickers = document.querySelectorAll('[data-parallax]');
    if (!stickers.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    window.addEventListener(
      'mousemove',
      (e) => {
        const cx = (e.clientX / window.innerWidth - 0.5) * 2;
        const cy = (e.clientY / window.innerHeight - 0.5) * 2;
        stickers.forEach((el) => {
          const depth = parseFloat(el.dataset.parallax || '12');
          el.style.marginLeft = `${cx * depth}px`;
          el.style.marginTop = `${cy * depth}px`;
        });
      },
      { passive: true }
    );
  }

  // ─── 6. Dynamic Copyright Year ───────────────────────────────────────────
  function initYears() {
    const yr = String(new Date().getFullYear());
    document.querySelectorAll('[data-current-year], #year, #current-year').forEach((el) => {
      el.textContent = yr;
    });
  }

  // ─── 7. Shared Demo / Contact Form Handler (Web3Forms) ──────────────────
  function initContactForms() {
    const submitBtn = document.getElementById('submit-demo');
    const emailInput = document.getElementById('email-input');
    const successMessage = document.getElementById('success-message');
    const errorMessage = document.getElementById('error-message');
    const errorMessageText = document.getElementById('error-message-text');
    const formContainer = document.getElementById('demo-form-container');
    const roleInput = document.getElementById('contact-role-input');
    if (!submitBtn || !emailInput || !formContainer) return;

    const defaultBtnHtml = submitBtn.innerHTML;
    const rolePlaceholders = {
      University: 'Enter your institutional email',
      'Campus Retailer': 'Enter your business email',
      'Student Society': 'Enter your society or student email',
      Student: 'Enter your student email'
    };

    let selectedRole = roleInput?.value || 'University';
    const rolePills = document.querySelectorAll('.contact-role-pill');
    rolePills.forEach((pill) => {
      pill.addEventListener('click', () => {
        rolePills.forEach((p) => p.classList.remove('is-selected', 'bg-[#FEF9C3]'));
        pill.classList.add('is-selected', 'bg-[#FEF9C3]');
        selectedRole = pill.dataset.role || 'University';
        if (roleInput) roleInput.value = selectedRole;
        if (rolePlaceholders[selectedRole]) {
          emailInput.placeholder = rolePlaceholders[selectedRole];
        }
      });
    });

    const showError = (msg) => {
      formContainer.classList.add('ring-4', 'ring-[#FCA5A5]');
      setTimeout(() => formContainer.classList.remove('ring-4', 'ring-[#FCA5A5]'), 900);
      if (errorMessage && errorMessageText) {
        errorMessageText.textContent = msg;
        errorMessage.classList.remove('hidden');
      }
    };

    const hideError = () => {
      if (errorMessage) errorMessage.classList.add('hidden');
    };

    const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const handleSubmit = async (e) => {
      e.preventDefault();
      hideError();

      const val = emailInput.value.trim();
      if (!val || !isValidEmail(val)) {
        showError('Please enter a valid email address.');
        emailInput.focus();
        return;
      }

      const accessKey = (formContainer.dataset.web3formsKey || '').trim();
      if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        showError('Form is not configured yet. Add your Web3Forms access key in index.html.');
        console.warn('[Campus Hub] Missing Web3Forms access key on #demo-form-container (data-web3forms-key).');
        return;
      }

      const rect = submitBtn.getBoundingClientRect();
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;

      const botcheckInput = formContainer.querySelector('input[name="botcheck"]');

      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `Campus Hub Demo Request (${selectedRole})`,
            from_name: 'Campus Hub Website',
            email: val,
            replyto: val,
            role: selectedRole,
            source_page: window.location.href,
            botcheck: botcheckInput ? botcheckInput.checked : false
          })
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Unable to send your request right now.');
        }

        window.spawnDoodleBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
        formContainer.style.display = 'none';
        if (successMessage) {
          const roleSpan = document.getElementById('success-role-label');
          if (roleSpan) roleSpan.textContent = selectedRole;
          successMessage.classList.remove('hidden');
        }
      } catch (err) {
        console.error('[Campus Hub] Contact form submission failed:', err);
        submitBtn.innerHTML = defaultBtnHtml;
        submitBtn.disabled = false;
        showError(err?.message || 'Could not send right now. Please try again in a moment.');
      }
    };

    if (formContainer.tagName === 'FORM') {
      formContainer.addEventListener('submit', handleSubmit);
    } else {
      submitBtn.addEventListener('click', handleSubmit);
      emailInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleSubmit(e);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.initCampusNavbar(document);
    initReveals();
    initParallaxStickers();
    initYears();
    initContactForms();
  });
})();
