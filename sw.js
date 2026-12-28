const CACHE_NAME = 'topik-study-v201';
const CORE_FILES = [
  '/korean-phrase-cards', '/korean-phrase-cards.js?v=37', '/korean-phrase-cards.css?v=40', '/travel-phrase-search.js?v=36', '/travel-replies.js?v=34', '/travel-destinations.js?v=33',
  '/travel-layout.css?v=3', '/travel-look.css?v=10', '/korea-travel-guide', '/first-korea-trip', '/first-korea-trip.css?v=1', '/first-korea-trip.js?v=1', '/seoul-winter-clothing', '/seoul-winter-clothing.css?v=1', '/seoul-winter-clothing.js?v=1', '/korea-cashless-travel', '/korea-cashless-travel.css?v=1', '/korea-cashless-travel.js?v=1',
  '/korea-travel-preparation', '/travel-preparation.js',
  '/seoul-subway-guide', '/seoul-subway-guide.css?v=4', '/seoul-subway-map.js?v=3', '/seoul-subway-guide.js',
  '/seoul-subway-transfer', '/seoul-subway-transfer.css?v=1', '/seoul-subway-transfer.js?v=2',
  '/seoul-airport-access', '/seoul-airport-access.css?v=1', '/seoul-airport-access.js?v=2',
  '/korea-travel-tips', '/korea-travel-tips.css?v=1', '/korea-travel-tips.js?v=2',
  '/seoul-seasons', '/seoul-seasons.css?v=1', '/seoul-seasons.js?v=2',
  '/korea-festival-calendar', '/korea-festival-calendar.css?v=1', '/korea-festival-calendar.js?v=2',
  '/busan-travel-guide', '/busan-travel-guide.css?v=1', '/busan-travel-guide.js?v=2',
  '/jeju-travel-guide', '/jeju-travel-guide.css?v=1', '/jeju-travel-guide.js?v=2',
  '/gyeongju-jeonju-guide', '/gyeongju-jeonju-guide.css?v=1', '/gyeongju-jeonju-guide.js?v=2',
  '/seoul-food-guide', '/seoul-food-guide.css?v=1', '/seoul-food-guide.js?v=2',
  '/seoul-spots-phrases', '/seoul-spots-phrases.css?v=1', '/seoul-spots-phrases.js?v=2',
  '/korea-shopping-guide', '/korea-shopping-guide.css?v=1', '/korea-shopping-guide.js?v=2',
  '/seoul-model-course', '/seoul-model-course.css?v=1', '/seoul-model-course.js?v=2',
  '/incheon-suwon-guide', '/incheon-suwon-guide.css?v=1', '/incheon-suwon-guide.js?v=2',
  '/', '/index.html', '/seoul-map.js?v=1', '/seoul-map-background.svg', '/home-navigation.css?v=41', '/homepage-seo.css?v=2', '/seo-reference.css?v=2', '/manifest.webmanifest', '/favicon.svg', '/seoul-skyline.svg', '/seoul-skyline-hero.svg', '/mascot-hoya.svg', '/mascot-hoya-cheer.svg', '/mascot-hoya.js?v=1', '/card-tilt.js?v=1', '/seoul-slider.js?v=2', '/hero-glow.js?v=2', '/marquee-words.js?v=1', '/app-icon-192.png',
  '/app-icon-512.png', '/apple-touch-icon.png', '/cafe-scene.png',
  '/vocab.js', '/vocab-extra.js', '/vocab-level2.js',
  '/study-explanations.js', '/roadmap-questions.js?v=1', '/mock-exam.js?v=43', '/mock-detail.js?v=7', '/result-viz.css?v=6', '/result-viz.js?v=2', '/exam-pdf.js', '/site-footer.js?v=92', '/back-to-top.js?v=1', '/audio-toggle.js?v=3', '/learning-storage.js', '/learning-bootstrap.js', '/topik1-vocabulary',
  '/topik1-solving-tips', '/topik1-practice', '/topik1-grammar', '/topik1-reading',
  '/topik1-listening', '/topik-guide', '/topik1-exam-results', '/exam-results.js?v=2', '/study-guides.css?v=7', '/next-learning.css?v=2', '/topik-schedule-2027', '/speaking-practice', '/speaking-phrases.js?v=1', '/speaking-practice.js?v=2', '/speaking-practice.css?v=3',
  '/dictation', '/dictation-items.js?v=1', '/dictation.js?v=1', '/dictation.css?v=3',
  '/shadowing', '/shadowing.js?v=1', '/shadowing.css?v=2',
  '/mistakes', '/mistakes.js?v=1', '/mistakes.css?v=2',
  '/study-plan', '/study-plan.js?v=1', '/study-plan.css?v=3', '/korea-map', '/korea-map.css?v=1', '/korea-map.js?v=2', '/home-design.css?v=14', '/seoul-live.js?v=6', '/design-system.css?v=10', '/modern-tech.js?v=4'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.pathname.startsWith('/api/')) return;
  if (url.pathname.endsWith('.mp4') || url.pathname.endsWith('.webm') || event.request.destination === 'video') return;
  if (url.origin !== self.location.origin) return;

  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request)
      .then(response => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        return response;
      })
      .catch(async () => (await caches.match(event.request)) || caches.match('/index.html')));
    return;
  }

  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)
    .then(response => {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
      return response;
    })));
});
