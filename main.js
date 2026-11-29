if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.addEventListener('load', () => {
  if (!window.location.hash) window.scrollTo(0, 0);
});

function smoothScrollTo(target, duration = 1350) {
  const startY = window.scrollY;
  const endY = Math.max(0, target.getBoundingClientRect().top + startY);
  const distance = endY - startY;
  const startTime = performance.now();
  const ease = progress => progress < .5
    ? 2 * progress * progress
    : 1 - Math.pow(-2 * progress + 2, 2) / 2;

  function step(now) {
    const progress = Math.min(1, (now - startTime) / duration);
    window.scrollTo({ top: startY + distance * ease(progress), left: 0, behavior: 'auto' });
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

document.querySelector('.shop-pill')?.addEventListener('click', event => {
  const href = event.currentTarget.getAttribute('href');
  const target = href ? document.querySelector(href) : null;
  if (!target) return;
  event.preventDefault();
  history.pushState(null, '', href);
  smoothScrollTo(target);
});

const languageText = {
  es: {
    '.shop-pill span:last-child': 'Ver sabores',
    '.buy span:last-child': 'Comprar',
    '.motion-hint': 'Mové el cursor<br />y explorá',
    '.script': 'Frutilla de verdad,<br />sabor original',
    '.stage-lead': 'Whey Isolate Frutilla junta suero premium con fruta. Cremoso, liviano y con mucha menos azúcar que un batido común.',
    '.arch textPath': 'ES UN WHEY · ES UN WHEY · ES UN WHEY · ES UN WHEY · ES UN WHEY · ES UN WHEY ·',
    '.mix-header > p': 'Tu scoop. Tus reglas.',
    '#mix-title': 'UNA PROTEÍNA.<br /><span>TRES FORMAS DE DISFRUTARLA.</span>',
    '.mix-intro strong': 'Fría, cremosa o con cuchara.',
    '.mix-intro p': 'Elegí la combinación según el momento. Todas parten del mismo isolate de frutilla y están listas en menos de dos minutos.',
    '.combo-shake .combo-number': '01 · MÁS CREMOSO',
    '.combo-bowl .combo-number': '02 · CON CUCHARA',
    '.combo-post .combo-number': '03 · SIN VUELTAS',
    '.combo-shake li:nth-child(1)': '<b>1 scoop</b> de whey',
    '.combo-shake li:nth-child(2)': '<b>250 ml</b> de leche',
    '.combo-shake li:nth-child(3)': '<b>4 cubos</b> de hielo',
    '.combo-bowl .combo-copy > p:last-child': '<b>½ scoop</b> + yogur griego + frutillas + avena.',
    '.combo-post .combo-copy > p:last-child': '<b>1 scoop</b> + 300 ml de agua bien fría. Agitá y listo.',
    '.combo-shake .combo-sticker': 'Licuá 20 segundos',
    '.combo-bowl .combo-sticker': 'Desayuno listo',
    '.combo-post .combo-sticker': '25 g de proteína',
    '.story-card[data-step="0"] h2': 'MÁS<br />SABOR',
    '.story-card[data-step="0"] .circled': 'Frutilla de verdad. Suave y cremosa.',
    '.story-card[data-step="0"] p:last-child': '25 g de proteína pura por porción, para tu batido de todos los días.',
    '.story-card[data-step="1"] h2': 'MÁS<br />PROTEÍNA',
    '.story-card[data-step="1"] p': '25 g de isolate por scoop, con 5.8 g de BCAA para sostener el músculo.',
    '.story-card[data-step="2"] h2': 'MÁS<br />RECUPERO',
    '.story-card[data-step="2"] p': 'Después de entrenar, cuando el músculo pide aminoácidos. Se toma frío, solo o con leche.',
    '.story-card[data-step="3"] h2': 'SIN AZÚCAR<br />AÑADIDA',
    '.story-card[data-step="3"] p': 'Solo la azúcar de la fruta. Mucho menos que un batido de góndola.',
    '.compare h2': 'Más para vos.<br /><span>Mirá la diferencia.</span>',
    '.compare th:first-child': 'Beneficios',
    '.compare th:last-child': 'Batido<br />común',
    '.reviews-kicker': 'Limpio. Cremoso.',
    '.reviews-hero h2': 'Lo bueno.',
    '.reviews-title': 'NO TE QUEDES<br />CON NUESTRA PALABRA',
    '.flavours h2': 'Sabor extra',
    '.flavour-sub': 'Nuevo gusto, poca azúcar',
    '.flavour-lead': 'Sumá 3 g de Sabor Extra a tu scoop de 30 g y el batido queda más intenso, sin cargar de azúcar.',
    '.payments-kicker': 'Elegí tu whey.<br />El resto es fácil.',
    '#payments-title': 'NO LO DEJES EN GANAS.<br /><span>HACÉLO TUYO.</span>',
    '.payments-label': 'Pagá como quieras',
    '.pay-transfer strong': 'Transferencia',
    '.payment-note-left': '3 y 6 cuotas<br />sin interés',
    '.payment-note-right': 'Envío gratis<br />desde $40.000',
    '.footer > div:first-child > p:last-child': 'Isolate de frutilla, vainilla, chocolate y más.',
    '.footer nav a:nth-child(1)': 'Inicio',
    '.footer nav a:nth-child(2)': 'Nutrición',
    '.footer nav a:nth-child(3)': 'Beneficios',
    '.footer nav a:nth-child(4)': 'Reseñas',
    '.footer nav a:nth-child(5)': 'Sabores',
    '.footer nav a:nth-child(6)': 'Pagos',
    '.footer > div:last-child p:nth-child(1)': 'Envíos a todo el país',
    '.footer > div:last-child p:nth-child(2)': 'Cambios dentro de los 14 días',
    '.footer > div:last-child p:nth-child(3)': '© Whey. Todos los derechos reservados.'
  },
  en: {
    '.shop-pill span:last-child': 'Flavours',
    '.buy span:last-child': 'Shop now',
    '.motion-hint': 'Move your cursor<br />and explore',
    '.script': 'Real strawberry,<br />original flavour',
    '.stage-lead': 'Whey Isolate Strawberry combines premium whey with real fruit. Creamy, light, and with much less sugar than a regular shake.',
    '.arch textPath': 'IT IS WHEY · IT IS WHEY · IT IS WHEY · IT IS WHEY · IT IS WHEY · IT IS WHEY ·',
    '.mix-header > p': 'Your scoop. Your rules.',
    '#mix-title': 'ONE PROTEIN.<br /><span>THREE WAYS TO ENJOY IT.</span>',
    '.mix-intro strong': 'Cold, creamy or by the spoon.',
    '.mix-intro p': 'Choose your mix for the moment. They all start with the same strawberry isolate and are ready in under two minutes.',
    '.combo-shake .combo-number': '01 · EXTRA CREAMY',
    '.combo-bowl .combo-number': '02 · BY THE SPOON',
    '.combo-post .combo-number': '03 · NO FUSS',
    '.combo-shake li:nth-child(1)': '<b>1 scoop</b> of whey',
    '.combo-shake li:nth-child(2)': '<b>250 ml</b> of milk',
    '.combo-shake li:nth-child(3)': '<b>4 cubes</b> of ice',
    '.combo-bowl .combo-copy > p:last-child': '<b>½ scoop</b> + Greek yogurt + strawberries + oats.',
    '.combo-post .combo-copy > p:last-child': '<b>1 scoop</b> + 300 ml of ice-cold water. Shake and done.',
    '.combo-shake .combo-sticker': 'Blend 20 seconds',
    '.combo-bowl .combo-sticker': 'Breakfast ready',
    '.combo-post .combo-sticker': '25 g protein',
    '.story-card[data-step="0"] h2': 'MORE<br />FLAVOUR',
    '.story-card[data-step="0"] .circled': 'Real strawberry. Smooth and creamy.',
    '.story-card[data-step="0"] p:last-child': '25 g of pure protein per serving for your everyday shake.',
    '.story-card[data-step="1"] h2': 'MORE<br />PROTEIN',
    '.story-card[data-step="1"] p': '25 g of isolate per scoop, with 5.8 g of BCAA to support your muscles.',
    '.story-card[data-step="2"] h2': 'MORE<br />RECOVERY',
    '.story-card[data-step="2"] p': 'After training, when your muscles need amino acids. Have it cold, alone or with milk.',
    '.story-card[data-step="3"] h2': 'NO ADDED<br />SUGAR',
    '.story-card[data-step="3"] p': 'Only the sugar from the fruit. Much less than a store-bought shake.',
    '.compare h2': 'More for you.<br /><span>See the difference.</span>',
    '.compare th:first-child': 'Benefits',
    '.compare th:last-child': 'Regular<br />shake',
    '.reviews-kicker': 'Clean. Creamy.',
    '.reviews-hero h2': 'The good stuff.',
    '.reviews-title': 'DO NOT TAKE<br />OUR WORD FOR IT',
    '.flavours h2': 'Extra flavour',
    '.flavour-sub': 'New taste, less sugar',
    '.flavour-lead': 'Add 3 g of Extra Flavour to your 30 g scoop for a more intense shake, without loading it with sugar.',
    '.payments-kicker': 'Choose your whey.<br />The rest is easy.',
    '#payments-title': 'DO NOT LEAVE IT<br /><span>MAKE IT YOURS.</span>',
    '.payments-label': 'Pay your way',
    '.pay-transfer strong': 'Bank transfer',
    '.payment-note-left': '3 and 6 instalments<br />interest-free',
    '.payment-note-right': 'Free shipping<br />from $40,000',
    '.footer > div:first-child > p:last-child': 'Strawberry, vanilla, chocolate isolate and more.',
    '.footer nav a:nth-child(1)': 'Home',
    '.footer nav a:nth-child(2)': 'Nutrition',
    '.footer nav a:nth-child(3)': 'Benefits',
    '.footer nav a:nth-child(4)': 'Reviews',
    '.footer nav a:nth-child(5)': 'Flavours',
    '.footer nav a:nth-child(6)': 'Payments',
    '.footer > div:last-child p:nth-child(1)': 'Shipping across the country',
    '.footer > div:last-child p:nth-child(2)': '14-day returns',
    '.footer > div:last-child p:nth-child(3)': '© Whey. All rights reserved.'
  }
};
let currentLanguage = 'es';

const tubMarkup = document.querySelector('.tub')?.outerHTML || '';
const storyTub = document.querySelector('#storyTub');
if (storyTub) storyTub.innerHTML = tubMarkup;

const hero = document.querySelector('.stage');
const heroBubbles = [...document.querySelectorAll('.stage .stats li')];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const heroMotion = {
  pointerX: 0,
  pointerY: 0,
  x: 0,
  y: 0,
  active: false,
  frame: 0
};

function animateHero() {
  if (!hero || reduceMotion.matches || !finePointer.matches) return;
  heroMotion.x += (heroMotion.pointerX - heroMotion.x) * .075;
  heroMotion.y += (heroMotion.pointerY - heroMotion.y) * .075;

  hero.style.setProperty('--hero-tub-x', `${heroMotion.x * 30}px`);
  hero.style.setProperty('--hero-tub-y', `${heroMotion.y * 20}px`);
  hero.style.setProperty('--hero-tub-tilt', `${heroMotion.x * 4.5}deg`);
  hero.style.setProperty('--hero-ring-x', `${heroMotion.x * -18}px`);
  hero.style.setProperty('--hero-ring-y', `${heroMotion.y * -12}px`);
  hero.style.setProperty('--hero-type-x', `${heroMotion.x * -9}px`);
  hero.style.setProperty('--hero-type-y', `${heroMotion.y * -6}px`);

  const pointerClientX = hero.getBoundingClientRect().left + (heroMotion.pointerX + 1) * hero.clientWidth / 2;
  const pointerClientY = hero.getBoundingClientRect().top + (heroMotion.pointerY + 1) * hero.clientHeight / 2;

  heroBubbles.forEach((bubble, index) => {
    const rect = bubble.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = centerX - pointerClientX;
    const deltaY = centerY - pointerClientY;
    const distance = Math.max(1, Math.hypot(deltaX, deltaY));
    const reach = 185;
    const force = Math.max(0, (reach - distance) / reach);
    const depth = Number(bubble.dataset.depth || 1);
    const idleX = Math.sin(heroMotion.frame * .014 + index * 2) * 3;
    const idleY = Math.cos(heroMotion.frame * .012 + index * 1.6) * 4;
    const repelX = (deltaX / distance) * force * 58 * depth;
    const repelY = (deltaY / distance) * force * 58 * depth;
    const previousX = Number(bubble.dataset.x || 0);
    const previousY = Number(bubble.dataset.y || 0);
    const nextX = previousX + (repelX + idleX - previousX) * .13;
    const nextY = previousY + (repelY + idleY - previousY) * .13;
    bubble.dataset.x = String(nextX);
    bubble.dataset.y = String(nextY);
    bubble.style.setProperty('--bubble-x', `${nextX}px`);
    bubble.style.setProperty('--bubble-y', `${nextY}px`);
  });

  heroMotion.frame += 1;
  requestAnimationFrame(animateHero);
}

if (hero && finePointer.matches && !reduceMotion.matches) {
  hero.addEventListener('pointermove', event => {
    const rect = hero.getBoundingClientRect();
    heroMotion.pointerX = ((event.clientX - rect.left) / rect.width - .5) * 2;
    heroMotion.pointerY = ((event.clientY - rect.top) / rect.height - .5) * 2;
    hero.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`);
    hero.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`);
    if (!heroMotion.active) {
      heroMotion.active = true;
      hero.classList.add('is-pointer-active');
    }
  }, { passive: true });

  hero.addEventListener('pointerleave', () => {
    heroMotion.pointerX = 0;
    heroMotion.pointerY = 0;
    heroMotion.active = false;
    hero.classList.remove('is-pointer-active');
  });

  requestAnimationFrame(animateHero);
}

const story = document.querySelector('.story');
const storyPin = document.querySelector('.story-pin');
const storyCards = [...document.querySelectorAll('.story-card')];
const storyBackdrops = [...document.querySelectorAll('.story-backdrop')];
const storyColors = ['#27101b', '#750b32', '#9d3152', '#4d142e'];
const storyProductImages = ['assets/berries.jpg', 'assets/powder.jpg', 'assets/mix.jpg', 'assets/shake.jpg'];
let activeStoryIndex = -1;
let storyImageTimer;

function updateStory() {
  if (!story || !storyPin) return;
  const rect = story.getBoundingClientRect();
  const total = Math.max(1, story.offsetHeight - window.innerHeight);
  const progress = Math.min(0.999, Math.max(0, -rect.top / total));
  const index = Math.min(storyCards.length - 1, Math.floor(progress * storyCards.length));
  storyCards.forEach((card, cardIndex) => card.classList.toggle('is-active', cardIndex === index));
  storyBackdrops.forEach((backdrop, backdropIndex) => backdrop.classList.toggle('is-active', backdropIndex === index));
  storyPin.dataset.step = String(index);
  storyPin.style.background = storyColors[index];
  if (storyTub) {
    const mobile = window.innerWidth <= 820;
    storyTub.style.transform = mobile
      ? `translateX(50%) rotate(${index % 2 ? -4 : 5}deg) scale(${1 - index * .035})`
      : `translateY(-50%) translateX(${index % 2 ? -3 : 3}vw) rotate(${5 - index * 3}deg) scale(${1 - index * .035})`;
    if (index !== activeStoryIndex) {
      activeStoryIndex = index;
      storyTub.classList.add('is-switching');
      clearTimeout(storyImageTimer);
      storyImageTimer = setTimeout(() => {
        const productImage = storyTub.querySelector('.tub-can img');
        if (productImage) productImage.src = storyProductImages[index];
        storyTub.classList.remove('is-switching');
      }, 170);
    }
  }
}

storyProductImages.forEach(source => {
  const image = new Image();
  image.src = source;
});
storyCards[0]?.classList.add('is-active');
window.addEventListener('scroll', updateStory, { passive: true });
window.addEventListener('resize', updateStory);
updateStory();

const reviewCopy = {
  es: [
    ['“Parece un licuado de heladería, pero entra perfecto en mis macros.”', 'Mica · Mendoza'],
    ['“Se mezcla rápido, no queda arenosa y el sabor a fruta se siente real.”', 'Juli · Córdoba'],
    ['“La uso después de entrenar. Fría con agua queda increíble.”', 'Santi · Rosario'],
    ['“Por fin una proteína que no tiene ese gusto artificial de siempre.”', 'Lola · Buenos Aires'],
    ['“25 gramos y cero drama: scoop, shaker y listo.”', 'Fede · Neuquén']
  ],
  en: [
    ['“It tastes like an ice cream shop shake, but it fits my macros perfectly.”', 'Mica · Mendoza'],
    ['“It mixes fast, never gets gritty, and the fruit flavour feels real.”', 'Juli · Córdoba'],
    ['“I use it after training. Cold with water, it is incredible.”', 'Santi · Rosario'],
    ['“Finally, a protein without that artificial aftertaste.”', 'Lola · Buenos Aires'],
    ['“25 grams and zero drama: scoop, shaker and done.”', 'Fede · Neuquén']
  ]
};
let reviews = reviewCopy.es;

const reviewTrack = document.querySelector('#reviewTrack');
function renderReviews() {
  if (!reviewTrack) return;
  reviewTrack.innerHTML = reviews.map(([quote, author], index) => `
    <article class="review-card" style="--tilt:${index % 2 ? '1.2deg' : '-1deg'}">
      <div class="review-stars" aria-label="5 de 5 estrellas">★★★★★</div>
      <blockquote>${quote}</blockquote>
      <cite>${author}</cite>
    </article>`).join('');
}
renderReviews();

let reviewIndex = 0;
function moveReviews(direction) {
  if (!reviewTrack) return;
  const max = Math.max(0, reviews.length - (window.innerWidth < 820 ? 1 : 3));
  reviewIndex = Math.min(max, Math.max(0, reviewIndex + direction));
  const card = reviewTrack.querySelector('.review-card');
  const step = card ? card.getBoundingClientRect().width + 18 : 408;
  reviewTrack.style.transform = `translateX(${-reviewIndex * step}px)`;
}
document.querySelector('#prevReview')?.addEventListener('click', () => moveReviews(-1));
document.querySelector('#nextReview')?.addEventListener('click', () => moveReviews(1));
reviewTrack?.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') moveReviews(-1);
  if (event.key === 'ArrowRight') moveReviews(1);
});

