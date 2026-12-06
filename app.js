// Lista kamer: z niej powstają kafle i lista dla wyszukiwarek (JSON-LD). Dodanie kamery to jedna linia.
// region '' = kafel dotyczy całych Beskidów; scaled = strona rysowana w rozmiarze desktopowym i pomniejszana.
// alt = wysokość kamery w m n.p.m.; włącza znacznik inwersji na kafelku (bez alt znacznika nie ma).
const CAMERAS = [
  { cat: 'bike', region: 'bielsko', name: 'Szyndzielnia – Schronisko', alt: 1001, src: 'https://imageserver.webcamera.pl/umiesc/szyndzielnia' },
  { cat: 'bike', region: 'bielsko', name: 'Szyndzielnia – Polana', alt: 1000, src: 'https://embed.widoki.tv/?camera=szyndzielnia' },
  { cat: 'bike', region: 'bielsko', name: 'Szyndzielnia – Wieża ZIAD Tower', alt: 1020, src: 'https://kamery.euro-lan.pl:8080/stream/stream.html?src=kamera1&mode=webrtc,mse,hls,mjpeg&autoplay=true&muted=true' },
  { cat: 'bike', region: 'bielsko', name: 'Szyndzielnia – Kolej linowa', src: 'https://kamery.euro-lan.pl:8080/stream/stream.html?src=kamera3&mode=webrtc,mse,hls,mjpeg&autoplay=true&muted=true' },
  { cat: 'bike', region: 'bielsko', name: 'Magurka Wilkowicka', alt: 909, src: 'https://streaming.ovh/Magurka/embed.html' },
  { cat: 'bike', region: 'szczyrk', name: 'Szczyrk – Gondola SMR', src: 'https://imageserver.webcamera.pl/umiesc/szczyrk-gondola' },
  { cat: 'bike', region: 'wisla', name: 'Wisła – Skolnity Ski&Bike', src: 'https://imageserver.webcamera.pl/umiesc/skolnity-2' },
  { cat: 'bike', region: 'wisla', name: 'Wisła – Skolnity, wieża widokowa', src: 'https://imageserver.webcamera.pl/umiesc/skolnity-wieza-widokowa' },
  { cat: 'bike', region: 'wisla', name: 'Czantoria – kolej', src: 'https://imageserver.webcamera.pl/umiesc/czantoria3' },
  { cat: 'bike', region: 'maly', name: 'Góra Żar – kolej PKL', alt: 761, src: 'https://imageserver.webcamera.pl/umiesc/gorazar' },
  { cat: 'bike', region: 'maly', name: 'Góra Żar – panorama', alt: 761, src: 'https://imageserver.webcamera.pl/umiesc/gorazar2' },
  { cat: 'snow', region: 'bielsko', name: 'Dębowiec – górna stacja', alt: 686, src: 'https://stream.bbosir.bielsko.pl:8888/stok_gorna/' },
  { cat: 'snow', region: 'bielsko', name: 'Dębowiec – dolna stacja', alt: 400, src: 'https://stream.bbosir.bielsko.pl:8888/stok_dolna/' },
  { cat: 'snow', region: 'szczyrk', name: 'Skrzyczne – FIS', src: 'https://imageserver.webcamera.pl/umiesc/cos-szczyrk-jaworzyna' },
  { cat: 'snow', region: 'szczyrk', name: 'Skrzyczne – szczyt', alt: 1257, src: 'https://imageserver.webcamera.pl/umiesc/cos-szczyrk' },
  { cat: 'snow', region: 'szczyrk', name: 'Małe Skrzyczne – Hala Skrzeczeńska', alt: 1150, src: 'https://imageserver.webcamera.pl/umiesc/szczyrk-hala-skrzyczenska-2' },
  { cat: 'snow', region: 'szczyrk', name: 'Solisko', src: 'https://imageserver.webcamera.pl/umiesc/szczyrk-solisko' },
  { cat: 'snow', region: 'szczyrk', name: 'Szczyrk – Zbójnicka Kopa', src: 'https://imageserver.webcamera.pl/umiesc/szczyrk-zbojnicka-kopa' },
  { cat: 'snow', region: 'szczyrk', name: 'Szczyrk – Beskid Sport Arena', src: 'https://imageserver.webcamera.pl/umiesc/beskidsport' },
  { cat: 'snow', region: 'zywiecki', name: 'Pilsko – Miziowa', alt: 1274, src: 'https://video.itcom.pl/korbielow1/embed.html' },
  { cat: 'snow', region: 'zywiecki', name: 'Zawoja – Mosorny Groń', alt: 1046, src: 'https://imageserver.webcamera.pl/umiesc/zawoja' },
  { cat: 'snow', region: 'wisla', name: 'Klepki', src: 'https://polineo.pl:5443/LiveApp/play.html?name=Q8aJqj0p7sUXGep15093231011287407' },
  { cat: 'snow', region: 'wisla', name: 'Wisła – Cieńków', src: 'https://imageserver.webcamera.pl/umiesc/wisla-cienkow' },
  { cat: 'snow', region: 'wisla', name: 'Istebna – Złoty Groń', src: 'https://imageserver.webcamera.pl/umiesc/zlotygron' },
  { cat: 'snow', region: 'szczyrk', name: 'Biały Krzyż', alt: 930, src: 'https://imageserver.webcamera.pl/umiesc/bialy-krzyz' },
  { cat: 'snow', region: 'zywiecki', name: 'Zwardoń Ski', src: 'https://imageserver.webcamera.pl/umiesc/zwardon-ski' },
  { cat: 'snow', region: 'maly', name: 'Rzyki – Czarny Groń', src: 'https://imageserver.webcamera.pl/umiesc/czarnygron-stok2' },
  { cat: 'snow', region: 'wisla', name: 'Czantoria', src: 'https://player.webcamera.pl/czantoria_cam_2321a8' },
  { cat: 'snow', region: 'wisla', name: 'Lisia Polana', src: 'https://imageserver.webcamera.pl/umiesc/lisia-polana-ustron-kamera' },
  { cat: 'weather', region: '', name: 'Windy', src: 'https://embed.windy.com/embed.html?type=map&location=coordinates&metricRain=default&metricTemp=default&metricWind=default&zoom=8&overlay=radar&product=ecmwf&level=surface&lat=49.873&lon=19.164' },
  { cat: 'weather', region: '', name: 'meteo.pl, Bielsko-Biała', src: 'https://app.meteo.pl/meteogram/49.82,19.04', scaled: true },
];

