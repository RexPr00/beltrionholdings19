document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const drawer = document.querySelector('[data-drawer]');
  const openBtn = document.querySelector('[data-burger]');
  const closeBtn = document.querySelector('[data-drawer-close]');
  const backdrop = document.querySelector('[data-drawer-backdrop]');
  const langWraps = document.querySelectorAll('[data-lang]');
  const faqItems = document.querySelectorAll('.faq-item');
  const modal = document.querySelector('[data-modal]');
  const modalOpen = document.querySelectorAll('[data-open-privacy]');
  const modalClose = document.querySelectorAll('[data-close-privacy]');

  let activeTrap = null;

  function trapFocus(container) {
    const selectors = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const nodes = Array.from(container.querySelectorAll(selectors));
    if (!nodes.length) return () => {};
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    const handler = (e) => {
      if (e.key !== 'Tab') return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    container.addEventListener('keydown', handler);
    return () => container.removeEventListener('keydown', handler);
  }

  function openDrawer() {
    drawer?.classList.add('open');
    backdrop?.classList.add('show');
    body.classList.add('no-scroll');
    activeTrap = drawer ? trapFocus(drawer) : null;
    closeBtn?.focus();
  }
  function closeDrawer() {
    drawer?.classList.remove('open');
    backdrop?.classList.remove('show');
    body.classList.remove('no-scroll');
    if (activeTrap) activeTrap();
    activeTrap = null;
    openBtn?.focus();
  }

  openBtn?.addEventListener('click', openDrawer);
  closeBtn?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);

  langWraps.forEach((wrap) => {
    const trigger = wrap.querySelector('.lang-active');
    trigger?.addEventListener('click', () => wrap.classList.toggle('open'));
  });
  document.addEventListener('click', (e) => {
    langWraps.forEach((wrap) => {
      if (!wrap.contains(e.target)) wrap.classList.remove('open');
    });
  });

  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-q');
    btn?.addEventListener('click', () => {
      faqItems.forEach((other) => {
        if (other !== item) other.classList.remove('active');
      });
      item.classList.toggle('active');
    });
  });

  function openModal() {
    if (!modal) return;
    modal.classList.add('show');
    body.classList.add('no-scroll');
    activeTrap = trapFocus(modal);
    const x = modal.querySelector('.icon-btn');
    x?.focus();
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('show');
    body.classList.remove('no-scroll');
    if (activeTrap) activeTrap();
    activeTrap = null;
  }
  modalOpen.forEach((btn) => btn.addEventListener('click', (e) => { e.preventDefault(); openModal(); }));
  modalClose.forEach((btn) => btn.addEventListener('click', closeModal));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (drawer?.classList.contains('open')) closeDrawer();
      if (modal?.classList.contains('show')) closeModal();
    }
  });

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.section .card, .section h2, .section .step').forEach((el) => {
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'transform .45s ease';
    observer.observe(el);
  });
});
