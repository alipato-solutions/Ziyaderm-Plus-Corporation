import { imagePath } from '../lib/images.js';

/* ==========================================================================
   ZIYADERM PLUS CORPORATION — Interactive Controls & Real Cutout Switcher
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. BORDERLESS BENEFIT DIAGRAM DATA (Using Real Enhanced FB Cutout PNGs!)
     ------------------------------------------------------------------------ */
  const ICONS = {
    capsule: `<svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="12" height="16" rx="3"/><path d="M9 4V2h6v2"/><path d="M12 9v6"/><path d="M9 12h6"/></svg>`,
    bolt: `<svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    shield: `<svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>`,
    pack: `<svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
    wave: `<svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/><path d="M2 17c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/><path d="M2 7c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/></svg>`,
    leaf: `<svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    heart: `<svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    coffee: `<svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`,
    award: `<svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`
  };

  const PRODUCTS = {
    chokhmah: {
      name: 'Chokhmah Green Coffee',
      spec: 'Net Wt. 210g · 10 Sachets × 21g · People’s Choice Philippines Awardee',
      image: imagePath('chokhmah-cutout.png'),
      alt: 'Chokhmah Green Coffee 12 in 1 Plus One Herbal Drink Mix box and sachets',
      orderLabel: 'Order Chokhmah Coffee',
      features: [
        {
          icon: ICONS.coffee,
          title: 'Zero-Jitter Herbal Coffee',
          desc: 'Caffeine-free 12-in-1 botanical blend crafted for adults 35–70+ to enjoy rich daily coffee warmth without palpitations.'
        },
        {
          icon: ICONS.leaf,
          title: '12-in-1 Superfoods',
          desc: 'Infused with Green Coffee Bean, Buah Merah, Spirulina, Barley, Wheatgrass, Chlorella, Mangosteen, Agaricus, and Garcinia.'
        },
        {
          icon: ICONS.heart,
          title: 'Naturally Sweetened',
          desc: 'Sweetened gently with Stevia Rebaudiana to support everyday digestion, daily energy, and balanced mature wellness.'
        },
        {
          icon: ICONS.award,
          title: 'Hot or Iced in Seconds',
          desc: 'Dissolve 1–2 sachets in 180ml water and enjoy hot or chilled—loved by families and stocked by partner drugstores.'
        }
      ]
    },
    hari: {
      name: 'HARI Capsules',
      spec: '500mg · 20 Capsules per Box (Individually Packed by 2s)',
      image: imagePath('hari-cutout.png'),
      alt: 'Hari Capsules 500mg box and white 2-capsule blister folder',
      orderLabel: 'Order Hari Capsules',
      features: [
        {
          icon: ICONS.capsule,
          title: 'Dietary Supplement',
          desc: 'Blends Maca, Tongkat Ali, Ginseng, and Hawthorn to support stamina, masculine vigor, and confidence for adult men.'
        },
        {
          icon: ICONS.bolt,
          title: 'Up To 3-Day Formula',
          desc: 'Concentrated 500mg botanical formula crafted to sustain steady physical performance and endurance.'
        },
        {
          icon: ICONS.shield,
          title: 'Hormonal Support',
          desc: 'Designed to help support healthy testosterone balance, libido, and active vitality for men aged 35 to 70+.'
        },
        {
          icon: ICONS.pack,
          title: 'Hygienic 2-Capsule Packs',
          desc: 'Sealed in practical 2-capsule blister folders—convenient for personal travel and drugstore counter display.'
        }
      ]
    },
    seaweez: {
      name: 'Dr. Seaweeds',
      spec: '400 mg · 30 capsules per box',
      image: imagePath('dr-seaweeds-box.webp'),
      alt: 'Dr. Seaweeds Chlorella + Spirulina capsule box',
      orderLabel: 'Order Dr. Seaweeds',
      features: [
        {
          icon: ICONS.leaf,
          title: 'Chlorella',
          desc: 'One of the two ingredients named on the front of the box.'
        },
        {
          icon: ICONS.wave,
          title: 'Spirulina',
          desc: 'Blended with chlorella in a capsule.'
        },
        {
          icon: ICONS.capsule,
          title: '400 mg capsule',
          desc: 'Herbal dietary supplement from Ziya Herb’s Collection.'
        },
        {
          icon: ICONS.pack,
          title: '30 capsules per box',
          desc: 'Look for the green Dr. Seaweeds box with the red label along the bottom.'
        }
      ]
    }
  };

  function renderProductTab(key) {
    const data = PRODUCTS[key];
    if (!data) return;

    document.querySelectorAll('.product-tab').forEach((btn) => {
      const active = btn.dataset.tab === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const centerImg = document.getElementById('featCenterImg');
    if (centerImg) {
      centerImg.style.opacity = '0.2';
      setTimeout(() => {
        centerImg.src = data.image;
        centerImg.alt = data.alt;
        centerImg.style.opacity = '1';
      }, 110);
    }

    document.getElementById('featProductName').textContent = data.name;
    document.getElementById('featSpec').textContent = data.spec;

    const orderBtn = document.getElementById('featOrderBtn');
    orderBtn.textContent = data.orderLabel;
    orderBtn.dataset.openOrder = key;

    data.features.forEach((feat, i) => {
      const iconEl = document.getElementById(`featIcon${i}`);
      const titleEl = document.getElementById(`featTitle${i}`);
      const descEl = document.getElementById(`featDesc${i}`);
      if (iconEl) iconEl.innerHTML = feat.icon;
      if (titleEl) titleEl.textContent = feat.title;
      if (descEl) descEl.textContent = feat.desc;
    });
  }

  renderProductTab('chokhmah');

  document.querySelectorAll('.product-tab').forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => renderProductTab(tabBtn.dataset.tab));
  });

  /* ------------------------------------------------------------------------
     2. SENIOR-FRIENDLY TEXT SIZE TOGGLE (A+)
     ------------------------------------------------------------------------ */
  const textSizeToggle = document.getElementById('textSizeToggle');
  if (textSizeToggle) {
    textSizeToggle.addEventListener('click', () => {
      const isLarge = document.documentElement.classList.toggle('text-large');
      textSizeToggle.setAttribute('aria-pressed', String(isLarge));
      textSizeToggle.textContent = isLarge ? 'A-' : 'A+';
    });
  }

  /* ------------------------------------------------------------------------
     3. STICKY HEADER & MOBILE MENU
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const siteNav = document.getElementById('siteNav');
  const sectionLinks = [...siteNav.querySelectorAll('.site-nav__link')].map((link) => ({
    link,
    section: document.querySelector(link.hash)
  }));

  function updateNavigation() {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 18);
    const activeSection = sectionLinks.findLast(({ section }) =>
      section.getBoundingClientRect().top <= siteHeader.offsetHeight + 24
    );

    sectionLinks.forEach(({ link }) => {
      const active = link === activeSection?.link;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  updateNavigation();
  window.addEventListener('scroll', updateNavigation, { passive: true });
  window.addEventListener('resize', updateNavigation);

  if (mobileMenuBtn && siteNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = siteNav.classList.toggle('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
    });

    siteNav.querySelectorAll('a, .site-nav__order').forEach((control) => {
      control.addEventListener('click', () => {
        siteNav.classList.remove('is-open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. FAQ ACCORDION
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.faq-item__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const panel = item.querySelector('.faq-item__panel');
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
      panel.style.maxHeight = isOpen ? panel.scrollHeight + 'px' : '0px';
    });
  });

  /* ------------------------------------------------------------------------
     5. CONSUMER ORDER MODAL & QUANTITIES
     ------------------------------------------------------------------------ */
  const orderModal = document.getElementById('orderModal');
  const lightboxModal = document.getElementById('lightboxModal');
  const orderQty = { hari: 1, seaweez: 0, chokhmah: 0 };
  let modalTrigger;

  function syncQtyDisplay() {
    Object.keys(orderQty).forEach((key) => {
      const el = document.getElementById(`qty-${key}`);
      if (el) el.textContent = String(orderQty[key]);
    });
  }

  function openModal(modal, trigger) {
    modalTrigger = trigger;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    modal.querySelector('[data-close-modal]').focus({ preventScroll: true });
  }

  function openOrderModal(selectedKey, trigger) {
    if (selectedKey && selectedKey !== 'all') {
      orderQty.hari = selectedKey === 'hari' ? 1 : 0;
      orderQty.seaweez = selectedKey === 'seaweez' ? 1 : 0;
      orderQty.chokhmah = selectedKey === 'chokhmah' ? 1 : 0;
    } else if (orderQty.hari + orderQty.seaweez + orderQty.chokhmah === 0) {
      orderQty.chokhmah = 1;
    }
    syncQtyDisplay();
    const fb = document.getElementById('orderFeedback');
    if (fb) fb.classList.remove('is-visible');
    openModal(orderModal, trigger);
  }

  function closeAllModals() {
    orderModal.classList.remove('is-open');
    lightboxModal.classList.remove('is-open');
    document.body.style.overflow = '';
    modalTrigger?.focus({ preventScroll: true });
    modalTrigger = undefined;
  }

  document.querySelectorAll('[data-open-order]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const trigger = btn === siteNav.querySelector('.site-nav__order') ? mobileMenuBtn : btn;
      openOrderModal(btn.dataset.openOrder, trigger);
    });
  });

  document.querySelectorAll('[data-qty-plus]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.qtyPlus;
      orderQty[key] = Math.min(50, orderQty[key] + 1);
      syncQtyDisplay();
    });
  });

  document.querySelectorAll('[data-qty-minus]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.qtyMinus;
      orderQty[key] = Math.max(0, orderQty[key] - 1);
      syncQtyDisplay();
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  [orderModal, lightboxModal].forEach((backdrop) => {
    if (!backdrop) return;
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  const consumerOrderForm = document.getElementById('consumerOrderForm');
  if (consumerOrderForm) {
    consumerOrderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('buyerName').value.trim();
      const phone = document.getElementById('buyerPhone').value.trim();
      const address = document.getElementById('buyerAddress').value.trim();
      const feedback = document.getElementById('orderFeedback');

      const items = [];
      if (orderQty.hari > 0) items.push(`Hari Capsules x${orderQty.hari}`);
      if (orderQty.seaweez > 0) items.push(`Dr. Seaweeds x${orderQty.seaweez}`);
      if (orderQty.chokhmah > 0) items.push(`Chokhmah Green Coffee x${orderQty.chokhmah}`);

      if (items.length === 0) {
        feedback.innerHTML = '<strong>Please select at least 1 product</strong> before sending your inquiry.';
        feedback.classList.add('is-visible');
        return;
      }

      if (!name || !phone || !address) {
        feedback.innerHTML = '<strong>Please complete your name, mobile number, and delivery address</strong> so our team can reach you.';
        feedback.classList.add('is-visible');
        return;
      }

      const subject = encodeURIComponent(`Ziyaderm Plus Order Inquiry — ${name}`);
      const body = encodeURIComponent(
        `Hello Ziyaderm Plus Corporation,\n\nI would like to order:\n- ${items.join('\n- ')}\n\nName: ${name}\nMobile: ${phone}\nDelivery Address: ${address}\n\nPlease confirm pricing and delivery details. Thank you!`
      );

      feedback.innerHTML = `
        <strong>Thank you, ${escapeHtml(name)}!</strong> Your order summary (<em>${escapeHtml(items.join(', '))}</em>) is ready.<br/>
        <div style="margin-top: 10px; display: flex; gap: 10px; flex-wrap: wrap;">
          <a href="mailto:ziyadermpluscorp@gmail.com?subject=${subject}&body=${body}" style="color: #1B5AA6; font-weight: 700; text-decoration: underline;">Send via Email &rarr;</a>
          <a href="tel:+639927013227" style="color: #1B5AA6; font-weight: 700; text-decoration: underline;">Call Hotline 0992-701-3227 &rarr;</a>
        </div>
      `;
      feedback.classList.add('is-visible');
    });
  }

  /* ------------------------------------------------------------------------
     6. DRUGSTORE RESELLER FORM & SHORTCUTS
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-reseller-product]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetProd = btn.dataset.resellerProduct;
      const notes = document.getElementById('resellerNotes');
      const interest = `Interested in wholesale pricing for ${targetProd}.`;
      if (!notes.value.split('\n').includes(interest)) {
        notes.value = [notes.value.trimEnd(), interest].filter(Boolean).join('\n');
      }
      document.querySelectorAll('input[name="resellerProducts"]').forEach((input) => {
        if (input.value === targetProd) input.checked = true;
      });
      document.getElementById('pharmacyName').focus({ preventScroll: true });
      document.getElementById('reseller-inquiry').scrollIntoView();
    });
  });

  const resellerForm = document.getElementById('resellerForm');
  if (resellerForm) {
    resellerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pharmacy = document.getElementById('pharmacyName').value.trim();
      const contact = document.getElementById('contactPerson').value.trim();
      const phone = document.getElementById('pharmacyPhone').value.trim();
      const email = document.getElementById('pharmacyEmail').value.trim();
      const location = document.getElementById('pharmacyLocation').value.trim();
      const tier = document.getElementById('resellerTier').value;
      const notes = document.getElementById('resellerNotes').value.trim();
      const feedback = document.getElementById('resellerFeedback');

      const checkedProducts = Array.from(
        resellerForm.querySelectorAll('input[name="resellerProducts"]:checked')
      ).map((c) => c.value);

      if (!pharmacy || !contact || !phone || !location) {
        feedback.innerHTML =
          'Enter your pharmacy name, contact name, mobile number, and city and province.';
        feedback.classList.add('is-visible');
        return;
      }

      const prodList = checkedProducts.length ? checkedProducts.join(', ') : 'All 3 Products';
      const subject = encodeURIComponent(`Drugstore Reseller Application — ${pharmacy} (${location})`);
      const body = encodeURIComponent(
        `Hello Ziyaderm Plus Trade Team,\n\nWe would like to apply as an authorized drugstore reseller:\n\nDrugstore Name: ${pharmacy}\nContact Person: ${contact}\nMobile/Viber: ${phone}\nEmail: ${email || 'N/A'}\nLocation: ${location}\nPartnership Tier: ${tier}\nProducts: ${prodList}\nNotes: ${notes || 'None'}\n\nPlease send your official wholesale price list and reseller kit.`
      );

      feedback.innerHTML = `
        <strong>Your wholesale inquiry is ready.</strong> Email it to our trade team.
        <div style="margin-top: 10px; display: flex; gap: 12px; flex-wrap: wrap;">
          <a href="mailto:ziyadermpluscorp@gmail.com?subject=${subject}&body=${body}" style="color: #1B5AA6; font-weight: 700; text-decoration: underline;">Open email draft &rarr;</a>
          <a href="tel:+639927013227" style="color: #1B5AA6; font-weight: 700; text-decoration: underline;">Call 0992-701-3227 &rarr;</a>
        </div>
      `;
      feedback.classList.add('is-visible');
    });
  }

  /* ------------------------------------------------------------------------
     7. ORIGINAL FB POSTER LIGHTBOX
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-lightbox-img]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const img = document.getElementById('lightboxImg');
      const cap = document.getElementById('lightboxCaption');
      img.src = btn.dataset.lightboxImg;
      img.alt = btn.dataset.lightboxCaption || 'Product preview';
      cap.textContent = btn.dataset.lightboxCaption || '';
      openModal(lightboxModal, btn);
    });
  });

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[m]));
  }
})();