const q = document.getElementById('q');
const TAGS = { bike: 'Bike', snow: 'Snow', weather: 'Pogoda' };
const cardTpl = document.getElementById('card-tpl');
const items = CAMERAS.map(cam => {
  const card = cardTpl.content.firstElementChild.cloneNode(true);
  Object.assign(card.dataset, { cat: cam.cat, region: cam.region, name: cam.name });
  const frame = card.querySelector('iframe');
  frame.title = `Kamera: ${cam.name}`;
  frame.dataset.src = cam.src;
  frame.classList.toggle('frame-scaled', !!cam.scaled);
  card.querySelector('.frame-click-mask').setAttribute('aria-label', `Otwórz podgląd: ${cam.name}`);
  card.querySelector('.label').textContent = cam.name;
  card.querySelector('.tag').textContent = TAGS[cam.cat];
  document.querySelector(`.grid[data-cat="${cam.cat}"]`).append(card);
  return card;
});
const chips = [...document.querySelectorAll('.chip[data-filter]')];
const regionChips = [...document.querySelectorAll('.chip[data-region]')];
const lazyFrames = [...document.querySelectorAll('iframe.lazy-iframe')];
// Zmiana src istniejącej ramki dopisuje wpis do historii przeglądarki (Wstecz cofałby wewnątrz ramki).
// Dlatego ramkę podmieniamy na świeżą kopię z nowym adresem – nowy element nie zostawia śladu w historii.
function swapFrameSrc(frame, url) {
  if (!frame) return frame;
  if ((frame.getAttribute('src') || '') === (url || '')) return frame;
  const fresh = frame.cloneNode(false);
  const wrap = frame.parentElement;
  wrap?.classList.remove('is-loaded');
  if (url) {
    fresh.src = url;
    // Pokaż ramkę po załadowaniu (albo po 10 s, gdyby load nie nadszedł)
    const reveal = () => { if (fresh.isConnected) wrap?.classList.add('is-loaded'); };
    fresh.addEventListener('load', reveal, { once: true });
    setTimeout(reveal, 10000);
  } else {
    fresh.removeAttribute('src');
  }
  frame.replaceWith(fresh);
  return fresh;
}
const emptyState = document.getElementById('empty');
let activeFilter = 'all';
let activeRegion = 'all';

const camModal = document.getElementById('cam-modal');
const camModalClose = camModal.querySelector('.cam-modal-close');
let camModalIframe = document.getElementById('cam-modal-iframe');
const camModalLabel = document.getElementById('cam-modal-label');
let currentModalIndex = -1;

const FAV_STORAGE_KEY = 'abc:favorites:v1';
const loadFavs = () => {
  try {
    const raw = localStorage.getItem(FAV_STORAGE_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(arr) ? arr : []);
  } catch (_) {
    return new Set();
  }
};
const saveFavs = (set) => {
  try {
    localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify([...set]));
  } catch (_) {}
};

const slug = (s) => (s || '')
  .toLowerCase()
  .trim()
  .replace(/[\u2013\u2014]/g, '-')   // – —
  .replace(/[^a-z0-9ąćęłńóśżź -]/gi, '')
  .replace(/\s+/g, '-')
  .replace(/-+/g, '-')
  .replace(/^-|-$/g, '');

