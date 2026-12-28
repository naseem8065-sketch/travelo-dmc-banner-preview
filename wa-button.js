(function () {
  'use strict';

  /* Travelo DMC — TDMC-WA1 r4 trade-desk WhatsApp controls. */
  var NUMBER = '94722186186';
  var MOBILE_MAX = 767;
  var GAP = 16;

  function isNotFoundPage() {
    return /page not found/i.test(document.title || '');
  }

  function pageName() {
    if (isNotFoundPage()) return '404';

    var path = window.location.pathname || '/';
    var clean = path.replace(/\/+$/, '');
    if (!clean || clean === '/') return 'home';

    var name = clean.split('/').pop() || 'home';
    try { name = decodeURIComponent(name); } catch (error) {}
    name = name.replace(/\.(html?|php)$/i, '');
    if (name.toLowerCase() === 'index') return 'home';
    return name || 'home';
  }

  function destination(ref) {
    var r = String(ref).toLowerCase();
    if (/azerbaijan|baku|gabala|shahdag/.test(r)) return 'Azerbaijan';
    if (/dubai/.test(r)) return 'Dubai';
    if (/thailand|bangkok|phuket/.test(r)) return 'Thailand';
    if (/sri-lanka|maldives/.test(r)) return 'Sri Lanka';
    return '';
  }

  function message(ref) {
    if (ref === 'agent-registration') {
      return "Hi Travelo DMC, I'm a travel agent and have a question about registering as a trade partner. Ref: " + ref;
    }
    if (ref === 'home') {
      return "Hi Travelo DMC, I'm a travel agent and would like to discuss Sri Lanka ground handling and rates. Ref: " + ref;
    }
    var dest = destination(ref);
    return "Hi Travelo DMC, I'm a travel agent and would like to discuss " +
      (dest ? dest + ' ' : '') + 'ground handling and rates. Ref: ' + ref;
  }

  function waUrl(ref) {
    return 'https://wa.me/' + NUMBER + '?text=' + encodeURIComponent(message(ref));
  }

  function track(ref, position) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'whatsapp_click',
      page_name: ref,
      button_position: position
    });
  }

  function bindLink(link, ref, position) {
    if (!link || link.getAttribute('data-tdmc-wa-bound') === '1') return;

    link.href = waUrl(ref);
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('data-tdmc-wa-bound', '1');

    link.addEventListener('click', function (event) {
      /*
       * dmc-tracking.js has a delegated wa.me listener on document. Stop this
       * click before it bubbles there so the new controls produce only the
       * whatsapp_click dataLayer event rather than a duplicate click_whatsapp.
       * Default anchor navigation remains intact.
       */
      event.stopPropagation();
      track(ref, position);
    });
  }

  function createFloating(ref) {
    var existing = document.getElementById('tdmcWaFabWrap');
    if (existing) return existing;

    var wrap = document.createElement('div');
    wrap.id = 'tdmcWaFabWrap';
    wrap.className = 'tdmc-wa-fab-wrap';

    var link = document.createElement('a');
    link.className = 'tdmc-wa-fab';
    link.setAttribute('data-tdmc-wa-position', 'floating');
    link.setAttribute('aria-label', 'Chat with Travelo DMC on WhatsApp');
    link.innerHTML =
      '<span class="tdmc-wa-fab-label" aria-hidden="true">Chat with our trade desk</span>' +
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
        '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.009-.371-.011-.57-.011-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.625.712.227 1.36.195 1.871.118.57-.085 1.758-.719 2.006-1.413.248-.694.248-1.29.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.436-9.883 9.891-9.883 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.99c-.003 5.45-4.437 9.884-9.89 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.14 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>' +
      '</svg>';

    wrap.appendChild(link);
    document.body.appendChild(wrap);
    bindLink(link, ref, 'floating');
    return wrap;
  }

  function isVisible(element) {
    if (!element) return false;
    var style = window.getComputedStyle(element);
    if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) return false;
    var rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function intersectsViewport(element) {
    if (!isVisible(element)) return false;
    var rect = element.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var vw = window.innerWidth || document.documentElement.clientWidth;
    return rect.bottom > 0 && rect.right > 0 && rect.top < vh && rect.left < vw;
  }

  function isMobile() {
    return (window.innerWidth || document.documentElement.clientWidth) <= MOBILE_MAX;
  }

  function formControlFocused() {
    if (!isMobile()) return false;
    var active = document.activeElement;
    if (!active || !active.matches) return false;
    return active.matches('input, textarea, select');
  }

  function submitOrStatusVisible() {
    if (!isMobile()) return false;
    var controls = document.querySelectorAll('button[type="submit"], input[type="submit"], #formStatus.show');
    for (var i = 0; i < controls.length; i += 1) {
      if (intersectsViewport(controls[i])) return true;
    }
    return false;
  }

  /* All widths: on desktop the button otherwise sits on the right-hand footer links. */
  function footerVisible() {
    var footer = document.querySelector('footer');
    return footer ? intersectsViewport(footer) : false;
  }

  function mobileMenuOpen() {
    var openMenu = document.querySelector('.nav-links.open, #navLinks.open');
    return !!(openMenu && isVisible(openMenu));
  }

  function consentOffset() {
    var selectors = [
      '#cookie-law-info-bar',
      '#cookieyes-banner',
      '.cky-consent-container',
      '.cky-consent-bar',
      '#onetrust-banner-sdk',
      '[id*="cookie" i]',
      '[class*="cookie" i]',
      '[id*="consent" i]',
      '[class*="consent" i]'
    ];
    var candidates;
    try {
      candidates = document.querySelectorAll(selectors.join(','));
    } catch (error) {
      return 0; /* very old browsers without the [attr i] selector flag */
    }
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var vw = window.innerWidth || document.documentElement.clientWidth;
    var maxOffset = 0;

    for (var i = 0; i < candidates.length; i += 1) {
      var el = candidates[i];
      if (!isVisible(el)) continue;
      var style = window.getComputedStyle(el);
      if (style.position !== 'fixed' && style.position !== 'sticky') continue;
      var rect = el.getBoundingClientRect();
      if (rect.bottom < vh - 4 || rect.top >= vh || rect.width < Math.min(240, vw * 0.4)) continue;
      maxOffset = Math.max(maxOffset, Math.max(0, vh - rect.top) + GAP);
    }
    return maxOffset;
  }

  function updateFab(wrap) {
    if (!wrap) return;

    var shouldHide = formControlFocused() || submitOrStatusVisible() || footerVisible() || mobileMenuOpen();
    var fab = wrap.querySelector('.tdmc-wa-fab');
    wrap.classList.toggle('tdmc-wa-hidden', shouldHide);

    /*
     * Hidden-state accessibility is immediate, even while the visual fade-out
     * is finishing. `inert` handles modern browsers; tabindex is the fallback
     * so the hidden link cannot enter the keyboard tab order on older ones.
     */
    if (shouldHide) {
      wrap.setAttribute('aria-hidden', 'true');
      wrap.setAttribute('inert', '');
      if (fab) fab.setAttribute('tabindex', '-1');
    } else {
      wrap.removeAttribute('aria-hidden');
      wrap.removeAttribute('inert');
      if (fab) fab.removeAttribute('tabindex');
    }

    var base = isMobile() ? 16 : 20;
    var consent = consentOffset();
    wrap.style.setProperty('--tdmc-wa-bottom', Math.max(base, consent) + 'px');
  }

  function monitorFab(wrap) {
    var scheduled = false;

    function schedule() {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(function () {
        scheduled = false;
        updateFab(wrap);
      });
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    document.addEventListener('focusin', schedule);
    document.addEventListener('focusout', schedule);

    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', schedule, { passive: true });
      window.visualViewport.addEventListener('scroll', schedule, { passive: true });
    }

    if ('MutationObserver' in window) {
      new MutationObserver(schedule).observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'style', 'hidden']
      });
    }

    schedule();
  }

  function init() {
    var ref = pageName();
    var inline = document.querySelector('.tdmc-wa-inline-button');
    if (inline) bindLink(inline, ref, 'inline');

    var wrap = createFloating(ref);
    monitorFab(wrap);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
