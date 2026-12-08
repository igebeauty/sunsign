window.SUNSIGNS = window.SUNSIGNS || {};

(function () {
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

  var ICON_X =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
  var ICON_GLOBE =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>';
  var ICON_CHECK =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';

  window.SUNSIGNS.renderSettingsModal = function (root, state, actions) {
    var S = window.SUNSIGNS;
    var ui = S.getUI(state.lang);

    var backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'settings-title');

    var langButtonsHtml = S.LANGUAGES.map(function (opt) {
      var active = opt.code === state.lang;
      return (
        '<button type="button" class="lang-btn' +
        (active ? ' active' : '') +
        '" data-lang="' +
        esc(opt.code) +
        '">' +
        '<span>' +
        esc(opt.nativeName) +
        '</span>' +
        (active ? ICON_CHECK : '') +
        '</button>'
      );
    }).join('');

    backdrop.innerHTML =
      '<div class="modal-panel">' +
      '<div class="modal-header">' +
      '<h2 id="settings-title" class="modal-title">' +
      esc(ui.settingsTitle) +
      '</h2>' +
      '<button type="button" class="modal-close-btn" data-close aria-label="' +
      esc(ui.closeButton) +
      '">' +
      ICON_X +
      '</button>' +
      '</div>' +
      '<div class="modal-body">' +
      '<div>' +
      '<div class="modal-section-label">' +
      esc(ui.browseModeLabel) +
      '</div>' +
      '<div class="settings-mode-grid">' +
      '<button type="button" class="settings-mode-btn' +
      (state.wheelMode === 'child' ? ' active' : '') +
      '" data-mode="child">' +
      esc(ui.browseAsChild) +
      '</button>' +
      '<button type="button" class="settings-mode-btn' +
      (state.wheelMode === 'parent' ? ' active' : '') +
      '" data-mode="parent">' +
      esc(ui.browseAsParent) +
      '</button>' +
      '</div>' +
      '</div>' +
      '<div>' +
      '<div class="modal-section-label">' +
      ICON_GLOBE +
      '<span>' +
      esc(ui.languageLabel) +
      '</span></div>' +
      '<div class="lang-grid">' +
      langButtonsHtml +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="modal-footer">' +
      '<button type="button" class="modal-close-pill" data-close>' +
      esc(ui.closeButton) +
      '</button>' +
      '</div>' +
      '</div>';

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop || closest(e.target, '[data-close]')) {
        actions.closeModal();
        return;
      }
      var modeBtn = closest(e.target, '[data-mode]');
      if (modeBtn) {
        actions.changeBrowseMode(modeBtn.getAttribute('data-mode'));
        return;
      }
      var langBtn = closest(e.target, '[data-lang]');
      if (langBtn) {
        actions.changeLang(langBtn.getAttribute('data-lang'));
      }
    });

    root.appendChild(backdrop);
  };

  window.SUNSIGNS.renderHelpModal = function (root, state, actions) {
    var S = window.SUNSIGNS;
    var ui = S.getUI(state.lang);
    var mode = state.helpModal;
    var title = mode === 'child' ? ui.helpChildTitle : ui.helpParentTitle;

    var backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop help-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'help-grid-title');

    var cardsHtml = S.SIGN_ORDER.map(function (signId) {
      var def = S.SIGNS[signId];
      var copy = S.getSignCopy(state.lang, signId);
      var range = S.formatDateRange(state.lang, def.birthStart, def.birthEnd, true);
      return (
        '<button type="button" class="help-sign-btn" data-sign="' +
        esc(signId) +
        '">' +
        '<img src="' +
        esc(def.icon) +
        '" alt="' +
        esc(copy.name) +
        '" />' +
        '<span class="help-sign-name">' +
        esc(copy.name) +
        '</span>' +
        '<span class="help-sign-dates tabular-nums">' +
        esc(range) +
        '</span>' +
        '</button>'
      );
    }).join('');

    backdrop.innerHTML =
      '<button type="button" class="help-close-fixed" data-close aria-label="' +
      esc(ui.closeButton) +
      '">' +
      ICON_X +
      '</button>' +
      '<div class="help-content">' +
      '<h2 id="help-grid-title" class="help-title">' +
      esc(title) +
      '</h2>' +
      '<div class="help-grid">' +
      cardsHtml +
      '</div>' +
      '</div>';

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop || closest(e.target, '[data-close]')) {
        actions.closeModal();
        return;
      }
      var signBtn = closest(e.target, '[data-sign]');
      if (signBtn) {
        actions.selectFromHelp(signBtn.getAttribute('data-sign'), mode);
      }
    });

    root.appendChild(backdrop);
  };

  window.SUNSIGNS.renderShareModal = function (root, state, actions) {
    var S = window.SUNSIGNS;
    var ui = S.getUI(state.lang);
    var signId = state.route.sign;
    var def = S.SIGNS[signId];
    var copy = S.getSignCopy(state.lang, signId);
    var fromStr = S.formatMonthDay(state.lang, def.conceptionFrom, false);
    var untilStr = S.formatMonthDay(state.lang, def.conceptionUntil, false);
    var shareText =
      copy.name + ' (' + ui.childSubtitle + ') \u00b7 ' + ui.conceptionDates + ': ' + fromStr + ' \u2013 ' + untilStr;
    var shareUrl = window.location.href;
    var encUrl = encodeURIComponent(shareUrl);
    var encText = encodeURIComponent(shareText);

    var targets = [
      {
        label: 'WhatsApp',
        icon: './img/wa.png',
        href: 'https://api.whatsapp.com/send?text=' + encText + '%20' + encUrl,
      },
      {
        label: 'Facebook',
        icon: './img/fb.png',
        href: 'https://www.facebook.com/sharer/sharer.php?u=' + encUrl + '&quote=' + encText,
      },
      {
        label: 'Telegram',
        icon: './img/tg.png',
        href: 'https://t.me/share/url?url=' + encUrl + '&text=' + encText,
      },
      {
        label: 'X',
        icon: './img/x.png',
        href: 'https://twitter.com/intent/tweet?text=' + encText + '&url=' + encUrl,
      },
      {
        label: 'Email',
        icon: './img/mail.png',
        href:
          'mailto:?subject=' +
          encodeURIComponent(ui.appTitle + ' \u00b7 ' + copy.name) +
          '&body=' +
          encText +
          '%20' +
          encUrl,
      },
    ];

    var backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'share-modal-title');

    var linksHtml = targets
      .map(function (t) {
        return (
          '<a class="share-target-btn" href="' +
          esc(t.href) +
          '" target="_blank" rel="noopener noreferrer">' +
          '<img src="' +
          esc(t.icon) +
          '" alt="' +
          esc(t.label) +
          '" />' +
          '<span>' +
          esc(t.label) +
          '</span>' +
          '</a>'
        );
      })
      .join('');

    backdrop.innerHTML =
      '<div class="modal-panel share-panel">' +
      '<div class="modal-header" style="padding:0 0 1.25rem; border-bottom:none;">' +
      '<h2 id="share-modal-title" class="modal-title">' +
      esc(ui.shareTitle) +
      '</h2>' +
      '<button type="button" class="modal-close-btn" data-close aria-label="' +
      esc(ui.closeButton) +
      '">' +
      ICON_X +
      '</button>' +
      '</div>' +
      '<div class="share-grid">' +
      linksHtml +
      '<button type="button" class="share-target-btn" data-copy>' +
      '<img src="./img/link.png" alt="' +
      esc(ui.copyLink) +
      '" />' +
      '<span data-copy-label>' +
      esc(ui.copyLink) +
      '</span>' +
      '</button>' +
      '</div>' +
      '<div class="share-status hidden" role="status" data-copy-status>' +
      esc(ui.linkCopied) +
      '</div>' +
      '<button type="button" class="modal-close-pill" data-close>' +
      esc(ui.closeButton) +
      '</button>' +
      '</div>';

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop || closest(e.target, '[data-close]')) {
        actions.closeModal();
        return;
      }
      if (closest(e.target, '[data-copy]')) {
        var full = shareText + ' ' + shareUrl;
        var markCopied = function () {
          var st = backdrop.querySelector('[data-copy-status]');
          if (st) st.classList.remove('hidden');
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(full).then(markCopied).catch(function () {
            markCopied();
          });
        } else {
          var ta = document.createElement('textarea');
          ta.value = full;
          ta.style.position = 'fixed';
          ta.style.left = '-9999px';
          document.body.appendChild(ta);
          ta.select();
          try {
            document.execCommand('copy');
          } catch (err) {
            // ignore
          }
          ta.remove();
          markCopied();
        }
      }
    });

    root.appendChild(backdrop);
  };
})();
