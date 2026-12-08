(function () {
  var ICON_SETTINGS =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>';
  var ICON_HELP =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>';

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function closest(target, selector) {
    if (!target) return null;
    if (typeof target.closest === 'function') return target.closest(selector);
    if (target.parentElement && typeof target.parentElement.closest === 'function') {
      return target.parentElement.closest(selector);
    }
    return null;
  }

  function start() {
    var S = window.SUNSIGNS;
    if (!S || !S.LANGUAGES || !S.SIGN_ORDER || !S.SIGNS || !S.getUI) {
      return;
    }

    var validLangs = {};
    for (var i = 0; i < S.LANGUAGES.length; i++) {
      validLangs[S.LANGUAGES[i].code] = true;
    }

    function detectInitialLang() {
      try {
        var saved = localStorage.getItem('sunsigns_lang');
        if (saved && validLangs[saved]) return saved;
      } catch (e) {
        // ignore
      }
      var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
      return validLangs[nav] ? nav : 'en';
    }

    function parseRouteFromUrl() {
      var params = new URLSearchParams(window.location.search || '');
      var view = params.get('view');
      var signParam = (params.get('sign') || '').toLowerCase();
      var validSign = S.SIGN_ORDER.indexOf(signParam) !== -1 ? signParam : 'aries';

      if (view === 'child') return { page: 'child', sign: validSign };
      if (view === 'parent') return { page: 'parent', sign: validSign };
      var mode = params.get('mode') === 'parent' ? 'parent' : 'child';
      return { page: 'home', mode: mode, sign: validSign };
    }

    var initialRoute = parseRouteFromUrl();
    var state = {
      lang: detectInitialLang(),
      route: initialRoute,
      historyStack: [],
      wheelSign: initialRoute.sign,
      wheelMode:
        initialRoute.page === 'parent' ||
        (initialRoute.page === 'home' && initialRoute.mode === 'parent')
          ? 'parent'
          : 'child',
      checkedPartner: null,
      settingsOpen: false,
      helpModal: null,
      shareOpen: false,
    };

    var carouselInstance = null;

    function syncUrlAndTitle() {
      var ui = S.getUI(state.lang);
      document.documentElement.lang = state.lang;
      var params = new URLSearchParams();
      if (state.route.page === 'child') {
        params.set('view', 'child');
        params.set('sign', state.route.sign);
        document.title =
          S.getSignCopy(state.lang, state.route.sign).name +
          ' \u00b7 ' +
          ui.childSubtitle +
          ' \u2014 ' +
          ui.appTitle;
      } else if (state.route.page === 'parent') {
        params.set('view', 'parent');
        params.set('sign', state.route.sign);
        document.title =
          S.getSignCopy(state.lang, state.route.sign).name +
          ' \u00b7 ' +
          ui.parentSubtitle +
          ' \u2014 ' +
          ui.appTitle;
      } else {
        if (state.wheelMode === 'parent') params.set('mode', 'parent');
        document.title = ui.appTitle + ' \u2014 ' + ui.appSubtitle;
      }
      try {
        var qs = params.toString();
        var targetUrl = qs ? window.location.pathname + '?' + qs : window.location.pathname;
        window.history.replaceState(null, '', targetUrl);
      } catch (e) {
        // ignore if restricted on file://
      }
    }

    var actions = {
      navigateTo: function (next) {
        state.historyStack.push(state.route);
        state.route = next;
        state.wheelSign = next.sign;
        state.checkedPartner = null;
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      goPrev: function () {
        if (state.historyStack.length === 0) {
          state.route = { page: 'home', mode: state.wheelMode, sign: state.wheelSign };
        } else {
          var last = state.historyStack.pop();
          state.route = last;
          state.wheelSign = last.sign;
        }
        state.checkedPartner = null;
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      backToSelector: function () {
        state.route = { page: 'home', mode: state.wheelMode, sign: state.wheelSign };
        state.checkedPartner = null;
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      changeLang: function (nextLang) {
        if (!validLangs[nextLang]) return;
        state.lang = nextLang;
        try {
          localStorage.setItem('sunsigns_lang', nextLang);
        } catch (e) {
          // ignore
        }
        renderAll();
      },
      changeBrowseMode: function (mode) {
        state.wheelMode = mode === 'parent' ? 'parent' : 'child';
        if (state.route.page === 'child' || state.route.page === 'parent') {
          actions.navigateTo({ page: state.wheelMode, sign: state.route.sign });
        } else {
          state.route = { page: 'home', mode: state.wheelMode, sign: state.wheelSign };
          renderAll();
        }
      },
      selectFromHelp: function (signId, mode) {
        state.helpModal = null;
        state.wheelMode = mode;
        actions.navigateTo({ page: mode, sign: signId });
      },
      setCheckedPartner: function (partnerSign) {
        state.checkedPartner = partnerSign;
      },
      shareSign: function (signId) {
        var ui = S.getUI(state.lang);
        var def = S.SIGNS[signId];
        var copy = S.getSignCopy(state.lang, signId);
        var fromStr = S.formatMonthDay(state.lang, def.conceptionFrom, false);
        var untilStr = S.formatMonthDay(state.lang, def.conceptionUntil, false);
        if (navigator.share) {
          navigator
            .share({
              title: copy.name + ' \u00b7 ' + ui.childSubtitle,
              text: ui.conceptionDates + ': ' + fromStr + ' \u2013 ' + untilStr,
              url: window.location.href,
            })
            .catch(function () {
              state.shareOpen = true;
              renderModals();
            });
          return;
        }
        state.shareOpen = true;
        renderModals();
      },
      closeModal: function () {
        state.settingsOpen = false;
        state.helpModal = null;
        state.shareOpen = false;
        renderModals();
      },
    };

    function renderModals() {
      var modalRoot = document.getElementById('modal-root');
      if (!modalRoot) return;
      modalRoot.innerHTML = '';
      if (state.helpModal !== null) {
        S.renderHelpModal(modalRoot, state, actions);
      }
      if (state.settingsOpen) {
        S.renderSettingsModal(modalRoot, state, actions);
      }
      if (state.shareOpen) {
        S.renderShareModal(modalRoot, state, actions);
      }
    }

    function renderHome(mainEl) {
      var ui = S.getUI(state.lang);
      var section = document.createElement('section');
      section.className = 'home-section';
      section.innerHTML =
        '<div class="title-row">' +
        '<h1 class="app-title">' +
        esc(ui.appTitle) +
        '</h1>' +
        '<button type="button" class="title-help-btn" data-help-child aria-label="' +
        esc(ui.helpChildTitle) +
        '" title="' +
        esc(ui.helpChildTitle) +
        '">' +
        ICON_HELP +
        '</button>' +
        '</div>' +
        '<p class="app-subtitle">' +
        esc(ui.appSubtitle) +
        '</p>' +
        '<div class="mode-toggle" role="group" aria-label="' +
        esc(ui.browseModeLabel) +
        '">' +
        '<button type="button" class="mode-btn' +
        (state.wheelMode === 'child' ? ' active' : '') +
        '" data-wheel-mode="child">' +
        esc(ui.browseAsChild) +
        '</button>' +
        '<button type="button" class="mode-btn' +
        (state.wheelMode === 'parent' ? ' active' : '') +
        '" data-wheel-mode="parent">' +
        esc(ui.browseAsParent) +
        '</button>' +
        '</div>' +
        '<div id="carousel-root"></div>' +
        '<button type="button" class="no-idea-btn" data-help-parent>' +
        esc(ui.noIdeaHelp) +
        '</button>';

      mainEl.appendChild(section);

      var carouselHost = section.querySelector('#carousel-root');
      carouselInstance = S.createCarousel(carouselHost, {
        lang: state.lang,
        selectedSign: state.wheelSign,
        onSelectSign: function (s) {
          state.wheelSign = s;
        },
        onOpenSign: function (s) {
          actions.navigateTo({ page: state.wheelMode, sign: s });
        },
      });

      section.addEventListener('click', function (e) {
        if (closest(e.target, '[data-help-child]')) {
          state.helpModal = 'child';
          renderModals();
          return;
        }
        if (closest(e.target, '[data-help-parent]')) {
          state.helpModal = 'parent';
          renderModals();
          return;
        }
        var modeBtn = closest(e.target, '[data-wheel-mode]');
        if (modeBtn) {
          state.wheelMode =
            modeBtn.getAttribute('data-wheel-mode') === 'parent' ? 'parent' : 'child';
          state.route = { page: 'home', mode: state.wheelMode, sign: state.wheelSign };
          syncUrlAndTitle();
          var allBtns = section.querySelectorAll('[data-wheel-mode]');
          for (var j = 0; j < allBtns.length; j++) {
            var b = allBtns[j];
            b.classList.toggle('active', b.getAttribute('data-wheel-mode') === state.wheelMode);
          }
        }
      });
    }

    function renderAll() {
      syncUrlAndTitle();

      if (carouselInstance) {
        carouselInstance.destroy();
        carouselInstance = null;
      }

      var ui = S.getUI(state.lang);
      var root = document.getElementById('root');
      if (!root) return;

      var year = new Date().getFullYear();

      var topLeftHtml =
        state.route.page !== 'home'
          ? '<button type="button" class="brand-home-btn" data-brand-home>' +
            '<img src="' +
            esc(S.SIGNS[state.route.sign].icon) +
            '" alt="" />' +
            '<span>' +
            esc(ui.appTitle) +
            '</span>' +
            '</button>'
          : '<div></div>';

      root.innerHTML =
        '<div class="app-shell">' +
        '<div class="top-bar">' +
        topLeftHtml +
        '<button type="button" class="settings-btn" data-open-settings aria-label="' +
        esc(ui.settingsTitle) +
        '" title="' +
        esc(ui.settingsTitle) +
        '">' +
        ICON_SETTINGS +
        '</button>' +
        '</div>' +
        '<main class="main-content" id="main-content"></main>' +
        '<footer class="site-footer">' +
        '<div>&copy; Sunsigns ' +
        year +
        '</div>' +
        '<span aria-hidden="true">|</span>' +
        '<div class="footer-links">' +
        '<a class="footer-link" href="https://x.com/beauty_ige" target="_blank" rel="noopener noreferrer" aria-label="X (@beauty_ige)" title="X (@beauty_ige)">' +
        '<img src="./img/x.png" alt="X" />' +
        '</a>' +
        '<a class="footer-link" href="https://bsky.app/profile/ige.bsky.social" target="_blank" rel="noopener noreferrer" aria-label="Bluesky (@ige.bsky.social)" title="Bluesky (@ige.bsky.social)">' +
        '<img src="./img/bsky.png" alt="Bluesky" />' +
        '</a>' +
        '<a class="footer-link" href="https://ige.beauty" target="_blank" rel="noopener noreferrer" aria-label="ige.beauty" title="ige.beauty">' +
        '<img src="./img/link.png" alt="ige.beauty" />' +
        '</a>' +
        '</div>' +
        '</footer>' +
        '<div id="modal-root"></div>' +
        '</div>';

      var brandBtn = root.querySelector('[data-brand-home]');
      if (brandBtn) {
        brandBtn.addEventListener('click', actions.backToSelector);
      }

      var settingsBtn = root.querySelector('[data-open-settings]');
      if (settingsBtn) {
        settingsBtn.addEventListener('click', function () {
          state.settingsOpen = true;
          renderModals();
        });
      }

      var mainEl = root.querySelector('#main-content');
      if (state.route.page === 'child') {
        S.renderChildView(mainEl, state, actions);
      } else if (state.route.page === 'parent') {
        S.renderParentView(mainEl, state, actions);
      } else {
        renderHome(mainEl);
      }

      renderModals();
    }

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && (state.settingsOpen || state.helpModal !== null || state.shareOpen)) {
        actions.closeModal();
      }
    });

    window.addEventListener('popstate', function () {
      var parsed = parseRouteFromUrl();
      state.route = parsed;
      state.wheelSign = parsed.sign;
      state.checkedPartner = null;
      renderAll();
    });

    try {
      S.initNightSky();
    } catch (e) {
      // ignore canvas errors on restricted browsers
    }
    renderAll();
    S.__ready = true;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
