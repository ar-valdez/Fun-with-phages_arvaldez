let currentSlide = 0;

function getSlides() {
  return Array.from(document.querySelectorAll('.slide'));
}

function getSectionTitle() {
  return document.getElementById('section-title');
}

function getSlideCounter() {
  return document.getElementById('slideCounter');
}

function getSlideDots() {
  return document.getElementById('slideDots');
}

function buildDots() {
  const slides = getSlides();
  const slideDots = getSlideDots();
  slideDots.innerHTML = '';

  slides.forEach((_, index) => {
    const dot = document.createElement('span');
    dot.className = 'dot';
    dot.addEventListener('click', () => showSlide(index));
    slideDots.appendChild(dot);
  });
}

function updateHeaderTitle() {
  const slides = getSlides();
  const sectionTitle = getSectionTitle();
  const activeSlide = slides[currentSlide];
  sectionTitle.textContent = activeSlide?.dataset.title || 'Presentation';
}

function updateCounter() {
  const slides = getSlides();
  const slideCounter = getSlideCounter();
  slideCounter.textContent = `${currentSlide + 1} / ${slides.length}`;
}

function updateDots() {
  const dots = document.querySelectorAll('.dot');
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentSlide);
  });
}

function pauseAllVideos() {
  document.querySelectorAll('video').forEach(video => {
    try {
      video.pause();
    } catch (err) {}
  });
}

function showSlide(index) {
  const slides = getSlides();

  if (index < 0) index = slides.length - 1;
  if (index >= slides.length) index = 0;

  pauseAllVideos();

  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });

  currentSlide = index;
  updateHeaderTitle();
  updateCounter();
  updateDots();

  window.scrollTo(0, 0);
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

document.addEventListener('DOMContentLoaded', () => {
  buildDots();
  showSlide(0);

  document.getElementById('nextBtn')?.addEventListener('click', nextSlide);
  document.getElementById('prevBtn')?.addEventListener('click', prevSlide);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      nextSlide();
    }

    if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      prevSlide();
    }
  });
});
