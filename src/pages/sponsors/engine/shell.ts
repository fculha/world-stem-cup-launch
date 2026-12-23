// @ts-nocheck
/* Sponsors module, live site (Sponsors integration, 22 Dec 2026). Adapted from the approved local module (5218), frozen
   baseline file js/shell.js (SHA-256 1839d5121c53394584816d57252951f20a528e1dd742482e05bae89866b5f8c6).

   Kept unchanged: the Equal Opportunity Initiative sub-navigation (markup, disclosure behaviour, measured collapse) and the
   page router (route table, matching, page init and cleanup, title, focus and hash handling).
   Removed, because the live site provides them: the site header, dropdowns, mobile menu and footer (the shared React
   SiteHeader and SiteFooter are used, identical to the approved design), the registration notice dialog (the live
   registration pages are used) and the local demonstration indicator.
   Changed: navigation goes through React Router (WSC.go -> navigate), so the browser history stays React Router's; the
   React wrapper (../SponsorsModule.tsx) renders the page for every location change. Every listener is removed on unmount. */
(function () {
  'use strict';
  var esc = WSC.esc;
  var S = { main: null, nav: null, root: null, navigate: null, offs: [], title: '', rendered: '' };
  function on(target, type, fn, opt) { target.addEventListener(type, fn, opt); S.offs.push(function () { target.removeEventListener(type, fn, opt); }); }

  /* ---------- Initiative sub-navigation (unchanged behaviour) ----------
     One row on wide screens. When the row does not fit (measured, not guessed), it collapses into one "Sponsors menu" button
     with a vertical list; the gold BECOME A SPONSOR button stays visible. Programmes are disclosure buttons: Enter or Space
     opens them, Escape closes them and returns focus. */
  var SN = { open: null };
  function snLink(s) { return '<a href="' + s.href + '" data-sn-href="' + s.href + '" data-sn-also="' + esc((s.also || []).join('|')) + '">' + esc(s.label) + '</a>'; }
  function buildSubnav() {
    var nav = S.nav;
    var gold = WSC.SUBNAV.filter(function (s) { return s.gold; })[0];
    nav.innerHTML = '<div class="wrap eo-sn"><p class="eo-subnav-k">Equal Opportunity Initiative</p>' +
      '<button type="button" class="eo-sn-toggle" aria-label="Sponsors menu" aria-expanded="false" aria-controls="eo-sn-list"><span class="eo-sn-burger" aria-hidden="true"></span>' +
        '<span class="eo-sn-long">Sponsors menu</span><span class="eo-sn-short">Menu</span><span class="eo-sn-here"></span></button>' +
      '<ul class="eo-sn-list" id="eo-sn-list">' + WSC.SUBNAV.filter(function (s) { return !s.gold; }).map(function (s) {
        if (!s.children) return '<li>' + snLink(s) + '</li>';
        return '<li class="eo-sn-group' + (s.demo ? ' is-demo' : '') + '"><button type="button" class="eo-sn-dd" aria-expanded="false" aria-controls="eo-sn-' + s.id + '">' +
          esc(s.label) + '<span class="eo-sn-caret" aria-hidden="true"></span></button>' +
          '<ul class="eo-sn-sub" id="eo-sn-' + s.id + '" hidden>' + s.children.map(function (c) { return '<li>' + snLink(c) + '</li>'; }).join('') + '</ul></li>';
      }).join('') + '</ul>' +
      (gold ? '<a class="btn btn-gold btn-small eo-subnav-gold" href="' + gold.href + '" data-sn-href="' + gold.href + '" data-sn-also="' + esc((gold.also || []).join('|')) + '">' + esc(gold.label) + '</a>' : '') + '</div>';
    var toggle = nav.querySelector('.eo-sn-toggle');
    function setOpen(btn, open) {
      if (!btn) return;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      var t = document.getElementById(btn.getAttribute('aria-controls'));
      if (btn === toggle) nav.classList.toggle('is-open', open); else t.hidden = !open;
    }
    function closeSubs(except) { WSC.qsa('.eo-sn-dd', nav).forEach(function (b) { if (b !== except) setOpen(b, false); }); }
    SN.closeAll = function () { closeSubs(null); setOpen(toggle, false); };
    on(nav, 'click', function (e) {
      var b = e.target.closest('.eo-sn-dd, .eo-sn-toggle');
      if (b) {
        var open = b.getAttribute('aria-expanded') !== 'true'; if (b !== toggle) closeSubs(b); setOpen(b, open);
        if (b === toggle && open) { var cur = nav.querySelector('.eo-sn-group.is-current .eo-sn-dd'); if (cur) setOpen(cur, true); }
        return;
      }
      if (e.target.closest('a')) SN.closeAll();
    });
    on(nav, 'keydown', function (e) {
      if (e.key !== 'Escape') return;
      var sub = e.target.closest('.eo-sn-group'), b = sub && sub.querySelector('.eo-sn-dd');
      if (b && b.getAttribute('aria-expanded') === 'true') { setOpen(b, false); b.focus(); e.stopPropagation(); return; }
      if (nav.classList.contains('is-open')) { setOpen(toggle, false); toggle.focus(); }
    });
    on(document, 'click', function (e) { if (!nav.contains(e.target)) { closeSubs(null); setOpen(toggle, false); } });
    on(nav, 'focusout', function (e) {   // desktop: leaving a dropdown with Tab closes it
      var g = e.target.closest('.eo-sn-group');
      if (g && !nav.classList.contains('is-compact') && !g.contains(e.relatedTarget)) setOpen(g.querySelector('.eo-sn-dd'), false);
    });
    function fit() {
      if (S.nav !== nav) return;      // unmounted meanwhile
      var wrap = nav.querySelector('.eo-sn');
      if (nav.hidden) return;
      nav.classList.remove('is-compact');
      var compact = wrap.scrollWidth > wrap.clientWidth + 1;
      nav.classList.toggle('is-compact', compact);
      if (!compact) { setOpen(toggle, false); return; }
      /* The button label never shows a cut-off word: drop the current-page part, then shorten to "Menu", as space requires. */
      nav.classList.remove('sn-tight', 'sn-tighter');
      if (toggle.scrollWidth > toggle.clientWidth + 1) nav.classList.add('sn-tight');
      if (toggle.scrollWidth > toggle.clientWidth + 1) nav.classList.add('sn-tighter');
    }
    SN.fit = fit;
    var t; on(window, 'resize', function () { clearTimeout(t); t = setTimeout(fit, 80); });
    S.offs.push(function () { clearTimeout(t); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  }
  function markSubnav(path) {
    var nav = S.nav, here = '';
    WSC.qsa('a[data-sn-href]', nav).forEach(function (a) {
      var h = a.getAttribute('data-sn-href'), also = (a.getAttribute('data-sn-also') || '').split('|').filter(Boolean);
      var on = h === path || (h !== '/sponsors' && path.indexOf(h + '/') === 0) || also.some(function (x) { return path.indexOf(x) === 0; });
      if (on) { a.setAttribute('aria-current', 'page'); if (!a.classList.contains('eo-subnav-gold')) here = a.textContent; } else a.removeAttribute('aria-current');
    });
    WSC.qsa('.eo-sn-group', nav).forEach(function (g) { g.classList.toggle('is-current', !!g.querySelector('a[aria-current]')); });
    var h = nav.querySelector('.eo-sn-here'); if (h) h.textContent = here ? ': ' + here : '';
    if (SN.closeAll) SN.closeAll();
    if (SN.fit) SN.fit();
  }

  /* ---------- Router (unchanged matching) ---------- */
  var routes = null;
  function compile() {
    routes = WSC.ROUTES.map(function (r) {
      var keys = [];
      var re = new RegExp('^' + r.path.replace(/\//g, '\\/').replace(/:(\w+)/g, function (_, k) { keys.push(k); return '([^/]+)'; }) + '\\/?$');
      return { re: re, keys: keys, fn: r.fn };
    });
  }
  function match(path) {
    for (var i = 0; i < routes.length; i++) {
      var m = path.match(routes[i].re);
      if (m) { var p = {}; routes[i].keys.forEach(function (k, j) { p[k] = decodeURIComponent(m[j + 1]); }); return { fn: routes[i].fn, params: p }; }
    }
    return { fn: WSC.NOT_IN_PROTOTYPE, params: {} };
  }
  /* Informational release (23 Dec 2026, data.ts): while forms are closed, the application and enquiry pages show this
     notice instead (the draft privacy notice too), and any other form asking for an e-mail address is replaced by the same notice. Empty hidden fields
     keep the ids the page's own scripts look up. Nothing is collected or sent. */
  var FORM_PAGES = /^\/sponsors\/(become(\/.*)?|apply|talk-to-us|privacy-notice)$/;   // the draft notice is not published while no form is open
  function formsClosedPage() {
    return { title: 'Become a Sponsor', html: WSC.pageHead('Sponsors', 'Sponsor applications will open soon', 'Thank you for wanting to help a school.') +
      '<div class="eo-body"><div class="wrap" style="max-width:52em"><div class="eo-note">' + esc(WSC.FORMS_CLOSED_TEXT) + '</div>' +
      '<p>In the meantime, you can explore the countries, regions and schools where support is needed.</p>' +
      '<div class="eo-actions"><a class="btn btn-primary" href="/sponsors/map">Explore the map</a> <a class="btn" href="/sponsors">Back to the Sponsors overview</a></div></div></div>' };
  }
  function closeForms(main) {
    Array.prototype.forEach.call(main.querySelectorAll('form'), function (f) {
      if (!f.querySelector('input[type=email]')) return;
      var ids = Array.prototype.map.call(f.querySelectorAll('[id]'), function (el) { return el.id; });
      f.innerHTML = '<div class="eo-note">' + esc(WSC.FORMS_CLOSED_TEXT) + '</div>' +
        ids.map(function (id) { return '<input type="hidden" id="' + esc(id) + '">'; }).join('');
    });
  }
  function cleanupPage() { if (WSC._cleanup) { try { WSC._cleanup(); } catch (e) { /* page already gone */ } WSC._cleanup = null; } }
  function render(isNav) {
    if (!S.main) return;
    if (!routes) compile();
    WSC.navGen = (WSC.navGen || 0) + 1;
    cleanupPage();
    var path = location.pathname.replace(/\/+$/, '') || '/';
    var r = match(path);
    if (!WSC.SP_FORMS_OPEN && FORM_PAGES.test(path)) r = { fn: formsClosedPage, params: {} };
    var ctx = { params: r.params, query: new URLSearchParams(location.search), path: path };
    var page = r.fn(ctx);
    var main = S.main;
    main.innerHTML = page.html;
    S.title = (page.title ? page.title + ' | ' : '') + 'World STEM Cup';
    document.title = S.title;
    if (page.init) { var c = page.init(main, ctx); if (typeof c === 'function') WSC._cleanup = c; }
    if (!WSC.SP_FORMS_OPEN) closeForms(main);
    S.rendered = location.pathname + location.search;
    markSubnav(path);
    if (location.hash) { var el = document.getElementById(location.hash.slice(1)); if (el) { el.scrollIntoView(); return; } }
    if (isNav) { window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
  }

  /* Navigation inside the module goes through React Router, so its history and the rest of the site stay in step. */
  WSC.go = function (url) { if (S.navigate) S.navigate(url); };
  /* An address change that is not a new page (map filters, removing entry parameters). The history entry keeps React
     Router's state; the page title, which the site's title tracker resets on every history change, is restored. */
  WSC.replaceUrl = function (url) {
    history.replaceState(history.state, '', url);
    if (S.title) document.title = S.title;
    S.rendered = location.pathname + location.search;
  };
  WSC.rerender = function () { var y = window.scrollY; render(false); window.scrollTo(0, y); };

  function onClick(e) {
    var a = e.target.closest('a');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.closest('.leaflet-control-attribution') && (a.getAttribute('href') || '').indexOf('http') === 0) return;
    var href = a.getAttribute('href') || '';
    if (!href || href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0) return;
    if (a.target || a.hasAttribute('download')) return;
    var url = new URL(a.href, location.href);
    if (url.origin !== location.origin || /\.(pdf|png|jpg|json|md|txt|csv)$/i.test(url.pathname)) return;
    e.preventDefault();
    if (url.pathname === location.pathname && url.search === location.search && url.hash) {
      WSC.replaceUrl(url.pathname + url.search + url.hash);
      var el = document.getElementById(url.hash.slice(1)); if (el) { el.scrollIntoView({ behavior: 'smooth' }); el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); }
      return;
    }
    S.navigate(url.pathname + url.search + url.hash);
  }

  WSC.shell = {
    /* opts: { root, nav, main, navigate }: elements rendered by the React wrapper, and React Router's navigate. */
    mount: function (opts) {
      S.root = opts.root; S.nav = opts.nav; S.main = opts.main; S.navigate = opts.navigate;
      buildSubnav();
      on(S.root, 'click', onClick);
      S.main.innerHTML = '<div class="wrap eo-loading"><p>Loading…</p></div>';
    },
    render: render,
    /* Whether this address (path and query) is already on screen: a change of #hash alone needs only a scroll. */
    isRendered: function () { return S.rendered === location.pathname + location.search; },
    unmount: function () {
      cleanupPage();
      S.offs.splice(0).forEach(function (off) { off(); });
      S.root = S.nav = S.main = S.navigate = null; S.rendered = ''; S.title = ''; SN.closeAll = null; SN.fit = null;
    },
    failed: function (retryHref) {
      if (!S.main) return;
      S.main.innerHTML = '<div class="wrap eo-loading"><p role="alert">The Sponsors pages could not be loaded. Please check your connection and <a href="' + esc(retryHref) + '">try again</a>.</p></div>';
    }
  };
})();
