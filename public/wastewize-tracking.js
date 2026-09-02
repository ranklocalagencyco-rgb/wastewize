(function () {
  'use strict';

  function toTitle(str) {
    return str.replace(/-/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  }

  function getPageName(path) {
    var parts = (path || window.location.pathname).split('/').filter(Boolean);
    if (parts.length === 0) return 'Home';
    if (parts[0] === 'areas') {
      if (parts.length >= 4) return toTitle(parts[3]) + ' – ' + toTitle(parts[2]);
      if (parts.length === 3) return toTitle(parts[2]) + ' – Overview';
      if (parts.length === 2) return toTitle(parts[1]) + ' – Area';
      return 'Areas';
    }
    return toTitle(parts[parts.length - 1]);
  }

  function getServiceFromUrl(path) {
    var parts = (path || window.location.pathname).split('/').filter(Boolean);
    return parts.length >= 4 ? toTitle(parts[3]) : '';
  }

  function getLinkLocation(el) {
    var node = el;
    while (node && node !== document.body) {
      var tag = (node.tagName || '').toLowerCase();
      var id  = (node.id || '').toLowerCase();
      var cls = (typeof node.className === 'string' ? node.className : '').toLowerCase();
      if (tag === 'header' || id.indexOf('header') > -1 || cls.indexOf('header') > -1 || cls.indexOf('navbar') > -1) return 'header';
      if (tag === 'footer' || id.indexOf('footer') > -1 || cls.indexOf('footer') > -1) return 'footer';
      if (id.indexOf('hero') > -1 || cls.indexOf('hero') > -1 || cls.indexOf('banner') > -1) return 'hero';
      if (id.indexOf('cta')  > -1 || cls.indexOf('cta')  > -1) return 'cta';
      if (tag === 'aside'    || cls.indexOf('sidebar') > -1)    return 'sidebar';
      node = node.parentElement;
    }
    return 'body';
  }

  function closest(el, selector) {
    if (el.closest) return el.closest(selector);
    while (el && el !== document) {
      if (el.matches && el.matches(selector)) return el;
      el = el.parentElement;
    }
    return null;
  }

  var MAX_WAIT = 6000;
  var POLL_MS  = 150;
  var elapsed  = 0;

  function waitForGtag() {
    if (typeof window.gtag === 'function') {
      setup();
    } else if (elapsed < MAX_WAIT) {
      elapsed += POLL_MS;
      setTimeout(waitForGtag, POLL_MS);
    }
  }

  function setup() {
    var pageName   = getPageName();
    var pagePath   = window.location.pathname;
    var urlService = getServiceFromUrl();

    window.gtag('set', { page_name: pageName });

    var _gtag = window.gtag;
    window.gtag = function () {
      var args = Array.prototype.slice.call(arguments);
      if (args[0] === 'event' && args[1] === 'generate_lead' && args[2] && typeof args[2] === 'object') {
        if (!args[2].source)    args[2].source    = pagePath;
        if (!args[2].page_name) args[2].page_name = pageName;
      }
      return _gtag.apply(window, args);
    };

    document.addEventListener('click', function (e) {
      var el = closest(e.target, 'a[href*="wa.me"]');
      if (!el) return;
      window.gtag('event', 'whatsapp_click', {
        link_location : getLinkLocation(el),
        link_url      : el.href || '',
        link_text     : (el.innerText || el.textContent || 'WhatsApp').trim(),
        service       : urlService,
        source        : pagePath,
        value         : 10,
        currency      : 'GBP'
      });
    });

    document.addEventListener('click', function (e) {
      var el = closest(e.target, 'a[href^="tel:"]');
      if (!el) return;
      window.gtag('event', 'call_click', {
        link_location : getLinkLocation(el),
        link_url      : el.href || '',
        link_text     : (el.innerText || el.textContent || '').trim(),
        source        : pagePath,
        value         : 10,
        currency      : 'GBP'
      });
    });

    // Lead: both enquiry forms POST natively to FormSubmit, which then redirects
    // the visitor to /thank-you?form=<hero|contact>&from=<page the form was on>.
    // Fire generate_lead on that landing (i.e. only for a confirmed send), then
    // strip the params so a refresh of the thank-you page doesn't count twice.
    if (pagePath.replace(/\/+$/, '') === '/thank-you') {
      var params = new URLSearchParams(window.location.search);
      var formId = params.get('form');
      if (formId) {
        var from = params.get('from') || '';
        formId   = formId.replace(/[^a-z0-9]/gi, '') + '-form';
        window.gtag('event', 'generate_lead', {
          form_id        : formId,
          service        : from ? getServiceFromUrl(from) : '',
          source         : from || pagePath,
          page_name      : from ? getPageName(from) : pageName,
          event_category : 'Form',
          event_label    : 'Form Submit: ' + formId,
          value          : 50,
          currency       : 'GBP'
        });
        try { window.history.replaceState(null, '', window.location.pathname); } catch (_) {}
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', waitForGtag);
  } else {
    waitForGtag();
  }
})();
