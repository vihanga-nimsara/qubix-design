/* Qubix design skill behaviours. No dependencies. Load with `defer`. */
(() => {
  const root = document.documentElement;
  root.classList.add('qx-js');
  const all = (s, el = document) => [...el.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  // Scroll reveal: <div data-reveal style="--delay:80ms">
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) {
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  all('[data-reveal]').forEach((el) => io.observe(el));

  // Mobile menu
  all('.qx-nav').forEach((nav) => {
    const btn = nav.querySelector('.qx-nav__toggle');
    const set = (open) => {
      nav.classList.toggle('is-open', open);
      btn?.setAttribute('aria-expanded', String(open));
    };
    btn?.addEventListener('click', () => set(!nav.classList.contains('is-open')));
    nav.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { set(false); btn?.focus(); }
    });
    all('.qx-nav__links a', nav).forEach((a) => a.addEventListener('click', () => set(false)));
  });

  // Sliding tabs. Emits `qx:tab` with { index, value } on the .qx-tabs element.
  all('.qx-tabs').forEach((tabs) => {
    const btns = all('button', tabs);
    const move = (b) => {
      tabs.style.setProperty('--pill-x', `${b.offsetLeft}px`);
      tabs.style.setProperty('--pill-w', `${b.offsetWidth}px`);
    };
    const active = () => btns.find((b) => b.getAttribute('aria-pressed') === 'true') || btns[0];
    btns.forEach((b, index) => b.addEventListener('click', () => {
      btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      move(b);
      tabs.dispatchEvent(new CustomEvent('qx:tab', { bubbles: true, detail: { index, value: b.dataset.value } }));
    }));
    if (btns.length) new ResizeObserver(() => move(active())).observe(tabs);
  });

  // Reel paging: <button data-reel="#id" data-dir="1">
  all('[data-reel]').forEach((btn) => {
    const reel = document.querySelector(btn.dataset.reel);
    if (!reel) return;
    const dir = Number(btn.dataset.dir);
    const sync = () => {
      const max = reel.scrollWidth - reel.clientWidth;
      btn.disabled = dir < 0 ? reel.scrollLeft <= 4 : reel.scrollLeft >= max - 4;
    };
    btn.addEventListener('click', () => {
      const [a, b] = reel.querySelectorAll('.qx-tint');
      const step = a && b ? b.offsetLeft - a.offsetLeft : reel.clientWidth * 0.8;
      reel.scrollBy({ left: dir * step, behavior: calm.matches ? 'auto' : 'smooth' });
    });
    reel.addEventListener('scroll', sync, { passive: true });
    new ResizeObserver(sync).observe(reel);
  });

  // Physical key presses light up matching <… class="qx-key" data-key="KeyK">
  const press = (code, on) => all('.qx-key[data-key]')
    .filter((k) => k.dataset.key === code)
    .forEach((k) => k.classList.toggle('is-pressed', on));
  addEventListener('keydown', (e) => press(e.code, true));
  addEventListener('keyup', (e) => press(e.code, false));
  addEventListener('blur', () => all('.qx-key.is-pressed').forEach((k) => k.classList.remove('is-pressed')));

  // Accordion
  all('.qx-faq__q').forEach((q) => q.addEventListener('click', () => {
    q.setAttribute('aria-expanded', String(q.getAttribute('aria-expanded') !== 'true'));
  }));

  // Membership card tilt (Prestige UI pattern): <div class="qx-mcard qx-mcard--tilt">
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  all('.qx-mcard--tilt').forEach((card) => {
    const reset = () => {
      card.classList.remove('is-tilting');
      card.style.removeProperty('--qx-rx');
      card.style.removeProperty('--qx-ry');
      card.style.removeProperty('--mc-mx');
      card.style.removeProperty('--mc-my');
    };
    card.addEventListener('pointermove', (e) => {
      if (calm.matches || !fine.matches) return;
      const r = card.getBoundingClientRect();
      const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      card.classList.add('is-tilting');
      card.style.setProperty('--mc-mx', (px * 100).toFixed(1) + '%');
      card.style.setProperty('--mc-my', (py * 100).toFixed(1) + '%');
      card.style.setProperty('--qx-ry', ((px - 0.5) * 22).toFixed(2) + 'deg');
      card.style.setProperty('--qx-rx', ((0.5 - py) * 17.6).toFixed(2) + 'deg');
    });
    card.addEventListener('pointerleave', reset);
    card.addEventListener('pointercancel', reset);
    card.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') reset(); });
  });
})();