const flavourCopy = {
  es: [
    ['Frutilla', 'Doble fruta', '#b51646', 'rgba(117, 11, 50, .84)', 'assets/berries.jpg', 'Frutillas frescas'],
    ['Vainilla', 'Vaina suave', '#d58b42', 'rgba(106, 57, 24, .78)', 'assets/flavour-vanilla.jpg', 'Vainas de vainilla natural'],
    ['Cacao', 'Chocolate real', '#4a211d', 'rgba(55, 20, 18, .82)', 'assets/flavour-cacao.jpg', 'Cacao en polvo sobre una cuchara'],
    ['Cookies', 'Cacao & crema', '#524a75', 'rgba(45, 35, 75, .8)', 'assets/flavour-cookies.jpg', 'Cookies con trozos de chocolate']
  ],
  en: [
    ['Strawberry', 'Double fruit', '#b51646', 'rgba(117, 11, 50, .84)', 'assets/berries.jpg', 'Fresh strawberries'],
    ['Vanilla', 'Smooth vanilla', '#d58b42', 'rgba(106, 57, 24, .78)', 'assets/flavour-vanilla.jpg', 'Natural vanilla pods'],
    ['Cacao', 'Real chocolate', '#4a211d', 'rgba(55, 20, 18, .82)', 'assets/flavour-cacao.jpg', 'Cacao powder on a spoon'],
    ['Cookies', 'Cacao & cream', '#524a75', 'rgba(45, 35, 75, .8)', 'assets/flavour-cookies.jpg', 'Cookies with chocolate pieces']
  ]
};
let flavours = flavourCopy.es;
const flavourRow = document.querySelector('#flavourRow');
function renderFlavours() {
  if (!flavourRow) return;
  flavourRow.innerHTML = flavours.map(([name, note, color, shade, image, alt]) => `
    <article class="flavour-card" tabindex="0" style="--card:${color};--shade:${shade}">
      <img class="flavour-image" src="${image}" alt="${alt}" />
      <p>${currentLanguage === 'en' ? 'Extra flavour' : 'Sabor extra'}</p>
      <h3>${name}</h3>
      <p>${note}</p>
    </article>`).join('');
}
renderFlavours();

