(function () {
  'use strict';

  const CONTACT = {
    whatsapp: '573193431250'
  };

  const formatCOP = (amount) =>
    '$' + amount.toLocaleString('es-CO');

  const PRESETS = {
    estrategico: ['fase1'],
    digital: ['fase1', 'fase2', 'maintenance'],
    completo: ['fase1', 'fase2', 'maintenance', 'seo', 'content', 'reel', 'ads'],
    clear: []
  };

  const header = document.getElementById('header');
  const mobileNav = document.getElementById('mobileNav');
  const menuToggle = document.querySelector('.menu-toggle');
  const checkboxes = document.querySelectorAll('input[name="service"]');
  const summaryEmpty = document.getElementById('summaryEmpty');
  const summaryList = document.getElementById('summaryList');
  const summaryTotals = document.getElementById('summaryTotals');
  const totalOnce = document.getElementById('totalOnce');
  const totalMonthly = document.getElementById('totalMonthly');
  const totalAdvance = document.getElementById('totalAdvance');
  const ctaWhatsApp = document.getElementById('ctaWhatsApp');
  const configuratorSection = document.querySelector('.section--configurator');

  function buildProposalMessage() {
    const selected = [...checkboxes].filter((cb) => cb.checked);

    if (selected.length === 0) return null;

    let onceTotal = 0;
    let monthlyTotal = 0;
    const lines = selected.map((cb) => {
      const value = parseInt(cb.value, 10);
      if (cb.dataset.type === 'once') onceTotal += value;
      else monthlyTotal += value;
      return `• ${cb.dataset.label}: ${formatCOP(value)}${cb.dataset.type === 'monthly' ? '/mes' : ''}`;
    });

    return [
      'Hola Nexus AI,',
      '',
      'Me interesa la propuesta comercial para Macondo Sunset (Soarco).',
      '',
      'Servicios seleccionados:',
      ...lines,
      '',
      `Inversión inicial (proyectos): ${formatCOP(onceTotal)}`,
      `Inversión mensual: ${formatCOP(monthlyTotal)}`,
      `Anticipo 50%: ${formatCOP(Math.round(onceTotal * 0.5))}`,
      '',
      'Quisiera agendar una reunión para avanzar.',
      '',
      'Gracias.'
    ].join('\n');
  }

  function openWhatsApp(message) {
    window.open(
      `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener'
    );
  }

  function handleWhatsAppContact() {
    const message = buildProposalMessage();
    if (!message) {
      alert('Selecciona al menos un servicio para generar tu propuesta.');
      document.getElementById('configurador').scrollIntoView({ behavior: 'smooth' });
      return;
    }

    openWhatsApp(message);
  }

  /* Header scroll effect */
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  menuToggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
    mobileNav.setAttribute('aria-hidden', !isOpen);
    document.body.classList.toggle('menu-open', isOpen);
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('menu-open');
    });
  });

  /* Configurator logic */
  function updateSummary() {
    const selected = [...checkboxes].filter((cb) => cb.checked);
    let onceTotal = 0;
    let monthlyTotal = 0;

    if (selected.length === 0) {
      summaryEmpty.hidden = false;
      summaryList.hidden = true;
      summaryTotals.hidden = true;
      configuratorSection?.classList.remove('has-selection');
      return;
    }

    summaryEmpty.hidden = true;
    summaryList.hidden = false;
    summaryTotals.hidden = false;
    configuratorSection?.classList.add('has-selection');
    summaryList.innerHTML = '';

    selected.forEach((cb) => {
      const value = parseInt(cb.value, 10);
      const label = cb.dataset.label;
      const type = cb.dataset.type;

      if (type === 'once') onceTotal += value;
      else monthlyTotal += value;

      const li = document.createElement('li');
      li.innerHTML = `<span>${label}</span><strong>${formatCOP(value)}${type === 'monthly' ? '/mes' : ''}</strong>`;
      summaryList.appendChild(li);
    });

    totalOnce.textContent = formatCOP(onceTotal);
    totalMonthly.textContent = formatCOP(monthlyTotal);
    totalAdvance.textContent = formatCOP(Math.round(onceTotal * 0.5));
  }

  checkboxes.forEach((cb) => {
    cb.addEventListener('change', updateSummary);
  });

  /* Preset buttons */
  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = btn.dataset.preset;
      const ids = PRESETS[preset] || [];

      checkboxes.forEach((cb) => {
        cb.checked = ids.includes(cb.dataset.id);
      });

      updateSummary();

      if (preset !== 'clear') {
        document.getElementById('summary').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  ctaWhatsApp.addEventListener('click', (e) => {
    e.preventDefault();
    handleWhatsAppContact();
  });

  /* Scroll reveal animation */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll(
    '.consequence-card, .finding-card, .phase-block, .feature-card, .monthly-card, .condition-card, .maintenance-block'
  ).forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  const style = document.createElement('style');
  style.textContent = '.visible { opacity: 1 !important; transform: translateY(0) !important; }';
  document.head.appendChild(style);

  updateSummary();
})();
