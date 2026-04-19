/* ==========================================================================
   SOPLA — Main JavaScript
   Version: 5.0 — Layered Panes System
   ========================================================================== */

(function () {
  'use strict';

  /* -----------------------------------------------------------------------
     DATA
     ----------------------------------------------------------------------- */
  var SPOTS_BY_COUNTRY = {
    ar: {
    bsas: [
      { name: 'Punta Rasa', region: 'San Clemente del Tuyú', water: 'Flat', sports: ['Kite', 'Wing'], lat: -36.292, lng: -56.778, bestDir: [135, 270], level: 'inter' },
      { name: 'Laguna de Chascomús', region: 'Chascomús', water: 'Laguna', sports: ['Kite', 'Wind'], lat: -35.591, lng: -58.023, bestDir: [180, 360], level: 'all' },
      { name: 'Villa Gesell', region: 'Villa Gesell', water: 'Waves', sports: ['Kite', 'Surf'], lat: -37.245, lng: -56.954, bestDir: [135, 225], level: 'inter' },
      { name: 'Pinamar', region: 'Pinamar', water: 'Waves', sports: ['Kite'], lat: -37.108, lng: -56.861, bestDir: [135, 225], level: 'inter' },
      { name: 'Laguna Los Horcones', region: 'Pinamar', water: 'Flat', sports: ['Kite', 'Wing'], lat: -37.095, lng: -56.895, bestDir: [0, 360], level: 'all' },
      { name: 'Mar del Plata', region: 'Gral. Pueyrredón', water: 'Waves', sports: ['Kite', 'Wind'], lat: -38.099, lng: -57.545, bestDir: [135, 270], level: 'inter' },
      { name: 'Mar Chiquita', region: 'Mar Chiquita', water: 'Laguna', sports: ['Kite'], lat: -37.743, lng: -57.416, bestDir: [0, 360], level: 'all' },
      { name: 'Monte Hermoso', region: 'Monte Hermoso', water: 'Waves', sports: ['Kite'], lat: -38.989, lng: -61.303, bestDir: [180, 315], level: 'inter' },
      { name: 'Claromecó', region: 'Tres Arroyos', water: 'Waves', sports: ['Kite'], lat: -38.856, lng: -60.080, bestDir: [180, 270], level: 'inter' },
      { name: 'Necochea', region: 'Necochea', water: 'Waves', sports: ['Kite'], lat: -38.554, lng: -58.739, bestDir: [135, 270], level: 'inter' },
      { name: 'Bahía San Blas', region: 'Patagones', water: 'Flat / Chop', sports: ['Kite', 'Wind'], lat: -40.550, lng: -62.250, bestDir: [180, 315], level: 'inter' },
      { name: 'Laguna de Lobos', region: 'Lobos', water: 'Laguna', sports: ['Kite'], lat: -35.282, lng: -59.118, bestDir: [0, 360], level: 'all' },
      { name: 'Punta Indio', region: 'Punta Indio', water: 'Río', sports: ['Kite'], lat: -35.277, lng: -57.242, bestDir: [90, 225], level: 'inter' }
    ],
    caba: [
      { name: 'Peru Beach', region: 'CABA', water: 'Río', sports: ['Kite'], lat: -34.471, lng: -58.491, bestDir: [135, 270], level: 'inter' },
      { name: 'Punta Lara', region: 'Ensenada', water: 'Río', sports: ['Kite'], lat: -34.820, lng: -57.966, bestDir: [135, 270], level: 'inter' },
      { name: 'Acassuso', region: 'San Isidro', water: 'Río', sports: ['Kite'], lat: -34.471, lng: -58.497, bestDir: [90, 225], level: 'inter' }
    ],
    chubut: [
      { name: 'Rada Tilly', region: 'Comodoro Rivadavia', water: 'Waves', sports: ['Kite'], lat: -45.918, lng: -67.547, bestDir: [225, 360], level: 'avanz' },
      { name: 'Lago Puelo', region: 'Lago Puelo', water: 'Flat / Lago', sports: ['Kite'], lat: -42.061, lng: -71.597, bestDir: [225, 360], level: 'inter' }
    ],
    cba: [
      { name: 'Embalse Los Molinos', region: 'Calamuchita', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -31.795, lng: -64.538, bestDir: [0, 360], level: 'all' },
      { name: 'Los Espinillos', region: 'Calamuchita', water: 'Flat / Lago', sports: ['Kite'], lat: -31.828, lng: -64.548, bestDir: [0, 360], level: 'all' },
      { name: 'Embalse Río Tercero', region: 'Calamuchita', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -32.213, lng: -64.460, bestDir: [0, 360], level: 'all' },
      { name: 'Dique San Roque', region: 'Punilla', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -31.367, lng: -64.450, bestDir: [315, 90], level: 'all' }
    ],
    er: [
      { name: 'Ñandubaysal', region: 'Gualeguaychú', water: 'Río', sports: ['Kite', 'Wind'], lat: -33.023, lng: -58.377, bestDir: [135, 270], level: 'all' },
      { name: 'Paraná', region: 'Paraná', water: 'Río', sports: ['Kite'], lat: -31.733, lng: -60.510, bestDir: [90, 225], level: 'inter' },
      { name: 'Victoria', region: 'Victoria', water: 'Río', sports: ['Kite'], lat: -32.620, lng: -60.155, bestDir: [90, 225], level: 'inter' },
      { name: 'Concepción del Uruguay', region: 'C. del Uruguay', water: 'Río', sports: ['Kite'], lat: -32.477, lng: -58.248, bestDir: [90, 270], level: 'inter' },
      { name: 'Colón', region: 'Colón', water: 'Río', sports: ['Kite'], lat: -32.225, lng: -58.142, bestDir: [90, 270], level: 'all' },
      { name: 'Concordia', region: 'Concordia', water: 'Río', sports: ['Kite'], lat: -31.392, lng: -58.017, bestDir: [90, 270], level: 'inter' },
      { name: 'Federación', region: 'Federación', water: 'Lago', sports: ['Kite', 'Wind'], lat: -30.986, lng: -57.920, bestDir: [0, 360], level: 'all' }
    ],
    lp: [
      { name: 'Casa de Piedra', region: 'Puelén', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -38.181, lng: -67.181, bestDir: [225, 360], level: 'all' }
    ],
    mza: [
      { name: 'Dique Potrerillos', region: 'Luján de Cuyo', water: 'Flat / Lago', sports: ['Kite', 'Wing'], lat: -32.959, lng: -69.191, bestDir: [225, 360], level: 'inter' },
      { name: 'El Nihuil', region: 'San Rafael', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -35.083, lng: -68.750, bestDir: [180, 315], level: 'inter' },
      { name: 'El Carrizal', region: 'Rivadavia', water: 'Flat / Lago', sports: ['Kite'], lat: -33.301, lng: -68.741, bestDir: [225, 360], level: 'inter' }
    ],
    nqn: [
      { name: 'Lago Los Barreales', region: 'Confluencia', water: 'Flat / Lago', sports: ['Kite'], lat: -38.550, lng: -68.823, bestDir: [225, 360], level: 'all' },
      { name: 'Lago Mari Menuco', region: 'Confluencia', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -38.607, lng: -68.535, bestDir: [225, 360], level: 'all' },
      { name: 'San Martín de los Andes', region: 'Lácar', water: 'Flat / Lago', sports: ['Kite'], lat: -40.168, lng: -71.445, bestDir: [270, 45], level: 'inter' }
    ],
    rn: [
      { name: 'Bariloche', region: 'Nahuel Huapi', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -41.105, lng: -71.469, bestDir: [225, 360], level: 'inter' },
      { name: 'Las Grutas', region: 'San Antonio', water: 'Waves', sports: ['Kite'], lat: -40.756, lng: -64.943, bestDir: [180, 315], level: 'inter' },
      { name: 'El Cóndor', region: 'Viedma', water: 'Waves', sports: ['Kite'], lat: -41.043, lng: -62.826, bestDir: [180, 315], level: 'avanz' }
    ],
    sj: [
      { name: 'Cuesta del Viento', region: 'Rodeo', water: 'Flat / Lago', sports: ['Kite', 'Wind', 'Wing'], lat: -30.171, lng: -69.105, bestDir: [225, 315], level: 'all' },
      { name: 'Dique Ullum', region: 'Ullum', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -31.476, lng: -68.651, bestDir: [225, 315], level: 'all' },
      { name: 'Dique Punta Negra', region: 'Zonda', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -31.520, lng: -68.818, bestDir: [225, 315], level: 'inter' }
    ],
    sl: [
      { name: 'Potrero de los Funes', region: 'San Luis', water: 'Flat / Lago', sports: ['Kite'], lat: -33.213, lng: -66.225, bestDir: [0, 360], level: 'all' },
      { name: 'Dique Piscu Yaco', region: 'Merlo', water: 'Flat / Lago', sports: ['Kite'], lat: -32.553, lng: -64.955, bestDir: [0, 360], level: 'all' },
      { name: 'Dique Nogolí', region: 'Nogolí', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -32.926, lng: -66.296, bestDir: [0, 360], level: 'all' }
    ],
    sc: [
      { name: 'El Calafate', region: 'Lago Argentino', water: 'Flat / Lago', sports: ['Kite'], lat: -50.337, lng: -72.285, bestDir: [225, 360], level: 'avanz' }
    ],
    sf: [
      { name: 'Laguna Melincué', region: 'Melincué', water: 'Flat / Laguna', sports: ['Kite'], lat: -33.684, lng: -61.460, bestDir: [0, 360], level: 'all' },
      { name: 'Rosario', region: 'Rosario', water: 'Río', sports: ['Kite', 'Wind'], lat: -32.957, lng: -60.604, bestDir: [90, 225], level: 'inter' }
    ],
    tuc: [
      { name: 'Dique La Angostura', region: 'Tafí del Valle', water: 'Flat / Lago', sports: ['Kite'], lat: -26.917, lng: -65.683, bestDir: [0, 360], level: 'inter' }
    ]
    }
  };

  /* Flat alias for backward compat — points to Argentina */
  var SPOTS = SPOTS_BY_COUNTRY.ar;

  var COUNTRIES = {
    ar: { name: 'Argentina', flag: '\ud83c\udde6\ud83c\uddf7' },
    uy: { name: 'Uruguay', flag: '\ud83c\uddfa\ud83c\uddfe' },
    br: { name: 'Brasil', flag: '\ud83c\udde7\ud83c\uddf7' },
    cl: { name: 'Chile', flag: '\ud83c\udde8\ud83c\uddf1' }
  };

  var REGIONS = {
    ar: {
      bsas: 'Buenos Aires',
      caba: 'CABA / GBA',
      chubut: 'Chubut',
      cba: 'Córdoba',
      er: 'Entre Ríos',
      lp: 'La Pampa',
      mza: 'Mendoza',
      nqn: 'Neuquén',
      rn: 'Río Negro',
      sj: 'San Juan',
      sl: 'San Luis',
      sc: 'Santa Cruz',
      sf: 'Santa Fe',
      tuc: 'Tucumán'
    }
  };

  /* Flat alias for backward compat */
  var PROVINCES = REGIONS.ar;

  /* Province gradient hues — shift background color per province */
  var PROVINCE_HUES = {
    bsas: 174, caba: 190, chubut: 200, cba: 160,
    er: 150, lp: 35, mza: 280, nqn: 210,
    rn: 220, sj: 30, sl: 140, sc: 195,
    sf: 165, tuc: 120
  };

  var BEST_SEASONS = {
    bsas: 'Sep–Mar', caba: 'Sep–Mar', chubut: 'Oct–Mar', cba: 'Sep–Mar',
    er: 'Sep–Mar', lp: 'Oct–Feb', mza: 'Sep–Mar', nqn: 'Oct–Mar',
    rn: 'Oct–Mar', sj: 'Sep–Abr', sl: 'Oct–Mar', sc: 'Oct–Mar',
    sf: 'Sep–Mar', tuc: 'Oct–Mar'
  };

  /* Shore direction (degrees, pointing out to sea) — coastal spots only */
  var SHORE_DIRS = {
    'Punta Rasa': 100, 'Villa Gesell': 80, 'Pinamar': 80,
    'Mar del Plata': 120, 'Monte Hermoso': 180, 'Claromecó': 185,
    'Necochea': 160, 'Bahía San Blas': 190, 'Rada Tilly': 90,
    'Las Grutas': 170, 'El Cóndor': 110, 'Mar Chiquita': 90
  };

  /* Sport-specific wind thresholds (kts) */
  var SPORT_THRESHOLDS = {
    Kite:  { min: 10, good: 14, label: 'Kite' },
    Wind:  { min: 14, good: 18, label: 'Windsurf' },
    Wing:  { min: 12, good: 16, label: 'Wingfoil' },
    Surf:  { min: 0,  good: 0,  label: 'Surf' }
  };

  /* -----------------------------------------------------------------------
     DOM
     ----------------------------------------------------------------------- */
  var viewport = document.getElementById('viewport');
  var vpBg = document.getElementById('vpBg');
  var breadcrumb = document.getElementById('breadcrumb');
  var pane0 = document.getElementById('pane0');
  var pane1 = document.getElementById('pane1');
  var pane2 = document.getElementById('pane2');
  var pane1Title = document.getElementById('pane1Title');
  var pane1Meta = document.getElementById('pane1Meta');
  var pane1Back = document.getElementById('pane1Back');
  var pane2Title = document.getElementById('pane2Title');
  var pane2Meta = document.getElementById('pane2Meta');
  var pane2Back = document.getElementById('pane2Back');
  var spotsList = document.getElementById('spotsList');
  var filtersWrap = document.getElementById('filtersWrap');
  var spotDetail = document.getElementById('spotDetail');
  var searchWrap = document.getElementById('searchWrap');
  var searchInput = document.getElementById('searchInput');
  var searchResults = document.getElementById('searchResults');
  var searchClear = document.getElementById('searchClear');
  var searchIndex = [];
  var searchOpen = false;

  var currentProvince = null;
  var currentPane = 0;
  var lastRender = { spots: null, windData: null, marineData: null };
  var activeFilters = { sport: null, level: null };
  var pendingExpand = null;
  var currentSpotData = null; // { spot, wind, marine, province }
  var suppressHash = false; // Prevents hashchange re-navigation on programmatic changes

  /* Global wind cache — prefetched on init for all ~50 spots */
  var allSpotsFlat = [];
  var globalWindCache = null;
  var globalMarineCache = null;
  var prefetchPromise = null;

  // Build flat list of all spots with _province tag
  Object.keys(SPOTS).forEach(function (prov) {
    SPOTS[prov].forEach(function (s) {
      var copy = {};
      for (var k in s) copy[k] = s[k];
      copy._province = prov;
      allSpotsFlat.push(copy);
    });
  });

  // Extract cached wind/marine for a specific province
  function getCachedData(province) {
    if (!globalWindCache) return null;
    var wind = [];
    var marine = [];
    var idx = 0;
    Object.keys(SPOTS).forEach(function (prov) {
      SPOTS[prov].forEach(function () {
        if (prov === province) {
          wind.push(globalWindCache[idx]);
          marine.push(globalMarineCache ? globalMarineCache[idx] : null);
        }
        idx++;
      });
    });
    return { wind: wind, marine: marine };
  }

  /* -----------------------------------------------------------------------
     HELPERS
     ----------------------------------------------------------------------- */
  var WIND_DIRS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];

  function degreesToCardinal(deg) {
    return WIND_DIRS[Math.round(deg / 22.5) % 16];
  }

  function windLevel(kts) {
    if (kts >= 12) return 'good';
    if (kts >= 7) return 'mid';
    return 'low';
  }

  function windDotClass(lv) {
    return lv === 'good' ? 'wd-g' : lv === 'mid' ? 'wd-m' : 'wd-l';
  }

  function windColor(lv) {
    return lv === 'good' ? 'var(--w-good)' : lv === 'mid' ? 'var(--w-mid)' : 'var(--w-low)';
  }

  function mapsUrl(lat, lng) {
    return 'https://www.google.com/maps/search/?api=1&query=' + lat + ',' + lng;
  }

  var LEVEL_LABELS = { all: 'Todos', inter: 'Intermedio', avanz: 'Avanzado' };

  function liveMeta(prefix) {
    var now = new Date();
    var hh = String(now.getHours()).padStart(2, '0');
    var mm = String(now.getMinutes()).padStart(2, '0');
    return prefix + ' · <span class="live-badge"><span class="live-dot"></span>en vivo ' + hh + ':' + mm + '</span>';
  }
  var DAY_NAMES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  function getDayLabel(dateStr, idx) {
    if (idx === 0) return 'Hoy';
    if (idx === 1) return 'Mañana';
    var d = new Date(dateStr + 'T12:00:00');
    return DAY_NAMES[d.getDay()] + ' ' + d.getDate();
  }

  function getBestWindow(hours) {
    var best = [];
    var current = [];
    hours.forEach(function (h) {
      if (h.kts >= 12) {
        current.push(h);
      } else {
        if (current.length > best.length) best = current.slice();
        current = [];
      }
    });
    if (current.length > best.length) best = current;
    if (best.length < 2) return null;
    return best[0].hour + '–' + (best[best.length - 1].hour + 1) + 'h';
  }

  function isCoastal(water) {
    return water === 'Waves' || water === 'Flat / Chop';
  }

  /* Shore-wind relationship */
  function getShoreRelation(windDirDeg, spotName) {
    var shoreDir = SHORE_DIRS[spotName];
    if (shoreDir == null) return null;
    var diff = Math.abs(windDirDeg - shoreDir);
    if (diff > 180) diff = 360 - diff;
    if (diff <= 30)  return { text: 'Onshore', cls: 'shore-onshore', icon: '⬇', warn: false };
    if (diff <= 60)  return { text: 'Side-onshore', cls: 'shore-sideon', icon: '↙', warn: false };
    if (diff <= 120) return { text: 'Sideshore', cls: 'shore-side', icon: '⬅', warn: false };
    if (diff <= 150) return { text: 'Side-offshore', cls: 'shore-sideoff', icon: '↗', warn: true };
    return { text: 'Offshore', cls: 'shore-offshore', icon: '⬆', warn: true };
  }

  /* Gear recommendation — weight-scaled calculator */
  function getGearForWeight(kts, weight, sports) {
    var factor = weight / 80;
    var rec = [];
    if (sports.indexOf('Kite') !== -1) {
      var kiteBase = kts < 10 ? null : kts < 14 ? [14, 17] : kts < 18 ? [12, 14] : kts < 22 ? [10, 12] : kts < 27 ? [8, 10] : kts < 32 ? [6, 8] : [5, 7];
      if (kiteBase) {
        var lo = Math.round(kiteBase[0] * factor);
        var hi = Math.round(kiteBase[1] * factor);
        rec.push({ sport: 'Kite', size: lo + '–' + hi + 'm²' });
      }
    }
    if (sports.indexOf('Wind') !== -1) {
      var sf = Math.pow(factor, 0.5);
      var sailBase = kts < 14 ? null : kts < 18 ? [7.5, 9.0] : kts < 22 ? [6.0, 7.5] : kts < 27 ? [5.0, 6.0] : kts < 32 ? [4.2, 5.0] : [3.7, 4.2];
      if (sailBase) {
        var lo = (sailBase[0] * sf).toFixed(1);
        var hi = (sailBase[1] * sf).toFixed(1);
        rec.push({ sport: 'Windsurf', size: lo + '–' + hi + 'm²' });
      }
    }
    if (sports.indexOf('Wing') !== -1) {
      var wf = Math.pow(factor, 0.6);
      var wingBase = kts < 12 ? null : kts < 16 ? [6, 7] : kts < 21 ? [5, 6] : kts < 26 ? [4, 5] : [3, 4];
      if (wingBase) {
        var lo = (wingBase[0] * wf).toFixed(1);
        var hi = (wingBase[1] * wf).toFixed(1);
        rec.push({ sport: 'Wing', size: lo + '–' + hi + 'm²' });
      }
    }
    return rec;
  }

  /* Legacy wrapper */
  function getGearRecommendation(kts, sports) {
    return getGearForWeight(kts, 80, sports);
  }

  /* Build visual nav timeline — hourly strip for today */
  function buildNavTimeline(forecast) {
    if (!forecast || !forecast[0] || !forecast[0].hours) return '';
    var today = forecast[0];
    var nowHour = new Date().getHours();
    var html =
      '<div class="nav-timeline">' +
        '<div class="nav-tl-header">' +
          '<span class="nav-tl-title">Ventana de hoy</span>' +
          '<span class="nav-tl-legend">' +
            '<span class="ntl-dot" style="background:var(--w-good)"></span>+12' +
            '<span class="ntl-dot" style="background:var(--w-mid)"></span>7–12' +
            '<span class="ntl-dot" style="background:var(--w-low)"></span>&lt;7' +
          '</span>' +
        '</div>' +
        '<div class="nav-tl-strip">';
    today.hours.forEach(function (h) {
      var lv = windLevel(h.kts);
      var isPast = h.hour < nowHour;
      var isNow = h.hour === nowHour;
      var cls = 'ntl-cell' + (isPast ? ' ntl-past' : '') + (isNow ? ' ntl-now' : '');
      html += '<div class="' + cls + '" style="background:' + windColor(lv) + '" title="' + String(h.hour).padStart(2, '0') + ':00 — ' + h.kts + ' kts ' + degreesToCardinal(h.dir) + '"></div>';
    });
    html +=
        '</div>' +
        '<div class="nav-tl-hours">' +
          '<span>00</span><span>06</span><span>12</span><span>18</span><span>23</span>' +
        '</div>' +
      '</div>';
    return html;
  }

  /* Build gear calculator HTML */
  function buildGearCalcHTML(kts, weight, sports) {
    var gear = getGearForWeight(kts, weight, sports);
    if (gear.length === 0) return '<div class="gc-no-wind">Viento insuficiente para calcular equipo</div>';
    return gear.map(function (g) {
      return '<div class="gear-item"><span class="gear-sport">' + g.sport + '</span><span class="gear-size">' + g.size + '</span></div>';
    }).join('');
  }

  /* Wind trend — next 3h vs current */
  function getWindTrend(wind) {
    if (!wind || !wind.forecast || !wind.forecast[0]) return null;
    var now = new Date();
    var h = now.getHours();
    var today = wind.forecast[0];
    var next = today.hours.filter(function (x) { return x.hour > h && x.hour <= h + 3; });
    if (next.length === 0 && wind.forecast[1]) {
      next = wind.forecast[1].hours.filter(function (x) { return x.hour <= 3; });
    }
    if (next.length === 0) return null;
    var avg = next.reduce(function (s, x) { return s + x.kts; }, 0) / next.length;
    var diff = avg - wind.kts;
    if (diff > 3)  return { text: 'Subiendo', icon: '↑', cls: 'trend-up' };
    if (diff < -3) return { text: 'Bajando', icon: '↓', cls: 'trend-down' };
    return { text: 'Estable', icon: '→', cls: 'trend-stable' };
  }

  /* Sport-specific navigability verdict */
  function getSportVerdicts(kts, sports) {
    return sports.map(function (sp) {
      var t = SPORT_THRESHOLDS[sp];
      if (!t) return null;
      var status;
      if (kts >= t.good) status = { text: 'Óptimo', cls: 'verdict-good' };
      else if (kts >= t.min) status = { text: 'Navegable', cls: 'verdict-ok' };
      else status = { text: 'Insuficiente', cls: 'verdict-low' };
      return { sport: t.label, min: t.min, good: t.good, status: status };
    }).filter(function (x) { return x !== null; });
  }

  function consistencyLabel(kts, gusts) {
    var ratio = gusts / Math.max(kts, 1);
    if (ratio <= 1.4) return { text: 'Estable', cls: 'consistency-stable' };
    if (ratio <= 1.8) return { text: 'Racha moderada', cls: 'consistency-gusty' };
    return { text: 'Irregular', cls: 'consistency-erratic' };
  }

  /* Micro forecast: next peak or today's range for the spot list */
  function getMicroForecast(wind) {
    if (!wind || !wind.forecast || wind.forecast.length === 0) return '';
    var now = new Date();
    var currentHour = now.getHours();
    var today = wind.forecast[0];
    if (!today || !today.hours) return '';

    // Find peak in remaining hours today
    var peakKts = 0;
    var peakHour = -1;
    today.hours.forEach(function (h) {
      if (h.hour > currentHour && h.kts > peakKts) {
        peakKts = h.kts;
        peakHour = h.hour;
      }
    });

    if (peakKts > wind.kts && peakKts >= 10) {
      return '↑ ' + peakKts + ' a las ' + peakHour + 'h';
    }

    // Show today's range
    var ktsValues = today.hours.map(function (h) { return h.kts; });
    var min = Math.min.apply(null, ktsValues);
    var max = Math.max.apply(null, ktsValues);
    if (max > min + 3) {
      return min + '–' + max + ' kts hoy';
    }
    return '';
  }

  /* Navigability window: find hours where kts >= 12 today */
  function getNavWindow(wind) {
    if (!wind || !wind.forecast || wind.forecast.length === 0) return null;
    var now = new Date();
    var currentHour = now.getHours();
    var results = [];

    wind.forecast.forEach(function (day, di) {
      if (!day.hours) return;
      var label = getDayLabel(day.date, di);
      var windows = [];
      var current = [];

      day.hours.forEach(function (h) {
        // For today, only consider remaining hours
        if (di === 0 && h.hour < currentHour) return;
        if (h.kts >= 12) {
          current.push(h);
        } else {
          if (current.length >= 2) {
            windows.push({
              from: current[0].hour,
              to: current[current.length - 1].hour + 1,
              maxKts: Math.max.apply(null, current.map(function (c) { return c.kts; }))
            });
          }
          current = [];
        }
      });
      if (current.length >= 2) {
        windows.push({
          from: current[0].hour,
          to: current[current.length - 1].hour + 1,
          maxKts: Math.max.apply(null, current.map(function (c) { return c.kts; }))
        });
      }

      if (windows.length > 0) {
        results.push({ label: label, windows: windows });
      }
    });

    return results.length > 0 ? results : null;
  }

  /* -----------------------------------------------------------------------
     SCORE
     ----------------------------------------------------------------------- */
  function isWindInRange(dirDeg, bestDir) {
    if (!bestDir) return true;
    var from = bestDir[0];
    var to = bestDir[1];
    if (from === 0 && to === 360) return true;
    if (from <= to) return dirDeg >= from && dirDeg <= to;
    return dirDeg >= from || dirDeg <= to;
  }

  /* Direction favorability: ON / CROSS / OFF */
  function getDirectionFavorability(windDirDeg, bestDir) {
    if (!bestDir || (bestDir[0] === 0 && bestDir[1] === 360)) return { label: 'ON', cls: 'fav-on' };
    var from = bestDir[0], to = bestDir[1];
    var center;
    if (from <= to) {
      center = (from + to) / 2;
    } else {
      center = ((from + to + 360) / 2) % 360;
    }
    var diff = Math.abs(windDirDeg - center);
    if (diff > 180) diff = 360 - diff;
    if (diff <= 45)  return { label: 'ON', cls: 'fav-on' };
    if (diff <= 90)  return { label: 'CROSS', cls: 'fav-cross' };
    return { label: 'OFF', cls: 'fav-off' };
  }

  /* Animated count-up for wind numbers */
  function countUp(el, target, duration) {
    var start = 0;
    var startTime = null;
    function step(ts) {
      if (!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function calcScore(wind, spot) {
    if (!wind) return null;
    var ws = Math.min(wind.kts / 18, 1) * 50;
    var ds = isWindInRange(wind.dirDeg, spot.bestDir) ? 30 : 8;
    var ratio = wind.gusts / Math.max(wind.kts, 1);
    var cs;
    if (ratio <= 1.3) cs = 20;
    else if (ratio <= 1.5) cs = 15;
    else if (ratio <= 1.8) cs = 10;
    else cs = 4;
    return Math.round(ws + ds + cs);
  }

  function scoreLabel(score) {
    if (score >= 75) return { text: 'Óptimo', cls: 'score-optimal' };
    if (score >= 50) return { text: 'Bueno', cls: 'score-good' };
    if (score >= 30) return { text: 'Regular', cls: 'score-fair' };
    return { text: 'Flojo', cls: 'score-low' };
  }

  /* -----------------------------------------------------------------------
     PANE NAVIGATION
     ----------------------------------------------------------------------- */
  function showPane(n) {
    currentPane = n;
    pane0.classList.toggle('active', n === 0);
    pane1.classList.toggle('active', n === 1);
    pane2.classList.toggle('active', n === 2);

    viewport.classList.remove('depth-0', 'depth-1', 'depth-2');
    viewport.classList.add('depth-' + n);

    updateBreadcrumb();
  }

  function updateBreadcrumb() {
    var parts = [];
    if (currentPane >= 1 && currentProvince) {
      var label = currentProvince === '__nearby' ? 'Cerca tuyo'
        : currentProvince === '__favorites' ? 'Favoritos'
        : PROVINCES[currentProvince] || currentProvince;
      parts.push({ label: label, action: function () { showPane(1); } });
    }
    if (currentPane >= 2 && currentSpotData) {
      parts.push({ label: currentSpotData.spot.name, action: null });
    }

    breadcrumb.innerHTML = '';
    parts.forEach(function (p, i) {
      if (i > 0) {
        var sep = document.createElement('span');
        sep.className = 'bc-sep';
        sep.textContent = '/';
        breadcrumb.appendChild(sep);
      }
      var item = document.createElement('button');
      item.className = 'bc-item' + (i === parts.length - 1 ? ' current' : '');
      item.textContent = p.label;
      if (p.action && i < parts.length - 1) {
        item.addEventListener('click', p.action);
      }
      breadcrumb.appendChild(item);
    });
  }

  function setGradientHue(hue) {
    document.documentElement.style.setProperty('--grad-hue', hue);
  }

  /* -----------------------------------------------------------------------
     API: Open-Meteo
     ----------------------------------------------------------------------- */
  function fetchWind(spots) {
    var lats = spots.map(function (s) { return s.lat; }).join(',');
    var lngs = spots.map(function (s) { return s.lng; }).join(',');

    var url = 'https://api.open-meteo.com/v1/forecast'
      + '?latitude=' + lats
      + '&longitude=' + lngs
      + '&current=wind_speed_10m,wind_direction_10m,wind_gusts_10m,temperature_2m,relative_humidity_2m,pressure_msl'
      + '&hourly=wind_speed_10m,wind_direction_10m,wind_gusts_10m,temperature_2m'
      + '&wind_speed_unit=kn'
      + '&timezone=auto'
      + '&forecast_days=3';

    return fetch(url)
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (!Array.isArray(data)) data = [data];
        return data.map(function (d) {
          var c = d.current;
          var hourly = d.hourly || {};
          var times = hourly.time || [];
          var winds = hourly.wind_speed_10m || [];
          var dirs = hourly.wind_direction_10m || [];
          var gusts = hourly.wind_gusts_10m || [];
          var temps = hourly.temperature_2m || [];

          var dayMap = {};
          times.forEach(function (t, i) {
            var dateKey = t.substring(0, 10);
            if (!dayMap[dateKey]) dayMap[dateKey] = { date: dateKey, hours: [] };
            dayMap[dateKey].hours.push({
              hour: new Date(t).getHours(),
              kts: Math.round(winds[i]),
              dir: Math.round(dirs[i]),
              gusts: Math.round(gusts[i]),
              temp: Math.round(temps[i])
            });
          });

          var forecast = Object.keys(dayMap).map(function (key) { return dayMap[key]; });

          return {
            kts: Math.round(c.wind_speed_10m),
            gusts: Math.round(c.wind_gusts_10m),
            dir: degreesToCardinal(c.wind_direction_10m),
            dirDeg: c.wind_direction_10m,
            temp: Math.round(c.temperature_2m),
            humidity: Math.round(c.relative_humidity_2m),
            pressure: Math.round(c.pressure_msl),
            forecast: forecast
          };
        });
      });
  }

  function fetchMarine(spots) {
    var coastalSpots = [];
    var coastalIndices = [];
    spots.forEach(function (s, i) {
      if (isCoastal(s.water)) {
        coastalSpots.push(s);
        coastalIndices.push(i);
      }
    });

    if (coastalSpots.length === 0) {
      return Promise.resolve(new Array(spots.length).fill(null));
    }

    var lats = coastalSpots.map(function (s) { return s.lat; }).join(',');
    var lngs = coastalSpots.map(function (s) { return s.lng; }).join(',');

    var url = 'https://marine-api.open-meteo.com/v1/marine'
      + '?latitude=' + lats
      + '&longitude=' + lngs
      + '&current=wave_height,wave_direction,wave_period,swell_wave_height,swell_wave_period,swell_wave_direction,sea_surface_temperature';

    return fetch(url)
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (!Array.isArray(data)) data = [data];
        var result = new Array(spots.length).fill(null);
        data.forEach(function (d, ci) {
          var c = d.current;
          result[coastalIndices[ci]] = {
            waveH: c.wave_height,
            waveDir: degreesToCardinal(c.wave_direction),
            wavePeriod: c.wave_period,
            swellH: c.swell_wave_height,
            swellDir: degreesToCardinal(c.swell_wave_direction),
            swellPeriod: c.swell_wave_period,
            waterTemp: c.sea_surface_temperature != null ? Math.round(c.sea_surface_temperature) : null
          };
        });
        return result;
      })
      .catch(function () {
        return new Array(spots.length).fill(null);
      });
  }

  /* -----------------------------------------------------------------------
     RENDER — Spots list (Pane 1)
     ----------------------------------------------------------------------- */
  function renderSpots(spots, windData, marineData, presorted) {
    lastRender = { spots: spots, windData: windData, marineData: marineData };

    var merged = spots.map(function (s, i) {
      return { spot: s, wind: windData ? windData[i] : null, marine: marineData ? marineData[i] : null, idx: i };
    });

    if (windData && !presorted) {
      merged.sort(function (a, b) { return b.wind.kts - a.wind.kts; });
    }

    spotsList.innerHTML = merged.map(function (item, rank) {
      var s = item.spot;
      var w = item.wind;
      var spotProvince = s._province || currentProvince;
      var lv = w ? windLevel(w.kts) : null;
      var glowCls = (lv === 'good') ? ' wind-glow' : '';
      var arrowSvg = '<span class="spot-wind-arrow" style="transform:rotate(' + (w ? w.dirDeg : 0) + 'deg)">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' +
          '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>' +
        '</svg></span>';

      var micro = w ? getMicroForecast(w) : '';
      var microHTML = micro ? '<span class="spot-wind-micro">' + micro + '</span>' : '';
      var trend = w ? getWindTrend(w) : null;
      var trendHTML = trend ? '<span class="spot-wind-trend ' + trend.cls + '">' + trend.icon + '</span>' : '';

      // Direction favorability badge
      var fav = w ? getDirectionFavorability(w.dirDeg, s.bestDir) : null;
      var favBadgeHTML = fav ? '<span class="dir-fav-badge ' + fav.cls + '">' + fav.label + '</span>' : '';

      // Wind hero (big number) + secondary wind info
      var windHeroHTML = w
        ? '<div class="spot-wind-hero">' +
            '<span class="spot-wind-kts' + glowCls + '" style="color:' + windColor(lv) + '" data-kts="' + w.kts + '">' + w.kts + '</span>' +
            '<span class="spot-wind-unit">kts</span>' +
            trendHTML +
          '</div>'
        : '<div class="spot-wind-hero">' +
            '<span class="skel-block skel-kts-big"></span>' +
          '</div>';

      var windMetaHTML = w
        ? '<div class="spot-wind-meta">' +
            '<span class="spot-wind-dir">' + w.dir + '</span>' +
            arrowSvg +
            favBadgeHTML +
            microHTML +
          '</div>'
        : '';

      var topClass = (windData && rank < 3) ? ' top-spot' : '';
      var regionText = s.region;
      if (s._province && PROVINCES[s._province]) {
        regionText = PROVINCES[s._province] + ' · ' + s.region;
      }
      if (s._dist != null) {
        regionText += ' · ' + s._dist + ' km';
      }

      // Favorite heart
      var isFav = window.SoplaAuth && window.SoplaAuth.isFavorite(spotProvince, s.name);
      var favCls = isFav ? 'spot-fav active' : 'spot-fav';
      var favHTML = '<button class="' + favCls + '" data-fav-province="' + spotProvince + '" data-fav-name="' + s.name + '">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>' +
        '</svg></button>';

      var tagsHTML = s.sports.map(function (sp) {
        return '<span class="spot-tag">' + sp + '</span>';
      }).join('');

      return '<div class="spot-row' + topClass + '" data-idx="' + item.idx + '" data-sports="' + s.sports.join(',') + '" data-level="' + s.level + '" style="animation-delay:' + (rank * 0.06) + 's">' +
        '<div class="spot-line-top">' +
          '<span class="spot-rank">' + String(rank + 1).padStart(2, '0') + '</span>' +
          '<span class="spot-name">' + s.name + '</span>' +
          windHeroHTML +
          favHTML +
        '</div>' +
        '<div class="spot-line-bot">' +
          '<span class="spot-region">' + regionText + '</span>' +
          '<div class="spot-tags">' + tagsHTML + '</div>' +
          windMetaHTML +
        '</div>' +
      '</div>';
    }).join('');

    // Animate wind numbers counting up
    requestAnimationFrame(function () {
      spotsList.querySelectorAll('.spot-wind-kts[data-kts]').forEach(function (el) {
        var target = parseInt(el.dataset.kts, 10);
        if (!isNaN(target) && target > 0) countUp(el, target, 600);
      });
    });
  }

  /* -----------------------------------------------------------------------
     RENDER — Spot detail (Pane 2)
     ----------------------------------------------------------------------- */
  function buildForecastHTML(forecast) {
    if (!forecast || forecast.length === 0) return '';
    var now = new Date();
    var currentHour = now.getHours();
    var todayStr = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');

    return '<div class="forecast">' +
      forecast.map(function (day, di) {
        var hours = day.hours;
        var ktsValues = hours.map(function (h) { return h.kts; });
        var maxKts = Math.max.apply(null, ktsValues);
        var minKts = Math.min.apply(null, ktsValues);
        var chartMax = Math.max(maxKts, 1);
        var bestWindow = getBestWindow(hours);
        var label = getDayLabel(day.date, di);
        var rangeColor = maxKts >= 12 ? 'var(--w-good)' : maxKts >= 7 ? 'var(--w-mid)' : 'var(--w-low)';
        var isToday = day.date === todayStr;

        var header =
          '<div class="fc-day-header">' +
            '<span class="fc-day-label">' + label + '</span>' +
            '<span class="fc-day-range" style="color:' + rangeColor + '">' + minKts + '–' + maxKts + ' kts</span>' +
            (bestWindow ? '<span class="fc-day-best">▸ ' + bestWindow + '</span>' : '') +
          '</div>';

        var bars = hours.map(function (h) {
          var barH = Math.max(2, Math.round((h.kts / chartMax) * 32));
          var lv = windLevel(h.kts);
          var color = windColor(lv);
          var nowCls = (isToday && h.hour === currentHour) ? ' fc-bar-now' : '';
          var pastCls = (isToday && h.hour < currentHour) ? ' fc-bar-past' : '';
          return '<div class="fc-bar' + nowCls + pastCls + '" style="height:' + barH + 'px;background:' + color + ';animation-delay:' + (0.1 + h.hour * 0.01) + 's" title="' + String(h.hour).padStart(2, '0') + ':00 — ' + h.kts + ' kts ' + degreesToCardinal(h.dir) + '"></div>';
        }).join('');

        var labels = hours.map(function (h) {
          if (h.hour % 6 === 0) {
            return '<span class="fc-hour-label">' + String(h.hour).padStart(2, '0') + '</span>';
          }
          return '<span class="fc-hour-label"></span>';
        }).join('');

        return '<div class="fc-day">' +
          header +
          '<div class="fc-chart">' + bars + '</div>' +
          '<div class="fc-hours">' + labels + '</div>' +
        '</div>';
      }).join('') +
    '</div>';
  }

  /* Smart summary — single line that answers "can I ride?" */
  function buildSmartSummary(wind, spot, trend, shore, fav, con) {
    var parts = [];
    var cls = 'summary-low';
    var icon = '○';
    var bestVerdict = null;

    // Find best sport verdict
    var verdicts = getSportVerdicts(wind.kts, spot.sports);
    verdicts.forEach(function (v) {
      if (!bestVerdict || (v.status.cls === 'verdict-good' && bestVerdict.status.cls !== 'verdict-good') ||
          (v.status.cls === 'verdict-ok' && bestVerdict.status.cls === 'verdict-low')) {
        bestVerdict = v;
      }
    });

    if (bestVerdict) {
      if (bestVerdict.status.cls === 'verdict-good') {
        cls = 'summary-good';
        icon = '◉';
        parts.push(bestVerdict.status.text + ' para ' + bestVerdict.sport.toLowerCase());
      } else if (bestVerdict.status.cls === 'verdict-ok') {
        cls = 'summary-ok';
        icon = '◎';
        parts.push('Navegable para ' + bestVerdict.sport.toLowerCase());
      } else {
        parts.push('Viento insuficiente');
      }
    }

    // Shore info
    if (shore) {
      parts.push(shore.text.toLowerCase());
    } else if (fav) {
      parts.push('dirección ' + fav.label.toLowerCase());
    }

    // Consistency
    if (con.cls === 'consistency-erratic') {
      parts.push('rachas irregulares');
    } else if (con.cls === 'consistency-stable') {
      parts.push('viento estable');
    }

    // Trend / micro forecast for actionable info
    if (trend && trend.cls === 'trend-up') {
      var micro = getMicroForecast(wind);
      if (micro) {
        parts.push(micro);
      } else {
        parts.push('subiendo');
      }
    } else if (trend && trend.cls === 'trend-down') {
      parts.push('bajando');
    }

    return { text: parts.join(' · '), cls: cls, icon: icon };
  }

  function renderDetail(spot, wind, marine, province) {
    currentSpotData = { spot: spot, wind: wind, marine: marine, province: province };

    pane2Title.innerHTML = '';
    pane2Meta.textContent = '';

    if (!wind) {
      spotDetail.innerHTML = renderEmptyState('wind', 'Cargando datos...', 'Consultando condiciones en ' + spot.name);
      return;
    }

    var lv = windLevel(wind.kts);
    var con = consistencyLabel(wind.kts, wind.gusts);
    var trend = getWindTrend(wind);
    var shore = getShoreRelation(wind.dirDeg, spot.name);
    var fav = getDirectionFavorability(wind.dirDeg, spot.bestDir);

    var html = '';

    // ===================== HEADER BAR =====================
    html +=
      '<div class="detail-header">' +
        '<button class="pane-back detail-back-btn" id="detailBackBtn">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>' +
        '</button>' +
        '<div class="detail-header-info">' +
          '<div class="detail-header-name">' + spot.name + '</div>' +
          '<div class="detail-header-loc">' + spot.region + ' \u00b7 ' + (PROVINCES[province] || '') + '</div>' +
          '<div class="detail-header-tags">' +
            spot.sports.map(function (sp) { return '<span class="detail-etag">' + sp + '</span>'; }).join('') +
            '<span class="detail-etag detail-etag-water">' + spot.water + '</span>' +
            '<span class="detail-etag detail-etag-level">' + LEVEL_LABELS[spot.level] + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="detail-header-actions">' +
          '<a class="detail-action-btn" href="' + mapsUrl(spot.lat, spot.lng) + '" target="_blank" rel="noopener" title="Google Maps">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>' +
          '</a>' +
          '<button class="detail-action-btn" data-share-province="' + province + '" data-share-name="' + spot.name + '" title="Compartir">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>' +
          '</button>' +
          '<button class="detail-action-btn detail-action-wa" data-wa-province="' + province + '" data-wa-name="' + spot.name + '" title="Compartir por WhatsApp">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>';

    // ===================== WIND HERO (always visible) =====================
    var summary = buildSmartSummary(wind, spot, trend, shore, fav, con);
    html +=
      '<div class="detail-hero-zone">' +
        '<div class="detail-summary ' + summary.cls + '">' +
          '<span class="summary-icon">' + summary.icon + '</span>' +
          '<span class="summary-text">' + summary.text + '</span>' +
        '</div>' +
        '<div class="detail-wind-hero">' +
          '<div class="detail-wind-row">' +
            '<div class="detail-wind-big" style="color:' + windColor(lv) + '">' +
              '<span class="dwb-kts" data-kts="' + wind.kts + '">' + wind.kts + '</span>' +
              '<span class="dwb-unit">kts</span>' +
              (trend ? '<span class="dwb-trend ' + trend.cls + '">' + trend.icon + ' ' + trend.text + '</span>' : '') +
            '</div>' +
            '<div class="detail-compass" title="' + wind.dir + ' (' + Math.round(wind.dirDeg) + '\u00b0)">' +
              '<svg class="compass-ring" viewBox="0 0 64 64">' +
                '<circle cx="32" cy="32" r="29" fill="none" stroke="var(--white-06)" stroke-width="1"/>' +
                '<text x="32" y="10" text-anchor="middle" font-size="7" fill="var(--white-20)" font-family="var(--font-mono)">N</text>' +
                '<text x="56" y="35" text-anchor="middle" font-size="7" fill="var(--white-10)" font-family="var(--font-mono)">E</text>' +
                '<text x="32" y="60" text-anchor="middle" font-size="7" fill="var(--white-10)" font-family="var(--font-mono)">S</text>' +
                '<text x="8" y="35" text-anchor="middle" font-size="7" fill="var(--white-10)" font-family="var(--font-mono)">W</text>' +
              '</svg>' +
              '<svg class="compass-arrow" viewBox="0 0 24 24" style="transform:rotate(' + wind.dirDeg + 'deg)">' +
                '<path d="M12 2 L15 10 L12 8 L9 10 Z" fill="' + windColor(lv) + '" opacity=".9"/>' +
                '<path d="M12 22 L9 14 L12 16 L15 14 Z" fill="var(--white-10)"/>' +
              '</svg>' +
              '<span class="compass-label">' + wind.dir + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="detail-wind-status">' +
            '<span class="dir-fav-badge ' + fav.cls + '">' + fav.label + '</span>' +
            '<span class="dwm-gusts">R\u00e1fagas ' + wind.gusts + ' kts</span>' +
            '<span class="dwm-sep">\u00b7</span>' +
            '<span class="detail-consistency ' + con.cls + '">' + con.text + '</span>' +
            (shore ? '<span class="dwm-sep">\u00b7</span><span class="detail-shore ' + shore.cls + (shore.warn ? ' shore-warn' : '') + '">' + shore.icon + ' ' + shore.text + '</span>' : '') +
          '</div>' +
        '</div>' +
        (shore && shore.warn ?
          '<div class="detail-shore-warning">' +
            '<span class="shore-warn-icon">\u26a0</span>' +
            '<span class="shore-warn-text">Viento ' + shore.text.toLowerCase() + ' \u2014 precauci\u00f3n. Revis\u00e1 las condiciones antes de entrar y avis\u00e1 a alguien.</span>' +
          '</div>' : '') +
      '</div>';

    // ===================== TABS =====================
    html +=
      '<div class="detail-tabs">' +
        '<button class="detail-tab active" data-dtab="timeline">Hoy</button>' +
        '<button class="detail-tab" data-dtab="forecast">Pron\u00f3stico</button>' +
        '<button class="detail-tab" data-dtab="sports">Deportes</button>' +
        '<button class="detail-tab" data-dtab="conditions">Condiciones</button>' +
      '</div>';

    html += '<div class="detail-tab-content">';

    // --- TAB: TIMELINE (Hoy) ---
    html += '<div class="detail-tab-panel active" data-panel="timeline">';
    html += buildNavTimeline(wind.forecast);
    var navWindows = getNavWindow(wind);
    if (navWindows) {
      html += '<div class="detail-section-label" style="margin-top:.8rem">Ventanas navegables</div>';
      html += '<div class="detail-nav-windows">';
      navWindows.forEach(function (day) {
        day.windows.forEach(function (w) {
          html +=
            '<div class="nav-window">' +
              '<span class="nw-label">' + day.label + '</span>' +
              '<span class="nw-time">' + w.from + ':00 \u2013 ' + w.to + ':00</span>' +
              '<span class="nw-peak">pico ' + w.maxKts + ' kts</span>' +
            '</div>';
        });
      });
      html += '</div>';
    } else {
      html +=
        '<div class="detail-nav-windows" style="margin-top:.8rem">' +
          '<div class="nav-window nav-window-none">' +
            '<span class="nw-label">Sin ventana navegable</span>' +
            '<span class="nw-time">Viento < 12 kts en los pr\u00f3ximos 3 d\u00edas</span>' +
          '</div>' +
        '</div>';
    }
    html += '</div>';

    // --- TAB: FORECAST ---
    html += '<div class="detail-tab-panel" data-panel="forecast">';
    if (wind.forecast && wind.forecast.length > 0) {
      html += buildForecastHTML(wind.forecast);
    } else {
      html += '<div class="gc-no-wind">Sin datos de pron\u00f3stico</div>';
    }
    html += '</div>';

    // --- TAB: SPORTS + GEAR ---
    html += '<div class="detail-tab-panel" data-panel="sports">';
    var verdicts = getSportVerdicts(wind.kts, spot.sports);
    if (verdicts.length > 0) {
      html += '<div class="detail-verdicts">';
      verdicts.forEach(function (v) {
        html +=
          '<div class="verdict-chip ' + v.status.cls + '">' +
            '<span class="verdict-sport">' + v.sport + '</span>' +
            '<span class="verdict-status">' + v.status.text + '</span>' +
            '<span class="verdict-range">' + v.min + '+ nav \u00b7 ' + v.good + '+ \u00f3ptimo</span>' +
          '</div>';
      });
      html += '</div>';
    }
    html +=
      '<div class="detail-section-label" style="margin-top:1rem">Equipo recomendado</div>' +
      '<div class="gear-calc">' +
        '<div class="gc-inputs">' +
          '<div class="gc-field">' +
            '<label class="gc-label">Tu peso</label>' +
            '<div class="gc-input-wrap">' +
              '<input type="text" inputmode="numeric" pattern="[0-9]*" class="gc-input" id="gcWeight" value="' + (localStorage.getItem('sopla-weight') || '80') + '" min="40" max="150" step="5">' +
              '<span class="gc-unit">kg</span>' +
            '</div>' +
          '</div>' +
          '<div class="gc-field">' +
            '<label class="gc-label">Viento</label>' +
            '<div class="gc-input-wrap">' +
              '<input type="text" inputmode="numeric" pattern="[0-9]*" class="gc-input" id="gcWind" value="' + wind.kts + '" min="5" max="50" step="1">' +
              '<span class="gc-unit">kts</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="gc-results" id="gcResults">' +
          buildGearCalcHTML(wind.kts, parseInt(localStorage.getItem('sopla-weight'), 10) || 80, spot.sports) +
        '</div>' +
      '</div>';
    html += '</div>';

    // --- TAB: CONDITIONS ---
    html += '<div class="detail-tab-panel" data-panel="conditions">';
    var condItems = '';
    if (marine) {
      condItems +=
        '<div class="detail-item">' +
          '<span class="detail-label">Olas</span>' +
          '<span class="detail-value detail-value-big">' + marine.waveH.toFixed(1) + ' m</span>' +
        '</div>' +
        '<div class="detail-item">' +
          '<span class="detail-label">Per\u00edodo</span>' +
          '<span class="detail-value detail-value-big">' + marine.wavePeriod.toFixed(1) + ' s</span>' +
        '</div>' +
        '<div class="detail-item">' +
          '<span class="detail-label">Swell</span>' +
          '<span class="detail-value detail-value-big">' + marine.swellH.toFixed(1) + ' m \u00b7 ' + marine.swellDir + '</span>' +
        '</div>';
      if (marine.waterTemp != null) {
        condItems +=
          '<div class="detail-item">' +
            '<span class="detail-label">Temp. agua</span>' +
            '<span class="detail-value detail-value-big">' + marine.waterTemp + '\u00b0C</span>' +
          '</div>';
      }
    }
    condItems +=
      '<div class="detail-item">' +
        '<span class="detail-label">Temperatura</span>' +
        '<span class="detail-value">' + wind.temp + '\u00b0C</span>' +
      '</div>' +
      '<div class="detail-item">' +
        '<span class="detail-label">Humedad</span>' +
        '<span class="detail-value">' + wind.humidity + '%</span>' +
      '</div>' +
      '<div class="detail-item">' +
        '<span class="detail-label">Presi\u00f3n</span>' +
        '<span class="detail-value">' + wind.pressure + ' hPa</span>' +
      '</div>' +
      '<div class="detail-item">' +
        '<span class="detail-label">Mejor \u00e9poca</span>' +
        '<span class="detail-value">' + (BEST_SEASONS[province] || '\u2014') + '</span>' +
      '</div>';
    html += '<div class="detail-grid">' + condItems + '</div>';
    html += '</div>';

    html += '</div>'; // end tab-content

    // ===================== PREV / NEXT SPOT NAV =====================
    var prevSpot = getAdjacentSpot(-1);
    var nextSpot = getAdjacentSpot(1);
    html += '<div class="detail-spot-nav">';
    if (prevSpot) {
      html +=
        '<button class="detail-spot-nav-btn nav-prev" data-spot-nav="-1">' +
          '<span class="detail-nav-arrow">\u2190</span>' +
          '<span class="detail-nav-spot-name">' + prevSpot.name + '</span>' +
        '</button>';
    } else {
      html += '<button class="detail-spot-nav-btn nav-prev" disabled><span class="detail-nav-arrow">\u2190</span></button>';
    }
    if (nextSpot) {
      html +=
        '<button class="detail-spot-nav-btn nav-next" data-spot-nav="1">' +
          '<span class="detail-nav-spot-name">' + nextSpot.name + '</span>' +
          '<span class="detail-nav-arrow">\u2192</span>' +
        '</button>';
    } else {
      html += '<button class="detail-spot-nav-btn nav-next" disabled><span class="detail-nav-arrow">\u2192</span></button>';
    }
    html += '</div>';

    spotDetail.innerHTML = html;

    // Back button in detail header
    var detailBackBtn = spotDetail.querySelector('#detailBackBtn');
    if (detailBackBtn) {
      detailBackBtn.addEventListener('click', function () {
        pane2Back.click();
      });
    }

    // Tab switching
    spotDetail.querySelectorAll('.detail-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.dataset.dtab;
        spotDetail.querySelectorAll('.detail-tab').forEach(function (t) { t.classList.toggle('active', t.dataset.dtab === target); });
        spotDetail.querySelectorAll('.detail-tab-panel').forEach(function (p) { p.classList.toggle('active', p.dataset.panel === target); });
      });
    });

    // Gear calculator interactivity
    var gcWeight = spotDetail.querySelector('#gcWeight');
    var gcWind = spotDetail.querySelector('#gcWind');
    if (gcWeight && gcWind) {
      var calcSports = spot.sports;
      function updateGearCalc() {
        var w = parseInt(gcWeight.value, 10) || 80;
        var k = parseInt(gcWind.value, 10) || 0;
        localStorage.setItem('sopla-weight', w);
        var el = spotDetail.querySelector('#gcResults');
        if (el) el.innerHTML = buildGearCalcHTML(k, w, calcSports);
      }
      gcWeight.addEventListener('input', updateGearCalc);
      gcWind.addEventListener('input', updateGearCalc);

      // Prevent select-all on focus — place cursor at end instead
      function preventSelectAll(e) {
        var inp = e.target;
        setTimeout(function () {
          var len = inp.value.length;
          inp.setSelectionRange(len, len);
        }, 0);
      }
      gcWeight.addEventListener('focus', preventSelectAll);
      gcWind.addEventListener('focus', preventSelectAll);
    }

    // Prev/Next spot navigation
    spotDetail.querySelectorAll('[data-spot-nav]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var dir = parseInt(btn.dataset.spotNav, 10);
        navigateSpot(dir);
      });
    });

    // Count-up animation for detail kts
    requestAnimationFrame(function () {
      var ktsEl = spotDetail.querySelector('.dwb-kts[data-kts]');
      if (ktsEl) {
        var target = parseInt(ktsEl.dataset.kts, 10);
        if (!isNaN(target) && target > 0) countUp(ktsEl, target, 700);
      }
    });
  }

  /* Get adjacent spot for prev/next navigation */
  function getAdjacentSpot(direction) {
    if (!lastRender.spots || !currentSpotData) return null;
    var currentName = currentSpotData.spot.name;
    var idx = -1;
    for (var i = 0; i < lastRender.spots.length; i++) {
      if (lastRender.spots[i].name === currentName) { idx = i; break; }
    }
    if (idx === -1) return null;
    var targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= lastRender.spots.length) return null;
    return lastRender.spots[targetIdx];
  }

  /* Navigate to adjacent spot */
  function navigateSpot(direction) {
    if (!lastRender.spots || !currentSpotData) return;
    var currentName = currentSpotData.spot.name;
    var idx = -1;
    for (var i = 0; i < lastRender.spots.length; i++) {
      if (lastRender.spots[i].name === currentName) { idx = i; break; }
    }
    if (idx === -1) return;
    var targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= lastRender.spots.length) return;
    openSpot(targetIdx);
  }

  /* -----------------------------------------------------------------------
     SELECT PROVINCE — Opens Pane 1
     ----------------------------------------------------------------------- */
  function selectProvince(province) {
    currentProvince = province;
    suppressHash = true;
    location.hash = province;
    activeFilters = { sport: null, level: null };

    // Update search input
    searchInput.value = PROVINCES[province];
    searchClear.classList.remove('hidden');
    closeSearch();

    // Shift gradient hue
    var hue = PROVINCE_HUES[province] || 174;
    setGradientHue(hue);

    var spots = SPOTS[province].slice();

    pane1Title.innerHTML = 'Spots en <em>' + PROVINCES[province] + '</em>';

    // Use cache if available — instant render
    var cached = getCachedData(province);
    if (cached) {
      pane1Meta.innerHTML = liveMeta(spots.length + (spots.length === 1 ? ' spot' : ' spots'));
      renderSpots(spots, cached.wind, cached.marine);
      renderFilters(spots);
      showPane(1);
      if (pendingExpand) {
        openSpotByName(pendingExpand, spots, cached.wind, cached.marine);
        pendingExpand = null;
      }
      return;
    }

    pane1Meta.textContent = spots.length + (spots.length === 1 ? ' spot' : ' spots') + ' · cargando...';
    renderSpots(spots, null, null);
    renderFilters(spots);
    showPane(1);

    Promise.all([fetchWind(spots), fetchMarine(spots)])
      .then(function (results) {
        pane1Meta.innerHTML = liveMeta(spots.length + (spots.length === 1 ? ' spot' : ' spots'));
        renderSpots(spots, results[0], results[1]);
        if (pendingExpand) {
          openSpotByName(pendingExpand, spots, results[0], results[1]);
          pendingExpand = null;
        }
      })
      .catch(function () {
        pane1Meta.textContent = spots.length + (spots.length === 1 ? ' spot' : ' spots') + ' · sin datos de viento';
      });
  }

  /* -----------------------------------------------------------------------
     OPEN SPOT DETAIL — Opens Pane 2
     ----------------------------------------------------------------------- */
  function openSpot(idx) {
    if (!lastRender.spots) return;
    var spot = lastRender.spots[idx];
    if (!spot) return;
    var wind = lastRender.windData ? lastRender.windData[idx] : null;
    var marine = lastRender.marineData ? lastRender.marineData[idx] : null;
    var province = spot._province || currentProvince;

    renderDetail(spot, wind, marine, province);
    showPane(2);

    // Update hash
    var slug = spot.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9\-]/g, '');
    suppressHash = true;
    location.hash = province + '/' + slug;
  }

  function openSpotByName(name, spots, windData, marineData) {
    var slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9\-]/g, '');
    for (var i = 0; i < spots.length; i++) {
      var spotSlug = spots[i].name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9\-]/g, '');
      if (spotSlug === slug) {
        var wind = windData ? windData[i] : null;
        var marine = marineData ? marineData[i] : null;
        var province = spots[i]._province || currentProvince;
        renderDetail(spots[i], wind, marine, province);
        showPane(2);
        return;
      }
    }
  }

  /* -----------------------------------------------------------------------
     SMART SEARCH — Country / Region / Spot selector
     ----------------------------------------------------------------------- */
  function buildSearchIndex() {
    searchIndex = [];
    // Add countries
    Object.keys(COUNTRIES).forEach(function (code) {
      var c = COUNTRIES[code];
      searchIndex.push({ type: 'country', code: code, label: c.name, flag: c.flag, searchText: normalize(c.name) });
    });
    // Add regions (provinces)
    Object.keys(REGIONS).forEach(function (countryCode) {
      var regs = REGIONS[countryCode];
      var country = COUNTRIES[countryCode];
      Object.keys(regs).forEach(function (regCode) {
        searchIndex.push({
          type: 'region', code: regCode, countryCode: countryCode,
          label: regs[regCode],
          sub: country ? country.flag + ' ' + country.name : '',
          searchText: normalize(regs[regCode])
        });
      });
    });
    // Add spots
    Object.keys(SPOTS_BY_COUNTRY).forEach(function (countryCode) {
      var countrySpots = SPOTS_BY_COUNTRY[countryCode];
      var country = COUNTRIES[countryCode];
      Object.keys(countrySpots).forEach(function (regCode) {
        var regName = REGIONS[countryCode] ? REGIONS[countryCode][regCode] : regCode;
        countrySpots[regCode].forEach(function (spot) {
          searchIndex.push({
            type: 'spot', name: spot.name, regionCode: regCode, countryCode: countryCode,
            label: spot.name,
            sub: regName + (country ? ' · ' + country.flag : ''),
            sports: spot.sports,
            searchText: normalize(spot.name)
          });
        });
      });
    });
  }

  function normalize(str) {
    return str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function searchSpots(query) {
    if (!query || query.length < 1) return [];
    var q = normalize(query);
    var results = { countries: [], regions: [], spots: [] };

    searchIndex.forEach(function (item) {
      var idx = item.searchText.indexOf(q);
      if (idx === -1) return;
      var entry = Object.assign({}, item, { matchIdx: idx });
      if (item.type === 'country') results.countries.push(entry);
      else if (item.type === 'region') results.regions.push(entry);
      else results.spots.push(entry);
    });

    // Sort: matches at start first, then alphabetical
    var sorter = function (a, b) {
      if (a.matchIdx !== b.matchIdx) return a.matchIdx - b.matchIdx;
      return a.label.localeCompare(b.label);
    };
    results.countries.sort(sorter);
    results.regions.sort(sorter);
    results.spots.sort(sorter);

    // Limit
    results.spots = results.spots.slice(0, 8);
    results.regions = results.regions.slice(0, 6);

    return results;
  }

  function highlightMatch(text, query) {
    if (!query) return text;
    var q = normalize(query);
    var nText = normalize(text);
    var idx = nText.indexOf(q);
    if (idx === -1) return text;
    return text.substring(0, idx) + '<mark>' + text.substring(idx, idx + query.length) + '</mark>' + text.substring(idx + query.length);
  }

  function renderSearchResults(results, query) {
    if (!results || (results.countries.length === 0 && results.regions.length === 0 && results.spots.length === 0)) {
      if (query && query.length > 0) {
        searchResults.innerHTML = '<div class="search-empty">Sin resultados</div>';
        searchWrap.classList.add('open');
      } else {
        closeSearch();
      }
      return;
    }

    var html = '';
    if (results.countries.length > 0) {
      html += '<div class="search-section">Países</div>';
      results.countries.forEach(function (c) {
        html += '<button class="search-result" data-search-type="country" data-search-code="' + c.code + '">' +
          '<span class="search-result-flag">' + c.flag + '</span>' +
          '<span class="search-result-name">' + highlightMatch(c.label, query) + '</span>' +
        '</button>';
      });
    }
    if (results.regions.length > 0) {
      html += '<div class="search-section">Provincias</div>';
      results.regions.forEach(function (r) {
        html += '<button class="search-result" data-search-type="region" data-search-code="' + r.code + '" data-search-country="' + r.countryCode + '">' +
          '<span class="search-result-name">' + highlightMatch(r.label, query) + '</span>' +
          '<span class="search-result-meta">' + r.sub + '</span>' +
        '</button>';
      });
    }
    if (results.spots.length > 0) {
      html += '<div class="search-section">Spots</div>';
      results.spots.forEach(function (s) {
        html += '<button class="search-result" data-search-type="spot" data-search-spot="' + s.name + '" data-search-region="' + s.regionCode + '" data-search-country="' + s.countryCode + '">' +
          '<span class="search-result-name">' + highlightMatch(s.label, query) + '</span>' +
          '<span class="search-result-meta">' + s.sub + '</span>' +
        '</button>';
      });
    }

    searchResults.innerHTML = html;
    searchWrap.classList.add('open');
    searchOpen = true;
  }

  function closeSearch() {
    searchWrap.classList.remove('open');
    searchResults.innerHTML = '';
    searchOpen = false;
  }

  function selectSpotDirect(countryCode, regionCode, spotName) {
    var countrySpots = SPOTS_BY_COUNTRY[countryCode];
    if (!countrySpots || !countrySpots[regionCode]) return;
    var spots = countrySpots[regionCode];
    var spot = null;
    for (var i = 0; i < spots.length; i++) {
      if (spots[i].name === spotName) { spot = spots[i]; break; }
    }
    if (!spot) return;
    // First select the province to load pane1 data
    selectProvince(regionCode);
    // Then open the spot detail
    pendingExpand = spotName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9\-]/g, '');
    var cached = getCachedData(regionCode);
    if (cached) {
      openSpotByName(pendingExpand, SPOTS[regionCode], cached.wind, cached.marine);
      pendingExpand = null;
    }
  }

  buildSearchIndex();

  // Search input events
  var searchDebounce = null;
  searchInput.addEventListener('input', function () {
    var val = searchInput.value.trim();
    searchClear.classList.toggle('hidden', val.length === 0);
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(function () {
      if (val.length === 0) {
        closeSearch();
        return;
      }
      var results = searchSpots(val);
      renderSearchResults(results, val);
    }, 120);
  });

  searchInput.addEventListener('focus', function () {
    var val = searchInput.value.trim();
    if (val.length > 0) {
      var results = searchSpots(val);
      renderSearchResults(results, val);
    }
  });

  // Close search on outside click
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.search-wrap') && searchOpen) {
      closeSearch();
    }
  });

  // Handle result clicks
  searchResults.addEventListener('click', function (e) {
    var result = e.target.closest('.search-result');
    if (!result) return;
    var type = result.dataset.searchType;

    if (type === 'region') {
      var regionCode = result.dataset.searchCode;
      selectProvince(regionCode);
    } else if (type === 'spot') {
      var spotName = result.dataset.searchSpot;
      var regionCode2 = result.dataset.searchRegion;
      var countryCode = result.dataset.searchCountry;
      searchInput.value = spotName;
      searchClear.classList.remove('hidden');
      closeSearch();
      selectSpotDirect(countryCode, regionCode2, spotName);
    } else if (type === 'country') {
      // For now, show all regions of the country — select first region
      searchInput.value = COUNTRIES[result.dataset.searchCode].name;
      searchClear.classList.remove('hidden');
      closeSearch();
    }
  });

  // Clear button
  searchClear.addEventListener('click', function (e) {
    e.stopPropagation();
    searchInput.value = '';
    searchClear.classList.add('hidden');
    closeSearch();
    if (currentPane > 0) {
      showPane(0);
      setGradientHue(174);
      currentProvince = null;
      activeFilters = { sport: null, level: null };
      suppressHash = true;
      location.hash = '';
    }
    searchInput.focus();
  });

  /* Nearby button */
  var nearbyBtn = document.getElementById('nearbyBtn');
  if (nearbyBtn) {
    nearbyBtn.addEventListener('click', function () {
      searchNearby();
    });
  }

  var bestBtn = document.getElementById('bestBtn');
  if (bestBtn) {
    bestBtn.addEventListener('click', function () {
      searchBestNow();
    });
  }

  var mapBtn = document.getElementById('mapBtn');
  if (mapBtn) {
    mapBtn.addEventListener('click', function () {
      openMap();
    });
  }

  /* -----------------------------------------------------------------------
     SPOT ROW CLICK → Open detail in Pane 2
     ----------------------------------------------------------------------- */
  spotsList.addEventListener('click', function (e) {
    if (e.target.closest('a')) return;
    if (e.target.closest('.spot-fav')) return;

    var row = e.target.closest('.spot-row');
    if (!row) return;

    // Find the actual index in lastRender.spots
    // The row has data-idx but after sorting the display order differs
    // We need to find by spot name
    var nameEl = row.querySelector('.spot-name');
    if (!nameEl || !lastRender.spots) return;

    var spotName = nameEl.textContent;
    for (var i = 0; i < lastRender.spots.length; i++) {
      if (lastRender.spots[i].name === spotName) {
        openSpot(i);
        return;
      }
    }
  });

  /* -----------------------------------------------------------------------
     BACK BUTTONS
     ----------------------------------------------------------------------- */
  pane1Back.addEventListener('click', function () {
    showPane(0);
    setGradientHue(174);
    currentProvince = null;
    suppressHash = true;
    location.hash = '';
  });

  pane2Back.addEventListener('click', function () {
    showPane(1);
    currentSpotData = null;
    if (currentProvince && currentProvince.indexOf('__') !== 0) {
      suppressHash = true;
      location.hash = currentProvince;
    }
  });

  /* Logo → Home */
  document.getElementById('logoHome').addEventListener('click', function (e) {
    e.preventDefault();
    if (currentPane > 0) {
      showPane(0);
      setGradientHue(174);
      currentProvince = null;
      currentSpotData = null;
      suppressHash = true;
      location.hash = '';
    }
  });

  /* -----------------------------------------------------------------------
     NEARBY SPOTS — Geolocation-based
     ----------------------------------------------------------------------- */
  function haversineKm(lat1, lng1, lat2, lng2) {
    var R = 6371;
    var dLat = (lat2 - lat1) * Math.PI / 180;
    var dLng = (lng2 - lng1) * Math.PI / 180;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function searchNearby() {
    currentProvince = '__nearby';
    suppressHash = true;
    location.hash = 'nearby';

    pane1Title.innerHTML = 'Spots <em>cerca tuyo</em>';
    pane1Meta.textContent = 'Obteniendo ubicación...';
    renderSpots([], null, null);
    showPane(1);

    if (!navigator.geolocation) {
      pane1Meta.textContent = 'Tu navegador no soporta geolocalización';
      return;
    }

    navigator.geolocation.getCurrentPosition(
      function (pos) {
        var userLat = pos.coords.latitude;
        var userLng = pos.coords.longitude;

        // Sort all spots by distance to user
        var withDist = allSpotsFlat.map(function (s, i) {
          return {
            spot: s,
            dist: haversineKm(userLat, userLng, s.lat, s.lng),
            wind: globalWindCache ? globalWindCache[i] : null,
            marine: globalMarineCache ? globalMarineCache[i] : null
          };
        });
        withDist.sort(function (a, b) { return a.dist - b.dist; });
        var nearest = withDist.slice(0, 10);

        // Add distance info to spot names for display
        nearest.forEach(function (item) {
          item.spot = Object.assign({}, item.spot);
          item.spot._dist = Math.round(item.dist);
        });

        pane1Meta.textContent = '10 spots más cercanos · por distancia';

        filtersWrap.innerHTML = '';

        if (globalWindCache) {
          renderSpots(
            nearest.map(function (x) { return x.spot; }),
            nearest.map(function (x) { return x.wind; }),
            nearest.map(function (x) { return x.marine; }),
            true
          );
        } else {
          var nearSpots = nearest.map(function (x) { return x.spot; });
          renderSpots(nearSpots, null, null);

          Promise.all([fetchWind(nearSpots), fetchMarine(nearSpots)])
            .then(function (results) {
              renderSpots(nearSpots, results[0], results[1], true);
            })
            .catch(function () {
              pane1Meta.textContent = '10 spots más cercanos · sin datos de viento';
            });
        }
      },
      function (err) {
        if (err.code === 1) {
          pane1Meta.textContent = 'Permiso de ubicación denegado';
          spotsList.innerHTML = renderEmptyState('location', 'Ubicación no disponible', 'Habilitá la ubicación en tu navegador para ver spots cercanos, o elegí una provincia.');
        } else {
          pane1Meta.textContent = 'No se pudo obtener tu ubicación';
        }
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  }


  /* -----------------------------------------------------------------------
     FILTERS
     ----------------------------------------------------------------------- */
  var SPORT_ICONS = {
    Kite: '<svg class="chip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L4 20h16L12 2z"/></svg>',
    Wind: '<svg class="chip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>',
    Wing: '<svg class="chip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12c5-7 15-7 20 0-5 7-15 7-20 0z"/></svg>',
    Surf: '<svg class="chip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 20c2-2 4-3 6-3s4 1 6 3 4 3 6 3"/><path d="M17 3c-3 4-5 8-5 13"/></svg>'
  };

  function renderFilters(spots) {
    var sports = {};
    var levels = {};
    spots.forEach(function (s) {
      s.sports.forEach(function (sp) { sports[sp] = true; });
      levels[s.level] = true;
    });

    var html = '<div class="filters">';
    Object.keys(sports).sort().forEach(function (sp) {
      var icon = SPORT_ICONS[sp] || '';
      html += '<button class="filter-chip filter-sport" data-filter-sport="' + sp + '">' + icon + sp + '</button>';
    });

    var hasLevels = ['all', 'inter', 'avanz'].some(function (lv) { return levels[lv]; });
    if (hasLevels && Object.keys(sports).length > 0) {
      html += '<span class="filter-sep"></span>';
    }

    ['all', 'inter', 'avanz'].forEach(function (lv) {
      if (levels[lv]) {
        html += '<button class="filter-chip filter-level" data-filter-level="' + lv + '">' + LEVEL_LABELS[lv] + '</button>';
      }
    });
    html += '</div>';
    filtersWrap.innerHTML = html;
  }

  filtersWrap.addEventListener('click', function (e) {
    var chip = e.target.closest('.filter-chip');
    if (!chip) return;

    if (chip.dataset.filterSport) {
      var sport = chip.dataset.filterSport;
      if (activeFilters.sport === sport) {
        activeFilters.sport = null;
        chip.classList.remove('active');
      } else {
        activeFilters.sport = sport;
        filtersWrap.querySelectorAll('[data-filter-sport]').forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
      }
    }
    if (chip.dataset.filterLevel) {
      var level = chip.dataset.filterLevel;
      if (activeFilters.level === level) {
        activeFilters.level = null;
        chip.classList.remove('active');
      } else {
        activeFilters.level = level;
        filtersWrap.querySelectorAll('[data-filter-level]').forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
      }
    }
    applyFilters();
  });

  function applyFilters() {
    var rows = spotsList.querySelectorAll('.spot-row');
    rows.forEach(function (row) {
      var sportMatch = !activeFilters.sport || (row.dataset.sports && row.dataset.sports.indexOf(activeFilters.sport) !== -1);
      var levelMatch = !activeFilters.level || row.dataset.level === activeFilters.level;
      row.classList.toggle('filtered-out', !(sportMatch && levelMatch));
    });
  }

  /* -----------------------------------------------------------------------
     SHARE
     ----------------------------------------------------------------------- */
  function shareSpot(province, name) {
    var slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9\-]/g, '');
    var url = location.origin + location.pathname + '#' + province + '/' + slug;

    // Build conditions text
    var condText = name + ' \u2014 Sopla';
    if (currentSpotData && currentSpotData.spot.name === name && currentSpotData.wind) {
      var w = currentSpotData.wind;
      condText = name + ' \u2014 ' + w.kts + 'kts ' + w.dir;
      if (w.temp != null) condText += ' \u00b7 ' + w.temp + '\u00b0C';
    }

    if (navigator.share) {
      navigator.share({ title: name + ' \u2014 Sopla', text: condText, url: url }).catch(function () {});
    } else {
      navigator.clipboard.writeText(condText + '\n' + url).then(function () {
        showCopiedToast();
      }).catch(function () {
        var ta = document.createElement('textarea');
        ta.value = condText + '\n' + url;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showCopiedToast();
      });
    }
  }

  function shareWhatsApp(province, name) {
    var slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9\-]/g, '');
    var url = location.origin + location.pathname + '#' + province + '/' + slug;
    var condText = name + ' \u2014 Sopla';
    if (currentSpotData && currentSpotData.spot.name === name && currentSpotData.wind) {
      var w = currentSpotData.wind;
      condText = name + ' \u2014 ' + w.kts + 'kts ' + w.dir + ', ahora';
      if (w.temp != null) condText += ' \u00b7 ' + w.temp + '\u00b0C';
    }
    var waUrl = 'https://wa.me/?text=' + encodeURIComponent(condText + '\n' + url);
    window.open(waUrl, '_blank');
  }

  function showCopiedToast() {
    var t = document.getElementById('copiedToast');
    t.textContent = 'Link copiado';
    t.classList.add('show');
    setTimeout(function () { t.classList.remove('show'); }, 2000);
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-share-province]');
    if (!btn) return;
    e.stopPropagation();
    shareSpot(btn.dataset.shareProvince, btn.dataset.shareName);
  });

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-wa-province]');
    if (!btn) return;
    e.stopPropagation();
    shareWhatsApp(btn.dataset.waProvince, btn.dataset.waName);
  });

  /* -----------------------------------------------------------------------
     KEYBOARD — Escape to go back
     ----------------------------------------------------------------------- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (currentPane === 2) {
        pane2Back.click();
      } else if (currentPane === 1) {
        pane1Back.click();
      }
    }
    // Arrow keys for spot navigation in detail view
    if (currentPane === 2 && !e.target.closest('input')) {
      if (e.key === 'ArrowLeft') navigateSpot(-1);
      if (e.key === 'ArrowRight') navigateSpot(1);
    }
  });

  /* -----------------------------------------------------------------------
     THEME TOGGLE
     ----------------------------------------------------------------------- */
  function initTheme() {
    var stored = localStorage.getItem('sopla-theme');
    if (stored === 'light') {
      document.body.classList.add('light-mode');
    }

    document.getElementById('themeToggle').addEventListener('click', function () {
      document.body.classList.toggle('light-mode');
      localStorage.setItem('sopla-theme', document.body.classList.contains('light-mode') ? 'light' : 'dark');
    });
  }

  /* -----------------------------------------------------------------------
     HASH ROUTING
     ----------------------------------------------------------------------- */
  function handleHash() {
    if (suppressHash) { suppressHash = false; return; }
    var hash = location.hash.replace('#', '');
    if (!hash) return;

    if (hash === 'nearby') {
      searchNearby();
      return;
    }

    if (hash === 'best') {
      searchBestNow();
      return;
    }

    var parts = hash.split('/');
    var province = parts[0];

    if (PROVINCES[province]) {
      if (parts[1]) {
        pendingExpand = parts[1];
      }
      selectProvince(province);
    }
  }

  window.addEventListener('hashchange', handleHash);

  /* -----------------------------------------------------------------------
     GLOBAL PREFETCH — All spots at once
     ----------------------------------------------------------------------- */
  function prefetchAllWind() {
    prefetchPromise = Promise.all([fetchWind(allSpotsFlat), fetchMarine(allSpotsFlat)])
      .then(function (results) {
        globalWindCache = results[0];
        globalMarineCache = results[1];

        // Render hero ticker
        renderHeroTicker();

        return results;
      })
      .catch(function () {
        var ticker = document.getElementById('heroTicker');
        if (ticker) ticker.innerHTML = '';
      });
    return prefetchPromise;
  }

  function renderHeroTicker() {
    var ticker = document.getElementById('heroTicker');
    if (!ticker || !globalWindCache) return;

    // Sort by kts, get top 3
    var sorted = allSpotsFlat.map(function (s, i) {
      return { spot: s, wind: globalWindCache[i] };
    }).filter(function (x) {
      return x.wind && x.wind.kts > 0;
    });
    sorted.sort(function (a, b) { return b.wind.kts - a.wind.kts; });
    var top = sorted.slice(0, 3);

    var html = '<div class="ticker-label">Viento ahora</div><div class="ticker-items">';
    top.forEach(function (item, i) {
      var lv = windLevel(item.wind.kts);
      html +=
        '<button class="ticker-item" data-ticker-province="' + item.spot._province + '" data-ticker-spot="' + item.spot.name + '">' +
          '<span class="ticker-kts" style="color:' + windColor(lv) + '">' + item.wind.kts + '</span>' +
          '<span class="ticker-unit">kts</span>' +
          '<span class="ticker-name">' + item.spot.name + '</span>' +
          '<span class="ticker-prov">' + (PROVINCES[item.spot._province] || '') + '</span>' +
        '</button>';
    });
    html += '</div>';
    ticker.innerHTML = html;

    // Click ticker items to navigate
    ticker.addEventListener('click', function (e) {
      var item = e.target.closest('.ticker-item');
      if (!item) return;
      var prov = item.dataset.tickerProvince;
      var spotName = item.dataset.tickerSpot;
      pendingExpand = spotName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9\-]/g, '');
      selectProvince(prov);
    });
  }

  /* -----------------------------------------------------------------------
     FAVORITES (called from auth.js)
     ----------------------------------------------------------------------- */
  function showFavorites(favSpots) {
    currentProvince = '__favorites';

    pane1Title.innerHTML = 'Mis spots <em>favoritos</em>';
    pane1Meta.textContent = favSpots.length + (favSpots.length === 1 ? ' spot' : ' spots') + ' · cargando...';

    renderSpots(favSpots, null, null);
    showPane(1);

    Promise.all([fetchWind(favSpots), fetchMarine(favSpots)])
      .then(function (results) {
        pane1Meta.innerHTML = liveMeta(favSpots.length + (favSpots.length === 1 ? ' spot' : ' spots'));
        renderSpots(favSpots, results[0], results[1]);
      })
      .catch(function () {
        pane1Meta.textContent = favSpots.length + (favSpots.length === 1 ? ' spot' : ' spots') + ' · sin datos';
      });
  }

  var EMPTY_ICONS = {
    wind: '<svg class="empty-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6 24h20a6 6 0 1 0-6-6"/><path d="M6 16h12a4 4 0 1 0-4-4"/><path d="M6 32h28a5 5 0 1 1-5 5"/></svg>',
    location: '<svg class="empty-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M24 4a14 14 0 0 1 14 14c0 10-14 26-14 26S10 28 10 18A14 14 0 0 1 24 4z"/><circle cx="24" cy="18" r="5"/><line x1="24" y1="42" x2="24" y2="48" stroke-dasharray="2 3"/></svg>',
    heart: '<svg class="empty-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M24 44l-2.1-1.9C10.1 31.4 3 25 3 17.2 3 11 7.4 6 13.5 6c3.4 0 6.7 1.6 8.8 4.1h3.4C27.8 7.6 31.1 6 34.5 6 40.6 6 45 11 45 17.2c0 7.8-7.1 14.2-18.9 24.9L24 44z"/></svg>',
    filter: '<svg class="empty-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6 8h36l-14 16v12l-8 4V24L6 8z"/></svg>'
  };

  function renderEmptyState(type, title, subtitle) {
    var icon = EMPTY_ICONS[type] || EMPTY_ICONS.wind;
    return '<div class="spots-empty">' +
      icon +
      '<div class="spots-empty-title">' + title + '</div>' +
      '<div class="spots-empty-sub">' + subtitle + '</div>' +
    '</div>';
  }

  function showMessage(title, subtitle) {
    pane1Title.innerHTML = '';
    pane1Meta.textContent = '';
    spotsList.innerHTML = renderEmptyState('heart', title, subtitle);
    showPane(1);
  }

  function refreshSpots() {
    if (lastRender.spots) {
      renderSpots(lastRender.spots, lastRender.windData, lastRender.marineData);
    }
  }

  /* -----------------------------------------------------------------------
     BEST WIND NOW (for bottom nav)
     ----------------------------------------------------------------------- */
  function sortByBestWind(items) {
    return items.sort(function (a, b) {
      var aKts = a.wind ? a.wind.kts : 0;
      var bKts = b.wind ? b.wind.kts : 0;
      var aFav = a.wind ? getDirectionFavorability(a.wind.dirDeg, a.spot.bestDir) : null;
      var bFav = b.wind ? getDirectionFavorability(b.wind.dirDeg, b.spot.bestDir) : null;
      var aBonus = aFav ? (aFav.label === 'ON' ? 5 : aFav.label === 'CROSS' ? 0 : -5) : 0;
      var bBonus = bFav ? (bFav.label === 'ON' ? 5 : bFav.label === 'CROSS' ? 0 : -5) : 0;
      return (bKts + bBonus) - (aKts + aBonus);
    });
  }

  function renderBestResults(sorted) {
    sorted = sorted.slice(0, 10);
    pane1Meta.innerHTML = liveMeta('Top 10 · viento + dirección');
    renderSpots(
      sorted.map(function (x) { return x.spot; }),
      sorted.map(function (x) { return x.wind; }),
      sorted.map(function (x) { return x.marine; }),
      true
    );
    renderFilters(sorted.map(function (x) { return x.spot; }));
  }

  function searchBestNow() {
    currentProvince = '__best';
    suppressHash = true;
    location.hash = 'best';

    pane1Title.innerHTML = 'Mejores ahora';
    pane1Meta.textContent = 'Buscando en todo el país...';

    if (globalWindCache) {
      var sorted = allSpotsFlat.map(function (s, i) {
        return { spot: s, wind: globalWindCache[i], marine: globalMarineCache ? globalMarineCache[i] : null };
      });
      sortByBestWind(sorted);
      renderBestResults(sorted);
      showPane(1);
      return;
    }

    renderSpots(allSpotsFlat, null, null);
    showPane(1);

    Promise.all([fetchWind(allSpotsFlat), fetchMarine(allSpotsFlat)])
      .then(function (results) {
        var windData = results[0];
        var marineData = results[1];
        var sorted = allSpotsFlat.map(function (s, i) {
          return { spot: s, wind: windData[i], marine: marineData[i] };
        });
        sortByBestWind(sorted);
        renderBestResults(sorted);
      })
      .catch(function () {
        pane1Meta.textContent = 'No se pudo obtener datos de viento';
      });
  }

  /* -----------------------------------------------------------------------
     BOTTOM NAV
     ----------------------------------------------------------------------- */
  var bottomNav = document.getElementById('bottomNav');
  if (bottomNav) {
    bottomNav.addEventListener('click', function (e) {
      var item = e.target.closest('.bnav-item');
      if (!item) return;
      var action = item.dataset.bnav;
      if (action === 'home') {
        showPane(0);
        setGradientHue(174);
        currentProvince = null;
        currentSpotData = null;
        suppressHash = true;
        location.hash = '';
      } else if (action === 'nearby') {
        searchNearby();
      } else if (action === 'map') {
        openMap();
      } else if (action === 'favs') {
        if (window.SoplaAuth && window.SoplaAuth.showFavorites) {
          window.SoplaAuth.showFavorites();
        } else {
          showMessage('Iniciá sesión', 'Para guardar y ver tus spots favoritos necesitás crear una cuenta.');
          showPane(1);
        }
      }
      // Update active state
      bottomNav.querySelectorAll('.bnav-item').forEach(function (b) { b.classList.remove('active'); });
      item.classList.add('active');
    });
  }

  /* -----------------------------------------------------------------------
     MAP VIEW
     ----------------------------------------------------------------------- */
  var mapOverlay = document.getElementById('mapOverlay');
  var mapCloseBtn = document.getElementById('mapClose');
  var mapInstance = null;
  var mapMarkers = [];

  function getMarkerColor(kts) {
    if (kts >= 12) return '#3DD68C';
    if (kts >= 7) return '#F0B052';
    return '#556270';
  }

  function openMap() {
    mapOverlay.classList.add('open');

    if (!mapInstance) {
      mapInstance = L.map('mapContainer', {
        zoomControl: false,
        attributionControl: false
      }).setView([-36.5, -62], 5);

      L.control.zoom({ position: 'bottomright' }).addTo(mapInstance);

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 18,
        subdomains: 'abcd'
      }).addTo(mapInstance);
    }

    // Small delay so the container is visible before invalidating
    setTimeout(function () {
      mapInstance.invalidateSize();
      updateMapMarkers();
    }, 100);
  }

  function closeMap() {
    mapOverlay.classList.remove('open');
  }

  function updateMapMarkers() {
    // Clear existing
    mapMarkers.forEach(function (m) { mapInstance.removeLayer(m); });
    mapMarkers = [];

    allSpotsFlat.forEach(function (spot, i) {
      var w = globalWindCache ? globalWindCache[i] : null;
      var kts = w ? w.kts : 0;
      var color = getMarkerColor(kts);
      var radius = kts >= 12 ? 8 : kts >= 7 ? 6 : 5;
      var fav = w ? getDirectionFavorability(w.dirDeg, spot.bestDir) : null;

      var marker = L.circleMarker([spot.lat, spot.lng], {
        radius: radius,
        fillColor: color,
        fillOpacity: kts >= 12 ? 0.9 : 0.7,
        color: color,
        weight: 1.5,
        opacity: 0.5
      }).addTo(mapInstance);

      var popupHTML =
        '<div class="map-popup-name">' + spot.name + '</div>' +
        '<div class="map-popup-region">' + (spot._province && PROVINCES[spot._province] ? PROVINCES[spot._province] + ' · ' : '') + spot.region + '</div>' +
        (w
          ? '<div class="map-popup-wind">' +
              '<span class="map-popup-kts" style="color:' + color + '">' + kts + '</span>' +
              '<span class="map-popup-unit">kts</span>' +
            '</div>' +
            '<div class="map-popup-meta">' +
              '<span>' + w.dir + '</span>' +
              (fav ? '<span class="dir-fav-badge ' + fav.cls + '">' + fav.label + '</span>' : '') +
              '<span>Ráfagas ' + w.gusts + ' kts</span>' +
            '</div>'
          : '<div class="map-popup-meta">Sin datos</div>'
        ) +
        '<button class="map-popup-btn" data-map-spot="' + i + '">Ver detalle →</button>';

      marker.bindPopup(popupHTML, {
        className: 'sopla-popup',
        closeButton: true,
        maxWidth: 200
      });

      mapMarkers.push(marker);
    });
  }

  if (mapCloseBtn) {
    mapCloseBtn.addEventListener('click', closeMap);
  }

  // Handle popup "Ver detalle" clicks
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.map-popup-btn');
    if (!btn) return;
    var idx = parseInt(btn.dataset.mapSpot, 10);
    if (isNaN(idx)) return;
    var spot = allSpotsFlat[idx];
    if (!spot) return;
    var wind = globalWindCache ? globalWindCache[idx] : null;
    var marine = globalMarineCache ? globalMarineCache[idx] : null;
    var province = spot._province || '__best';
    closeMap();
    renderDetail(spot, wind, marine, province);
    showPane(2);
  });

  /* -----------------------------------------------------------------------
     INIT
     ----------------------------------------------------------------------- */
  initTheme();
  showPane(0);
  prefetchAllWind().then(function () {
    // If hash routing needs data, re-trigger after cache is ready
    if (currentProvince && !globalWindCache) return;
    if (currentProvince && currentPane >= 1) {
      // Re-render with cached data if we loaded province before cache was ready
      var cached = getCachedData(currentProvince);
      if (cached && lastRender.spots && !lastRender.windData) {
        var spots = lastRender.spots;
        document.getElementById('pane1Meta').innerHTML = liveMeta(spots.length + (spots.length === 1 ? ' spot' : ' spots'));
        renderSpots(spots, cached.wind, cached.marine);
      }
    }
  });
  handleHash();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(function () {});
  }

  /* -----------------------------------------------------------------------
     PUBLIC API
     ----------------------------------------------------------------------- */
  window.Sopla = {
    SPOTS: SPOTS,
    PROVINCES: PROVINCES,
    showFavorites: showFavorites,
    showMessage: showMessage,
    refreshSpots: refreshSpots,
    selectProvince: selectProvince
  };

})();