const languageToggle = document.querySelector('.language-toggle');
const compareLabels = {
  es: ['Bajo en carbohidratos', 'Bajo en azúcar', 'Alto en proteína', 'Ayuda a recuperar', 'Suma músculo', 'Se disuelve sin grumos', 'Listo en 20 segundos'],
  en: ['Low in carbs', 'Low in sugar', 'High in protein', 'Helps recovery', 'Builds muscle', 'Mixes without clumps', 'Ready in 20 seconds']
};
const statLabels = {
  es: ['de BCAA', 'de azúcar', 'de proteína'],
  en: ['of BCAA', 'of sugar', 'of protein']
};
let languagePointerStartX = null;
let languageWasDragged = false;

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  Object.entries(languageText[language]).forEach(([selector, value]) => {
    document.querySelectorAll(selector).forEach(element => { element.innerHTML = value; });
  });
  document.querySelectorAll('.compare tbody td:first-child').forEach((cell, index) => {
    cell.textContent = compareLabels[language][index];
  });
  document.querySelectorAll('.stats small').forEach((label, index) => {
    label.textContent = statLabels[language][index];
  });
  reviews = reviewCopy[language];
  reviewIndex = 0;
  renderReviews();
  if (reviewTrack) reviewTrack.style.transform = 'translateX(0)';
  flavours = flavourCopy[language];
  renderFlavours();
  languageToggle?.classList.toggle('is-en', language === 'en');
  languageToggle?.setAttribute('aria-pressed', String(language === 'en'));
}

