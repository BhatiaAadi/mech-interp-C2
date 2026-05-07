document.addEventListener('DOMContentLoaded', () => {
  // ── Variant tabs ──
  document.querySelectorAll('.variant-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const group = tab.closest('.variant-tabs').dataset.group;
      // deactivate siblings
      tab.closest('.variant-tabs').querySelectorAll('.variant-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      // toggle panels
      const target = tab.dataset.target;
      document.querySelectorAll(`.variant-panel[data-group="${group}"]`).forEach(p => p.classList.remove('active'));
      document.getElementById(target).classList.add('active');
    });
  });

  // ── Sticky nav active state ──
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const link = document.querySelector(`nav a[href="#${entry.target.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => observer.observe(s));

  // ── Animate stats on scroll ──
  const statCards = document.querySelectorAll('.stat-card .stat-value');
  const statObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statCards.forEach(s => {
    s.style.opacity = '0';
    s.style.transform = 'translateY(16px)';
    s.style.transition = 'all 0.5s ease';
    statObserver.observe(s);
  });

  // ── Animate section cards on scroll ──
  const cards = document.querySelectorAll('.section-card');
  const cardObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  cards.forEach(c => {
    c.style.opacity = '0';
    c.style.transform = 'translateY(20px)';
    c.style.transition = 'all 0.6s ease';
    cardObserver.observe(c);
  });
});
