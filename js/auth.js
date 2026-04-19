/* ==========================================================================
   SOPLA — Auth & Favorites (Supabase)
   ========================================================================== */

(function () {
  'use strict';

  var sb = null;
  var currentUser = null;
  var userFavorites = {};
  var configured = false;

  var els = {};

  /* -----------------------------------------------------------------------
     INIT
     ----------------------------------------------------------------------- */
  function init() {
    cacheDom();
    setupSupabase();
    bindEvents();
  }

  function cacheDom() {
    els.overlay = document.getElementById('authOverlay');
    els.loginForm = document.getElementById('authLoginForm');
    els.registerForm = document.getElementById('authRegisterForm');
    els.resetForm = document.getElementById('authResetForm');
    els.tabs = document.querySelectorAll('.auth-tab');
    els.tabsRow = document.querySelector('.auth-tabs');
    els.authBtn = document.getElementById('navAuthBtn');
    els.navUser = document.getElementById('navUser');
    els.navAvatar = document.getElementById('navAvatar');
    els.navUserName = document.getElementById('navUserName');
    els.navUserMenu = document.getElementById('navUserMenu');
    els.authError = document.getElementById('authError');
    els.authSuccess = document.getElementById('authSuccess');
  }

  function setupSupabase() {
    var cfg = window.SoplaConfig;
    if (!cfg || !cfg.SUPABASE_URL || cfg.SUPABASE_URL === 'YOUR_SUPABASE_URL') {
      if (els.authBtn) els.authBtn.style.display = 'none';
      return;
    }

    if (typeof supabase === 'undefined') {
      console.warn('Sopla: Supabase SDK not loaded');
      if (els.authBtn) els.authBtn.style.display = 'none';
      return;
    }

    configured = true;
    sb = supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);

    sb.auth.onAuthStateChange(function (event, session) {
      if (session && session.user) {
        currentUser = session.user;
        loadFavorites();
        updateNavLoggedIn();
      } else {
        currentUser = null;
        userFavorites = {};
        updateNavLoggedOut();
        if (window.Sopla && window.Sopla.refreshSpots) {
          window.Sopla.refreshSpots();
        }
      }
    });
  }

  /* -----------------------------------------------------------------------
     EVENTS
     ----------------------------------------------------------------------- */
  function bindEvents() {
    if (!els.overlay) return;

    // Auth button
    if (els.authBtn) {
      els.authBtn.addEventListener('click', function () { showModal('login'); });
    }

    // Close modal
    els.overlay.addEventListener('click', function (e) {
      if (e.target === els.overlay) hideModal();
    });
    document.getElementById('authClose').addEventListener('click', hideModal);

    // Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && els.overlay.classList.contains('open')) hideModal();
    });

    // Tabs
    els.tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        showTab(tab.dataset.tab);
      });
    });

    // Login
    els.loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = this.querySelector('[name="email"]').value;
      var pass = this.querySelector('[name="password"]').value;
      login(email, pass);
    });

    // Register
    els.registerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = this.querySelector('[name="name"]').value;
      var email = this.querySelector('[name="email"]').value;
      var pass = this.querySelector('[name="password"]').value;
      register(name, email, pass);
    });

    // Reset password
    els.resetForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = this.querySelector('[name="email"]').value;
      resetPassword(email);
    });

    // Forgot password link
    document.getElementById('authForgot').addEventListener('click', function () {
      showTab('reset');
    });

    // Back to login
    document.getElementById('authBackLogin').addEventListener('click', function () {
      showTab('login');
    });

    // Logout
    document.getElementById('navLogout').addEventListener('click', logout);

    // Avatar toggle menu
    if (els.navAvatar) {
      els.navAvatar.addEventListener('click', function (e) {
        e.stopPropagation();
        els.navUserMenu.classList.toggle('open');
      });
    }

    // Close user menu on outside click
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.nav-user') && els.navUserMenu) {
        els.navUserMenu.classList.remove('open');
      }
    });

    // "Mis spots"
    document.getElementById('navFavsBtn').addEventListener('click', function () {
      els.navUserMenu.classList.remove('open');
      showMySpots();
    });

    // Heart click (favorite toggle) — delegated
    document.addEventListener('click', function (e) {
      var favBtn = e.target.closest('.spot-fav');
      if (!favBtn) return;
      e.stopPropagation();

      if (!currentUser) {
        showModal('login');
        return;
      }

      var province = favBtn.dataset.favProvince;
      var name = favBtn.dataset.favName;
      favBtn.classList.toggle('active');
      toggleFavorite(province, name);
    });
  }

  /* -----------------------------------------------------------------------
     AUTH
     ----------------------------------------------------------------------- */
  function login(email, pass) {
    clearMessages();
    setLoading(true);
    sb.auth.signInWithPassword({ email: email, password: pass })
      .then(function (result) {
        setLoading(false);
        if (result.error) {
          showError(translateError(result.error.message));
        } else {
          hideModal();
        }
      });
  }

  function register(name, email, pass) {
    clearMessages();
    setLoading(true);
    sb.auth.signUp({
      email: email,
      password: pass,
      options: { data: { name: name } }
    }).then(function (result) {
      setLoading(false);
      if (result.error) {
        showError(translateError(result.error.message));
      } else if (!result.data.session) {
        showSuccess('Revisá tu email para confirmar tu cuenta');
      } else {
        hideModal();
      }
    });
  }

  function logout() {
    sb.auth.signOut();
    els.navUserMenu.classList.remove('open');
  }

  function resetPassword(email) {
    clearMessages();
    setLoading(true);
    sb.auth.resetPasswordForEmail(email)
      .then(function (result) {
        setLoading(false);
        if (result.error) {
          showError(translateError(result.error.message));
        } else {
          showSuccess('Te enviamos un link para restablecer tu contraseña');
        }
      });
  }

  function translateError(msg) {
    if (msg.includes('Invalid login')) return 'Email o contraseña incorrectos';
    if (msg.includes('already registered')) return 'Este email ya está registrado';
    if (msg.includes('Password should be')) return 'La contraseña debe tener al menos 6 caracteres';
    if (msg.includes('rate limit')) return 'Demasiados intentos. Esperá un momento';
    if (msg.includes('Email not confirmed')) return 'Confirmá tu email antes de ingresar';
    return msg;
  }

  /* -----------------------------------------------------------------------
     FAVORITES
     ----------------------------------------------------------------------- */
  function loadFavorites() {
    if (!sb || !currentUser) return;
    sb.from('favorites').select('province, spot_name')
      .then(function (result) {
        if (result.data) {
          userFavorites = {};
          result.data.forEach(function (f) {
            userFavorites[f.province + ':' + f.spot_name] = true;
          });
          if (window.Sopla && window.Sopla.refreshSpots) {
            window.Sopla.refreshSpots();
          }
        }
      });
  }

  function toggleFavorite(province, spotName) {
    if (!currentUser) return;
    var key = province + ':' + spotName;

    if (userFavorites[key]) {
      delete userFavorites[key];
      sb.from('favorites').delete()
        .match({ user_id: currentUser.id, province: province, spot_name: spotName })
        .then(function () {});
    } else {
      userFavorites[key] = true;
      sb.from('favorites').insert({
        user_id: currentUser.id,
        province: province,
        spot_name: spotName
      }).then(function () {});
    }
  }

  function isFavorite(province, spotName) {
    return !!userFavorites[province + ':' + spotName];
  }

  /* -----------------------------------------------------------------------
     MODAL UI
     ----------------------------------------------------------------------- */
  function showModal(tab) {
    if (!configured) return;
    els.overlay.classList.add('open');
    showTab(tab || 'login');
    clearMessages();
    // Focus first input
    setTimeout(function () {
      var form = tab === 'register' ? els.registerForm : els.loginForm;
      var input = form.querySelector('input');
      if (input) input.focus();
    }, 200);
  }

  function hideModal() {
    els.overlay.classList.remove('open');
    els.loginForm.reset();
    els.registerForm.reset();
    els.resetForm.reset();
  }

  function showTab(tab) {
    els.tabs.forEach(function (t) { t.classList.toggle('active', t.dataset.tab === tab); });
    els.loginForm.classList.toggle('hidden', tab !== 'login');
    els.registerForm.classList.toggle('hidden', tab !== 'register');
    els.resetForm.classList.toggle('hidden', tab !== 'reset');
    els.tabsRow.style.display = tab === 'reset' ? 'none' : '';
    clearMessages();
  }

  function updateNavLoggedIn() {
    if (els.authBtn) els.authBtn.classList.add('hidden');
    if (els.navUser) {
      els.navUser.classList.remove('hidden');
      var name = (currentUser.user_metadata && currentUser.user_metadata.name)
        ? currentUser.user_metadata.name
        : currentUser.email;
      els.navAvatar.textContent = (name || 'U').charAt(0).toUpperCase();
      els.navUserName.textContent = name || currentUser.email;
    }
  }

  function updateNavLoggedOut() {
    if (els.authBtn) els.authBtn.classList.remove('hidden');
    if (els.navUser) {
      els.navUser.classList.add('hidden');
      els.navUserMenu.classList.remove('open');
    }
  }

  function showError(msg) {
    els.authError.textContent = msg;
    els.authError.classList.remove('hidden');
  }

  function showSuccess(msg) {
    els.authSuccess.textContent = msg;
    els.authSuccess.classList.remove('hidden');
  }

  function clearMessages() {
    els.authError.classList.add('hidden');
    els.authSuccess.classList.add('hidden');
    els.authError.textContent = '';
    els.authSuccess.textContent = '';
  }

  function setLoading(loading) {
    els.overlay.querySelectorAll('.auth-submit').forEach(function (b) {
      b.disabled = loading;
      b.textContent = loading ? 'Cargando...' : b.dataset.label;
    });
  }

  /* -----------------------------------------------------------------------
     MIS SPOTS
     ----------------------------------------------------------------------- */
  function showMySpots() {
    if (!window.Sopla) return;

    var SPOTS = window.Sopla.SPOTS;
    var favSpots = [];

    Object.keys(userFavorites).forEach(function (key) {
      var idx = key.indexOf(':');
      var province = key.substring(0, idx);
      var name = key.substring(idx + 1);
      var provinceSpots = SPOTS[province];
      if (!provinceSpots) return;
      var spot = provinceSpots.find(function (s) { return s.name === name; });
      if (spot) {
        var copy = Object.assign({}, spot);
        copy._province = province;
        favSpots.push(copy);
      }
    });

    if (favSpots.length === 0) {
      window.Sopla.showMessage(
        'No tenés spots guardados',
        'Explorá las provincias y tocá ♡ para guardar tus favoritos'
      );
      return;
    }

    window.Sopla.showFavorites(favSpots);
  }

  /* -----------------------------------------------------------------------
     PUBLIC API
     ----------------------------------------------------------------------- */
  window.SoplaAuth = {
    isFavorite: isFavorite,
    toggleFavorite: toggleFavorite,
    showFavorites: showMySpots,
    openModal: function () { showModal('login'); },
    isLoggedIn: function () { return !!currentUser; },
    isConfigured: function () { return configured; }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
