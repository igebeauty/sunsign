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

  var SVG = {
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg>',
    handshake: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>',
  };

  function buildSignStripHtml(lang, currentSign) {
    var S = window.SUNSIGNS;
    var ORDER = S.SIGN_ORDER;
    var idx = Math.max(0, ORDER.indexOf(currentSign));
    var prevSign = ORDER[(idx - 1 + ORDER.length) % ORDER.length];
    var nextSign = ORDER[(idx + 1) % ORDER.length];
    var prevName = S.getSignCopy(lang, prevSign).name;
    var nextName = S.getSignCopy(lang, nextSign).name;

    var tabsHtml = ORDER.map(function (id) {
      var def = S.SIGNS[id];
      var copy = S.getSignCopy(lang, id);
      var active = id === currentSign;
      return (
        '<button type="button" role="tab" aria-selected="' +
        (active ? 'true' : 'false') +
        '" class="sign-strip-tab' +
        (active ? ' active' : '') +
        '" data-strip-sign="' +
        esc(id) +
        '">' +
        '<img src="' +
        esc(def.icon) +
        '" alt="" />' +
        '<span>' +
        esc(copy.name) +
        '</span>' +
        '</button>'
      );
    }).join('');

    return (
      '<div class="sign-strip-wrap">' +
      '<div class="sign-strip-bar">' +
      '<button type="button" class="strip-nav-btn" data-strip-sign="' +
      esc(prevSign) +
      '" aria-label="' +
      esc(prevName) +
      '" title="' +
      esc(prevName) +
      '">' +
      SVG.left +
      '</button>' +
      '<div class="sign-strip-list" role="tablist" aria-label="Zodiac signs">' +
      tabsHtml +
      '</div>' +
      '<button type="button" class="strip-nav-btn" data-strip-sign="' +
      esc(nextSign) +
      '" aria-label="' +
      esc(nextName) +
      '" title="' +
      esc(nextName) +
      '">' +
      SVG.right +
      '</button>' +
      '</div>' +
      '</div>'
    );
  }

  function buildTraitsHtml(posList, negList, ui) {
    var posItems = posList
      .map(function (t) {
        return (
          '<li class="trait-item">' +
          '<span class="trait-badge pos">' +
          SVG.plus +
          '</span>' +
          '<span>' +
          esc(t) +
          '</span>' +
          '</li>'
        );
      })
      .join('');

    var negItems = negList
      .map(function (t) {
        return (
          '<li class="trait-item">' +
          '<span class="trait-badge neg">' +
          SVG.minus +
          '</span>' +
          '<span>' +
          esc(t) +
          '</span>' +
          '</li>'
        );
      })
      .join('');

    return (
      '<div class="traits-grid">' +
      '<div><div class="trait-group-label pos">' +
      esc(ui.strengthsLabel) +
      '</div><ul class="trait-list">' +
      posItems +
      '</ul></div>' +
      '<div><div class="trait-group-label neg">' +
      esc(ui.challengesLabel) +
      '</div><ul class="trait-list">' +
      negItems +
      '</ul></div>' +
      '</div>'
    );
  }

  function buildPairingExplorerHtml(mode, signId, checkedSign, lang) {
    var S = window.SUNSIGNS;
    var ui = S.getUI(lang);
    var mainCopy = S.getSignCopy(lang, signId);
    var checkedCopy = S.getSignCopy(lang, checkedSign);
    var insight =
      mode === 'child'
        ? S.buildDynamicPairingInsight(lang, signId, checkedSign)
        : S.buildDynamicPairingInsight(lang, checkedSign, signId);

    var prompt =
      mode === 'child'
        ? ui.pairingPromptChild.replace('{sign}', mainCopy.name)
        : ui.pairingPromptParent.replace('{sign}', mainCopy.name);

    var roleLabel = mode === 'child' ? ui.parentSubtitle : ui.childSubtitle;

    var gridHtml = S.SIGN_ORDER.map(function (id) {
      var def = S.SIGNS[id];
      var copy = S.getSignCopy(lang, id);
      var active = id === checkedSign;
      return (
        '<button type="button" class="pairing-sign-btn' +
        (active ? ' active' : '') +
        '" data-pair-sign="' +
        esc(id) +
        '" title="' +
        esc(copy.name) +
        '" aria-label="' +
        esc(copy.name) +
        '">' +
        '<img src="' +
        esc(def.icon) +
        '" alt="' +
        esc(copy.name) +
        '" />' +
        '</button>'
      );
    }).join('');

    return (
      '<div class="pairing-box">' +
      '<div class="pairing-header">' +
      SVG.handshake +
      '<span>' +
      esc(ui.exploreAllPairings) +
      '</span></div>' +
      '<p class="pairing-prompt">' +
      esc(prompt) +
      '</p>' +
      '<div class="pairing-grid">' +
      gridHtml +
      '</div>' +
      '<div class="pairing-result">' +
      '<div class="pairing-result-top">' +
      '<button type="button" class="pairing-link-btn" data-open-partner="' +
      esc(checkedSign) +
      '">' +
      esc(checkedCopy.name) +
      ' (' +
      esc(roleLabel) +
      ') \u2192</button>' +
      '<span class="pairing-badge ' +
      esc(insight.tone) +
      '" data-pair-badge>' +
      esc(insight.badge) +
      '</span>' +
      '</div>' +
      '<p class="body-copy" data-pair-summary>' +
      esc(insight.summary) +
      '</p>' +
      '</div>' +
      '</div>'
    );
  }

  function wireSignStrip(pageEl, onSelect) {
    var activeTab = pageEl.querySelector('.sign-strip-tab.active');
    if (activeTab && activeTab.scrollIntoView) {
      try {
        activeTab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      } catch (err) {
        // ignore
      }
    }
    pageEl.addEventListener('click', function (e) {
      var btn = closest(e.target, '[data-strip-sign]');
      if (btn) {
        onSelect(btn.getAttribute('data-strip-sign'));
      }
    });
  }

  window.SUNSIGNS.renderChildView = function (container, state, actions) {
    var S = window.SUNSIGNS;
    var signId = state.route.sign;
    var lang = state.lang;
    var ui = S.getUI(lang);
    var def = S.SIGNS[signId];
    var copy = S.getSignCopy(lang, signId);
    var checkedParent = state.checkedPartner || def.childCompat[0];

    var birthRange = S.formatDateRange(lang, def.birthStart, def.birthEnd, false);
    var fromDate = S.formatMonthDay(lang, def.conceptionFrom, false);
    var untilDate = S.formatMonthDay(lang, def.conceptionUntil, false);
    var safeLeft = S.formatMonthDay(lang, def.safeCoreFrom, true);
    var safeRight = S.formatMonthDay(lang, def.safeCoreUntil, true);

    var compatCardsHtml = def.childCompat
      .map(function (pid) {
        var pDef = S.SIGNS[pid];
        var pCopy = S.getSignCopy(lang, pid);
        return (
          '<button type="button" class="compat-card-btn" data-open-partner="' +
          esc(pid) +
          '">' +
          '<img src="' +
          esc(pDef.icon) +
          '" alt="' +
          esc(pCopy.name) +
          '" />' +
          '<span>' +
          esc(pCopy.name) +
          '</span>' +
          '</button>'
        );
      })
      .join('');

    var pageEl = document.createElement('div');
    pageEl.className = 'detail-page';
    pageEl.innerHTML =
      buildSignStripHtml(lang, signId) +
      '<header class="detail-header">' +
      '<div class="detail-icon-wrap"><img src="' +
      esc(def.icon) +
      '" alt="' +
      esc(copy.name) +
      '" /></div>' +
      '<h1 class="detail-title">' +
      esc(copy.name) +
      '</h1>' +
      '<div class="detail-meta tabular-nums">' +
      '<span class="detail-role-tag">' +
      esc(ui.childSubtitle) +
      '</span><span aria-hidden="true">\u00b7</span>' +
      '<span>' +
      esc(birthRange) +
      '</span><span aria-hidden="true">\u00b7</span>' +
      '<span>' +
      esc(ui.elements[def.element]) +
      '</span><span aria-hidden="true">\u00b7</span>' +
      '<span>' +
      esc(copy.planet) +
      '</span><span aria-hidden="true">\u00b7</span>' +
      '<span>' +
      esc(ui.qualities[def.quality]) +
      '</span>' +
      '</div>' +
      '</header>' +
      '<div class="detail-grid">' +
      '<div class="detail-col-main detail-stack">' +
      '<section class="cosmic-card">' +
      '<h2 class="card-heading">' +
      esc(ui.conceptionDates) +
      '</h2>' +
      '<div class="dates-row">' +
      '<div><div class="date-label">' +
      esc(ui.fromLabel) +
      '</div><div class="date-value tabular-nums">' +
      esc(fromDate) +
      '</div></div>' +
      '<div class="date-col-right"><div class="date-label">' +
      esc(ui.untilLabel) +
      '</div><div class="date-value tabular-nums">' +
      esc(untilDate) +
      '</div></div>' +
      '</div>' +
      '<div class="timeline-wrap">' +
      '<div class="timeline-track"><div class="timeline-safe" title="' +
      esc(ui.safeWindowLabel) +
      '"></div></div>' +
      '<div class="timeline-labels tabular-nums">' +
      '<span>' +
      esc(safeLeft) +
      '</span><span class="timeline-center-label">' +
      esc(ui.safeWindowLabel) +
      '</span><span>' +
      esc(safeRight) +
      '</span>' +
      '</div>' +
      '<p class="cusp-note">' +
      esc(ui.cuspNote) +
      '</p>' +
      '</div>' +
      '<div class="card-sub-section">' +
      '<h3 class="sub-heading">' +
      esc(ui.whichParentsMatch) +
      '</h3>' +
      '<p class="body-copy">' +
      esc(copy.childMatch) +
      '</p>' +
      '</div>' +
      '</section>' +
      '<section class="cosmic-card">' +
      '<h2 class="card-heading">' +
      esc(ui.childPortrait) +
      '</h2>' +
      '<p class="body-copy">' +
      esc(copy.childProfile) +
      '</p>' +
      '<div class="card-sub-section">' +
      '<h3 class="guidance-heading">' +
      esc(ui.guidanceLabel) +
      '</h3>' +
      '<p class="body-copy">' +
      esc(copy.childGuidance) +
      '</p>' +
      '</div>' +
      '</section>' +
      '</div>' +
      '<div class="detail-col-side detail-stack">' +
      '<section class="cosmic-card">' +
      '<h2 class="card-heading">' +
      esc(ui.characterTraits) +
      '</h2>' +
      buildTraitsHtml(copy.childTraitsPos, copy.childTraitsNeg, ui) +
      '</section>' +
      '<section class="cosmic-card">' +
      '<h2 class="card-heading">' +
      esc(ui.bestCompatParent) +
      '</h2>' +
      '<div class="compat-top-grid">' +
      compatCardsHtml +
      '</div>' +
      '<div data-pairing-host>' +
      buildPairingExplorerHtml('child', signId, checkedParent, lang) +
      '</div>' +
      '</section>' +
      '<div class="actions-stack">' +
      '<a class="action-pill-btn" href="' +
      esc(S.buildGoogleCalendarUrl(signId, lang)) +
      '" target="_blank" rel="noopener noreferrer">' +
      SVG.calendar +
      '<span>' +
      esc(ui.addGoogleCal) +
      '</span></a>' +
      '<button type="button" class="action-pill-btn" data-ics>' +
      SVG.download +
      '<span>' +
      esc(ui.addAppleOutlook) +
      '</span></button>' +
      '<button type="button" class="action-pill-btn" data-share>' +
      SVG.share +
      '<span>' +
      esc(ui.shareButton) +
      '</span></button>' +
      '<div class="nav-row">' +
      '<button type="button" class="nav-btn-prev" data-prev' +
      (state.historyStack.length === 0 ? ' disabled' : '') +
      '>' +
      SVG.back +
      '<span>' +
      esc(ui.previousButton) +
      '</span></button>' +
      '<button type="button" class="nav-btn-home" data-home>' +
      SVG.grid +
      '<span>' +
      esc(ui.backToSelector) +
      '</span></button>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>';

    wireSignStrip(pageEl, function (s) {
      actions.navigateTo({ page: 'child', sign: s });
    });

    pageEl.addEventListener('click', function (e) {
      var partnerBtn = closest(e.target, '[data-open-partner]');
      if (partnerBtn) {
        actions.navigateTo({ page: 'parent', sign: partnerBtn.getAttribute('data-open-partner') });
        return;
      }
      var pairBtn = closest(e.target, '[data-pair-sign]');
      if (pairBtn) {
        var nextPartner = pairBtn.getAttribute('data-pair-sign');
        actions.setCheckedPartner(nextPartner);
        var host = pageEl.querySelector('[data-pairing-host]');
        if (host) host.innerHTML = buildPairingExplorerHtml('child', signId, nextPartner, lang);
        return;
      }
      if (closest(e.target, '[data-ics]')) {
        S.downloadIcsFile(signId, lang);
        return;
      }
      if (closest(e.target, '[data-share]')) {
        actions.shareSign(signId);
        return;
      }
      if (closest(e.target, '[data-prev]')) {
        actions.goPrev();
        return;
      }
      if (closest(e.target, '[data-home]')) {
        actions.backToSelector();
      }
    });

    container.appendChild(pageEl);
  };

  window.SUNSIGNS.renderParentView = function (container, state, actions) {
    var S = window.SUNSIGNS;
    var signId = state.route.sign;
    var lang = state.lang;
    var ui = S.getUI(lang);
    var def = S.SIGNS[signId];
    var copy = S.getSignCopy(lang, signId);
    var checkedChild = state.checkedPartner || def.parentCompat[0];
    var birthRange = S.formatDateRange(lang, def.birthStart, def.birthEnd, false);

    var compatCardsHtml = def.parentCompat
      .map(function (cid) {
        var cDef = S.SIGNS[cid];
        var cCopy = S.getSignCopy(lang, cid);
        return (
          '<button type="button" class="compat-card-btn" data-open-partner="' +
          esc(cid) +
          '">' +
          '<img src="' +
          esc(cDef.icon) +
          '" alt="' +
          esc(cCopy.name) +
          '" />' +
          '<span>' +
          esc(cCopy.name) +
          '</span>' +
          '</button>'
        );
      })
      .join('');

    var pageEl = document.createElement('div');
    pageEl.className = 'detail-page';
    pageEl.innerHTML =
      buildSignStripHtml(lang, signId) +
      '<header class="detail-header">' +
      '<div class="detail-icon-wrap"><img src="' +
      esc(def.icon) +
      '" alt="' +
      esc(copy.name) +
      '" /></div>' +
      '<h1 class="detail-title">' +
      esc(copy.name) +
      '</h1>' +
      '<div class="detail-meta tabular-nums">' +
      '<span class="detail-role-tag">' +
      esc(ui.parentSubtitle) +
      '</span><span aria-hidden="true">\u00b7</span>' +
      '<span>' +
      esc(birthRange) +
      '</span><span aria-hidden="true">\u00b7</span>' +
      '<span>' +
      esc(ui.elements[def.element]) +
      '</span><span aria-hidden="true">\u00b7</span>' +
      '<span>' +
      esc(copy.planet) +
      '</span><span aria-hidden="true">\u00b7</span>' +
      '<span>' +
      esc(ui.qualities[def.quality]) +
      '</span>' +
      '</div>' +
      '</header>' +
      '<div class="detail-grid">' +
      '<div class="detail-col-main detail-stack">' +
      '<section class="cosmic-card">' +
      '<h2 class="card-heading">' +
      esc(ui.parentingStyle) +
      '</h2>' +
      '<p class="body-copy">' +
      esc(copy.parentProfile) +
      '</p>' +
      '<div class="card-sub-section">' +
      '<h3 class="sub-heading">' +
      esc(ui.whichChildrenMatch) +
      '</h3>' +
      '<p class="body-copy">' +
      esc(copy.parentMatch) +
      '</p>' +
      '</div>' +
      '<div class="card-sub-section">' +
      '<h3 class="guidance-heading">' +
      esc(ui.guidanceLabel) +
      '</h3>' +
      '<p class="body-copy">' +
      esc(copy.parentGuidance) +
      '</p>' +
      '</div>' +
      '</section>' +
      '</div>' +
      '<div class="detail-col-side detail-stack">' +
      '<section class="cosmic-card">' +
      '<h2 class="card-heading">' +
      esc(ui.parentingTraits) +
      '</h2>' +
      buildTraitsHtml(copy.parentTraitsPos, copy.parentTraitsNeg, ui) +
      '</section>' +
      '<section class="cosmic-card">' +
      '<h2 class="card-heading">' +
      esc(ui.bestCompatChild) +
      '</h2>' +
      '<div class="compat-top-grid">' +
      compatCardsHtml +
      '</div>' +
      '<div data-pairing-host>' +
      buildPairingExplorerHtml('parent', signId, checkedChild, lang) +
      '</div>' +
      '</section>' +
      '<div class="nav-row">' +
      '<button type="button" class="nav-btn-prev" data-prev' +
      (state.historyStack.length === 0 ? ' disabled' : '') +
      '>' +
      SVG.back +
      '<span>' +
      esc(ui.previousButton) +
      '</span></button>' +
      '<button type="button" class="nav-btn-home" data-home>' +
      SVG.grid +
      '<span>' +
      esc(ui.backToSelector) +
      '</span></button>' +
      '</div>' +
      '</div>' +
      '</div>';

    wireSignStrip(pageEl, function (s) {
      actions.navigateTo({ page: 'parent', sign: s });
    });

    pageEl.addEventListener('click', function (e) {
      var partnerBtn = closest(e.target, '[data-open-partner]');
      if (partnerBtn) {
        actions.navigateTo({ page: 'child', sign: partnerBtn.getAttribute('data-open-partner') });
        return;
      }
      var pairBtn = closest(e.target, '[data-pair-sign]');
      if (pairBtn) {
        var nextPartner = pairBtn.getAttribute('data-pair-sign');
        actions.setCheckedPartner(nextPartner);
        var host = pageEl.querySelector('[data-pairing-host]');
        if (host) host.innerHTML = buildPairingExplorerHtml('parent', signId, nextPartner, lang);
        return;
      }
      if (closest(e.target, '[data-prev]')) {
        actions.goPrev();
        return;
      }
      if (closest(e.target, '[data-home]')) {
        actions.backToSelector();
      }
    });

    container.appendChild(pageEl);
  };
})();