const getItemId = (el, srcOverride) => {
  const name = el.dataset.name || '';
  const cat = el.dataset.cat || '';
  const src = srcOverride || el.querySelector('iframe')?.dataset?.src || el.querySelector('iframe')?.getAttribute('src') || '';
  const srcKey = src ? src.replace(/^https?:\/\//, '').slice(0, 80) : '';
  return `${slug(cat)}:${slug(name)}:${slug(srcKey)}`;
};

// Kamery webcamera.pl osadzamy bezpośrednio (bez przekierowania z player.webcamera.pl,
// które dopisywało wpis do historii). Stare ID ulubionych przenosimy na nowe adresy.
// shortcut: migracja z 2026-11-09, do usunięcia po 2027-05 (kto nie wejdzie do tego czasu, straci ulubione).
const LEGACY_SRC = {
  'https://imageserver.webcamera.pl/umiesc/szyndzielnia': 'https://player.webcamera.pl/enet24_cam_a07089',
  'https://imageserver.webcamera.pl/umiesc/cos-szczyrk-jaworzyna': 'https://player.webcamera.pl/cos_cam_0e193b',
  'https://imageserver.webcamera.pl/umiesc/szczyrk-hala-skrzyczenska-2': 'https://player.webcamera.pl/tmr_cam_c488d9',
  'https://imageserver.webcamera.pl/umiesc/szczyrk-solisko': 'https://player.webcamera.pl/tmr_cam_21195a',
  'https://imageserver.webcamera.pl/umiesc/bialy-krzyz': 'https://player.webcamera.pl/bialykrzyz_cam_b23041',
  'https://imageserver.webcamera.pl/umiesc/zwardon-ski': 'https://player.webcamera.pl/zwardon_cam_9eb18f',
  'https://imageserver.webcamera.pl/umiesc/czarnygron-stok2': 'https://player.webcamera.pl/czarnygron_cam_c0df65'
};
let favorites = loadFavs();
let favsMigrated = false;
items.forEach(el => {
  el.dataset.id = getItemId(el);
  const oldSrc = LEGACY_SRC[el.querySelector('iframe')?.dataset?.src];
  const oldId = oldSrc && getItemId(el, oldSrc);
  if (oldId && favorites.has(oldId)) {
    favorites.delete(oldId);
    favorites.add(el.dataset.id);
    favsMigrated = true;
  }
});
if (favsMigrated) saveFavs(favorites);

const syncFavButtons = () => {
  items.forEach(el => {
    const id = el.dataset.id;
    const btn = el.querySelector('.fav-btn');
    if (!btn || !id) return;
    const isFav = favorites.has(id);
    btn.setAttribute('aria-pressed', isFav ? 'true' : 'false');
    btn.setAttribute('aria-label', `${isFav ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'}: ${el.dataset.name || ''}`);
  });
};

const getCameraUrl = card => card.querySelector('iframe').dataset.src;

function updateModalContent(index) {
  const card = items[index];
  if (!card) return;
  const { name, cat } = card.dataset;
  camModalIframe = swapFrameSrc(camModalIframe, getCameraUrl(card));
  camModalIframe.title = `Kamera: ${name}`;
  camModalLabel.textContent = `${name} · ${TAGS[cat]}`;
  // Mapy i wykresy pogody przewija się palcem, więc nad nimi nie łapiemy gestów
  camModal.classList.toggle('is-interactive', cat === 'weather');
  currentModalIndex = index;
}

// Każda kamera ma własny adres (#kamera-szyndzielnia-polana). Otwarcie podglądu dodaje wpis
// do historii, więc Wstecz w przeglądarce lub na Androidzie zamyka podgląd zamiast opuszczać stronę.
const camSlug = card => 'kamera-' + (card?.dataset?.name || '')
  .toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const camHash = card => '#' + camSlug(card);

{
  const pageUrl = document.querySelector('link[rel="canonical"]').href;
  const ld = document.createElement('script');
  ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': pageUrl + '#kamery',
    name: 'Kamery na żywo – Beskid Śląski i Żywiecki',
    numberOfItems: items.length,
    itemListElement: items.map((card, i) => ({ '@type': 'ListItem', position: i + 1, name: card.dataset.name, url: pageUrl + camHash(card) }))
  });
  document.head.append(ld);
}
const indexFromHash = () => {
  const hash = decodeURIComponent(location.hash || '');
  if (!hash.startsWith('#kamera-')) return -1;
  return items.findIndex(card => camHash(card) === hash);
};
const isModalOpen = () => camModal.open;
let modalBaseKey = null; // wpis historii sprzed otwarcia podglądu (Navigation API)
const pushCamState = card => {
  modalBaseKey = window.navigation?.currentEntry?.key || null;
  history.pushState({ cam: true }, '', camHash(card));
};

function openModal(index, { fromHistory = false } = {}) {
  if (!items[index]) return;
  if (!fromHistory && !isModalOpen()) pushCamState(items[index]);
  updateModalContent(index);
  camModal.showModal();
  syncTileFrames();
}

function closeModal() {
  if (!isModalOpen()) return;
  // Wpis dodany przez podgląd – cofamy się, a popstate zamknie podgląd
  if (history.state?.cam) {
    // traverseTo przeskakuje też wpisy, które mogły dopisać ramki z kamerami
    if (modalBaseKey && window.navigation?.traverseTo) {
      const nav = navigation.traverseTo(modalBaseKey);
      nav.committed.catch(() => {});
      nav.finished.catch(() => {
        history.replaceState(null, '', location.pathname + location.search);
        hideModal();
      });
    } else {
      history.back();
    }
    return;
  }
  history.replaceState(null, '', location.pathname + location.search);
  hideModal();
}

function hideModal() {
  if (!isModalOpen()) return;
  camModal.close();
  camModalIframe = swapFrameSrc(camModalIframe, '');
  syncTileFrames();
  // Fokus wraca na przycisk kafla, na którym skończyło się przeglądanie
  const opener = items[currentModalIndex]?.querySelector('.frame-click-mask');
  if (opener && opener.offsetParent !== null) opener.focus({ preventScroll: true });
  currentModalIndex = -1;
}

// Strzałki przechodzą tylko po kamerach widocznych po filtrze/wyszukiwaniu
// (gdy żadna nie jest widoczna, np. po wejściu z linku – po wszystkich)
function stepModal(dir) {
  const isVisible = card => card.style.display !== 'none';
  const anyVisible = items.some(isVisible);
  for (let i = 1; i < items.length; i++) {
    const nextIndex = (currentModalIndex + dir * i + items.length * items.length) % items.length;
    const card = items[nextIndex];
    if (anyVisible && !isVisible(card)) continue;
    updateModalContent(nextIndex);
    history.replaceState(history.state, '', camHash(card));
    return;
  }
}

