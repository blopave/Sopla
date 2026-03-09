/* ==========================================================================
   SOPLA — Main JavaScript
   Version: 3.0 — In-hero display + expandable spots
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
      { name: 'Peru Beach', region: 'CABA', water: 'Río', sports: ['Kite'], lat: -34.538, lng: -58.462, bestDir: [135, 270], level: 'inter' },
      { name: 'Punta Lara', region: 'Ensenada', water: 'Río', sports: ['Kite'], lat: -34.814, lng: -57.978, bestDir: [135, 270], level: 'inter' },
      { name: 'Acassuso', region: 'San Isidro', water: 'Río', sports: ['Kite'], lat: -34.474, lng: -58.510, bestDir: [90, 225], level: 'inter' }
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
      { name: 'Ñandubaysal', region: 'Gualeguaychú', water: 'Río', sports: ['Kite', 'Wind'], lat: -33.023, lng: -58.517, bestDir: [135, 270], level: 'all' },
      { name: 'Paraná', region: 'Paraná', water: 'Río', sports: ['Kite'], lat: -31.732, lng: -60.530, bestDir: [90, 225], level: 'inter' },
      { name: 'Victoria', region: 'Victoria', water: 'Río', sports: ['Kite'], lat: -32.618, lng: -60.154, bestDir: [90, 225], level: 'inter' },
      { name: 'Concepción del Uruguay', region: 'C. del Uruguay', water: 'Río', sports: ['Kite'], lat: -32.484, lng: -58.232, bestDir: [90, 270], level: 'inter' },
      { name: 'Colón', region: 'Colón', water: 'Río', sports: ['Kite'], lat: -32.223, lng: -58.141, bestDir: [90, 270], level: 'all' },
      { name: 'Concordia', region: 'Concordia', water: 'Río', sports: ['Kite'], lat: -31.393, lng: -58.017, bestDir: [90, 270], level: 'inter' },
      { name: 'Federación', region: 'Federación', water: 'Lago', sports: ['Kite', 'Wind'], lat: -30.985, lng: -57.935, bestDir: [0, 360], level: 'all' }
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
      { name: 'Cuesta del Viento', region: 'Rodeo', water: 'Flat / Lago', sports: ['Kite', 'Wind', 'Wing'], lat: -30.211, lng: -69.198, bestDir: [225, 315], level: 'all' },
      { name: 'Dique Ullum', region: 'Ullum', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -31.438, lng: -68.718, bestDir: [225, 315], level: 'all' },
      { name: 'Dique Punta Negra', region: 'Zonda', water: 'Flat / Lago', sports: ['Kite', 'Wind'], lat: -31.583, lng: -69.167, bestDir: [225, 315], level: 'inter' }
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
      { name: 'Rosario', region: 'Rosario', water: 'Río', sports: ['Kite', 'Wind'], lat: -32.926, lng: -60.663, bestDir: [90, 225], level: 'inter' }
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

  /* -----------------------------------------------------------------------
     DOM
     ----------------------------------------------------------------------- */
  var trigger = document.getElementById('dropdownTrigger');
  var menu = document.getElementById('dropdownMenu');
  var triggerContent = document.getElementById('triggerContent');
  var spotsSection = document.getElementById('spotsSection');
  var spotsTitle = document.getElementById('spotsTitle');
  var spotsMeta = document.getElementById('spotsMeta');
  var spotsList = document.getElementById('spotsList');
  var footer = document.getElementById('footer');
  var nav = document.getElementById('nav');

  var BEST_SEASONS = {
    bsas: 'Sep–Mar', caba: 'Sep–Mar', chubut: 'Oct–Mar', cba: 'Sep–Mar',
    er: 'Sep–Mar', lp: 'Oct–Feb', mza: 'Sep–Mar', nqn: 'Oct–Mar',
    rn: 'Oct–Mar', sj: 'Sep–Abr', sl: 'Oct–Mar', sc: 'Oct–Mar',
    sf: 'Sep–Mar', tuc: 'Oct–Mar'
  };

  var isOpen = false;
  var currentProvince = null;
  var lastRender = { spots: null, windData: null, marineData: null };
  var activeFilters = { sport: null, level: null };
  var pendingExpand = null;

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
    return 'https://www.google.com/maps/@' + lat + ',' + lng + ',14z';
  }

  var LEVEL_LABELS = { all: 'Todos', inter: 'Intermedio', avanz: 'Avanzado' };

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

  function consistencyLabel(kts, gusts) {
    var ratio = gusts / Math.max(kts, 1);
    if (ratio <= 1.4) return { text: 'Estable', cls: 'consistency-stable' };
    if (ratio <= 1.8) return { text: 'Racha moderada', cls: 'consistency-gusty' };
    return { text: 'Irregular', cls: 'consistency-erratic' };
  }

  /* -----------------------------------------------------------------------
     SCORE DE NAVEGABILIDAD (0–100)
     Factores: viento (50%), dirección (30%), consistencia (20%)
     ----------------------------------------------------------------------- */
  function isWindInRange(dirDeg, bestDir) {
    if (!bestDir) return true;
    var from = bestDir[0];
    var to = bestDir[1];
    if (from === 0 && to === 360) return true;
    if (from <= to) {
      return dirDeg >= from && dirDeg <= to;
    }
    // wraps around north (e.g. 315 → 90)
    return dirDeg >= from || dirDeg <= to;
  }

  function calcScore(wind, spot) {
    if (!wind) return null;

    // Wind strength score (0–50)
    // 0 kts = 0, 12 kts = 35, 18+ kts = 50
    var ws = Math.min(wind.kts / 18, 1) * 50;

    // Direction score (0–30)
    var ds = isWindInRange(wind.dirDeg, spot.bestDir) ? 30 : 8;

    // Consistency score (0–20)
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
     API: Open-Meteo (weather + hourly forecast)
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

          // Group hourly data by day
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

  /* -----------------------------------------------------------------------
     API: Open-Meteo Marine (swell data for coastal spots)
     ----------------------------------------------------------------------- */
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
      + '&current=wave_height,wave_direction,wave_period,swell_wave_height,swell_wave_period,swell_wave_direction';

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
            swellPeriod: c.swell_wave_period
          };
        });
        return result;
      })
      .catch(function () {
        return new Array(spots.length).fill(null);
      });
  }

  /* -----------------------------------------------------------------------
     RENDER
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

  function renderSpots(spots, windData, marineData, presorted) {
    lastRender = { spots: spots, windData: windData, marineData: marineData };

    var merged = spots.map(function (s, i) {
      return {
        spot: s,
        wind: windData ? windData[i] : null,
        marine: marineData ? marineData[i] : null
      };
    });

    if (windData && !presorted) {
      merged.sort(function (a, b) { return b.wind.kts - a.wind.kts; });
    }

    spotsList.innerHTML = merged.map(function (item, i) {
      var s = item.spot;
      var w = item.wind;
      var m = item.marine;
      var spotProvince = s._province || currentProvince;
      var lv = w ? windLevel(w.kts) : null;
      var score = calcScore(w, s);
      var sl = score !== null ? scoreLabel(score) : null;

      var scoreHTML = sl
        ? '<div class="spot-score">' +
            '<span class="score-ring ' + sl.cls + '">' + score + '</span>' +
          '</div>'
        : (windData ? '' : '<div class="spot-score"><span class="skel-block skel-score"></span></div>');

      var glowCls = (lv === 'good') ? ' wind-glow' : '';
      var arrowSvg = '<span class="spot-wind-arrow" style="transform:rotate(' + (w ? w.dirDeg : 0) + 'deg)">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' +
          '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>' +
        '</svg></span>';

      var windHTML = w
        ? '<div class="spot-wind">' +
            '<span class="spot-wind-kts' + glowCls + '" style="color:' + windColor(lv) + '">' + w.kts + '</span>' +
            '<span class="spot-wind-unit">kts</span>' +
            arrowSvg +
            '<span class="wind-dot ' + windDotClass(lv) + '"></span>' +
          '</div>'
        : '<div class="spot-skeleton">' +
            '<span class="skel-block skel-num"></span>' +
            '<span class="skel-block skel-unit"></span>' +
            '<span class="skel-block skel-dot"></span>' +
          '</div>';

      var expandHTML = '';
      if (w) {
        var con = consistencyLabel(w.kts, w.gusts);
        var dirMatch = isWindInRange(w.dirDeg, s.bestDir);
        var dirCls = dirMatch ? 'bestdir-ok' : 'bestdir-off';
        var dirIcon = dirMatch ? '✓' : '✗';

        // Score + Wind section
        var windSection =
          '<div class="expand-section">' +
            '<div class="expand-section-title">Viento</div>' +
            '<div class="expand-grid">' +
              '<div class="expand-item">' +
                '<span class="expand-label">Sostenido</span>' +
                '<span class="expand-value expand-value-big" style="color:' + windColor(lv) + '">' + w.kts + ' kts ' + w.dir + '</span>' +
              '</div>' +
              '<div class="expand-item">' +
                '<span class="expand-label">Ráfagas</span>' +
                '<span class="expand-value expand-value-big">' + w.gusts + ' kts</span>' +
              '</div>' +
              '<div class="expand-item">' +
                '<span class="expand-label">Consistencia</span>' +
                '<span class="expand-consistency ' + con.cls + '">' + con.text + '</span>' +
              '</div>' +
              '<div class="expand-item">' +
                '<span class="expand-label">Dirección ideal</span>' +
                '<span class="expand-value expand-bestdir ' + dirCls + '">' + dirIcon + ' ' + (dirMatch ? 'Favorable' : 'Desfavorable') + '</span>' +
              '</div>' +
              '<div class="expand-item">' +
                '<span class="expand-label">Navegabilidad</span>' +
                '<span class="expand-value expand-value-big ' + sl.cls + '">' + score + ' — ' + sl.text + '</span>' +
              '</div>' +
              '<div class="expand-item">' +
                '<span class="expand-label">Nivel</span>' +
                '<span class="expand-level">' + LEVEL_LABELS[s.level] + '</span>' +
              '</div>' +
              '<div class="expand-item">' +
                '<span class="expand-label">Mejor época</span>' +
                '<span class="expand-value">' + (BEST_SEASONS[spotProvince] || '—') + '</span>' +
              '</div>' +
            '</div>' +
          '</div>';

        // Forecast section (3 days)
        var forecastSection = '';
        if (w.forecast && w.forecast.length > 0) {
          forecastSection =
            '<div class="expand-section">' +
              '<div class="expand-section-title">Pronóstico 3 días</div>' +
              buildForecastHTML(w.forecast) +
            '</div>';
        }

        // Swell section (only for coastal)
        var swellSection = '';
        if (m) {
          swellSection =
            '<div class="expand-section">' +
              '<div class="expand-section-title">Oleaje</div>' +
              '<div class="expand-grid">' +
                '<div class="expand-item">' +
                  '<span class="expand-label">Olas</span>' +
                  '<span class="expand-value expand-value-big">' + m.waveH.toFixed(1) + ' m</span>' +
                '</div>' +
                '<div class="expand-item">' +
                  '<span class="expand-label">Período</span>' +
                  '<span class="expand-value expand-value-big">' + m.wavePeriod.toFixed(1) + ' s</span>' +
                '</div>' +
                '<div class="expand-item">' +
                  '<span class="expand-label">Dirección</span>' +
                  '<span class="expand-value">' + m.waveDir + '</span>' +
                '</div>' +
                '<div class="expand-item">' +
                  '<span class="expand-label">Swell</span>' +
                  '<span class="expand-value expand-value-big">' + m.swellH.toFixed(1) + ' m</span>' +
                '</div>' +
                '<div class="expand-item">' +
                  '<span class="expand-label">Período swell</span>' +
                  '<span class="expand-value">' + m.swellPeriod.toFixed(1) + ' s</span>' +
                '</div>' +
                '<div class="expand-item">' +
                  '<span class="expand-label">Dir. swell</span>' +
                  '<span class="expand-value">' + m.swellDir + '</span>' +
                '</div>' +
              '</div>' +
            '</div>';
        }

        // Conditions section
        var condSection =
          '<div class="expand-section">' +
            '<div class="expand-section-title">Condiciones</div>' +
            '<div class="expand-grid">' +
              '<div class="expand-item">' +
                '<span class="expand-label">Temperatura</span>' +
                '<span class="expand-value">' + w.temp + '°C</span>' +
              '</div>' +
              '<div class="expand-item">' +
                '<span class="expand-label">Humedad</span>' +
                '<span class="expand-value">' + w.humidity + '%</span>' +
              '</div>' +
              '<div class="expand-item">' +
                '<span class="expand-label">Presión</span>' +
                '<span class="expand-value">' + w.pressure + ' hPa</span>' +
              '</div>' +
              '<div class="expand-item">' +
                '<span class="expand-label">Agua</span>' +
                '<span class="expand-value">' + s.water + '</span>' +
              '</div>' +
              '<div class="expand-item">' +
                '<span class="expand-label">Deportes</span>' +
                '<span class="expand-value">' + s.sports.join(', ') + '</span>' +
              '</div>' +
              '<div class="expand-item">' +
                '<span class="expand-label">Ubicación</span>' +
                '<a class="expand-link" href="' + mapsUrl(s.lat, s.lng) + '" target="_blank" rel="noopener">Google Maps ↗</a>' +
              '</div>' +
            '</div>' +
          '</div>';

        // Share button
        var shareSection =
          '<div class="expand-actions">' +
            '<button class="expand-share" data-share-province="' + spotProvince + '" data-share-name="' + s.name + '">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>' +
              ' Compartir' +
            '</button>' +
          '</div>';

        expandHTML =
          '<div class="spot-expand">' +
            '<div class="expand-sections">' +
              windSection +
              forecastSection +
              swellSection +
              condSection +
              shareSection +
            '</div>' +
          '</div>';
      }

      var topClass = (windData && i < 3) ? ' top-spot' : '';
      // Region with province for cross-province views
      var regionText = s.region;
      if (s._province && PROVINCES[s._province]) {
        regionText = PROVINCES[s._province] + ' · ' + s.region;
      }

      // Favorite heart
      var isFav = window.SoplaAuth && window.SoplaAuth.isFavorite(spotProvince, s.name);
      var favCls = isFav ? 'spot-fav active' : 'spot-fav';
      var favHTML = '<button class="' + favCls + '" data-fav-province="' + spotProvince + '" data-fav-name="' + s.name + '">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>' +
        '</svg></button>';

      return '<div class="spot-row' + topClass + '" data-idx="' + i + '" data-sports="' + s.sports.join(',') + '" data-level="' + s.level + '" style="animation-delay:' + (i * 0.04) + 's">' +
        '<div class="spot-main">' +
          '<div class="spot-info">' +
            '<span class="spot-rank">' + String(i + 1).padStart(2, '0') + '</span>' +
            '<div class="spot-details">' +
              '<div class="spot-name">' + s.name + '</div>' +
              '<div class="spot-region">' + regionText + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="spot-right">' +
            scoreHTML +
            '<div class="spot-tags">' + s.sports.map(function (sp) {
              return '<span class="spot-tag">' + sp + '</span>';
            }).join('') + '</div>' +
            windHTML +
            favHTML +
          '</div>' +
        '</div>' +
        expandHTML +
      '</div>';
    }).join('');
  }

  /* -----------------------------------------------------------------------
     DROPDOWN — dynamic direction (up or down based on viewport position)
     ----------------------------------------------------------------------- */
  var wrap = document.querySelector('.dropdown-wrap');

  function updateDropdownDirection() {
    var rect = trigger.getBoundingClientRect();
    var spaceAbove = rect.top;
    var spaceBelow = window.innerHeight - rect.bottom;

    // If more space below (or equal), open downward; otherwise upward
    if (spaceBelow >= spaceAbove) {
      wrap.classList.remove('drop-up');
      wrap.classList.add('drop-down');
    } else {
      wrap.classList.remove('drop-down');
      wrap.classList.add('drop-up');
    }
  }

  trigger.addEventListener('click', function (e) {
    // Don't toggle dropdown when clicking the clear X
    if (e.target.closest('[data-action="clear"]')) return;
    if (!isOpen) {
      updateDropdownDirection();
    }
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

  /* -----------------------------------------------------------------------
     SELECT PROVINCE — shared logic
     ----------------------------------------------------------------------- */
  function selectProvince(province, skipScroll) {
    currentProvince = province;
    location.hash = province;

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

    var spots = SPOTS[province].slice();
    activeFilters = { sport: null, level: null };

    spotsTitle.innerHTML = 'Spots en <em>' + PROVINCES[province] + '</em>';
    spotsMeta.textContent = spots.length + (spots.length === 1 ? ' spot' : ' spots') + ' · cargando viento...';

    renderSpots(spots, null, null);
    renderFilters(spots);
    spotsSection.classList.add('show');
    footer.classList.add('show');
    document.body.classList.remove('locked');

    if (!skipScroll) {
      setTimeout(function () {
        spotsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 200);
    }

    Promise.all([fetchWind(spots), fetchMarine(spots)])
      .then(function (results) {
        spotsMeta.textContent = spots.length + (spots.length === 1 ? ' spot' : ' spots') + ' · por viento actual';
        renderSpots(spots, results[0], results[1]);
        if (pendingExpand) {
          expandSpotByName(pendingExpand);
          pendingExpand = null;
        }
      })
      .catch(function () {
        spotsMeta.textContent = spots.length + (spots.length === 1 ? ' spot' : ' spots') + ' · sin datos de viento';
      });
  }

  /* Province dropdown click */
  menu.addEventListener('click', function (e) {
    var opt = e.target.closest('.dropdown-option');
    if (!opt) return;
    selectProvince(opt.dataset.province);
  });

  /* -----------------------------------------------------------------------
     CLEAR SELECTION
     ----------------------------------------------------------------------- */
  trigger.addEventListener('click', function (e) {
    var clearBtn = e.target.closest('[data-action="clear"]');
    if (!clearBtn) return;
    e.stopPropagation();

    currentProvince = null;
    activeFilters = { sport: null, level: null };
    location.hash = '';

    triggerContent.innerHTML = '<span class="trigger-placeholder">Elegí tu provincia</span>';
    menu.querySelectorAll('.dropdown-option').forEach(function (o) {
      o.classList.remove('selected');
    });

    filtersWrap.innerHTML = '';
    spotsSection.classList.remove('show');
    footer.classList.remove('show');
    document.body.classList.add('locked');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* -----------------------------------------------------------------------
     FILTERS
     ----------------------------------------------------------------------- */
  var filtersWrap = document.getElementById('filtersWrap');

  function renderFilters(spots) {
    var sports = {};
    var levels = {};
    spots.forEach(function (s) {
      s.sports.forEach(function (sp) { sports[sp] = true; });
      levels[s.level] = true;
    });

    var html = '<div class="filter-chips">';
    Object.keys(sports).sort().forEach(function (sp) {
      html += '<button class="filter-chip" data-filter-sport="' + sp + '">' + sp + '</button>';
    });
    ['all', 'inter', 'avanz'].forEach(function (lv) {
      if (levels[lv]) {
        html += '<button class="filter-chip" data-filter-level="' + lv + '">' + LEVEL_LABELS[lv] + '</button>';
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
     BEST SPOT NOW
     ----------------------------------------------------------------------- */
  var bestNowBtn = document.getElementById('bestNowBtn');

  function searchBestNow() {
    currentProvince = '__best';
    location.hash = 'best';

    triggerContent.innerHTML = '<span class="trigger-placeholder">Elegí tu provincia</span>';
    menu.querySelectorAll('.dropdown-option').forEach(function (o) {
      o.classList.remove('selected');
    });

    spotsTitle.innerHTML = 'Mejor viento <em>ahora</em>';
    spotsMeta.textContent = 'Buscando en todo el país...';

    var allSpots = [];
    Object.keys(SPOTS).forEach(function (prov) {
      SPOTS[prov].forEach(function (s) {
        var copy = {};
        for (var k in s) copy[k] = s[k];
        copy._province = prov;
        allSpots.push(copy);
      });
    });

    renderSpots(allSpots, null, null);
    spotsSection.classList.add('show');
    footer.classList.add('show');
    document.body.classList.remove('locked');

    setTimeout(function () {
      spotsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 200);

    Promise.all([fetchWind(allSpots), fetchMarine(allSpots)])
      .then(function (results) {
        var windData = results[0];
        var marineData = results[1];

        // Pair, score, sort, take top 10
        var scored = allSpots.map(function (s, i) {
          return { spot: s, wind: windData[i], marine: marineData[i], score: calcScore(windData[i], s) };
        });
        scored.sort(function (a, b) { return (b.score || 0) - (a.score || 0); });
        scored = scored.slice(0, 10);

        var topSpots = scored.map(function (x) { return x.spot; });
        var topWind = scored.map(function (x) { return x.wind; });
        var topMarine = scored.map(function (x) { return x.marine; });

        spotsMeta.textContent = '10 mejores spots · por viento actual';
        renderSpots(topSpots, topWind, topMarine, true);
        renderFilters(topSpots);
      })
      .catch(function () {
        spotsMeta.textContent = 'No se pudo obtener datos de viento';
      });
  }

  bestNowBtn.addEventListener('click', searchBestNow);

  /* -----------------------------------------------------------------------
     SHARE SPOT
     ----------------------------------------------------------------------- */
  function shareSpot(province, name) {
    var slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9\-]/g, '');
    var url = location.origin + location.pathname + '#' + province + '/' + slug;

    if (navigator.share) {
      navigator.share({ title: name + ' — Sopla', url: url }).catch(function () {});
    } else {
      var ta = document.createElement('textarea');
      ta.value = url;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showCopiedToast();
    }
  }

  function showCopiedToast() {
    var t = document.createElement('div');
    t.className = 'copy-toast';
    t.textContent = 'Link copiado';
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add('show'); }, 10);
    setTimeout(function () {
      t.classList.remove('show');
      setTimeout(function () { document.body.removeChild(t); }, 300);
    }, 2000);
  }

  /* Share button click (delegated) */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.expand-share');
    if (!btn) return;
    e.stopPropagation();
    shareSpot(btn.dataset.shareProvince, btn.dataset.shareName);
  });

  /* -----------------------------------------------------------------------
     EXPAND SPOT ON CLICK
     ----------------------------------------------------------------------- */
  document.addEventListener('click', function (e) {
    var row = e.target.closest('.spot-row');
    if (!row) return;
    if (e.target.closest('a')) return;
    if (e.target.closest('.spot-fav')) return;
    if (e.target.closest('.expand-share')) return;

    var expand = row.querySelector('.spot-expand');
    if (!expand) return;

    var wasOpen = row.classList.contains('expanded');

    document.querySelectorAll('.spot-row.expanded').forEach(function (r) {
      r.classList.remove('expanded');
    });

    if (!wasOpen) {
      row.classList.add('expanded');
    }
  });

  function expandSpotByName(name) {
    var slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9\-]/g, '');
    var rows = spotsList.querySelectorAll('.spot-row');
    for (var i = 0; i < rows.length; i++) {
      var spotName = rows[i].querySelector('.spot-name');
      if (spotName) {
        var rowSlug = spotName.textContent.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9\-]/g, '');
        if (rowSlug === slug) {
          rows[i].classList.add('expanded');
          rows[i].scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
      }
    }
  }

  /* -----------------------------------------------------------------------
     NAV SCROLL
     ----------------------------------------------------------------------- */
  window.addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });

  /* -----------------------------------------------------------------------
     THEME TOGGLE (dark/light)
     ----------------------------------------------------------------------- */
  function initTheme() {
    var stored = localStorage.getItem('sopla-theme');
    if (stored === 'light') {
      document.body.classList.add('light-mode');
    }

    var btn = document.getElementById('themeToggle');
    btn.addEventListener('click', function () {
      document.body.classList.toggle('light-mode');
      localStorage.setItem('sopla-theme', document.body.classList.contains('light-mode') ? 'light' : 'dark');
    });
  }

  /* -----------------------------------------------------------------------
     HASH ROUTING (deep links)
     ----------------------------------------------------------------------- */
  function handleHash() {
    var hash = location.hash.replace('#', '');
    if (!hash) return;

    if (hash === 'best') {
      searchBestNow();
      return;
    }

    // #province/spot-slug
    var parts = hash.split('/');
    var province = parts[0];

    if (PROVINCES[province]) {
      if (parts[1]) {
        pendingExpand = parts[1];
      }
      selectProvince(province, true);
    }
  }

  window.addEventListener('hashchange', handleHash);

  /* -----------------------------------------------------------------------
     DROPDOWN LIVE WIND DOTS
     ----------------------------------------------------------------------- */
  function checkProvincesWind() {
    var provinces = Object.keys(SPOTS);
    var firstSpots = provinces.map(function (p) { return SPOTS[p][0]; });

    fetchWind(firstSpots).then(function (windData) {
      provinces.forEach(function (p, i) {
        var opt = menu.querySelector('[data-province="' + p + '"]');
        if (!opt || !windData[i]) return;
        var lv = windLevel(windData[i].kts);
        var existing = opt.querySelector('.opt-dot');
        if (existing) existing.remove();
        var dot = document.createElement('span');
        dot.className = 'opt-dot ' + windDotClass(lv);
        opt.appendChild(dot);
      });
    }).catch(function () {});
  }

  /* -----------------------------------------------------------------------
     SHOW FAVORITES (called from auth.js)
     ----------------------------------------------------------------------- */
  function showFavorites(favSpots) {
    currentProvince = '__favorites';

    triggerContent.innerHTML = '<span class="trigger-placeholder">Elegí tu provincia</span>';
    menu.querySelectorAll('.dropdown-option').forEach(function (o) {
      o.classList.remove('selected');
    });

    spotsTitle.innerHTML = 'Mis spots <em>favoritos</em>';
    spotsMeta.textContent = favSpots.length + (favSpots.length === 1 ? ' spot' : ' spots') + ' · cargando viento...';

    renderSpots(favSpots, null, null);

    spotsSection.classList.add('show');
    footer.classList.add('show');
    document.body.classList.remove('locked');

    setTimeout(function () {
      spotsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 200);

    Promise.all([fetchWind(favSpots), fetchMarine(favSpots)])
      .then(function (results) {
        spotsMeta.textContent = favSpots.length + (favSpots.length === 1 ? ' spot' : ' spots') + ' · por viento actual';
        renderSpots(favSpots, results[0], results[1]);
      })
      .catch(function () {
        spotsMeta.textContent = favSpots.length + (favSpots.length === 1 ? ' spot' : ' spots') + ' · sin datos de viento';
      });
  }

  /* -----------------------------------------------------------------------
     SHOW MESSAGE (empty state)
     ----------------------------------------------------------------------- */
  function showMessage(title, subtitle) {
    spotsTitle.innerHTML = '';
    spotsMeta.textContent = '';
    spotsList.innerHTML =
      '<div class="spots-empty">' +
        '<div class="spots-empty-title">' + title + '</div>' +
        '<div class="spots-empty-sub">' + subtitle + '</div>' +
      '</div>';

    spotsSection.classList.add('show');
    footer.classList.add('show');
    document.body.classList.remove('locked');

    setTimeout(function () {
      spotsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 200);
  }

  /* -----------------------------------------------------------------------
     REFRESH (re-render with current data, updates favorite hearts)
     ----------------------------------------------------------------------- */
  function refreshSpots() {
    if (lastRender.spots) {
      renderSpots(lastRender.spots, lastRender.windData, lastRender.marineData);
    }
  }

  /* -----------------------------------------------------------------------
     INIT
     ----------------------------------------------------------------------- */
  initTheme();
  handleHash();
  checkProvincesWind();

  // PWA
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(function () {});
  }

  /* -----------------------------------------------------------------------
     PUBLIC API (consumed by auth.js)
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
