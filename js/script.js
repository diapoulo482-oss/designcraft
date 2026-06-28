// ============================
// MENU MOBILE (burger)
// ============================
const burgerBtn = document.getElementById('burgerBtn');
const mainNav = document.getElementById('mainNav');

if (burgerBtn && mainNav) {
  burgerBtn.addEventListener('click', () => {
    mainNav.classList.toggle('nav--open');
    burgerBtn.classList.toggle('burger--open');
  });

  // Ferme le menu quand on clique sur un lien
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('nav--open');
    });
  });
}

// ============================
// FILTRE PORTFOLIO
// ============================
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

const categoryMap = {
  tout: 'all',
  identite: 'identite',
  web: 'web',
  print: 'print',
  photo: 'photo'
};

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Met à jour l'état actif des boutons
    filterButtons.forEach(b => b.classList.remove('filter-btn--active'));
    btn.classList.add('filter-btn--active');

    const filter = btn.dataset.filter;

    portfolioItems.forEach(item => {
      const category = item.dataset.category;
      const shouldShow = filter === 'tout' || category === filter;
      item.classList.toggle('portfolio-item--hidden', !shouldShow);
    });
  });
});

// ============================
// CAROUSEL TÉMOIGNAGES
// ============================
const testimonialsTrack = document.getElementById('testimonialsTrack');
const testimonialsDotsContainer = document.getElementById('testimonialsDots');

if (testimonialsTrack && testimonialsDotsContainer) {
  const cards = testimonialsTrack.querySelectorAll('.testimonial-card');
  const totalSlides = cards.length;

  // Génère les points dynamiquement
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('dot--active');
    dot.addEventListener('click', () => goToSlide(i));
    testimonialsDotsContainer.appendChild(dot);
  }

  const dots = testimonialsDotsContainer.querySelectorAll('.dot');

  function updateDots(activeIndex) {
    dots.forEach((dot, i) => {
      dot.classList.toggle('dot--active', i === activeIndex);
    });
  }

  function goToSlide(index) {
    // Sur desktop (3 colonnes visibles), ce carousel est surtout décoratif,
    // mais on garde la logique prête pour un usage en slider sur mobile.
    updateDots(index);
  }

  // Optionnel : rotation automatique des points (effet visuel léger)
  let currentSlide = 0;
  setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateDots(currentSlide);
  }, 4000);
}

// ============================
// HEADER : ombre au scroll
// ============================
const header = document.querySelector('.header');

if (header) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      header.style.boxShadow = '0 4px 18px rgba(16, 23, 42, 0.08)';
    } else {
      header.style.boxShadow = 'none';
    }
  });
}