// Przejście do sąsiedniej kamery z animacją: obraz wyjeżdża w stronę gestu, nowy wjeżdża z drugiej.
// Animujemy tylko właściwość translate (kompozytor GPU), bez przeliczania układu strony.
const camModalWrap = camModal.querySelector('.cam-modal-frame-wrap');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let slideBusy = false;
async function slideStep(dir, fromX = 0) {
  if (slideBusy) return;
  if (reduceMotion.matches || !camModalWrap.animate) {
    camModalWrap.style.translate = '';
    camModalWrap.style.opacity = '';
    stepModal(dir);
    return;
  }
  slideBusy = true;
  const w = camModalWrap.offsetWidth;
  try {
    await camModalWrap.animate(
      [{ translate: `${fromX}px 0`, opacity: camModalWrap.style.opacity || 1 }, { translate: `${-dir * w}px 0`, opacity: 0 }],
      { duration: Math.max(90, 200 * (1 - Math.abs(fromX) / w)), easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' }
    ).finished;
    stepModal(dir);
    camModalWrap.getAnimations().forEach(a => a.cancel());
    camModalWrap.style.translate = '';
    camModalWrap.style.opacity = '';
    await camModalWrap.animate(
      [{ translate: `${dir * w * 0.35}px 0`, opacity: 0 }, { translate: '0 0', opacity: 1 }],
      { duration: 240, easing: 'cubic-bezier(.2,.8,.2,1)' }
    ).finished;
  } catch (_) {
    // animację przerwało zamknięcie podglądu
  } finally {
    camModalWrap.getAnimations().forEach(a => a.cancel());
    camModalWrap.style.translate = '';
    camModalWrap.style.opacity = '';
    slideBusy = false;
  }
}

// Gesty palcem w podglądzie: w bok – sąsiednia kamera, w dół – zamknięcie.
// Ramka z innej domeny nie oddaje zdarzeń dotyku, dlatego na urządzeniach dotykowych
// leży nad nią przezroczysta warstwa (.cam-modal-swipe). Stuknięcie ją wyłącza na chwilę,
// żeby można było nacisnąć np. przycisk odtwarzania w samym odtwarzaczu.
{
  const swipeLayer = camModal.querySelector('.cam-modal-swipe');
  let passTimer = 0;
  const restoreLayer = () => { clearTimeout(passTimer); swipeLayer.classList.remove('is-pass'); };
  const passThrough = () => {
    swipeLayer.classList.add('is-pass');
    clearTimeout(passTimer);
    passTimer = setTimeout(restoreLayer, 2500);
  };
  // Fokus w ramce = użytkownik w nią stuknął; po chwili przywróć gesty
  window.addEventListener('blur', () => {
    if (swipeLayer.classList.contains('is-pass')) { clearTimeout(passTimer); passTimer = setTimeout(restoreLayer, 800); }
  });

  let drag = null;
  let raf = 0;
  const render = () => {
    raf = 0;
    if (!drag) return;
    const { dx, dy, axis } = drag;
    if (axis === 'x') {
      camModalWrap.style.translate = `${dx}px 0`;
      camModalWrap.style.opacity = String(1 - Math.min(Math.abs(dx) / camModalWrap.offsetWidth, 1) * 0.5);
    } else if (axis === 'y') {
      const y = Math.max(0, dy);
      camModalWrap.style.translate = `0 ${y}px`;
      camModal.style.setProperty('--modal-fade', String(1 - Math.min(y / 400, 0.6)));
    }
  };
  const reset = (animate) => {
    const from = camModalWrap.style.translate;
    camModalWrap.style.translate = '';
    camModalWrap.style.opacity = '';
    camModal.style.removeProperty('--modal-fade');
    if (animate && from && camModalWrap.animate && !reduceMotion.matches) {
      camModalWrap.animate([{ translate: from }, { translate: '0 0' }], { duration: 220, easing: 'cubic-bezier(.2,.8,.2,1)' });
    }
  };

  camModal.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' || !e.isPrimary || slideBusy) return;
    if (e.target.closest('button')) return;
    if (camModal.classList.contains('is-interactive') && e.target.closest('.cam-modal-frame-wrap')) return;
    drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: e.timeStamp, dx: 0, dy: 0, axis: null, vx: 0, lastX: e.clientX, lastT: e.timeStamp, onLayer: e.target === swipeLayer };
  });
  camModal.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag.dx = e.clientX - drag.x0;
    drag.dy = e.clientY - drag.y0;
    if (!drag.axis && Math.hypot(drag.dx, drag.dy) > 10) drag.axis = Math.abs(drag.dx) > Math.abs(drag.dy) ? 'x' : 'y';
    const dt = e.timeStamp - drag.lastT;
    if (dt > 0) { drag.vx = 0.7 * ((e.clientX - drag.lastX) / dt) + 0.3 * drag.vx; drag.lastX = e.clientX; drag.lastT = e.timeStamp; }
    if (drag.axis && !raf) raf = requestAnimationFrame(render);
  });
  const end = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    cancelAnimationFrame(raf); raf = 0;
    if (e.type === 'pointercancel') { reset(true); return; }
    const w = camModalWrap.offsetWidth;
    if (d.axis === 'x' && (Math.abs(d.dx) > w * 0.22 || (Math.abs(d.vx) > 0.45 && Math.abs(d.dx) > 30))) {
      // palec w lewo = następna kamera
      camModal.style.removeProperty('--modal-fade');
      slideStep(d.dx < 0 ? 1 : -1, d.dx);
    } else if (d.axis === 'y' && d.dy > 110) {
      reset(false);
      closeModal();
    } else if (d.axis) {
      reset(true);
    } else if (d.onLayer && e.timeStamp - d.t0 < 400) {
      passThrough();
    }
  };
  camModal.addEventListener('pointerup', end);
  camModal.addEventListener('pointercancel', end);
  camModal.addEventListener('close', () => { drag = null; restoreLayer(); reset(false); });
  // Safari bez touch-action: none mógłby przewijać/powiększać stronę pod podglądem
  camModal.addEventListener('touchmove', (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false });

  // Jednorazowa podpowiedź przy pierwszym otwarciu na telefonie
  const HINT_KEY = 'abc:swipe-hint:v1';
  const coarse = window.matchMedia('(pointer: coarse)');
  camModal.addEventListener('pointerdown', () => camModal.classList.remove('show-hint'));
  new MutationObserver(() => {
    if (!camModal.open || !coarse.matches) return;
    try { if (localStorage.getItem(HINT_KEY)) return; localStorage.setItem(HINT_KEY, '1'); } catch (_) { return; }
    camModal.classList.add('show-hint');
    setTimeout(() => camModal.classList.remove('show-hint'), 3200);
  }).observe(camModal, { attributes: true, attributeFilter: ['open'] });
}

