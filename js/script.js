/* =====================================================================
   May Thinzar Htet — portfolio interactions (plain JavaScript)
   Each block below runs only if its section exists on the page.
   ===================================================================== */
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------
     1. Loading intro (Home page, once per browser tab)
     --------------------------------------------------------------- */
  const loading = $('.loading');
  if (loading) {
    let seen = false;
    try { seen = sessionStorage.getItem('introSeen') === '1'; } catch (err) { /* storage blocked */ }
    if (!seen) {
      loading.hidden = false;
      document.body.style.overflow = 'hidden';
      const finish = () => {
        loading.hidden = true;
        document.body.style.overflow = '';
        try { sessionStorage.setItem('introSeen', '1'); } catch (err) { /* ignore */ }
      };
      const leave = (delay) => {
        loading.classList.add('is-leaving');
        setTimeout(finish, delay);
      };
      const leaveTimer = setTimeout(() => leave(600), 4000);
      $('.loading__skip', loading).addEventListener('click', () => {
        clearTimeout(leaveTimer);
        leave(600);
      });
    }
  }

  /* ---------------------------------------------------------------
     2. Mobile menu + back to top
     --------------------------------------------------------------- */
  const toggle = $('.nav__toggle');
  const links = $('#nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.lastElementChild.textContent = open ? '✕' : '☰';
    });
  }
  $$('[data-back-to-top]').forEach((btn) =>
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }))
  );

  /* ---------------------------------------------------------------
     3. Hero collage scaling (the Figma hero is a 1440 × 840 frame)
     --------------------------------------------------------------- */
  const hero = $('.hero');
  if (hero) {
    const scaleHero = () => {
      const w = hero.clientWidth;
      hero.style.setProperty('--s', Math.min(w / 1440, 1.15).toFixed(4));
      hero.style.setProperty('--sm', (w / 1000).toFixed(4));
    };
    scaleHero();
    if ('ResizeObserver' in window) new ResizeObserver(scaleHero).observe(hero);
    else window.addEventListener('resize', scaleHero);
  }

  /* ---------------------------------------------------------------
     4. Cards fade up when they scroll into view
     --------------------------------------------------------------- */
  const revealAll = (items) => items.forEach((el) => el.classList.add('is-shown'));
  const reveals = $$('.reveal');
  if (reveals.length) {
    if (!('IntersectionObserver' in window)) revealAll(reveals);
    else {
      const io = new IntersectionObserver(
        (entries) => entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-shown');
            io.unobserve(en.target);
          }
        }),
        { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
      );
      reveals.forEach((el) => io.observe(el));
    }
  }

  /* ---------------------------------------------------------------
     5. Pop-ups (case studies, achievement details, certificates)
        Any button with data-open="modal-id" opens <div class="modal" id="modal-id">
     --------------------------------------------------------------- */
  let openModal = null;
  let opener = null;

  const closeModal = () => {
    if (!openModal) return;
    openModal.hidden = true;
    openModal = null;
    document.body.style.overflow = '';
    if (opener) opener.focus();
  };

  const showModal = (id, from) => {
    const modal = document.getElementById(id);
    if (!modal) return;
    closeModal();
    opener = from || null;
    modal.hidden = false;
    openModal = modal;
    document.body.style.overflow = 'hidden';
    const dialog = $('.modal__dialog', modal);
    dialog.scrollTop = 0;
    dialog.focus();
  };

  document.addEventListener('click', (ev) => {
    const openBtn = ev.target.closest('[data-open]');
    if (openBtn) {
      showModal(openBtn.dataset.open, openBtn);
      return;
    }
    if (ev.target.closest('[data-close]')) closeModal();
  });
  $$('.modal').forEach((m) =>
    m.addEventListener('mousedown', (ev) => {
      if (ev.target === m) closeModal();
    })
  );
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') closeModal();
  });

  /* ---------------------------------------------------------------
     6. Filter pills (Portfolio and Achievements)
     --------------------------------------------------------------- */
  $$('[data-filter-group]').forEach((group) => {
    const name = group.dataset.filterGroup;
    const target = $(`[data-filter-target="${name}"]`);
    if (!target) return;
    const items = $$('[data-cat]', target);

    group.addEventListener('click', (ev) => {
      const pill = ev.target.closest('[data-filter]');
      if (!pill) return;
      const value = pill.dataset.filter;
      $$('.pill', group).forEach((p) => {
        const on = p === pill;
        p.classList.toggle('is-active', on);
        p.setAttribute('aria-pressed', String(on));
      });
      items.forEach((item) => {
        item.hidden = !(value === 'All' || item.dataset.cat === value);
      });
      // hide a whole grid when nothing in it is showing
      $$('.ach-grid, .cert-grid', target).forEach((grid) => {
        grid.hidden = !$$('[data-cat]', grid).some((i) => !i.hidden);
      });
      // replay the staggered entrance
      const shown = items.filter((i) => !i.hidden && i.classList.contains('reveal'));
      shown.forEach((i, n) => {
        i.classList.remove('is-shown');
        i.style.setProperty('--i', n % 3);
      });
      requestAnimationFrame(() => requestAnimationFrame(() => revealAll(shown)));
    });
  });

  /* ---------------------------------------------------------------
     7. Storybook (About page) — chapters come from <div class="chapters">
     --------------------------------------------------------------- */
  const book = $('[data-book]');
  if (book) {
    const chapters = $$('.chapters .chapter').map((c) => ({
      label: c.dataset.label,
      title: c.dataset.title,
      caption: c.dataset.caption,
      image: c.dataset.image,
      lead: $('.chapter__lead', c).textContent,
      body: $('.chapter__body', c).textContent,
      closing: $('.chapter__closing', c) ? $('.chapter__closing', c).textContent : '',
    }));
    const total = chapters.length;
    const pad = (n) => String(n).padStart(2, '0');
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    let index = 0;
    let turning = false;

    const leftPage = (ch) => `
      <div class="page page--left">
        <p class="page__label">${esc(ch.label)}</p>
        <h3 class="page__title">${esc(ch.title)}</h3>
        <img class="page__art" src="${ch.image}" alt="" />
        <p class="page__caption">${esc(ch.caption)}</p>
      </div>`;

    const rightPage = (ch, i) => `
      <div class="page page--right">
        <p class="page__lead">${esc(ch.lead)}</p>
        <p class="page__body">${esc(ch.body)}</p>
        ${ch.closing ? `<p class="page__closing">${esc(ch.closing)}</p>` : ''}
        <div class="page__foot">
          <span class="page__num">${pad(i + 1)} / ${pad(total)}</span>
          <div class="page__btns">
            ${i > 0 ? '<button type="button" class="book-btn" data-book-prev>← Previous</button>' : ''}
            ${i < total - 1 ? '<button type="button" class="book-btn book-btn--gold" data-book-next>Turn page →</button>' : ''}
          </div>
        </div>
      </div>`;

    const dots = $('.story__dots');
    const renderDots = () => {
      dots.innerHTML = chapters
        .map((c, i) => `<button type="button" role="tab" aria-selected="${i === index}" aria-label="Chapter ${i + 1}: ${esc(c.title)}" class="story__dot ${i === index ? 'is-active' : ''}" data-dot="${i}"></button>`)
        .join('');
    };

    const render = () => {
      book.className = 'book';
      book.innerHTML = leftPage(chapters[index]) + rightPage(chapters[index], index) + '<span class="book__spine" aria-hidden="true"></span>';
      renderDots();
    };

    const go = (dir) => {
      if (turning) return;
      const next = dir === 'fwd' ? index + 1 : index - 1;
      if (next < 0 || next >= total) return;
      if (reduceMotion) {
        index = next;
        render();
        return;
      }
      turning = true;
      const cur = chapters[index];
      const target = chapters[next];
      // pages underneath the turning leaf, then the leaf itself
      const under = dir === 'fwd' ? leftPage(cur) + rightPage(target, next) : leftPage(target) + rightPage(cur, index);
      const leaf =
        dir === 'fwd'
          ? `<div class="leaf leaf--fwd" aria-hidden="true"><div class="leaf__face leaf__front">${rightPage(cur, index)}</div><div class="leaf__face leaf__back">${leftPage(target)}</div></div>`
          : `<div class="leaf leaf--back" aria-hidden="true"><div class="leaf__face leaf__front">${leftPage(cur)}</div><div class="leaf__face leaf__back">${rightPage(target, next)}</div></div>`;
      book.className = `book is-turning is-${dir}`;
      book.innerHTML = under + '<span class="book__spine" aria-hidden="true"></span>' + leaf;
      setTimeout(() => {
        index = next;
        turning = false;
        render();
      }, 750);
    };

    book.addEventListener('click', (ev) => {
      if (ev.target.closest('[data-book-next]')) go('fwd');
      if (ev.target.closest('[data-book-prev]')) go('back');
    });
    book.tabIndex = 0;
    book.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowRight') go('fwd');
      if (ev.key === 'ArrowLeft') go('back');
    });
    dots.addEventListener('click', (ev) => {
      const d = ev.target.closest('[data-dot]');
      if (!d || turning) return;
      index = Number(d.dataset.dot);
      render();
    });
    render();
  }

  /* ---------------------------------------------------------------
     8. Skills folder tabs (About page)
     --------------------------------------------------------------- */
  const tabs = $$('.folder__tab');
  if (tabs.length) {
    const panels = $$('.folder__panel');
    const select = (n) => {
      tabs.forEach((t, i) => {
        const on = i === n;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
      });
      panels.forEach((p, i) => {
        p.hidden = i !== n;
      });
    };
    tabs.forEach((t, i) => t.addEventListener('click', () => select(i)));
    $('.folder__tabs').addEventListener('keydown', (ev) => {
      const cur = tabs.findIndex((t) => t.classList.contains('is-active'));
      if (ev.key === 'ArrowRight') { select((cur + 1) % tabs.length); tabs[(cur + 1) % tabs.length].focus(); }
      if (ev.key === 'ArrowLeft') { select((cur + tabs.length - 1) % tabs.length); tabs[(cur + tabs.length - 1) % tabs.length].focus(); }
    });
  }

  /* ---------------------------------------------------------------
     9. Spin the Arc (Achievements page)
        Drag / swipe, trackpad scroll, arrow keys, buttons or click a card.
     --------------------------------------------------------------- */
  const arc = $('[data-arc]');
  if (arc) {
    const slots = $$('.arc__slot', arc);
    const N = slots.length;
    const STEP_PX = 110; // drag distance that moves the arc by one card
    const counter = $('[data-arc-count]', arc);
    let active = 6; // card 7 (BrainHack) starts in the middle
    let shift = 0; // live drag offset, in cards

    const offsetOf = (i) => {
      let k = (((i - active) % N) + N) % N;
      if (k > N / 2) k -= N;
      return k;
    };

    const layout = () => {
      slots.forEach((slot, i) => {
        const k = offsetOf(i) + shift;
        const abs = Math.abs(k);
        const centre = Math.round(k) === 0;
        slot.style.setProperty('--k', k);
        slot.style.setProperty('--scale', abs < 1 ? 1.15 - abs * 0.2 : Math.max(0.78, 1 - abs * 0.05));
        slot.style.opacity = abs > 4.5 ? 0 : Math.min(1, 1 - (abs - 0.5) * 0.12);
        slot.style.zIndex = String(Math.round(20 - abs));
        slot.style.pointerEvents = abs > 4 ? 'none' : 'auto';
        slot.classList.toggle('is-active', centre);
        slot.setAttribute('aria-hidden', String(!centre));
      });
      counter.textContent = `${String(active + 1).padStart(2, '0')} / ${N}`;
      arc.classList.toggle('is-dragging', shift !== 0);
    };

    const spin = (dir) => {
      active = (active + dir + N) % N;
      layout();
    };

    $('[data-arc-prev]', arc).addEventListener('click', () => spin(-1));
    $('[data-arc-next]', arc).addEventListener('click', () => spin(1));
    arc.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowRight') spin(1);
      if (ev.key === 'ArrowLeft') spin(-1);
    });

    // drag with mouse or finger: follows the pointer, then snaps
    let drag = null;
    arc.addEventListener('pointerdown', (ev) => {
      if (ev.button !== 0 || ev.target.closest('button')) return;
      drag = { x0: ev.clientX, x: ev.clientX, t: performance.now(), v: 0, moved: false, id: ev.pointerId };
    });
    arc.addEventListener('pointermove', (ev) => {
      if (!drag) return;
      const dx = ev.clientX - drag.x0;
      if (!drag.moved && Math.abs(dx) > 6) {
        drag.moved = true;
        arc.setPointerCapture(drag.id);
      }
      if (!drag.moved) return;
      const now = performance.now();
      drag.v = (ev.clientX - drag.x) / Math.max(1, now - drag.t);
      drag.x = ev.clientX;
      drag.t = now;
      shift = dx / STEP_PX;
      layout();
    });
    const endDrag = () => {
      if (!drag) return;
      const d = drag;
      drag = null;
      if (d.moved) {
        const fling = Math.abs(d.v) > 0.5 ? Math.sign(d.v) * 0.6 : 0;
        const steps = Math.round(shift + fling);
        active = (((active - steps) % N) + N) % N;
        shift = 0;
        layout();
        // don't treat the end of a drag as a click on a card
        arc.dataset.justDragged = '1';
        setTimeout(() => delete arc.dataset.justDragged, 0);
      }
    };
    arc.addEventListener('pointerup', endDrag);
    arc.addEventListener('pointercancel', endDrag);

    // click a side card to bring it to the centre
    slots.forEach((slot, i) =>
      slot.addEventListener('click', () => {
        if (arc.dataset.justDragged || offsetOf(i) === 0) return;
        active = i;
        layout();
      })
    );

    // two-finger trackpad swipe (or Shift + mouse wheel)
    let wheelSum = 0;
    let wheelT = 0;
    arc.addEventListener('wheel', (ev) => {
      const dx = Math.abs(ev.deltaX) > Math.abs(ev.deltaY) ? ev.deltaX : ev.shiftKey ? ev.deltaY : 0;
      if (!dx) return;
      ev.preventDefault();
      wheelSum += dx;
      const now = performance.now();
      if (Math.abs(wheelSum) > 60 && now - wheelT > 250) {
        spin(wheelSum > 0 ? 1 : -1);
        wheelSum = 0;
        wheelT = now;
      }
    }, { passive: false });

    layout();
  }

  /* ---------------------------------------------------------------
     10. Contact form: checks the fields, then opens the visitor's
         email app with the message filled in
     --------------------------------------------------------------- */
  const form = $('[data-contact-form]');
  if (form) {
    const rules = {
      name: (v) => (v.trim() ? '' : 'Please enter your name.'),
      email: (v) => (/^\S+@\S+\.\S+$/.test(v) ? '' : 'Please enter a valid email address.'),
      message: (v) => (v.trim().length >= 10 ? '' : 'Please write at least a short message (10+ characters).'),
    };
    const showError = (field, msg) => {
      const input = form.elements[field];
      const em = input.parentElement.querySelector('em');
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      em.textContent = msg;
      em.hidden = !msg;
    };
    Object.keys(rules).forEach((f) =>
      form.elements[f].addEventListener('input', () => {
        if (form.elements[f].getAttribute('aria-invalid') === 'true') showError(f, rules[f](form.elements[f].value));
      })
    );
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      let ok = true;
      Object.keys(rules).forEach((f) => {
        const msg = rules[f](form.elements[f].value);
        showError(f, msg);
        if (msg) ok = false;
      });
      if (!ok) return;
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`${form.elements.message.value}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${form.dataset.email}?subject=${subject}&body=${body}`;
      showModal('modal-sent', form.querySelector('.contact__send'));
      form.reset();
    });
  }
})();