languageToggle?.addEventListener('pointerdown', event => {
  languagePointerStartX = event.clientX;
});
languageToggle?.addEventListener('pointerup', event => {
  if (languagePointerStartX === null || Math.abs(event.clientX - languagePointerStartX) < 12) return;
  languageWasDragged = true;
  languagePointerStartX = null;
  applyLanguage(currentLanguage === 'es' ? 'en' : 'es');
});
languageToggle?.addEventListener('click', () => {
  if (languageWasDragged) {
    languageWasDragged = false;
    return;
  }
  applyLanguage(currentLanguage === 'es' ? 'en' : 'es');
});

const paymentSection = document.querySelector('.payments');
const paymentBubbles = [...document.querySelectorAll('.payment-cloud li')];

if (paymentSection && finePointer.matches && !reduceMotion.matches) {
  paymentSection.addEventListener('pointermove', event => {
    paymentBubbles.forEach(bubble => {
      const rect = bubble.getBoundingClientRect();
      const deltaX = rect.left + rect.width / 2 - event.clientX;
      const deltaY = rect.top + rect.height / 2 - event.clientY;
      const distance = Math.max(1, Math.hypot(deltaX, deltaY));
      const force = Math.max(0, (230 - distance) / 230);
      const depth = Number(bubble.dataset.depth || 1);
      bubble.style.setProperty('--pay-x', `${deltaX / distance * force * 48 * depth}px`);
      bubble.style.setProperty('--pay-y', `${deltaY / distance * force * 48 * depth}px`);
    });
  }, { passive: true });

  paymentSection.addEventListener('pointerleave', () => {
    paymentBubbles.forEach(bubble => {
      bubble.style.setProperty('--pay-x', '0px');
      bubble.style.setProperty('--pay-y', '0px');
    });
  });
}

const comboCards = [...document.querySelectorAll('.combo-card')];
if (finePointer.matches && !reduceMotion.matches) {
  comboCards.forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      card.style.setProperty('--card-rx', `${y * -5}deg`);
      card.style.setProperty('--card-ry', `${x * 6}deg`);
      card.style.setProperty('--photo-x', `${x * -18}px`);
      card.style.setProperty('--photo-y', `${y * -14}px`);
    }, { passive: true });

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--card-rx', '0deg');
      card.style.setProperty('--card-ry', '0deg');
      card.style.setProperty('--photo-x', '0px');
      card.style.setProperty('--photo-y', '0px');
    });
  });
}

const revealTargets = document.querySelectorAll('.mix-header > *, .compare h2, .flavours > *, .payments h2, .payments-label');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealTargets.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(35px)';
    element.style.transition = 'opacity .8s ease, transform .8s ease';
  });
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.style.opacity = '1';
    entry.target.style.transform = 'translateY(0)';
    observer.unobserve(entry.target);
  }), { threshold: .12 });
  revealTargets.forEach(element => observer.observe(element));
}