document.addEventListener('click', (e) => {
  if (e.target.closest?.('.fav-btn')) {
    const btn = e.target.closest('.fav-btn');
    const card = btn.closest('.cam-item');
    const id = card?.dataset?.id;
    if (id) {
      if (favorites.has(id)) favorites.delete(id);
      else favorites.add(id);
      saveFavs(favorites);
      syncFavButtons();
      applyFilters();
    }
    return;
  }
  if (e.target.closest?.('.cam-item')) {
    openModal(items.indexOf(e.target.closest('.cam-item')));
    return;
  }
  // Klik w tło (sam <dialog>) albo w przycisk zamknięcia
  if (e.target === camModal || e.target.closest?.('.cam-modal-close')) closeModal();
  else if (e.target.closest?.('.cam-modal-prev')) slideStep(-1);
  else if (e.target.closest?.('.cam-modal-next')) slideStep(1);
});

// Escape: zamykamy przez closeModal, żeby cofnąć też wpis historii
camModal.addEventListener('cancel', (e) => {
  e.preventDefault();
  closeModal();
});

document.addEventListener('keydown', (e) => {
  if (!isModalOpen()) return;
  if (e.key === 'ArrowLeft') slideStep(-1);
  else if (e.key === 'ArrowRight') slideStep(1);
});

// Klik w obraz przenosi fokus do ramki i strzałki przestają działać – oddaj fokus przyciskowi zamknięcia
camModal.addEventListener('focusout', () => {
  setTimeout(() => {
    if (isModalOpen() && document.activeElement === camModalIframe) camModalClose.focus();
  }, 0);
});

// Kafle odtwarzają obraz tylko wtedy, gdy są w pobliżu ekranu i nie zasłania ich podgląd.
// Adres kamery zostaje w data-src, a ramka poza ekranem traci src,
// żeby nie pobierać strumieni, których nikt nie ogląda.
const frameWraps = lazyFrames.map(frame => frame.parentElement);
const nearViewport = new Set();
function syncTileFrames() {
  const modalOpen = isModalOpen();
  frameWraps.forEach(wrap => {
    const frame = wrap.querySelector('iframe.lazy-iframe');
    if (!frame) return;
    const show = !modalOpen && nearViewport.has(wrap);
    swapFrameSrc(frame, show ? frame.dataset.src : '');
  });
}

if ('IntersectionObserver' in window) {
  const lazyObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) nearViewport.add(entry.target);
      else nearViewport.delete(entry.target);
    });
    syncTileFrames();
  }, { rootMargin: '200px 0px' });

  frameWraps.forEach(wrap => lazyObserver.observe(wrap));
} else {
  frameWraps.forEach(wrap => nearViewport.add(wrap));
  syncTileFrames();
}

const scaledFrames = [...document.querySelectorAll('iframe.frame-scaled')];
if (scaledFrames.length && 'ResizeObserver' in window) {
  const scaleObserver = new ResizeObserver(entries => {
    entries.forEach(entry => {
      const frame = entry.target.querySelector('iframe.frame-scaled');
      if (frame) frame.style.setProperty('--frame-scale', String(entry.contentRect.width / 1280));
    });
  });
  scaledFrames.forEach(frame => scaleObserver.observe(frame.parentElement));
}

