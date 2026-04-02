/* ==========================================================================
   SOPLA — Main JavaScript
   Version: 5.0 — Layered Panes System
   ========================================================================== */

(function () {
  'use strict';

  /* -----------------------------------------------------------------------
     DATA
     ----------------------------------------------------------------------- */
  var SPOTS = {
    bsas: [
      { name: 'Punta Rasa', region: 'San Clemente del Tuyú', water: 'Flat', sports: ['Kite', 'Wing'], lat: -36.303, lng: -56.787, bestDir: [135, 270], level: 'inter' },
      { name: 'Laguna de Chascomús', region: 'Chascomús', water: 'Laguna', sports: ['Kite', 'Wind'], lat: -35.573, lng: -58.006, bestDir: [180, 360], level: 'all' },
      { name: 'Villa Gesell', region: 'Villa Gesell', water: 'Waves', sports: ['Kite', 'Surf'], lat: -37.262, lng: -56.971, bestDir: [135, 225], level: 'inter' },
      { name: 'Pinamar', region: 'Pinamar', water: 'Waves', sports: ['Kite'], lat: -37.108, lng: -56.861, bestDir: [135, 225], level: 'inter' },
      { name: 'Laguna Los Horcones', region: 'Pinamar', water: 'Flat', sports: ['Kite', 'Wing'], lat: -37.095, lng: -56.895, bestDir: [0, 360], level: 'all' },
      { name: 'Mar del Plata', region: 'Gral. Pueyrredón', water: 'Waves', sports: ['Kite', 'Wind'], lat: -38.005, lng: -57.542, bestDir: [135, 270], level: 'inter' },
      { name: 'Mar Chiquita', region: 'Mar Chiquita', water: 'Laguna', sports: ['Kite'], lat: -37.745, lng: -57.430, bestDir: [0, 360], level: 'all' },
      { name: 'Monte Hermoso', region: 'Monte Hermoso', water: 'Waves', sports: ['Kite'], lat: -38.979, lng: -61.297, bestDir: [180, 315], level: 'inter' },
      { name: 'Claromecó', region: 'Tres Arroyos', water: 'Waves', sports: ['Kite'], lat: -38.856, lng: -60.080, bestDir: [180, 270], level: 'inter' },
      { name: 'Necochea', region: 'Necochea', water: 'Waves', sports: ['Kite'], lat: -38.554, lng: -58.739, bestDir: [135, 270], level: 'inter' },
      { name: 'Bahía San Blas', region: 'Patagones', water: 'Flat / Chop', sports: ['Kite', 'Wind'], lat: -40.547, lng: -62.225, bestDir: [180, 315], level: 'inter' },
      { name: 'Laguna de Lobos', region: 'Lobos', water: 'Laguna', sports: ['Kite'], lat: -35.268, lng: -59.108, bestDir: [0, 360], level: 'all' },
      { name: 'Punta Indio', region: 'Punta Indio', water: 'Río', sports: ['Kite'], lat: -35.268, lng: -57.291, bestDir: [90, 225], level: 'inter' }
    ],
    caba: [
      { name: 'Peru Beach', region: 'CABA', water: 'Río', sports: ['Kite'], lat: -34.542, lng: -58.474, bestDir: [135, 270], level: 'inter' },
      { name: 'Punta Lara', region: 'Ensenada', water: 'Río', sports: ['Kite'], lat: -34.822, lng: -57.968, bestDir: [135, 270], level: 'inter' },
      { name: 'Acassuso', region: 'San Isidro', water: 'Río', sports: ['Kite'], lat: -34.472, lng: -58.517, bestDir: [90, 225], level: 'inter' }
    ],
    chubut: [
      { name: 'Rada Tilly', region: 'Comodoro Rivadavia', water: 'Waves', sports: ['Kite'], lat: -45.933, lng: -67.567, bestDir: [225, 360], level: 'avanz' },
      { name: 'Lago Puelo', region: 'Lago Puelo', water: 'Flat / Lago', sports: ['Kite'], lat: -42.081, lng: -71.605, bestDir: [225, 360], level: 'inter' }
    ],
    cba: [
      { name: 'Embalse Los Molinos', region: 'Calamuchita', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -31.823, lng: -64.517, bestDir: [0, 360], level: 'all' },
      { name: 'Los Espinillos', region: 'Calamuchita', water: 'Flat / Lago', sports: ['Kite'], lat: -31.836, lng: -64.510, bestDir: [0, 360], level: 'all' },
      { name: 'Embalse Río Tercero', region: 'Calamuchita', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -32.167, lng: -64.400, bestDir: [0, 360], level: 'all' },
      { name: 'Dique San Roque', region: 'Punilla', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -31.375, lng: -64.453, bestDir: [315, 90], level: 'all' }
    ],
    er: [
      { name: 'Ñandubaysal', region: 'Gualeguaychú', water: 'Río', sports: ['Kite', 'Wind'], lat: -33.003, lng: -58.465, bestDir: [135, 270], level: 'all' },
      { name: 'Paraná', region: 'Paraná', water: 'Río', sports: ['Kite'], lat: -31.718, lng: -60.539, bestDir: [90, 225], level: 'inter' },
      { name: 'Victoria', region: 'Victoria', water: 'Río', sports: ['Kite'], lat: -32.607, lng: -60.175, bestDir: [90, 225], level: 'inter' },
      { name: 'Concepción del Uruguay', region: 'C. del Uruguay', water: 'Río', sports: ['Kite'], lat: -32.477, lng: -58.248, bestDir: [90, 270], level: 'inter' },
      { name: 'Colón', region: 'Colón', water: 'Río', sports: ['Kite'], lat: -32.218, lng: -58.122, bestDir: [90, 270], level: 'all' },
      { name: 'Concordia', region: 'Concordia', water: 'Río', sports: ['Kite'], lat: -31.383, lng: -57.987, bestDir: [90, 270], level: 'inter' },
      { name: 'Federación', region: 'Federación', water: 'Lago', sports: ['Kite', 'Wind'], lat: -30.980, lng: -57.910, bestDir: [0, 360], level: 'all' }
    ],
    lp: [
      { name: 'Casa de Piedra', region: 'Puelén', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -38.183, lng: -67.133, bestDir: [225, 360], level: 'all' }
    ],
    mza: [
      { name: 'Dique Potrerillos', region: 'Luján de Cuyo', water: 'Flat / Lago', sports: ['Kite', 'Wing'], lat: -32.951, lng: -69.201, bestDir: [225, 360], level: 'inter' },
      { name: 'El Nihuil', region: 'San Rafael', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -35.042, lng: -68.676, bestDir: [180, 315], level: 'inter' },
      { name: 'El Carrizal', region: 'Rivadavia', water: 'Flat / Lago', sports: ['Kite'], lat: -33.354, lng: -68.658, bestDir: [225, 360], level: 'inter' }
    ],
    nqn: [
      { name: 'Lago Los Barreales', region: 'Confluencia', water: 'Flat / Lago', sports: ['Kite'], lat: -38.662, lng: -68.763, bestDir: [225, 360], level: 'all' },
      { name: 'Lago Mari Menuco', region: 'Confluencia', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -38.633, lng: -68.617, bestDir: [225, 360], level: 'all' },
      { name: 'San Martín de los Andes', region: 'Lácar', water: 'Flat / Lago', sports: ['Kite'], lat: -40.152, lng: -71.351, bestDir: [270, 45], level: 'inter' }
    ],
    rn: [
      { name: 'Bariloche', region: 'Nahuel Huapi', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -41.133, lng: -71.310, bestDir: [225, 360], level: 'inter' },
      { name: 'Las Grutas', region: 'San Antonio', water: 'Waves', sports: ['Kite'], lat: -40.802, lng: -65.099, bestDir: [180, 315], level: 'inter' },
      { name: 'El Cóndor', region: 'Viedma', water: 'Waves', sports: ['Kite'], lat: -41.050, lng: -62.828, bestDir: [180, 315], level: 'avanz' }
    ],
    sj: [
      { name: 'Cuesta del Viento', region: 'Rodeo', water: 'Flat / Lago', sports: ['Kite', 'Wind', 'Wing'], lat: -30.209, lng: -69.217, bestDir: [225, 315], level: 'all' },
      { name: 'Dique Ullum', region: 'Ullum', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -31.440, lng: -68.730, bestDir: [225, 315], level: 'all' },
      { name: 'Dique Punta Negra', region: 'Zonda', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -31.590, lng: -69.150, bestDir: [225, 315], level: 'inter' }
    ],
    sl: [
      { name: 'Potrero de los Funes', region: 'San Luis', water: 'Flat / Lago', sports: ['Kite'], lat: -33.230, lng: -66.230, bestDir: [0, 360], level: 'all' },
      { name: 'Dique Piscu Yaco', region: 'Merlo', water: 'Flat / Lago', sports: ['Kite'], lat: -32.380, lng: -65.020, bestDir: [0, 360], level: 'all' },
      { name: 'Dique Nogolí', region: 'Nogolí', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -33.100, lng: -66.020, bestDir: [0, 360], level: 'all' }
    ],
    sc: [
      { name: 'El Calafate', region: 'Lago Argentino', water: 'Flat / Lago', sports: ['Kite'], lat: -50.341, lng: -72.270, bestDir: [225, 360], level: 'avanz' }
    ],
    sf: [
      { name: 'Laguna Melincué', region: 'Melincué', water: 'Flat / Laguna', sports: ['Kite'], lat: -33.731, lng: -61.456, bestDir: [0, 360], level: 'all' },
      { name: 'Rosario', region: 'Rosario', water: 'Río', sports: ['Kite', 'Wind'], lat: -32.908, lng: -60.683, bestDir: [90, 225], level: 'inter' }
    ],
    tuc: [
      { name: 'Dique La Angostura', region: 'Tafí del Valle', water: 'Flat / Lago', sports: ['Kite'], lat: -26.935, lng: -65.682, bestDir: [0, 360], level: 'inter' }
    ]
  };

  var PROVINCES = {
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
  };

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
  var dropdownWrap = document.getElementById('dropdownWrap');
  var trigger = document.getElementById('dropdownTrigger');
  var menu = document.getElementById('dropdownMenu');
  var triggerContent = document.getElementById('triggerContent');
  var isOpen = false;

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

  /* Gear recommendation based on wind (80 kg rider reference) */
  function getGearRecommendation(kts, sports) {
    var rec = [];
    if (sports.indexOf('Kite') !== -1) {
      var k = kts < 10 ? null : kts < 14 ? '14–17' : kts < 18 ? '12–14' : kts < 22 ? '10–12' : kts < 27 ? '8–10' : kts < 32 ? '6–8' : '5–7';
      if (k) rec.push({ sport: 'Kite', size: k + 'm²' });
    }
    if (sports.indexOf('Wind') !== -1) {
      var s = kts < 14 ? null : kts < 18 ? '7.5–9.0' : kts < 22 ? '6.0–7.5' : kts < 27 ? '5.0–6.0' : kts < 32 ? '4.2–5.0' : '3.7–4.2';
      if (s) rec.push({ sport: 'Windsurf', size: s + 'm²' });
    }
    if (sports.indexOf('Wing') !== -1) {
      var w = kts < 12 ? null : kts < 16 ? '6–7' : kts < 21 ? '5–6' : kts < 26 ? '4–5' : '3–4';
      if (w) rec.push({ sport: 'Wing', size: w + 'm²' });
    }
    return rec;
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
    pane1.classList.toggle('active', n >= 1);
    pane2.classList.toggle('active', n >= 2);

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
    var dirMatch = isWindInRange(wind.dirDeg, spot.bestDir);
    var dirCls = dirMatch ? 'bestdir-ok' : 'bestdir-off';
    var dirIcon = dirMatch ? '✓' : '✗';
    var trend = getWindTrend(wind);
    var shore = getShoreRelation(wind.dirDeg, spot.name);
    var fav = getDirectionFavorability(wind.dirDeg, spot.bestDir);

    var html = '';

    // Editorial header — big name + location
    html +=
      '<div class="detail-editorial">' +
        '<div class="detail-editorial-name">' + spot.name + '</div>' +
        '<div class="detail-editorial-loc">' + spot.region + ' · ' + (PROVINCES[province] || '') + '</div>' +
        '<div class="detail-editorial-tags">' +
          spot.sports.map(function (sp) { return '<span class="detail-etag">' + sp + '</span>'; }).join('') +
          '<span class="detail-etag detail-etag-water">' + spot.water + '</span>' +
          '<span class="detail-etag detail-etag-level">' + LEVEL_LABELS[spot.level] + '</span>' +
        '</div>' +
      '</div>';

    // Wind hero — big number + status row
    html +=
      '<div class="detail-wind-hero">' +
        '<div class="detail-wind-big" style="color:' + windColor(lv) + '">' +
          '<span class="dwb-kts" data-kts="' + wind.kts + '">' + wind.kts + '</span>' +
          '<span class="dwb-unit">kts</span>' +
          (trend ? '<span class="dwb-trend ' + trend.cls + '">' + trend.icon + ' ' + trend.text + '</span>' : '') +
        '</div>' +
        '<div class="detail-wind-status">' +
          '<span class="dir-fav-badge ' + fav.cls + '">' + fav.label + '</span>' +
          '<span class="dwm-dir">' + wind.dir + '</span>' +
          '<span class="dwm-sep">·</span>' +
          '<span class="dwm-gusts">Ráfagas ' + wind.gusts + ' kts</span>' +
          '<span class="dwm-sep">·</span>' +
          '<span class="detail-consistency ' + con.cls + '">' + con.text + '</span>' +
          (shore ? '<span class="dwm-sep">·</span><span class="detail-shore ' + shore.cls + (shore.warn ? ' shore-warn' : '') + '">' + shore.icon + ' ' + shore.text + '</span>' : '') +
        '</div>' +
      '</div>';

    // Sport verdicts — navigability per sport
    var verdicts = getSportVerdicts(wind.kts, spot.sports);
    if (verdicts.length > 0) {
      html += '<div class="detail-verdicts">';
      verdicts.forEach(function (v) {
        html +=
          '<div class="verdict-chip ' + v.status.cls + '">' +
            '<span class="verdict-sport">' + v.sport + '</span>' +
            '<span class="verdict-status">' + v.status.text + '</span>' +
            '<span class="verdict-range">' + v.min + '+ nav · ' + v.good + '+ óptimo</span>' +
          '</div>';
      });
      html += '</div>';
    }

    // Gear recommendation
    var gear = getGearRecommendation(wind.kts, spot.sports);
    if (gear.length > 0) {
      html +=
        '<div class="detail-section">' +
          '<div class="detail-section-title">Equipo sugerido · ref. 80 kg</div>' +
          '<div class="gear-grid">';
      gear.forEach(function (g) {
        html +=
          '<div class="gear-item">' +
            '<span class="gear-sport">' + g.sport + '</span>' +
            '<span class="gear-size">' + g.size + '</span>' +
          '</div>';
      });
      html += '</div></div>';
    }

    // Navigability windows
    var navWindows = getNavWindow(wind);
    if (navWindows) {
      html += '<div class="detail-nav-windows">';
      navWindows.forEach(function (day) {
        day.windows.forEach(function (w) {
          html +=
            '<div class="nav-window">' +
              '<span class="nw-label">' + day.label + '</span>' +
              '<span class="nw-time">' + w.from + ':00 – ' + w.to + ':00</span>' +
              '<span class="nw-peak">pico ' + w.maxKts + ' kts</span>' +
            '</div>';
        });
      });
      html += '</div>';
    } else {
      html +=
        '<div class="detail-nav-windows">' +
          '<div class="nav-window nav-window-none">' +
            '<span class="nw-label">Sin ventana navegable</span>' +
            '<span class="nw-time">Viento < 12 kts en los próximos 3 días</span>' +
          '</div>' +
        '</div>';
    }

    // Wind details grid
    html +=
      '<div class="detail-section">' +
        '<div class="detail-section-title">Detalle</div>' +
        '<div class="detail-grid">' +
          '<div class="detail-item">' +
            '<span class="detail-label">Dirección ideal</span>' +
            '<span class="detail-value detail-bestdir ' + dirCls + '">' + dirIcon + ' ' + (dirMatch ? 'Favorable' : 'Desfavorable') + '</span>' +
          '</div>' +
          '<div class="detail-item">' +
            '<span class="detail-label">Ráfagas</span>' +
            '<span class="detail-value-big" style="color:' + windColor(lv) + '">' + wind.gusts + ' kts</span>' +
          '</div>' +
          '<div class="detail-item">' +
            '<span class="detail-label">Consistencia</span>' +
            '<span class="detail-value">' + con.text + '</span>' +
          '</div>' +
        '</div>' +
      '</div>';

    // Forecast
    if (wind.forecast && wind.forecast.length > 0) {
      html +=
        '<div class="detail-section">' +
          '<div class="detail-section-title">Pronóstico 3 días</div>' +
          buildForecastHTML(wind.forecast) +
        '</div>';
    }

    // Swell + water temp
    if (marine) {
      html +=
        '<div class="detail-section">' +
          '<div class="detail-section-title">Oleaje</div>' +
          '<div class="detail-grid">' +
            '<div class="detail-item">' +
              '<span class="detail-label">Olas</span>' +
              '<span class="detail-value detail-value-big">' + marine.waveH.toFixed(1) + ' m</span>' +
            '</div>' +
            '<div class="detail-item">' +
              '<span class="detail-label">Período</span>' +
              '<span class="detail-value detail-value-big">' + marine.wavePeriod.toFixed(1) + ' s</span>' +
            '</div>' +
            '<div class="detail-item">' +
              '<span class="detail-label">Dirección</span>' +
              '<span class="detail-value">' + marine.waveDir + '</span>' +
            '</div>' +
            '<div class="detail-item">' +
              '<span class="detail-label">Swell</span>' +
              '<span class="detail-value detail-value-big">' + marine.swellH.toFixed(1) + ' m</span>' +
            '</div>' +
            '<div class="detail-item">' +
              '<span class="detail-label">Período swell</span>' +
              '<span class="detail-value">' + marine.swellPeriod.toFixed(1) + ' s</span>' +
            '</div>' +
            (marine.waterTemp != null
              ? '<div class="detail-item"><span class="detail-label">Temp. agua</span><span class="detail-value detail-value-big">' + marine.waterTemp + '°C</span></div>'
              : '<div class="detail-item"><span class="detail-label">Dir. swell</span><span class="detail-value">' + marine.swellDir + '</span></div>'
            ) +
          '</div>' +
        '</div>';
    }

    // Conditions
    html +=
      '<div class="detail-section">' +
        '<div class="detail-section-title">Condiciones</div>' +
        '<div class="detail-grid">' +
          '<div class="detail-item">' +
            '<span class="detail-label">Temperatura</span>' +
            '<span class="detail-value">' + wind.temp + '°C</span>' +
          '</div>' +
          '<div class="detail-item">' +
            '<span class="detail-label">Humedad</span>' +
            '<span class="detail-value">' + wind.humidity + '%</span>' +
          '</div>' +
          '<div class="detail-item">' +
            '<span class="detail-label">Presión</span>' +
            '<span class="detail-value">' + wind.pressure + ' hPa</span>' +
          '</div>' +
          '<div class="detail-item">' +
            '<span class="detail-label">Mejor época</span>' +
            '<span class="detail-value">' + (BEST_SEASONS[province] || '—') + '</span>' +
          '</div>' +
          (marine && marine.waterTemp != null
            ? ''
            : '') +
        '</div>' +
      '</div>';

    // Shore warning
    if (shore && shore.warn) {
      html +=
        '<div class="detail-shore-warning">' +
          '<span class="shore-warn-icon">⚠</span>' +
          '<span class="shore-warn-text">Viento ' + shore.text.toLowerCase() + ' — precaución. Revisá las condiciones antes de entrar y avisá a alguien.</span>' +
        '</div>';
    }

    // Actions
    html +=
      '<div class="detail-actions">' +
        '<a class="detail-link" href="' + mapsUrl(spot.lat, spot.lng) + '" target="_blank" rel="noopener">Google Maps ↗</a>' +
        '<button class="detail-share" data-share-province="' + province + '" data-share-name="' + spot.name + '">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>' +
          ' Compartir' +
        '</button>' +
      '</div>';

    spotDetail.innerHTML = html;

    // Count-up animation for detail kts
    requestAnimationFrame(function () {
      var ktsEl = spotDetail.querySelector('.dwb-kts[data-kts]');
      if (ktsEl) {
        var target = parseInt(ktsEl.dataset.kts, 10);
        if (!isNaN(target) && target > 0) countUp(ktsEl, target, 700);
      }
    });
  }

  /* -----------------------------------------------------------------------
     SELECT PROVINCE — Opens Pane 1
     ----------------------------------------------------------------------- */
  function selectProvince(province) {
    currentProvince = province;
    suppressHash = true;
    location.hash = province;
    activeFilters = { sport: null, level: null };

    // Update dropdown
    triggerContent.innerHTML =
      '<span>' + PROVINCES[province] + '</span>' +
      '<span class="trigger-clear" data-action="clear" title="Limpiar selección">' +
        '<svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
      '</span>';
    menu.querySelectorAll('.dropdown-option').forEach(function (o) {
      o.classList.remove('selected');
      if (o.dataset.province === province) o.classList.add('selected');
    });
    isOpen = false;
    trigger.classList.remove('open');
    menu.classList.remove('open');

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
     DROPDOWN — Province selector
     ----------------------------------------------------------------------- */
  function updateDropdownDirection() {
    var rect = trigger.getBoundingClientRect();
    var spaceAbove = rect.top;
    var spaceBelow = window.innerHeight - rect.bottom;
    if (spaceBelow >= spaceAbove) {
      dropdownWrap.classList.remove('drop-up');
      dropdownWrap.classList.add('drop-down');
    } else {
      dropdownWrap.classList.remove('drop-down');
      dropdownWrap.classList.add('drop-up');
    }
  }

  trigger.addEventListener('click', function (e) {
    if (e.target.closest('[data-action="clear"]')) return;
    if (!isOpen) updateDropdownDirection();
    isOpen = !isOpen;
    trigger.classList.toggle('open', isOpen);
    menu.classList.toggle('open', isOpen);
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.dropdown-wrap') && isOpen) {
      isOpen = false;
      trigger.classList.remove('open');
      menu.classList.remove('open');
    }
  });

  menu.addEventListener('click', function (e) {
    var opt = e.target.closest('.dropdown-option');
    if (!opt) return;
    selectProvince(opt.dataset.province);
  });

  /* Clear selection */
  trigger.addEventListener('click', function (e) {
    var clearBtn = e.target.closest('[data-action="clear"]');
    if (!clearBtn) return;
    e.stopPropagation();
    showPane(0);
    setGradientHue(174);
    currentProvince = null;
    activeFilters = { sport: null, level: null };
    suppressHash = true;
    location.hash = '';
    triggerContent.innerHTML = '<span class="trigger-placeholder">Elegí tu provincia</span>';
    menu.querySelectorAll('.dropdown-option').forEach(function (o) {
      o.classList.remove('selected');
    });
  });

  /* Nearby button */
  var nearbyBtn = document.getElementById('nearbyBtn');
  if (nearbyBtn) {
    nearbyBtn.addEventListener('click', function () {
      searchNearby();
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

    if (navigator.share) {
      navigator.share({ title: name + ' — Sopla', url: url }).catch(function () {});
    } else {
      navigator.clipboard.writeText(url).then(function () {
        showCopiedToast();
      }).catch(function () {
        // Fallback
        var ta = document.createElement('textarea');
        ta.value = url;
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

  function showCopiedToast() {
    var t = document.getElementById('copiedToast');
    t.textContent = 'Link copiado';
    t.classList.add('show');
    setTimeout(function () { t.classList.remove('show'); }, 2000);
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.detail-share');
    if (!btn) return;
    e.stopPropagation();
    shareSpot(btn.dataset.shareProvince, btn.dataset.shareName);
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

        // Update dropdown dots
        var idx = 0;
        Object.keys(SPOTS).forEach(function (prov) {
          var maxKts = 0;
          SPOTS[prov].forEach(function () {
            if (globalWindCache[idx] && globalWindCache[idx].kts > maxKts) {
              maxKts = globalWindCache[idx].kts;
            }
            idx++;
          });
          var opt = menu.querySelector('[data-province="' + prov + '"]');
          if (!opt) return;
          var lv = windLevel(maxKts);
          var existing = opt.querySelector('.opt-dot');
          if (existing) existing.remove();
          var dot = document.createElement('span');
          dot.className = 'opt-dot ' + windDotClass(lv);
          opt.appendChild(dot);

          // Add wind kts to dropdown option
          var existingWind = opt.querySelector('.opt-wind');
          if (existingWind) existingWind.remove();
          var windSpan = document.createElement('span');
          windSpan.className = 'opt-wind';
          windSpan.style.color = windColor(lv);
          windSpan.textContent = maxKts + ' kts';
          opt.insertBefore(windSpan, opt.querySelector('.opt-count'));
        });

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
