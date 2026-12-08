window.SUNSIGNS = window.SUNSIGNS || {};

(function () {
  var AD_ORIGIN = 'https://ads.ige.beauty';
  var AD_ENDPOINT = 'https://ads.ige.beauty/ss/ads.html';

  var ALLOWED_TAGS = {
    A: true,
    B: true,
    BR: true,
    DIV: true,
    EM: true,
    FIGCAPTION: true,
    FIGURE: true,
    H2: true,
    H3: true,
    H4: true,
    I: true,
    IMG: true,
    P: true,
    PICTURE: true,
    SMALL: true,
    SOURCE: true,
    SPAN: true,
    STRONG: true,
  };

  function toSafeHttpUrl(raw) {
    if (typeof raw !== 'string') return '';
    var trimmed = raw.trim();
    if (!trimmed || /[\u0000-\u001f\u007f]/.test(trimmed)) return '';
    try {
      var parsed = new URL(trimmed, AD_ENDPOINT);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.href;
      }
    } catch (e) {
      return '';
    }
    return '';
  }

  function sanitizeSrcset(raw) {
    if (typeof raw !== 'string') return '';
    var parts = raw.split(',');
    var safeParts = [];
    for (var i = 0; i < parts.length; i++) {
      var seg = parts[i].trim();
      if (!seg) continue;
      var tokens = seg.split(/\s+/);
      var safeUrl = toSafeHttpUrl(tokens[0]);
      if (!safeUrl) continue;
      var desc = tokens[1] && /^(\d+w|\d+(\.\d+)?x)$/.test(tokens[1]) ? ' ' + tokens[1] : '';
      safeParts.push(safeUrl + desc);
    }
    return safeParts.join(', ');
  }

  function sanitizeInlineStyle(raw) {
    if (typeof raw !== 'string') return '';
    var lower = raw.toLowerCase();
    if (
      lower.indexOf('url(') !== -1 ||
      lower.indexOf('expression(') !== -1 ||
      lower.indexOf('@import') !== -1 ||
      lower.indexOf('behavior:') !== -1 ||
      lower.indexOf('-moz-binding') !== -1 ||
      lower.indexOf('javascript:') !== -1
    ) {
      return '';
    }
    return raw;
  }

  function cloneSafeTree(node, stats) {
    if (!node) return null;
    if (node.nodeType === 3) {
      var text = node.nodeValue || '';
      if (text.trim()) stats.hasText = true;
      return document.createTextNode(text);
    }
    if (node.nodeType !== 1) return null;

    var tag = node.tagName ? node.tagName.toUpperCase() : '';
    if (!ALLOWED_TAGS[tag]) return null;

    var el = document.createElement(tag.toLowerCase());

    var cls = node.getAttribute('class');
    if (cls) el.className = cls.replace(/[^a-zA-Z0-9 _-]/g, '').trim();

    var alt = node.getAttribute('alt');
    if (alt !== null && tag === 'IMG') el.setAttribute('alt', alt);

    var titleAttr = node.getAttribute('title');
    if (titleAttr) el.setAttribute('title', titleAttr);

    var ariaLabel = node.getAttribute('aria-label');
    if (ariaLabel) el.setAttribute('aria-label', ariaLabel);

    var styleAttr = node.getAttribute('style');
    if (styleAttr) {
      var safeStyle = sanitizeInlineStyle(styleAttr);
      if (safeStyle) el.setAttribute('style', safeStyle);
    }

    if (tag === 'A') {
      var safeHref = toSafeHttpUrl(node.getAttribute('href') || '');
      if (!safeHref) return null;
      el.setAttribute('href', safeHref);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer sponsored');
    } else if (tag === 'IMG') {
      var safeSrc = toSafeHttpUrl(node.getAttribute('src') || '');
      var safeSet = sanitizeSrcset(node.getAttribute('srcset') || '');
      if (!safeSrc && !safeSet) return null;
      if (safeSrc) el.setAttribute('src', safeSrc);
      if (safeSet) el.setAttribute('srcset', safeSet);
      el.setAttribute('loading', 'lazy');
      el.setAttribute('decoding', 'async');
      var sizes = node.getAttribute('sizes');
      if (sizes) el.setAttribute('sizes', sizes);
      stats.images.push(el);
    } else if (tag === 'SOURCE') {
      var srcSet = sanitizeSrcset(node.getAttribute('srcset') || '');
      if (!srcSet) return null;
      el.setAttribute('srcset', srcSet);
      var media = node.getAttribute('media');
      if (media) el.setAttribute('media', media);
      var mimeType = node.getAttribute('type');
      if (mimeType && /^image\/[a-z0-9.+-]+$/i.test(mimeType)) el.setAttribute('type', mimeType);
    }

    var children = node.childNodes;
    for (var i = 0; i < children.length; i++) {
      var safeChild = cloneSafeTree(children[i], stats);
      if (safeChild) el.appendChild(safeChild);
    }

    return el;
  }

  function sanitizeBannerHtml(rawHtml) {
    var parser = new DOMParser();
    var doc = parser.parseFromString(rawHtml, 'text/html');
    var wrapper = document.createElement('div');
    wrapper.className = 'ad-banner-inner';

    var stats = { hasText: false, images: [] };
    var nodes = doc.body ? doc.body.childNodes : [];
    for (var i = 0; i < nodes.length; i++) {
      var safeNode = cloneSafeTree(nodes[i], stats);
      if (safeNode) wrapper.appendChild(safeNode);
    }

    return {
      element: wrapper,
      hasText: stats.hasText,
      images: stats.images,
    };
  }

  function parseResizeHeight(rawData) {
    var payload = rawData;
    if (typeof payload === 'string') {
      var trimmed = payload.trim();
      if (!trimmed) return null;
      if (trimmed.charAt(0) === '{') {
        try {
          payload = JSON.parse(trimmed);
        } catch (e) {
          return null;
        }
      } else if (/^\d+(\.\d+)?$/.test(trimmed)) {
        return Number(trimmed);
      } else {
        return null;
      }
    }

    if (!payload || typeof payload !== 'object') return null;

    if (payload.hidden === true || payload.empty === true || payload.type === 'empty') {
      return 0;
    }

    var hasResizeHint =
      payload.height !== undefined ||
      payload.adHeight !== undefined ||
      payload.frameHeight !== undefined;

    if (!hasResizeHint) return null;

    var rawH =
      payload.height !== undefined
        ? payload.height
        : payload.adHeight !== undefined
        ? payload.adHeight
        : payload.frameHeight;

    var num = Number(rawH);
    if (!isFinite(num)) return null;
    return num;
  }

  window.SUNSIGNS.initAdBanner = function (slot) {
    if (!slot || slot.getAttribute('data-ad-init') === '1') return;
    slot.setAttribute('data-ad-init', '1');

    function hideSlot() {
      slot.classList.remove('is-visible');
      slot.classList.add('is-collapsed');
      slot.innerHTML = '';
    }

    function showSlot() {
      slot.classList.remove('is-collapsed');
      slot.classList.add('is-visible');
    }

    if (
      typeof window === 'undefined' ||
      !window.location ||
      (window.location.protocol !== 'https:' && window.location.protocol !== 'http:') ||
      (typeof navigator !== 'undefined' && navigator.onLine === false)
    ) {
      hideSlot();
      return;
    }

    function mountResizeIframe(confirmedNonEmpty) {
      slot.innerHTML = '';
      slot.classList.remove('is-visible');
      slot.classList.add('is-collapsed');

      var iframe = document.createElement('iframe');
      iframe.className = 'ad-banner-frame';
      iframe.src = AD_ENDPOINT;
      iframe.title = 'Sponsored banner';
      iframe.setAttribute('loading', 'lazy');
      iframe.setAttribute('scrolling', 'no');
      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      iframe.setAttribute(
        'sandbox',
        'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation'
      );
      iframe.style.height = '0px';

      var gotResize = false;
      var fallbackTimer = null;

      if (confirmedNonEmpty) {
        fallbackTimer = setTimeout(function () {
          if (!gotResize && iframe.parentNode) {
            iframe.style.height = '100px';
            showSlot();
          }
        }, 1200);
      }

      function onMessage(e) {
        if (!e || e.origin !== AD_ORIGIN) return;
        if (iframe.contentWindow && e.source !== iframe.contentWindow) return;
        var nextH = parseResizeHeight(e.data);
        if (nextH === null) return;
        gotResize = true;
        if (fallbackTimer) {
          clearTimeout(fallbackTimer);
          fallbackTimer = null;
        }
        if (nextH <= 0) {
          iframe.style.height = '0px';
          slot.classList.remove('is-visible');
          slot.classList.add('is-collapsed');
          return;
        }
        var clamped = Math.max(32, Math.min(600, Math.ceil(nextH)));
        iframe.style.height = clamped + 'px';
        showSlot();
      }

      window.addEventListener('message', onMessage);
      iframe.addEventListener('error', function () {
        if (fallbackTimer) clearTimeout(fallbackTimer);
        window.removeEventListener('message', onMessage);
        hideSlot();
      });

      slot.appendChild(iframe);
    }

    if (typeof window.fetch !== 'function' || typeof window.DOMParser !== 'function') {
      mountResizeIframe(false);
      return;
    }

    window
      .fetch(AD_ENDPOINT, {
        method: 'GET',
        mode: 'cors',
        credentials: 'omit',
      })
      .then(function (res) {
        if (!res || !res.ok) {
          throw new Error('HTTP ' + (res ? res.status : 'error'));
        }
        return res.text();
      })
      .then(function (htmlText) {
        var trimmed = typeof htmlText === 'string' ? htmlText.trim() : '';
        if (!trimmed) {
          hideSlot();
          return;
        }

        // Dynamic scripts (e.g. AdSense units or ads.ige.beauty postMessage resize) run isolated in origin iframe
        if (
          /<script[\s>]/i.test(trimmed) ||
          /<ins[\s>]/i.test(trimmed) ||
          /adsbygoogle/i.test(trimmed) ||
          /<iframe[\s>]/i.test(trimmed)
        ) {
          mountResizeIframe(true);
          return;
        }

        var result = sanitizeBannerHtml(trimmed);
        if (!result.hasText && result.images.length === 0) {
          hideSlot();
          return;
        }

        slot.innerHTML = '';
        slot.appendChild(result.element);

        if (result.images.length === 0) {
          showSlot();
          return;
        }

        var settled = 0;
        var loadedCount = 0;
        var totalImgs = result.images.length;

        function checkImagesDone() {
          if (loadedCount > 0) {
            showSlot();
            return;
          }
          if (settled >= totalImgs && !result.hasText) {
            hideSlot();
          }
        }

        for (var i = 0; i < totalImgs; i++) {
          (function (imgEl) {
            if (imgEl.complete) {
              settled += 1;
              if (imgEl.naturalWidth > 0) loadedCount += 1;
              return;
            }
            imgEl.addEventListener('load', function () {
              settled += 1;
              if (imgEl.naturalWidth > 0) loadedCount += 1;
              checkImagesDone();
            });
            imgEl.addEventListener('error', function () {
              imgEl.remove();
              settled += 1;
              checkImagesDone();
            });
          })(result.images[i]);
        }

        if (result.hasText) {
          showSlot();
        } else {
          checkImagesDone();
        }
      })
      .catch(function (err) {
        // Only fall back to hidden resize-aware iframe on potential CORS fetch block; keep 0px unless postMessage resize arrives
        if (err && err.name === 'TypeError') {
          mountResizeIframe(false);
        } else {
          hideSlot();
        }
      });
  };
})();