// Wyszukiwanie bez względu na polskie znaki: „Lysa” znajdzie „Łysa”, „szczyrk” – „Szczyrk”
const normalize = str => (str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l');
const EMPTY_FAV_TEXT = 'Brak ulubionych. Kliknij gwiazdkę na kamerze, aby dodać ją do ulubionych.';

// Nazwy miejsc do wyszukiwania (z etykiet filtrów + dodatkowe miejscowości)
const REGION_EXTRA = { bielsko: 'bielsko wilkowice', wisla: 'wisla ustron istebna', zywiecki: 'beskid zywiecki korbielow zawoja zwardon', maly: 'beskid maly miedzybrodzie rzyki' };
const regionNames = {};
regionChips.forEach(ch => {
  const key = ch.dataset.region;
  if (key !== 'all') regionNames[key] = normalize(ch.textContent + ' ' + (REGION_EXTRA[key] || ''));
});

function applyFilters() {
  const rawTerm = (q.value || '').trim();
  const term = normalize(rawTerm);
  let visibleCount = 0;
  items.forEach(el => {
    const name = normalize(el.dataset.name);
    const cat = (el.dataset.cat || '').toLowerCase();
    const region = el.dataset.region || '';
    // Szukanie obejmuje też nazwę miejsca: „szczyrk” znajdzie Solisko, „ustroń” – Czantorię
    const okTerm = !term || name.includes(term) || (regionNames[region] || '').includes(term);
    const isFav = favorites.has(el.dataset.id);
    const okCat = (activeFilter === 'all') || (cat === activeFilter) || (activeFilter === 'fav' && isFav);
    // Kafle bez miejsca (pogoda) dotyczą całych Beskidów, więc filtr miejsca ich nie ukrywa
    const okRegion = activeRegion === 'all' || !region || region === activeRegion;
    const isVisible = (okTerm && okCat && okRegion);
    el.style.display = isVisible ? '' : 'none';
    if (isVisible) visibleCount++;
  });
  if (emptyState) {
    const showEmpty = visibleCount === 0;
    const narrowed = activeFilter !== 'all' || activeRegion !== 'all';
    if (term) {
      emptyState.textContent = `Brak wyników dla „${rawTerm}”${narrowed ? ' przy wybranych filtrach' : ''}. Spróbuj innej nazwy${narrowed ? ' lub wybierz „Wszystkie” i „Całe Beskidy”' : ''}.`;
    } else if (activeFilter === 'fav' && activeRegion === 'all') {
      emptyState.textContent = EMPTY_FAV_TEXT;
    } else if (activeFilter === 'fav') {
      emptyState.textContent = 'Brak ulubionych kamer w tym miejscu. Wybierz „Całe Beskidy” lub dodaj kamerę gwiazdką.';
    } else {
      emptyState.textContent = 'Brak kamer z tej kategorii w wybranym miejscu. Wybierz inne miejsce lub „Wszystkie”.';
    }
    emptyState.style.display = showEmpty ? 'block' : 'none';
  }
  // Ukryj nagłówek i siatkę sekcji, w której nie został żaden widoczny kafel
  document.querySelectorAll('.grid').forEach(grid => {
    const hasVisible = [...grid.querySelectorAll('.cam-item')].some(el => el.style.display !== 'none');
    grid.style.display = hasVisible ? '' : 'none';
    const title = grid.previousElementSibling;
    if (title?.classList.contains('section-title')) title.style.display = hasVisible ? '' : 'none';
  });
}
q.addEventListener('input', applyFilters);

window.addEventListener('popstate', () => {
  const idx = indexFromHash();
  if (idx === -1) hideModal();
  else if (!isModalOpen()) openModal(idx, { fromHistory: true });
  else if (idx !== currentModalIndex) updateModalContent(idx);
});

// Ostatnio wybrana kategoria i miejsce wracają przy następnym wejściu
const FILTERS_KEY = 'abc:filters:v1';
const setActiveChip = (group, ch) => group.forEach(x => {
  x.classList.toggle('active', x === ch);
  x.setAttribute('aria-pressed', x === ch ? 'true' : 'false');
});
const saveFilters = () => {
  try { localStorage.setItem(FILTERS_KEY, JSON.stringify({ filter: activeFilter, region: activeRegion })); } catch (_) {}
};
chips.forEach(ch => {
  ch.addEventListener('click', () => {
    setActiveChip(chips, ch);
    activeFilter = ch.dataset.filter;
    saveFilters();
    applyFilters();
  });
});
regionChips.forEach(ch => {
  ch.addEventListener('click', () => {
    setActiveChip(regionChips, ch);
    activeRegion = ch.dataset.region;
    // Na telefonie wiersz przewija się w bok – dosuń wybrane miejsce, żeby było widać je w całości
    ch.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    saveFilters();
    applyFilters();
  });
});
try {
  const saved = JSON.parse(localStorage.getItem(FILTERS_KEY) || '{}');
  // „Ulubione” bez żadnej ulubionej kamery pokazałyby pustą stronę – wtedy zostaje „Wszystkie”
  const chip = saved.filter === 'fav' && !favorites.size ? null : chips.find(ch => ch.dataset.filter === saved.filter);
  const regionChip = regionChips.find(ch => ch.dataset.region === saved.region);
  if (chip) { setActiveChip(chips, chip); activeFilter = saved.filter; }
  if (regionChip) { setActiveChip(regionChips, regionChip); activeRegion = saved.region; }
} catch (_) {}
q.addEventListener('focus', () => {
  document.querySelector('.searchbar').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
syncFavButtons();
applyFilters();

// Panel prognozy (Open-Meteo, bez klucza). Wynik trzymamy w localStorage na godzinę,
// a gdy sieci brak – pokazujemy ostatnie dane, o ile dotyczą dzisiejszego lub późniejszych dni.
(() => {
  const wx = document.getElementById('wx');
  if (!wx || !window.fetch) return;
  const WX_KEY = 'abc:wx:v1';
  const WX_TTL = 60 * 60 * 1000;
  const WX_URL = 'https://api.open-meteo.com/v1/forecast?latitude=49.82&longitude=19.04'
    + '&daily=sunrise,sunset,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max'
    + '&timezone=Europe%2FWarsaw&forecast_days=4';
  const pad = n => String(n).padStart(2, '0');
  const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const readCache = () => { try { return JSON.parse(localStorage.getItem(WX_KEY) || 'null'); } catch (_) { return null; } };
  const writeCache = data => { try { localStorage.setItem(WX_KEY, JSON.stringify({ t: Date.now(), data })); } catch (_) {} };
  const num = v => (typeof v === 'number' && isFinite(v) ? v : null);
  const fmtTemp = v => (num(v) == null ? '–' : `${Math.round(v)}°`);
  const fmtMm = v => (num(v) == null ? '–' : `${(Math.round(v * 10) / 10).toLocaleString('pl-PL')} mm`);
  const fmtTime = iso => (typeof iso === 'string' && iso.length >= 16 ? iso.slice(11, 16) : '–');
  const dayLabel = (iso, n) => {
    if (n === 0) return 'Dziś';
    if (n === 1) return 'Jutro';
    const wd = new Date(iso + 'T12:00:00').toLocaleDateString('pl-PL', { weekday: 'short' }).replace('.', '');
    return wd.charAt(0).toUpperCase() + wd.slice(1);
  };

  function render(data) {
    const d = data && data.daily;
    if (!d || !Array.isArray(d.time) || !d.time.length) return false;
    const start = d.time.findIndex(t => t >= todayStr());
    if (start === -1) return false;
    const idx = [start, start + 1, start + 2].filter(i => i < d.time.length);
    const col = (arr, i) => (Array.isArray(arr) ? arr[i] : null);
    const head = '<tr><td class="wx-col-label"></td>'
      + idx.map((i, n) => `<th scope="col">${dayLabel(d.time[i], n)}</th>`).join('') + '</tr>';
    const row = (label, cell) => `<tr><th scope="row">${label}</th>${idx.map(i => `<td>${cell(i)}</td>`).join('')}</tr>`;
    wx.querySelector('thead').innerHTML = head;
    wx.querySelector('tbody').innerHTML = [
      row('Temp.', i => `<span class="wx-max">${fmtTemp(col(d.temperature_2m_max, i))}</span> <span class="wx-min">/ ${fmtTemp(col(d.temperature_2m_min, i))}</span>`),
      row('Opady', i => {
        const p = num(col(d.precipitation_probability_max, i));
        return fmtMm(col(d.precipitation_sum, i)) + (p != null ? ` <span class="wx-prob">${Math.round(p)}%</span>` : '');
      }),
      row('Wschód', i => fmtTime(col(d.sunrise, i))),
      row('Zachód', i => fmtTime(col(d.sunset, i)))
    ].join('');
    wx.hidden = false;
    return true;
  }

  let loading = false;
  async function loadWeather() {
    if (loading) return;
    const cached = readCache();
    const shown = !!(cached && render(cached.data));
    if (shown && Date.now() - cached.t < WX_TTL) return;
    loading = true;
    try {
      const res = await fetch(WX_URL, { cache: 'no-store' });
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      if (render(data)) writeCache(data);
    } catch (_) {
      if (!shown) wx.hidden = true;
    } finally {
      loading = false;
    }
  }

  loadWeather();
  // PWA otwarta długo w tle: po powrocie odśwież, jeśli dane są starsze niż godzina
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') loadWeather();
  });
})();

// Znacznik inwersji (Open-Meteo, bez klucza). Dla każdego regionu pobieramy profil pionowy
// z poziomów ciśnienia (temperatura, wilgotność, wysokość geopotencjalna) i porównujemy
// temperaturę na wysokości kamery z temperaturą w dolinie. Samo temperature_2m na wysokości
// kamery się nie nadaje: Open-Meteo przelicza je ze stałym gradientem, więc inwersji nie pokaże.
const INV_LEVELS = [1000, 975, 950, 925, 900, 850, 800, 700];
// Punkt odniesienia w dolinie dla regionu: współrzędne i wysokość (m n.p.m.).
const INV_VALLEYS = {
  bielsko: { lat: 49.82, lon: 19.04, alt: 330 },
  szczyrk: { lat: 49.72, lon: 19.03, alt: 500 },
  wisla: { lat: 49.65, lon: 18.86, alt: 430 },
  maly: { lat: 49.78, lon: 19.20, alt: 350 },
  zywiecki: { lat: 49.62, lon: 19.42, alt: 450 }
};
const INV_MIN_DT = 1; // od tylu stopni „cieplej w górach” uznajemy za inwersję
const INV_MOIST_RH = 93; // wilgotność, od której warstwę traktujemy jak chmurę/mgłę

// Profil: punkty { z, t, rh } posortowane rosnąco po wysokości. Zwraca wartość pola w wysokości z.
function invInterp(profile, z, key) {
  if (!profile.length || z < profile[0].z || z > profile[profile.length - 1].z) return null;
  for (let i = 1; i < profile.length; i++) {
    const a = profile[i - 1];
    const b = profile[i];
    if (z <= b.z) return b.z === a.z ? a[key] : a[key] + ((b[key] - a[key]) * (z - a.z)) / (b.z - a.z);
  }
  return null;
}

// Wynik: null (brak znacznika) albo { kind: 'cloud' | 'above' | 'warm', dT, tValley, tCam, top }.
function invClassify(profile, valleyAlt, camAlt) {
  const tValley = invInterp(profile, valleyAlt, 't');
  const tCam = invInterp(profile, camAlt, 't');
  const rhCam = invInterp(profile, camAlt, 'rh');
  if (tValley == null || tCam == null || rhCam == null) return null;
  const dT = tCam - tValley;
  const base = { dT, tValley, tCam, top: null };
  if (rhCam >= INV_MOIST_RH) return { ...base, kind: 'cloud' };
  if (dT < INV_MIN_DT) return null;
  // Wilgotna warstwa od dna doliny w górę = morze chmur / mgła w dolinie; jej górna granica to „top”.
  const low = profile.filter(p => p.z >= valleyAlt - 1 && p.z <= camAlt);
  if (low.length && low[0].rh >= INV_MOIST_RH) {
    let top = low[0].z;
    for (const p of low) {
      if (p.rh < INV_MOIST_RH) break;
      top = p.z;
    }
    if (top < camAlt) return { ...base, kind: 'above', top };
  }
  return { ...base, kind: 'warm' };
}

// Z odpowiedzi Open-Meteo dla jednego punktu buduje profil dla godziny o indeksie h.
// Dno profilu to temperatura 2 m przeliczona przez Open-Meteo na wysokość doliny (parametr elevation).
function invProfile(loc, h, valleyAlt) {
  const H = loc && loc.hourly;
  if (!H) return [];
  const ok = v => typeof v === 'number' && isFinite(v);
  const pts = [];
  const t2 = H.temperature_2m?.[h];
  const rh2 = H.relative_humidity_2m?.[h];
  if (ok(t2) && ok(rh2)) pts.push({ z: valleyAlt, t: t2, rh: rh2 });
  for (const l of INV_LEVELS) {
    const z = H[`geopotential_height_${l}hPa`]?.[h];
    const t = H[`temperature_${l}hPa`]?.[h];
    const rh = H[`relative_humidity_${l}hPa`]?.[h];
    // Poziomy pod terenem doliny model ekstrapoluje – pomijamy je
    if (ok(z) && ok(t) && ok(rh) && z > valleyAlt + 30) pts.push({ z, t, rh });
  }
  return pts.sort((a, b) => a.z - b.z);
}

(() => {
  if (!window.fetch) return;
  const regions = Object.keys(INV_VALLEYS).filter(r => CAMERAS.some(c => c.region === r && c.alt));
  if (!regions.length) return;
  const INV_KEY = 'abc:inv:v1';
  const INV_TTL = 60 * 60 * 1000;
  const vars = ['temperature_2m', 'relative_humidity_2m'];
  for (const l of INV_LEVELS) vars.push(`temperature_${l}hPa`, `relative_humidity_${l}hPa`, `geopotential_height_${l}hPa`);
  const v = regions.map(r => INV_VALLEYS[r]);
  const URL_INV = 'https://api.open-meteo.com/v1/forecast'
    + `?latitude=${v.map(x => x.lat).join(',')}&longitude=${v.map(x => x.lon).join(',')}`
    + `&elevation=${v.map(x => x.alt).join(',')}`
    + `&hourly=${vars.join(',')}&past_hours=1&forecast_hours=3&timezone=Europe%2FWarsaw`;
  const fmt = n => `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(Math.round(n))}°`;
  const deg = n => `${Math.round(n)}°`.replace('-', '−');
  const LABEL = {
    above: r => `Nad chmurami · +${Math.round(r.dT)}°`,
    cloud: () => 'W chmurze',
    warm: r => `Cieplej w górach ${fmt(r.dT)}`
  };
  const detail = (r, valleyAlt, camAlt) => {
    const s = `Dolina (${valleyAlt} m) ${deg(r.tValley)} · kamera (${camAlt} m) ${deg(r.tCam)}`;
    if (r.kind === 'above') return `Inwersja: ${s}. Chmury lub mgła do ok. ${Math.round(r.top / 50) * 50} m n.p.m.`;
    if (r.kind === 'cloud') return `Kamera prawdopodobnie w chmurze lub mgle. ${s}`;
    return `Inwersja: ${s}`;
  };
  const readCache = () => { try { return JSON.parse(localStorage.getItem(INV_KEY) || 'null'); } catch (_) { return null; } };
  const writeCache = data => { try { localStorage.setItem(INV_KEY, JSON.stringify({ t: Date.now(), data })); } catch (_) {} };

  // Indeks bieżącej godziny w czasie lokalnym (Open-Meteo zwraca „YYYY-MM-DDTHH:00”)
  const hourIndex = times => {
    const d = new Date();
    const p = n => String(n).padStart(2, '0');
    const key = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:00`;
    return Array.isArray(times) ? times.indexOf(key) : -1;
  };

  function render(data) {
    const locs = Array.isArray(data) ? data : [data];
    if (locs.length !== regions.length) return false;
    let any = false;
    CAMERAS.forEach((cam, i) => {
      const badge = items[i]?.querySelector('.inv-badge');
      if (!badge) return;
      const ri = regions.indexOf(cam.region);
      let res = null;
      if (cam.alt && ri !== -1) {
        const loc = locs[ri];
        const h = hourIndex(loc?.hourly?.time);
        const valleyAlt = INV_VALLEYS[cam.region].alt;
        if (h !== -1) {
          res = invClassify(invProfile(loc, h, valleyAlt), valleyAlt, cam.alt);
          if (res) {
            badge.textContent = LABEL[res.kind](res);
            badge.title = detail(res, valleyAlt, cam.alt);
            badge.dataset.kind = res.kind;
          }
        }
        any = any || h !== -1;
      }
      badge.hidden = !res;
    });
    return any;
  }

  let loading = false;
  async function load() {
    if (loading) return;
    const cached = readCache();
    const shown = !!(cached && render(cached.data));
    if (shown && Date.now() - cached.t < INV_TTL) return;
    loading = true;
    try {
      const res = await fetch(URL_INV, { cache: 'no-store' });
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      if (render(data)) writeCache(data);
    } catch (_) {
      // Bez danych nie pokazujemy nic – znacznik to dodatek, a nie stan strony
    } finally {
      loading = false;
    }
  }

  load();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') load();
  });
})();

// Share functionality
const shareData = {
  title: 'Awesome Beskid Camera',
  text: 'Kamery na żywo z Beskidu Śląskiego i Żywieckiego. Bike i Snow w jednym miejscu.',
  url: location.origin + location.pathname
};

const toast = document.getElementById('toast');
const showToast = (message) => {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
};

const shareApp = async () => {
  if (navigator.share) {
    try {
      await navigator.share(shareData);
      showToast('Udostępniono!');
      return;
    } catch (err) {
      // Anulowanie przez użytkownika to nie błąd; przy innym błędzie kopiujemy link
      if (err.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(location.href);
    showToast('Link skopiowany do schowka!');
  } catch (_) {
    showToast('Nie udało się skopiować linku');
  }
};

document.querySelector('.share-btn').addEventListener('click', shareApp);

// Wejście z linku do kamery: pod nim zostaje strona główna, więc Wstecz zamknie podgląd
{
  const idx = indexFromHash();
  if (idx !== -1) {
    const hash = location.hash;
    history.replaceState(null, '', location.pathname + location.search);
    modalBaseKey = window.navigation?.currentEntry?.key || null;
    history.pushState({ cam: true }, '', hash);
    openModal(idx, { fromHistory: true });
  }
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const register = () => navigator.serviceWorker.register('./service-worker.js');
    if ('requestIdleCallback' in window) requestIdleCallback(register, { timeout: 2000 });
    else setTimeout(register, 0);
  });
}
