  // nav scroll state
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  // burger menu
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  burger.addEventListener('click', () => navLinks.classList.toggle('open'));
  document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

  // ember particles
  const embersEl = document.getElementById('embers');
  for (let i = 0; i < 26; i++) {
      const d = document.createElement('div');
      d.className = 'ember-dot';
      d.style.right = Math.random() * 100 + '%';
      d.style.animationDuration = (4 + Math.random() * 5) + 's';
      d.style.animationDelay = (Math.random() * 6) + 's';
      embersEl.appendChild(d);
  }

  // menu tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
          document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
          document.querySelectorAll('.menu-grid').forEach(g => g.classList.remove('active'));
          btn.classList.add('active');
          document.getElementById(btn.dataset.tab).classList.add('active');
      });
  });

  // scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) { entry.target.classList.add('in');
              observer.unobserve(entry.target); }
      });
  }, { threshold: 0.15 });
  revealEls.forEach(el => observer.observe(el));

  // reservation form
  document.getElementById('resForm').addEventListener('submit', function(e) {
      e.preventDefault();
      document.getElementById('confirmMsg').style.display = 'block';
      this.reset();
  });