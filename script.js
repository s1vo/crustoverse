const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.25 }
);

document.querySelectorAll('section, .hero-stats div, .story-grid article, .product-card, .testimonial-grid article, .contact-form label, .mood-panel').forEach(el => {
  observer.observe(el);
});

const statObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const target = Number(entry.target.dataset.count);
    const duration = 1500;
    const start = performance.now();

    const tick = now => {
      const progress = Math.min((now - start) / duration, 1);
      entry.target.textContent = Math.floor(progress * target);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
    statObserver.unobserve(entry.target);
  });
});

document.querySelectorAll('[data-count]').forEach(el => statObserver.observe(el));

const moodPresets = {
  sun: {
    title: 'Солнечный заквас',
    text: 'Апельсин, кедровые орехи, карамельная корочка. Лучший вайб для утреннего кофе.',
    gradient: 'linear-gradient(135deg, rgba(255, 224, 138, 0.4), rgba(255, 154, 60, 0.7))'
  },
  night: {
    title: 'Ночной чиабатта-рейв',
    text: 'Чернила каракатицы, лайм и тоник — хлеб с неоновой подсветкой и басами.',
    gradient: 'linear-gradient(135deg, rgba(20, 20, 40, 0.7), rgba(255, 78, 136, 0.5))'
  },
  zen: {
    title: 'Матча-дзен',
    text: 'Матча, шисо и жасмин. Медленный хлеб, который заземляет и шепчет хрустом.',
    gradient: 'linear-gradient(135deg, rgba(74, 222, 171, 0.4), rgba(5, 3, 8, 0.8))'
  },
  party: {
    title: 'Party-багет',
    text: 'Гуава, шампанское и блёстки из сушёной клубники. Для тех, кто празднует каждый день.',
    gradient: 'linear-gradient(135deg, rgba(255, 78, 136, 0.4), rgba(255, 154, 60, 0.6))'
  }
};

const moodPanel = document.querySelector('.mood-panel');
const moodTitle = document.querySelector('.mood-title');
const moodText = document.querySelector('.mood-text');
const moodButtons = document.querySelectorAll('.mood-controls button');

moodButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    moodButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const preset = moodPresets[btn.dataset.flavor];
    moodTitle.textContent = preset.title;
    moodText.textContent = preset.text;
    moodPanel.style.background = preset.gradient;
  });
});

if (moodButtons[0]) {
  moodButtons[0].classList.add('active');
}

const hero = document.querySelector('.hero');
const heroVisual = document.querySelector('.hero-visual');

hero.addEventListener('pointermove', e => {
  const rect = heroVisual.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
  const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
  heroVisual.style.transform = `translate(${x}px, ${y}px)`;
});

hero.addEventListener('pointerleave', () => {
  heroVisual.style.transform = 'translate(0, 0)';
});

const buttons = document.querySelectorAll('.button.primary');

buttons.forEach(btn => {
  btn.addEventListener('click', e => {
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = `${e.offsetX}px`;
    ripple.style.top = `${e.offsetY}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

const body = document.body;
const seedCount = 14;

for (let i = 0; i < seedCount; i++) {
  const seed = document.createElement('div');
  seed.className = 'seed';
  seed.style.left = `${Math.random() * 100}%`;
  seed.style.animationDelay = `${Math.random() * 6}s`;
  seed.style.animationDuration = `${6 + Math.random() * 5}s`;
  body.appendChild(seed);
}
