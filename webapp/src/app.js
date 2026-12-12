(() => {
  const DEFAULT_LED_COUNT = 355;
  const DEFAULT_CENTER_OFFSET = 6;

  const KELVIN_PRESETS = [
    { name: 'Свеча', full: 'Свеча', k: 2200, rgb: [255, 147, 44] },
    { name: 'Тёплый', full: 'Тёплый белый', k: 2700, rgb: [255, 169, 87] },
    { name: 'Нейтр.', full: 'Нейтральный белый', k: 4000, rgb: [255, 209, 163] },
    { name: 'Дневной', full: 'Дневной свет', k: 5500, rgb: [255, 236, 224] },
    { name: 'Холод.', full: 'Холодный свет', k: 6500, rgb: [255, 249, 253] }
  ];

  const QUICK_SWATCHES = [
    { name: 'Тёплый', rgb: [255, 196, 120] },
    { name: 'Белый', rgb: [255, 255, 255] },
    { name: 'Янтарь', rgb: [255, 110, 20] },
    { name: 'Красный', rgb: [255, 45, 45] },
    { name: 'Лайм', rgb: [130, 245, 70] },
    { name: 'Синий', rgb: [45, 130, 255] },
    { name: 'Бирюза', rgb: [0, 230, 205] },
    { name: 'Малина', rgb: [255, 55, 135] }
  ];

  const SVG_ICONS = {
    sun: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>',
    flame: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    film: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4v16M17 4v16M2 12h20"/></svg>',
    moon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    sunset: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 10V2m-7.07 8.93l1.41 1.41M2 18h20M19.07 10.93l-1.41 1.41M8 18a4 4 0 0 1 8 0"/></svg>',
    aurora: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 16c3-6 6-6 9 0s6 6 9 0"/><path d="M3 10c3-4 6-4 9 0s6 4 9 0"/></svg>',
    soft: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>',
    desk: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    trash: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m3 0V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/></svg>'
  };

  const BUILTIN_SCENES = [
    { id: 'bright', ico: 'sun', name: 'Яркий', grad: 'linear-gradient(135deg,#FFF4DE,#FFD79A)', state: { on: true, bri: 255, seg: [{ id: 0, fx: 0, col: [[255, 235, 205]] }] } },
    { id: 'soft', ico: 'soft', name: 'Мягкий свет', grad: 'linear-gradient(135deg,#FFD9A8,#F6AE68)', state: { on: true, bri: 115, seg: [{ id: 0, fx: 0, col: [[255, 190, 125]] }] } },
    { id: 'cozy', ico: 'flame', name: 'Уют', grad: 'linear-gradient(135deg,#FFAF60,#FF7832)', state: { on: true, bri: 165, seg: [{ id: 0, fx: 0, col: [[255, 145, 55]] }] } },
    { id: 'movie', ico: 'film', name: 'Кино', grad: 'linear-gradient(135deg,#3A86FF,#1D4ED8)', state: { on: true, bri: 65, seg: [{ id: 0, fx: 0, col: [[45, 115, 255]] }] } },
    { id: 'night', ico: 'moon', name: 'Ночник', grad: 'linear-gradient(135deg,#FF8A3D,#B44B1A)', state: { on: true, bri: 25, seg: [{ id: 0, fx: 0, col: [[255, 95, 25]] }] } },
    { id: 'sunset', ico: 'sunset', name: 'Закат', grad: 'linear-gradient(135deg,#FF7A2F,#FF3D68)', state: { on: true, bri: 215, seg: [{ id: 0, fx: 38, pal: 13, sx: 85, ix: 160 }] } },
    { id: 'aurora', ico: 'aurora', name: 'Северное сияние', grad: 'linear-gradient(135deg,#34D399,#38BDF8)', state: { on: true, bri: 255, seg: [{ id: 0, fx: 38, pal: 50, sx: 90, ix: 180 }] } },
    { id: 'desk1', ico: 'desk', name: 'Стол 1', range: [55, 161], grad: 'linear-gradient(135deg,#FFF0D6,#F6C98E)', state: { on: true, bri: 255, seg: [{ id: 0, fx: 0, col: [[255, 224, 185]] }] } },
    { id: 'desk2', ico: 'desk', name: 'Стол 2', range: [260, 355], grad: 'linear-gradient(135deg,#E2F1FF,#9CC8FF)', state: { on: true, bri: 255, seg: [{ id: 0, fx: 0, col: [[255, 224, 185]] }] } }
  ];

  const CURATED_FX = [
    { match: 'Aurora', label: 'Северное сияние' },
    { match: 'Fire 2012', label: 'Камин' },
    { match: 'Pacifica', label: 'Океан' },
    { match: 'Breathe', label: 'Дыхание' },
    { match: 'Colorwaves', label: 'Цветные волны' },
    { match: 'Twinkle', label: 'Мерцание звёзд' },
    { match: 'Rainbow', label: 'Радуга' },
    { match: 'Meteor', label: 'Метеор' }
  ];

  const PAINT_COLORS = [
    [255, 255, 255], [255, 175, 65], [255, 45, 45],
    [255, 60, 145], [45, 130, 255], [0, 230, 200], [50, 230, 90], [0, 0, 0]
  ];

  const $ = (id) => document.getElementById(id);

  function resolveHost() {
    const q = new URLSearchParams(location.search).get('host');
    if (q) {
      const normalized = normalizeHost(q);
      if (normalized) return normalized;
    }
    if (location.protocol.startsWith('http') && location.hostname && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
      return location.origin;
    }
    return normalizeHost(localStorage.getItem('flylight_host')) || 'http://192.168.1.223';
  }

  function normalizeHost(raw) {
    let h = String(raw || '').trim().replace(/\/+$/, '');
    if (!h) return '';
    if (!/^https?:\/\//i.test(h)) h = 'http://' + h;
    try {
      const u = new URL(h);
      if (u.protocol !== 'http:' && u.protocol !== 'https:') return '';
      return u.origin;
    } catch (_) {
      return '';
    }
  }

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const app = {
    host: resolveHost(),
    ws: null,
    wsTimer: null,
    state: null,
    info: { leds: { count: DEFAULT_LED_COUNT } },
    effects: [],
    palettes: [],
    palx: {},
    presets: {},
    paintBuffer: [],
    brushColor: PAINT_COLORS[0],
    brushSize: 1,
    activeScene: '',
    customLightName: '',
    editPresets: false,
    sendTimer: null,
    pendingPayload: null,
    liveRgb: null,
    liveFramesAt: 0,
    stripFlip: localStorage.getItem('flylight_strip_flip') !== '0',
    revealStart: performance.now(),
    rafId: 0,
    nlRem: -1
  };

  function ledCount() {
    return (app.info && app.info.leds && app.info.leds.count) || DEFAULT_LED_COUNT;
  }

  function haptic() {
    if (navigator.vibrate) navigator.vibrate(8);
  }

  function toast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  function setConnStatus(kind, text) {
    const dot = $('statusDot');
    dot.classList.remove('ok', 'err');
    if (kind === 'ok') dot.classList.add('ok');
    if (kind === 'err') dot.classList.add('err');
    $('statusText').textContent = text;
  }

  async function apiGet(path) {
    const res = await fetch(app.host + path, { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  }

  function applyOptimistic(payload) {
    if (!app.state) return;
    if (payload.on !== undefined) app.state.on = payload.on;
    if (payload.bri !== undefined) app.state.bri = payload.bri;
    if (payload.nl) app.state.nl = Object.assign({}, app.state.nl || {}, payload.nl);
    if (Array.isArray(payload.seg) && Array.isArray(app.state.seg)) {
      for (const patch of payload.seg) {
        const target = app.state.seg.find((s) => s.id === patch.id);
        if (target) Object.assign(target, patch);
      }
      app.state.seg = app.state.seg.filter((s) => s.stop === undefined || s.stop > 0);
    }
    renderState();
  }

  async function apiState(payload, immediate = false) {
    applyOptimistic(payload);
    if (immediate) {
      clearTimeout(app.sendTimer);
      app.pendingPayload = null;
      return postState(payload);
    }
    app.pendingPayload = Object.assign(app.pendingPayload || {}, payload);
    if (app.sendTimer) return;
    app.sendTimer = setTimeout(async () => {
      app.sendTimer = null;
      const body = app.pendingPayload;
      app.pendingPayload = null;
      if (body) await postState(body);
    }, 65);
  }

  async function postState(payload) {
    try {
      const res = await fetch(app.host + '/json/state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
    } catch (_) {
      setConnStatus('err', 'Нет связи с лентой');
      toast('Нет связи с лентой. Проверьте, что телефон в домашнем Wi-Fi');
    }
  }

  function sendWsLive(on) {
    if (app.ws && app.ws.readyState === 1) {
      try {
        app.ws.send(JSON.stringify({ lv: !!on }));
      } catch (_) {}
    }
  }

  function connectWS() {
    clearTimeout(app.wsTimer);
    if (app.ws) {
      const old = app.ws;
      old.onopen = null;
      old.onmessage = null;
      old.onclose = null;
      old.onerror = null;
      try { old.close(); } catch (_) {}
    }
    const wsUrl = app.host.replace(/^http/, 'ws') + '/ws';
    const ws = new WebSocket(wsUrl);
    ws.binaryType = 'arraybuffer';
    app.ws = ws;

    ws.onopen = () => {
      if (app.ws !== ws) return;
      setConnStatus('ok', 'Подключено');
      if (!document.hidden) sendWsLive(true);
    };

    ws.onmessage = (ev) => {
      if (app.ws !== ws) return;
      if (ev.data instanceof ArrayBuffer) {
        const bytes = new Uint8Array(ev.data);
        if (bytes.length > 4 && bytes[0] === 0x4C) {
          const offset = bytes[1] === 2 ? 4 : 2;
          if (bytes.length > offset) {
            app.liveRgb = bytes.subarray(offset);
            app.liveFramesAt = Date.now();
          }
        }
        return;
      }
      try {
        const data = JSON.parse(ev.data);
        if (data.state) app.state = data.state;
        if (data.info) app.info = data.info;
        if (!data.state && data.on !== undefined) app.state = data;
        syncTimerFromState();
        renderState();
      } catch (_) {}
    };

    ws.onclose = () => {
      if (app.ws !== ws) return;
      setConnStatus('err', 'Переподключение...');
      clearTimeout(app.wsTimer);
      app.wsTimer = setTimeout(connectWS, 2500);
    };

    ws.onerror = () => {
      if (app.ws !== ws) return;
      ws.close();
    };
  }

  async function bootstrap() {
    setConnStatus('warn', 'Подключение...');
    try {
      const [si, eff, pal] = await Promise.all([
        apiGet('/json/si'),
        apiGet('/json/eff'),
        apiGet('/json/pal')
      ]);
      app.state = si.state;
      app.info = si.info;
      app.effects = eff;
      app.palettes = pal;
      syncTimerFromState();
      initPaintBuffer();
      renderCatalogs();
      renderState();
      setConnStatus('ok', 'Подключено');
      loadPresets();
      loadPalx();
      connectWS();
      startStripLoop();
    } catch (_) {
      setConnStatus('err', 'Контроллер недоступен');
      toast('Нет связи с лентой. Проверьте, что телефон в домашнем Wi-Fi');
    }
  }

  async function loadPresets() {
    try {
      const raw = await apiGet('/presets.json');
      app.presets = raw || {};
      renderPresets();
    } catch (_) {}
  }

  async function loadPalx() {
    try {
      const first = await apiGet('/json/palx?page=0');
      if (first && first.p) Object.assign(app.palx, first.p);
      const maxPage = Math.min(16, Number(first && first.m) || 0);
      for (let page = 1; page <= maxPage; page++) {
        try {
          const next = await apiGet('/json/palx?page=' + page);
          if (next && next.p) Object.assign(app.palx, next.p);
        } catch (_) {
          break;
        }
      }
      renderPalettesStrip();
    } catch (_) {}
  }

  function rgbHex(rgb) {
    return '#' + rgb.slice(0, 3).map((v) => Math.max(0, Math.min(255, v | 0)).toString(16).padStart(2, '0')).join('').toUpperCase();
  }

  function hexToRgb(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex);
    if (!m) return [255, 255, 255];
    const n = parseInt(m[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function kelvinToRgb(kelvin) {
    const temp = Math.max(1000, Math.min(40000, kelvin)) / 100;
    let r, g, b;
    if (temp <= 66) {
      r = 255;
      g = 99.4708025861 * Math.log(temp) - 161.1195681661;
      b = temp <= 19 ? 0 : 138.5177312231 * Math.log(temp - 10) - 305.0447927307;
    } else {
      r = 329.698727446 * Math.pow(temp - 60, -0.1332047592);
      g = 288.1221695283 * Math.pow(temp - 60, -0.0755148492);
      b = 255;
    }
    return [
      Math.max(0, Math.min(255, Math.round(r))),
      Math.max(0, Math.min(255, Math.round(g))),
      Math.max(0, Math.min(255, Math.round(b)))
    ];
  }

  function rgbToHsv(r, g, b) {
    const rn = r / 255, gn = g / 255, bn = b / 255;
    const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
    const d = max - min;
    let h = 0;
    if (d !== 0) {
      if (max === rn) h = ((gn - bn) / d) % 6;
      else if (max === gn) h = (bn - rn) / d + 2;
      else h = (rn - gn) / d + 4;
      h = Math.round(h * 60);
      if (h < 0) h += 360;
    }
    const s = max === 0 ? 0 : d / max;
    return [h, s, max];
  }

  function hsvToRgb(h, s, v) {
    const f = (n, k = (n + h / 60) % 6) => v - v * s * Math.max(Math.min(k, 4 - k, 1), 0);
    return [Math.round(f(5) * 255), Math.round(f(3) * 255), Math.round(f(1) * 255)];
  }

  function luminance(rgb) {
    return (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255;
  }

  function resolveLiveAccent(st, main) {
    const root = document.documentElement.style;
    if (!st || !st.on) {
      document.body.classList.add('is-off');
      root.setProperty('--live', '#5A6270');
      root.setProperty('--live-soft', 'rgba(90, 98, 112, 0.14)');
      root.setProperty('--live-ink', '#EEF1F5');
      return;
    }
    document.body.classList.remove('is-off');
    let rgb = (main && main.col && main.col[0]) || [255, 201, 138];
    if (main && main.fx && app.palx[String(main.pal)]) {
      const stops = paletteStops(app.palx[String(main.pal)], main.col);
      if (stops.length) {
        const brightStop = stops.find((s) => luminance(s.rgb) >= 0.12) || stops[0];
        rgb = brightStop.rgb;
      }
    }
    if (luminance(rgb) < 0.08) rgb = [255, 201, 138];
    root.setProperty('--live', rgbHex(rgb));
    root.setProperty('--live-soft', `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.18)`);
    root.setProperty('--live-ink', luminance(rgb) > 0.42 ? '#101318' : '#EEF1F5');
  }

  function paletteStops(entry, segCols) {
    const cols = Array.isArray(segCols) && segCols.length ? segCols : [[255, 201, 138], [56, 189, 248], [255, 255, 255]];
    if (!Array.isArray(entry) || !entry.length) {
      return [{ pos: 0, rgb: cols[0] }, { pos: 100, rgb: cols[1] || cols[0] }];
    }
    if (Array.isArray(entry[0])) {
      return entry.map((s) => ({
        pos: Math.round((s[0] / 255) * 100),
        rgb: [s[1], s[2], s[3]]
      }));
    }
    const rainbow = [[255, 55, 55], [255, 200, 45], [55, 225, 115], [45, 165, 255], [255, 70, 175]];
    return entry.map((tok, i) => {
      const pos = entry.length === 1 ? 0 : Math.round((i / (entry.length - 1)) * 100);
      if (tok === 'r') return { pos, rgb: rainbow[i % rainbow.length] };
      if (tok === 'c2') return { pos, rgb: cols[1] || cols[0] };
      if (tok === 'c3') return { pos, rgb: cols[2] || cols[0] };
      return { pos, rgb: cols[0] };
    });
  }

  function paletteGradientCss(palIdx, segCols) {
    const stops = paletteStops(app.palx[String(palIdx)], segCols);
    if (stops.length === 1) return rgbHex(stops[0].rgb);
    return `linear-gradient(90deg, ${stops.map((s) => `${rgbHex(s.rgb)} ${s.pos}%`).join(', ')})`;
  }

  function fxLabel(fxName) {
    const found = CURATED_FX.find((f) => f.match === fxName);
    return found ? found.label : fxName;
  }

  function computeHeroTitle(st, main) {
    if (!st.on) return 'Выключено';
    if (app.activeScene) {
      const sc = BUILTIN_SCENES.find((s) => s.id === app.activeScene);
      if (sc) return sc.name;
    }
    if (main && main.fx > 0) {
      const rawName = app.effects[main.fx] || 'Эффект';
      return fxLabel(rawName);
    }
    if (app.customLightName) return app.customLightName;
    const col = (main && main.col && main.col[0]) || [255, 255, 255];
    if (col[0] > 240 && col[1] > 240 && col[2] > 240) return 'Чистый белый';
    return 'Сплошной цвет';
  }

  function syncTimerFromState() {
    const nl = app.state && app.state.nl;
    if (nl && nl.on && nl.rem >= 0) {
      app.nlRem = nl.rem;
    } else {
      app.nlRem = -1;
    }
  }

  function formatTimer(sec) {
    if (sec <= 0) return 'меньше минуты';
    const m = Math.ceil(sec / 60);
    return `${m} мин`;
  }

  function formatUptime(sec) {
    const s = Number(sec) || 0;
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    if (d > 0) return `${d} д ${h} ч`;
    if (h > 0) return `${h} ч ${m} мин`;
    return `${m} мин`;
  }

  function updateStripScaleLabels() {
    const n = ledCount();
    const left = app.stripFlip ? String(n - 1) : '0';
    const right = app.stripFlip ? '0' : String(n - 1);
    $('stripMinNum').textContent = left;
    $('stripMaxNum').textContent = right;
    $('paintMinLabel').textContent = left;
    $('paintMaxLabel').textContent = right;
  }

  function renderState() {
    if (!app.state) return;
    const st = app.state;
    const n = ledCount();
    updateStripScaleLabels();
    $('paintMidLabel').textContent = String(Math.floor(n / 2));
    $('finderSlider').max = String(n - 1);

    const segs = st.seg || [];
    const main = segs.find((s) => s.id === (st.mainseg || 0)) || segs[0];
    resolveLiveAccent(st, main);

    const bri = st.bri || 0;
    const briPct = Math.round((bri / 255) * 100);
    $('heroTitle').textContent = computeHeroTitle(st, main);

    const live = app.info && app.info.live;
    if (live) {
      $('liveModeHint').textContent = 'Цветомузыка с ПК';
      $('musicDot').classList.add('live');
      $('musicStatusText').textContent = 'Сейчас лента играет музыку с компьютера';
    } else {
      $('liveModeHint').textContent = n + ' диодов';
      $('musicDot').classList.remove('live');
      $('musicStatusText').textContent = 'Запустите FlyLight Цветомузыка на компьютере с Windows, чтобы лента реагировала на звук.';
    }

    const subParts = [];
    if (!st.on) {
      subParts.push('Свет выключен');
    } else {
      subParts.push(`${briPct}% яркости`);
      if (live) subParts.push('цветомузыка');
      else if (segs.length > 1) subParts.push(`${segs.length} зоны`);
    }
    if (st.nl && st.nl.on && app.nlRem >= 0) {
      subParts.push(`таймер ${formatTimer(app.nlRem)}`);
    }
    $('heroSub').textContent = subParts.join(', ');

    const pBtn = $('powerBtn');
    pBtn.classList.toggle('on', !!st.on);
    pBtn.setAttribute('aria-pressed', st.on ? 'true' : 'false');

    if (document.activeElement !== $('briSlider')) {
      $('briSlider').value = String(bri);
      $('briValue').textContent = briPct + '%';
    }
    document.querySelectorAll('#briQuick .chip-btn').forEach((b) => {
      b.classList.toggle('active', !!st.on && Math.abs(bri - Number(b.dataset.bri)) <= 6);
    });

    if (main) {
      const col = (main.col && main.col[0]) || [255, 255, 255];
      const hex = rgbHex(col);
      $('activeColorDot').style.background = hex;
      $('activeColorText').textContent = hex;
      updateWheelMarker(col);

      if (document.activeElement !== $('sxSlider')) {
        $('sxSlider').value = String(main.sx ?? 128);
        $('sxValue').textContent = Math.round(((main.sx ?? 128) / 255) * 100) + '%';
      }
      if (document.activeElement !== $('ixSlider')) {
        $('ixSlider').value = String(main.ix ?? 128);
        $('ixValue').textContent = Math.round(((main.ix ?? 128) / 255) * 100) + '%';
      }
      if (document.activeElement !== $('ofSlider')) {
        const ofVal = main.of ?? 0;
        $('ofSlider').value = String(ofVal);
        $('ofValue').textContent = ofVal > 0 ? `+${ofVal}` : String(ofVal);
      }

      highlightFx(main.fx ?? 0);
      highlightPalette(main.pal ?? 0);
      const revBtn = $('revSwitch');
      if (revBtn) {
        revBtn.classList.toggle('on', !!main.rev);
        revBtn.setAttribute('aria-checked', main.rev ? 'true' : 'false');
      }
    }

    renderTimerState();
    renderInfoList();
    renderZoneBar();
    renderZones();
  }

  function renderTimerState() {
    const nl = app.state && app.state.nl;
    const active = !!(nl && nl.on && app.nlRem >= 0);
    $('cancelTimerBtn').classList.toggle('hidden', !active);
    if (!active) {
      $('timerReadout').textContent = 'Выключен';
      document.querySelectorAll('[data-timer]').forEach((b) => b.classList.remove('active'));
      return;
    }
    const mm = String(Math.floor(app.nlRem / 60)).padStart(2, '0');
    const ss = String(app.nlRem % 60).padStart(2, '0');
    $('timerReadout').textContent = `${mm}:${ss}`;
    document.querySelectorAll('[data-timer]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.timer) === Number(nl.dur));
    });
  }

  function renderInfoList() {
    const info = app.info || {};
    const leds = info.leds || {};
    const wifi = info.wifi || {};
    const pwrAmps = ((Number(leds.pwr) || 0) / 1000).toFixed(1).replace('.', ',');
    const maxAmps = ((Number(leds.maxpwr) || 0) / 1000).toFixed(1).replace('.', ',');
    const rows = [
      ['Прошивка', `WLED ${info.ver || '—'}`],
      ['Сигнал Wi-Fi', wifi.signal !== undefined ? `${wifi.signal}%` : '—'],
      ['Время работы', info.uptime !== undefined ? formatUptime(info.uptime) : '—'],
      ['Количество диодов', `${ledCount()} шт.`],
      ['Ток и лимит', `≈ ${pwrAmps} А / ${maxAmps} А`]
    ];
    const list = $('infoList');
    list.innerHTML = '';
    for (const [k, v] of rows) {
      const row = document.createElement('div');
      row.className = 'info-row';
      row.innerHTML = `<span class="info-k">${escapeHtml(k)}</span><span class="info-v">${escapeHtml(v)}</span>`;
      list.appendChild(row);
    }
  }

  function startStripLoop() {
    if (app.rafId) return;
    const tick = (now) => {
      app.rafId = 0;
      if (document.hidden) return;
      drawHeroStrip(now);
      app.rafId = requestAnimationFrame(tick);
    };
    app.rafId = requestAnimationFrame(tick);
  }

  function drawHeroStrip(now) {
    const canvas = $('stripPreview');
    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.round(rect.width);
    const h = 28;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const reveal = reducedMotion ? 1 : Math.min(1, (now - app.revealStart) / 700);
    const halfReveal = (w / 2) * (1 - Math.pow(1 - reveal, 3));
    const cx = w / 2;

    const y = Math.round(h / 2);
    // Base ceiling channel
    ctx.strokeStyle = '#1E242E';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(2, y);
    ctx.lineTo(w - 2, y);
    ctx.stroke();

    if (!app.state || !app.state.on) return;

    ctx.save();
    ctx.beginPath();
    ctx.rect(cx - halfReveal, 0, halfReveal * 2, h);
    ctx.clip();

    const useLive = app.liveRgb && (Date.now() - app.liveFramesAt < 3000) && app.liveRgb.length >= 3;
    const briAlpha = Math.max(0.25, (app.state.bri || 0) / 255);

    if (useLive) {
      const totalLeds = Math.floor(app.liveRgb.length / 3);
      const samples = Math.min(w, totalLeds);
      const stepW = w / samples;
      for (let i = 0; i < samples; i++) {
        const rawPos = Math.floor((i / samples) * totalLeds);
        const ledPos = app.stripFlip ? (totalLeds - 1 - rawPos) : rawPos;
        const idx = ledPos * 3;
        const r = app.liveRgb[idx];
        const g = app.liveRgb[idx + 1];
        const b = app.liveRgb[idx + 2];
        const x0 = i * stepW;
        ctx.fillStyle = `rgba(${r},${g},${b},${0.28 * briAlpha})`;
        ctx.fillRect(x0, y - 5, stepW + 1, 10);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillRect(x0, y - 1.5, stepW + 0.8, 3);
      }
      ctx.restore();
      return;
    }

    // Fallback: draw segments from state & palette gradients
    const n = ledCount();
    const segs = app.state.seg || [];
    const shift = reducedMotion ? 0 : (now * 0.00018) % 1;
    for (const s of segs) {
      if (!s.on) continue;
      const x0 = ((s.start || 0) / n) * w;
      const x1 = ((s.stop || n) / n) * w;
      const dx0 = app.stripFlip ? (w - x1) : x0;
      const dx1 = app.stripFlip ? (w - x0) : x1;
      const sw = Math.max(2, dx1 - dx0);
      let style;
      if (s.fx && app.palx[String(s.pal)]) {
        const stops = paletteStops(app.palx[String(s.pal)], s.col);
        const grad = app.stripFlip
          ? ctx.createLinearGradient(dx1, 0, dx0, 0)
          : ctx.createLinearGradient(dx0, 0, dx1, 0);
        for (const stp of stops) {
          const offset = (stp.pos / 100 + shift) % 1;
          grad.addColorStop(offset, `rgb(${stp.rgb[0]},${stp.rgb[1]},${stp.rgb[2]})`);
        }
        style = grad;
      } else {
        const c = (s.col && s.col[0]) || [255, 255, 255];
        style = `rgb(${c[0]},${c[1]},${c[2]})`;
      }
      ctx.globalAlpha = 0.28 * briAlpha;
      ctx.fillStyle = style;
      ctx.fillRect(dx0, y - 5, sw, 10);
      ctx.globalAlpha = Math.max(0.35, briAlpha);
      ctx.fillStyle = style;
      ctx.fillRect(dx0, y - 1.5, sw, 3);
    }
    ctx.restore();
  }

  function renderKelvinChips() {
    const wrap = $('kelvinChips');
    wrap.innerHTML = '';
    for (const kp of KELVIN_PRESETS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'kelvin-chip';
      btn.dataset.k = String(kp.k);
      btn.innerHTML = `<span class="kelvin-dot" style="background:rgb(${kp.rgb.join(',')})"></span><span>${kp.name}</span>`;
      btn.onclick = () => {
        haptic();
        $('kelvinSlider').value = String(kp.k);
        $('kelvinValue').textContent = kp.k + ' K';
        app.customLightName = kp.full;
        highlightKelvin(kp.k);
        applyColor(kp.rgb, app.customLightName);
      };
      wrap.appendChild(btn);
    }
  }

  function highlightKelvin(k) {
    document.querySelectorAll('.kelvin-chip').forEach((b) => {
      b.classList.toggle('active', Math.abs(Number(b.dataset.k) - k) <= 200);
    });
  }

  function renderSwatches() {
    const wrap = $('swatches');
    wrap.innerHTML = '';
    for (const sw of QUICK_SWATCHES) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch';
      b.title = sw.name;
      b.setAttribute('aria-label', sw.name);
      b.style.background = `rgb(${sw.rgb.join(',')})`;
      b.onclick = () => {
        haptic();
        applyColor(sw.rgb, sw.name);
      };
      wrap.appendChild(b);
    }
  }

  function applyColor(rgb, lightName = '') {
    app.activeScene = '';
    app.customLightName = lightName;
    renderQuickScenes();
    apiState({ on: true, seg: [{ id: (app.state && app.state.mainseg) || 0, fx: 0, col: [rgb] }] });
  }

  function updateWheelMarker(rgb) {
    const [h, s] = rgbToHsv(rgb[0], rgb[1], rgb[2]);
    const rad = (h * Math.PI) / 180;
    const dist = s * 46; // percent of box radius (110/220 = 50%, minus 4% rim)
    const xPct = 50 + Math.cos(rad) * dist;
    const yPct = 50 + Math.sin(rad) * dist;
    const marker = $('wheelMarker');
    marker.style.left = xPct + '%';
    marker.style.top = yPct + '%';
    marker.style.background = rgbHex(rgb);
  }

  function drawColorWheel() {
    const c = $('colorWheel');
    const ctx = c.getContext('2d');
    const r = c.width / 2;
    const img = ctx.createImageData(c.width, c.height);
    for (let y = 0; y < c.height; y++) {
      for (let x = 0; x < c.width; x++) {
        const dx = x - r;
        const dy = y - r;
        const dist = Math.hypot(dx, dy);
        const idx = (y * c.width + x) * 4;
        if (dist <= r - 2) {
          const hue = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360;
          const sat = Math.min(1, dist / (r - 2));
          const [R, G, B] = hsvToRgb(hue, sat, 1);
          img.data[idx] = R;
          img.data[idx + 1] = G;
          img.data[idx + 2] = B;
          img.data[idx + 3] = 255;
        }
      }
    }
    ctx.putImageData(img, 0, 0);

    const pick = (ev) => {
      const rect = c.getBoundingClientRect();
      const pt = ev.touches ? ev.touches[0] : ev;
      const x = ((pt.clientX - rect.left) / rect.width) * c.width - r;
      const y = ((pt.clientY - rect.top) / rect.height) * c.height - r;
      const dist = Math.min(r - 2, Math.hypot(x, y));
      const hue = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
      const sat = dist / (r - 2);
      const rgb = hsvToRgb(hue, sat, 1);
      $('activeColorDot').style.background = rgbHex(rgb);
      $('activeColorText').textContent = rgbHex(rgb);
      updateWheelMarker(rgb);
      applyColor(rgb, 'Свой цвет');
    };

    let dragging = false;
    c.addEventListener('pointerdown', (e) => { dragging = true; c.setPointerCapture(e.pointerId); pick(e); });
    c.addEventListener('pointermove', (e) => { if (dragging) pick(e); });
    c.addEventListener('pointerup', () => { dragging = false; });
  }

  function renderQuickScenes() {
    const wrap = $('quickScenes');
    wrap.innerHTML = '';
    for (const sc of BUILTIN_SCENES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'scene-row-btn' + (app.activeScene === sc.id ? ' active' : '');
      btn.innerHTML = `<span class="scene-chip" style="background:${sc.grad}">${SVG_ICONS[sc.ico]}</span><span class="scene-name">${sc.name}</span>`;
      btn.onclick = () => {
        haptic();
        app.activeScene = sc.id;
        app.customLightName = '';
        const n = ledCount();
        const start = sc.range ? sc.range[0] : 0;
        const stop = sc.range ? Math.min(n, sc.range[1]) : n;
        const primary = Object.assign({ start, stop, on: true, bri: 255, frz: false, rev: false, mi: false, of: sc.range ? 0 : DEFAULT_CENTER_OFFSET }, sc.state.seg[0]);
        const segs = [primary];
        const existing = (app.state && app.state.seg) || [];
        for (const s of existing) {
          if (s.id > 0) segs.push({ id: s.id, stop: 0 });
        }
        apiState({ on: sc.state.on, bri: sc.state.bri, seg: segs }, true);
        renderQuickScenes();
      };
      wrap.appendChild(btn);
    }
  }

  function renderPresets() {
    const list = [];
    for (const [id, val] of Object.entries(app.presets || {})) {
      if (id === '0' || !val || !val.n) continue;
      list.push({ id: Number(id), name: val.n });
    }
    const wrap = $('userPresetsWrap');
    const grid = $('userPresets');
    grid.innerHTML = '';
    if (!list.length) {
      wrap.classList.add('hidden');
      return;
    }
    wrap.classList.remove('hidden');
    for (const p of list.sort((a, b) => a.id - b.id)) {
      const row = document.createElement('div');
      row.className = 'scene-row-btn' + (app.state && app.state.ps === p.id ? ' active' : '');
      row.setAttribute('role', 'button');
      row.tabIndex = 0;
      row.innerHTML = `<span class="scene-chip" style="background:var(--live)">${SVG_ICONS.star}</span><span class="scene-name">${escapeHtml(p.name)}</span>`;
      if (app.editPresets) {
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'preset-del-btn';
        del.setAttribute('aria-label', 'Удалить сцену ' + p.name);
        del.innerHTML = SVG_ICONS.trash;
        del.onclick = (ev) => {
          ev.stopPropagation();
          apiState({ pdel: p.id }, true).then(() => setTimeout(loadPresets, 300));
          toast('Сцена удалена');
        };
        row.appendChild(del);
      }
      const activate = () => {
        haptic();
        app.activeScene = '';
        app.customLightName = p.name;
        apiState({ ps: p.id }, true);
        renderQuickScenes();
      };
      row.onclick = activate;
      row.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } };
      grid.appendChild(row);
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function renderCatalogs() {
    renderFavFx();
    renderPalettesStrip();
    renderFxList('');
  }

  function renderFavFx() {
    const grid = $('favFxGrid');
    grid.innerHTML = '';
    const currentFx = (app.state && app.state.seg && app.state.seg[0] && app.state.seg[0].fx) ?? 0;
    for (const cf of CURATED_FX) {
      const fxId = app.effects.findIndex((n) => n === cf.match);
      if (fxId < 0) continue;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fav-fx-btn' + (fxId === currentFx ? ' active' : '');
      btn.dataset.fx = String(fxId);
      btn.textContent = cf.label;
      btn.onclick = () => {
        haptic();
        app.activeScene = '';
        app.customLightName = '';
        renderQuickScenes();
        apiState({ on: true, seg: [{ id: (app.state && app.state.mainseg) || 0, fx: fxId }] }, true);
      };
      grid.appendChild(btn);
    }
  }

  function renderPalettesStrip() {
    const strip = $('palStrip');
    strip.innerHTML = '';
    $('palCount').textContent = app.palettes.length + ' шт.';
    const segs = (app.state && app.state.seg) || [];
    const main = segs.find((s) => s.id === ((app.state && app.state.mainseg) || 0)) || segs[0];
    const currentPal = main ? (main.pal ?? 0) : 0;
    const segCols = main && main.col;

    app.palettes.forEach((name, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'option';
      btn.className = 'pal-chip' + (idx === currentPal ? ' active' : '');
      btn.setAttribute('aria-selected', idx === currentPal ? 'true' : 'false');
      btn.dataset.pal = String(idx);
      const grad = paletteGradientCss(idx, segCols);
      btn.innerHTML = `<span class="pal-swatch" style="background:${grad}"></span><span class="pal-name">${escapeHtml(name)}</span>`;
      btn.onclick = () => {
        apiState({ on: true, seg: [{ id: (app.state && app.state.mainseg) || 0, pal: idx }] }, true);
      };
      strip.appendChild(btn);
    });
  }

  function highlightPalette(palId) {
    for (const el of $('palStrip').children) {
      const active = Number(el.dataset.pal) === palId;
      el.classList.toggle('active', active);
      el.setAttribute('aria-selected', active ? 'true' : 'false');
    }
  }

  function renderFxList(query) {
    const q = query.trim().toLowerCase();
    const list = $('fxList');
    list.innerHTML = '';
    const items = app.effects.map((name, id) => ({ id, name, label: fxLabel(name) }));
    const filtered = q ? items.filter((i) => i.name.toLowerCase().includes(q) || i.label.toLowerCase().includes(q)) : items;
    $('fxCount').textContent = filtered.length + ' шт.';

    const currentFx = (app.state && app.state.seg && app.state.seg[0] && app.state.seg[0].fx) ?? 0;
    for (const item of filtered) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'fx-item' + (item.id === currentFx ? ' active' : '');
      b.dataset.fx = String(item.id);
      b.textContent = item.label === item.name ? item.name : `${item.label} (${item.name})`;
      b.onclick = () => {
        haptic();
        app.activeScene = '';
        app.customLightName = '';
        renderQuickScenes();
        apiState({ on: true, seg: [{ id: (app.state && app.state.mainseg) || 0, fx: item.id }] }, true);
      };
      list.appendChild(b);
    }
  }

  function highlightFx(fxId) {
    for (const el of $('fxList').children) {
      el.classList.toggle('active', Number(el.dataset.fx) === fxId);
    }
    for (const el of $('favFxGrid').children) {
      el.classList.toggle('active', Number(el.dataset.fx) === fxId);
    }
  }

  function renderZoneBar() {
    const bar = $('zoneBar');
    const segs = (app.state && app.state.seg) || [];
    const n = ledCount();
    bar.innerHTML = '';
    bar.style.flexDirection = app.stripFlip ? 'row-reverse' : 'row';
    segs.forEach((s, idx) => {
      const len = Math.max(1, (s.stop || n) - (s.start || 0));
      const c = (s.col && s.col[0]) || [255, 255, 255];
      const segBtn = document.createElement('button');
      segBtn.type = 'button';
      segBtn.className = 'zone-bar-seg';
      segBtn.style.flexGrow = String(len);
      segBtn.style.background = s.on ? `rgb(${c.join(',')})` : '#222731';
      segBtn.setAttribute('aria-label', `${s.n || ('Зона ' + (idx + 1))}`);
      segBtn.onclick = () => {
        const row = $('zonesList').querySelector(`.zone-row[data-seg-id="${s.id}"]`);
        if (row) row.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };
      bar.appendChild(segBtn);
    });
  }

  function renderZones() {
    const list = $('zonesList');
    const segs = (app.state && app.state.seg) || [];
    const layoutSig = segs.map((s) => `${s.id}:${s.start}:${s.stop}:${s.n || ''}`).join('|');

    if (list.dataset.sig !== layoutSig) {
      list.dataset.sig = layoutSig;
      list.innerHTML = '';
      segs.forEach((s, idx) => {
        const row = document.createElement('div');
        row.className = 'zone-row';
        row.dataset.segId = String(s.id);
        row.dataset.on = s.on ? '1' : '0';
        const hex = rgbHex((s.col && s.col[0]) || [255, 255, 255]);
        const title = s.n ? escapeHtml(s.n) : `Зона ${idx + 1}`;
        row.innerHTML = `
          <div class="zone-top">
            <div class="zone-meta">
              <div class="zone-title">${title}</div>
              <div class="zone-range">диоды ${s.start}–${s.stop}</div>
            </div>
            <div class="zone-actions">
              <input type="color" class="zone-color" value="${hex}" aria-label="Цвет зоны ${idx + 1}">
              <button type="button" role="switch" aria-checked="${s.on ? 'true' : 'false'}" aria-label="Переключить зону ${idx + 1}" class="switch-btn ${s.on ? 'on' : ''}"></button>
            </div>
          </div>
          <input type="range" class="slider zone-bri" min="1" max="255" value="${s.bri ?? 255}" aria-label="Яркость зоны ${idx + 1}">
          <div class="zone-foot">
            <button type="button" class="zone-mini-btn zone-rename">Переименовать</button>
            ${s.id > 0 ? '<button type="button" class="zone-mini-btn danger zone-del">Удалить зону</button>' : ''}
          </div>
        `;
        row.querySelector('.zone-color').oninput = (e) => {
          apiState({ seg: [{ id: s.id, fx: 0, col: [hexToRgb(e.target.value)] }] });
        };
        row.querySelector('.switch-btn').onclick = () => {
          const nextOn = row.dataset.on !== '1';
          apiState({ seg: [{ id: s.id, on: nextOn }] }, true);
        };
        row.querySelector('.zone-bri').oninput = (e) => {
          apiState({ seg: [{ id: s.id, bri: Number(e.target.value) }] });
        };
        row.querySelector('.zone-rename').onclick = () => {
          openModal('Переименовать зону', [
            { name: 'name', label: 'Название зоны', value: s.n || `Зона ${idx + 1}` }
          ], (inp) => {
            const name = inp.name.value.trim();
            if (!name) return;
            apiState({ seg: [{ id: s.id, n: name }] }, true);
            toast('Зона переименована');
          });
        };
        const delBtn = row.querySelector('.zone-del');
        if (delBtn) {
          delBtn.onclick = () => {
            apiState({ seg: [{ id: s.id, stop: 0 }] }, true);
            toast('Зона удалена');
          };
        }
        list.appendChild(row);
      });
      return;
    }

    segs.forEach((s) => {
      const row = list.querySelector(`.zone-row[data-seg-id="${s.id}"]`);
      if (!row) return;
      row.dataset.on = s.on ? '1' : '0';
      const sw = row.querySelector('.switch-btn');
      sw.classList.toggle('on', !!s.on);
      sw.setAttribute('aria-checked', s.on ? 'true' : 'false');

      const colInp = row.querySelector('.zone-color');
      if (document.activeElement !== colInp) {
        colInp.value = rgbHex((s.col && s.col[0]) || [255, 255, 255]);
      }
      const briInp = row.querySelector('.zone-bri');
      if (document.activeElement !== briInp) {
        briInp.value = String(s.bri ?? 255);
      }
    });
  }

  function splitZones(parts) {
    const n = ledCount();
    const step = Math.floor(n / parts);
    const maxSeg = (app.info && app.info.leds && app.info.leds.maxseg) || 16;
    const segs = [];
    for (let i = 0; i < maxSeg; i++) {
      if (i < parts) {
        const start = i * step;
        const stop = i === parts - 1 ? n : (i + 1) * step;
        const c = QUICK_SWATCHES[(i * 2) % QUICK_SWATCHES.length].rgb;
        segs.push({ id: i, start, stop, on: true, bri: 255, fx: 0, col: [c] });
      } else {
        segs.push({ id: i, stop: 0 });
      }
    }
    apiState({ on: true, seg: segs }, true);
    toast(`Лента разделена на ${parts} зоны`);
  }

  function resetZones() {
    const n = ledCount();
    const segs = [{ id: 0, start: 0, stop: n, on: true, bri: 255 }];
    const existing = (app.state && app.state.seg) || [];
    for (const s of existing) {
      if (s.id > 0) segs.push({ id: s.id, stop: 0 });
    }
    apiState({ seg: segs }, true);
    toast('Вся лента объединена');
  }

  function initPaintBuffer() {
    const n = ledCount();
    app.paintBuffer = Array.from({ length: n }, () => [0, 0, 0]);
    drawPaintCanvas();
  }

  function renderPaintPalette() {
    const wrap = $('paintColors');
    wrap.innerHTML = '';
    PAINT_COLORS.forEach((rgb, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'paint-swatch' + (i === 0 ? ' active' : '');
      b.style.background = `rgb(${rgb.join(',')})`;
      b.setAttribute('aria-label', i === PAINT_COLORS.length - 1 ? 'Выключить диоды' : 'Цвет кисти');
      b.onclick = () => {
        app.brushColor = rgb;
        for (const el of wrap.children) el.classList.remove('active');
        b.classList.add('active');
      };
      wrap.appendChild(b);
    });
  }

  function drawPaintCanvas() {
    const c = $('paintCanvas');
    const ctx = c.getContext('2d');
    const n = ledCount();
    if (c.width !== n) c.width = n;
    for (let i = 0; i < n; i++) {
      const [r, g, b] = app.paintBuffer[i] || [0, 0, 0];
      const x = app.stripFlip ? (n - 1 - i) : i;
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x, 0, 1, c.height);
    }
  }

  function setupPaintCanvas() {
    const c = $('paintCanvas');
    let dirty = false;
    let pushTimer = null;

    const paintAt = (ev) => {
      const rect = c.getBoundingClientRect();
      const pt = ev.touches ? ev.touches[0] : ev;
      const ratio = Math.max(0, Math.min(0.9999, (pt.clientX - rect.left) / rect.width));
      const n = ledCount();
      const rawCenter = Math.floor(ratio * n);
      const center = app.stripFlip ? (n - 1 - rawCenter) : rawCenter;
      const half = Math.floor(app.brushSize / 2);
      const start = Math.max(0, center - half);
      const stop = Math.min(n, start + app.brushSize);
      for (let i = start; i < stop; i++) {
        app.paintBuffer[i] = app.brushColor.slice();
      }
      drawPaintCanvas();
      dirty = true;
      if (!pushTimer) {
        pushTimer = setTimeout(() => {
          pushTimer = null;
          if (dirty) {
            dirty = false;
            sendPaintBuffer();
          }
        }, 90);
      }
    };

    let active = false;
    c.addEventListener('pointerdown', (e) => { active = true; c.setPointerCapture(e.pointerId); paintAt(e); });
    c.addEventListener('pointermove', (e) => { if (active) paintAt(e); });
    c.addEventListener('pointerup', () => { active = false; if (dirty) { dirty = false; sendPaintBuffer(); } });
  }

  function sendPaintBuffer() {
    const n = ledCount();
    const ranges = [];
    let i = 0;
    while (i < n) {
      const col = app.paintBuffer[i];
      let j = i + 1;
      while (j < n && app.paintBuffer[j][0] === col[0] && app.paintBuffer[j][1] === col[1] && app.paintBuffer[j][2] === col[2]) {
        j++;
      }
      ranges.push(i, j, col);
      i = j;
    }
    postState({ on: true, seg: [{ id: 0, start: 0, stop: n, i: ranges }] });
  }

  function openModal(title, fields, onSubmit) {
    $('modalTitle').textContent = title;
    const body = $('modalBody');
    body.innerHTML = '';
    const inputs = {};
    for (const f of fields) {
      const lbl = document.createElement('label');
      lbl.className = 'sub-label';
      lbl.textContent = f.label;
      const inp = document.createElement('input');
      inp.className = 'input';
      inp.type = f.type || 'text';
      inp.value = f.value ?? '';
      if (f.placeholder) inp.placeholder = f.placeholder;
      body.appendChild(lbl);
      body.appendChild(inp);
      inputs[f.name] = inp;
    }
    $('modal').classList.remove('hidden');
    $('modalCancel').onclick = () => $('modal').classList.add('hidden');
    $('modalOk').onclick = () => {
      $('modal').classList.add('hidden');
      onSubmit(inputs);
    };
  }

  function openHostModal() {
    openModal('Адрес контроллера WLED', [
      { name: 'host', label: 'IP или адрес в домашнем Wi-Fi', value: app.host }
    ], (inp) => {
      const nextHost = normalizeHost(inp.host.value);
      if (!nextHost) {
        toast('Укажите корректный адрес, например http://192.168.1.223');
        return;
      }
      app.host = nextHost;
      localStorage.setItem('flylight_host', app.host);
      bootstrap();
    });
  }

  function bindEvents() {
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.onclick = () => {
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        $('tab-' + btn.dataset.tab).classList.add('active');
      };
    });

    $('powerBtn').onclick = () => {
      haptic();
      const next = !(app.state && app.state.on);
      apiState({ on: next }, true);
    };

    $('briSlider').oninput = (e) => {
      const v = Number(e.target.value);
      $('briValue').textContent = Math.round((v / 255) * 100) + '%';
      apiState({ on: true, bri: v });
    };

    document.querySelectorAll('#briQuick .chip-btn').forEach((b) => {
      b.onclick = () => {
        haptic();
        apiState({ on: true, bri: Number(b.dataset.bri) }, true);
      };
    });

    $('kelvinSlider').oninput = (e) => {
      const k = Number(e.target.value);
      $('kelvinValue').textContent = k + ' K';
      highlightKelvin(k);
      applyColor(kelvinToRgb(k), `Белый ${k} K`);
    };

    $('sxSlider').oninput = (e) => {
      const v = Number(e.target.value);
      $('sxValue').textContent = Math.round((v / 255) * 100) + '%';
      apiState({ seg: [{ id: (app.state && app.state.mainseg) || 0, sx: v }] });
    };

    $('ixSlider').oninput = (e) => {
      const v = Number(e.target.value);
      $('ixValue').textContent = Math.round((v / 255) * 100) + '%';
      apiState({ seg: [{ id: (app.state && app.state.mainseg) || 0, ix: v }] });
    };

    $('ofSlider').oninput = (e) => {
      const v = Number(e.target.value);
      $('ofValue').textContent = v > 0 ? `+${v}` : String(v);
      apiState({ seg: [{ id: (app.state && app.state.mainseg) || 0, of: v }] });
    };

    $('revSwitch').onclick = () => {
      haptic();
      const segs = (app.state && app.state.seg) || [];
      const mainId = (app.state && app.state.mainseg) || 0;
      const main = segs.find((s) => s.id === mainId) || segs[0];
      const nextRev = !(main && main.rev);
      apiState({ seg: [{ id: mainId, rev: nextRev }] }, true);
    };

    $('fxSearch').oninput = (e) => renderFxList(e.target.value);

    $('savePresetBtn').onclick = () => {
      const used = Object.keys(app.presets || {}).map(Number).filter((x) => x > 0);
      let nextId = 1;
      while (used.includes(nextId)) nextId++;
      openModal('Сохранить сцену', [
        { name: 'name', label: 'Название сцены', placeholder: 'Например, Вечер' }
      ], async (inp) => {
        const name = inp.name.value.trim() || ('Сцена ' + nextId);
        await apiState({ psave: nextId, n: name }, true);
        setTimeout(loadPresets, 500);
        toast('Сохранено: ' + name);
      });
    };

    $('editPresetsBtn').onclick = () => {
      app.editPresets = !app.editPresets;
      $('editPresetsBtn').textContent = app.editPresets ? 'Готово' : 'Изменить';
      renderPresets();
    };

    $('hostBtn').onclick = openHostModal;
    $('moreHostBtn').onclick = openHostModal;

    $('flipStripBtn').onclick = () => {
      haptic();
      app.stripFlip = !app.stripFlip;
      localStorage.setItem('flylight_strip_flip', app.stripFlip ? '1' : '0');
      updateStripScaleLabels();
      drawHeroStrip(performance.now());
      drawPaintCanvas();
      renderZoneBar();
    };

    document.querySelectorAll('[data-split]').forEach((b) => {
      b.onclick = () => splitZones(Number(b.dataset.split));
    });
    $('resetZonesBtn').onclick = resetZones;

    $('addZoneBtn').onclick = () => {
      const n = ledCount();
      openModal('Добавить зону', [
        { name: 'start', label: `Начальный диод (0–${n - 1})`, type: 'number', value: '0' },
        { name: 'stop', label: `Конечный диод (1–${n})`, type: 'number', value: String(Math.min(100, n)) }
      ], (inp) => {
        const start = Math.max(0, Math.min(n - 1, Number(inp.start.value) || 0));
        const stop = Math.max(start + 1, Math.min(n, Number(inp.stop.value) || n));
        const segs = (app.state && app.state.seg) || [];
        const usedIds = new Set(segs.map((s) => s.id));
        let id = 0;
        while (usedIds.has(id)) id++;
        apiState({ on: true, seg: [{ id, start, stop, on: true, bri: 255, fx: 0, col: [[255, 180, 90]] }] }, true);
      });
    };

    document.querySelectorAll('[data-brush]').forEach((b) => {
      b.onclick = () => {
        document.querySelectorAll('[data-brush]').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        app.brushSize = Number(b.dataset.brush);
      };
    });

    $('clearPaintBtn').onclick = () => {
      initPaintBuffer();
      apiState({ on: true, seg: [{ id: 0, fx: 0, of: DEFAULT_CENTER_OFFSET, col: [[255, 210, 140]] }] }, true);
    };

    $('finderSlider').oninput = (e) => {
      const idx = Number(e.target.value);
      const n = ledCount();
      if (idx < 0) {
        $('finderVal').textContent = 'Выкл';
        apiState({ on: true, seg: [{ id: 0, frz: false, fx: 0, of: DEFAULT_CENTER_OFFSET }] }, true);
        return;
      }
      $('finderVal').textContent = 'Диод #' + idx;
      const ranges = [];
      if (idx > 0) ranges.push(0, idx, [0, 0, 0]);
      ranges.push(idx, idx + 1, [255, 255, 255]);
      if (idx + 1 < n) ranges.push(idx + 1, n, [0, 0, 0]);
      apiState({ on: true, bri: 255, seg: [{ id: 0, start: 0, stop: n, i: ranges }] });
    };

    document.querySelectorAll('[data-timer]').forEach((b) => {
      b.onclick = () => {
        const dur = Number(b.dataset.timer);
        app.nlRem = dur * 60;
        apiState({ on: true, nl: { on: true, dur, mode: 1, tbri: 0 } }, true);
        toast(`Лента погаснет через ${dur} мин`);
      };
    });

    $('cancelTimerBtn').onclick = () => {
      app.nlRem = -1;
      apiState({ nl: { on: false } }, true);
      toast('Таймер отменён');
    };

    setInterval(() => {
      if (app.state && app.state.nl && app.state.nl.on && app.nlRem > 0) {
        app.nlRem -= 1;
        renderTimerState();
        if (app.nlRem % 10 === 0) renderState();
      }
    }, 1000);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        sendWsLive(false);
        return;
      }
      startStripLoop();
      if (!app.ws || app.ws.readyState !== 1) {
        bootstrap();
      } else {
        sendWsLive(true);
      }
    });
  }

  renderKelvinChips();
  renderQuickScenes();
  renderSwatches();
  drawColorWheel();
  renderPaintPalette();
  setupPaintCanvas();
  bindEvents();
  bootstrap();
})();
