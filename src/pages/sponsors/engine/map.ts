// @ts-nocheck
/* Sponsors module, ported from the approved local module (5218), frozen baseline file js/map.js
   (SHA-256 996f633f3a0f3c9e355372798132d2c07b346afb34b04b4d85d5688699fc7e67). Static-file paths moved to /sponsors-assets, /sponsors-geo and /sponsors-vendor.
   Further changes are hand edits listed in records/FRONTEND-PORT-CHANGES.md. */
/* Global Education Opportunity Map — interactive geographic map (Leaflet 1.9.4, no tile server, no API key).
   Boundaries: Natural Earth via world-atlas (countries), geoBoundaries (divisions); see /sponsors/about-data.
   Progressive loading, so the map stays usable on slow connections:
     1. Leaflet + world outline at 1:110m (~108 KB) when a map is first shown;
     2. world outline at 1:50m (~756 KB) in the background, skipped on data-saver / 2G connections;
     3. first-level divisions of a country only when that country is opened (45–220 KB);
     4. second-level divisions of ONE region only when that region is opened (≤ 55 KB).
   Countries are never coloured by need: incomplete demonstration data must not classify a country's education system.
   Only individual (fictional) schools carry a status, always with a shape and a text label. */
(function () {
  'use strict';
  var esc = WSC.esc, M = WSC.M;
  var G = WSC.Geo = {};
  var cache = {};
  function getJSON(url) {
    if (!cache[url]) cache[url] = fetch(url).then(function (r) { if (!r.ok) throw new Error(url + ' ' + r.status); return r.json(); });
    return cache[url];
  }
  function addScript(src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  function addCss(href) { if (document.querySelector('link[href="' + href + '"]')) return; var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l); }
  G.loadLeaflet = function () {
    if (window.L && window.topojson) return Promise.resolve();
    addCss('/sponsors-vendor/leaflet/leaflet.css');
    return addScript('/sponsors-vendor/leaflet/leaflet.js').then(function () { return addScript('/sponsors-vendor/topojson-client/topojson-client.min.js'); });
  };
  G.lowBandwidth = function () { var c = navigator.connection; return !!(c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''))); };

  G.CONTINENTS = {
    'Africa': [[-36, -19], [38, 53]], 'Asia': [[-11, 25], [56, 150]], 'Europe': [[34, -25], [71, 45]],
    'North America': [[5, -170], [72, -52]], 'South America': [[-56, -82], [13, -34]], 'Oceania': [[-48, 110], [2, 180]]
  };
  /* Map view of demonstration countries (label point for the record-count badge, and a sensible view box). */
  G.COUNTRY_VIEW = {
    KEN: { lp: [0.4, 37.9] }, TUR: { lp: [39.0, 35.2] }, USA: { lp: [39.5, -98.5], bb: [[18, -165], [63, -64]] }, GHA: { lp: [7.9, -1.0] },
    UGA: { lp: [1.4, 32.4] }, TZA: { lp: [-6.3, 34.8] }, NGA: { lp: [9.6, 8.1] }, IND: { lp: [22.5, 79.0] }, BRA: { lp: [-10.5, -52.0] }, IDN: { lp: [-2.5, 118.0] },
    RUS: { bb: [[41, 27], [78, 180]] }, FJI: { bb: [[-21, 176], [-12, 180]] }, KIR: { bb: [[-12, 168], [5, 180]] }, NZL: { bb: [[-48, 165], [-33, 179]] }
  };

  /* ------------------------------------------------------------------------------------------------------------ */
  /* Other common names, so a visitor finds a country under the name they know (search only; the official name is shown). */
  G.ALIASES = { TUR: 'Turkey', VNM: 'Vietnam', KOR: 'South Korea', PRK: 'North Korea', LAO: 'Laos', RUS: 'Russia', CIV: 'Ivory Coast', CZE: 'Czech Republic',
    SWZ: 'Swaziland', MMR: 'Burma', CPV: 'Cape Verde', TLS: 'East Timor', BRN: 'Brunei', VAT: 'Vatican', COD: 'DR Congo DRC Congo-Kinshasa', COG: 'Republic of the Congo Congo-Brazzaville',
    GBR: 'UK Britain Great Britain England Scotland Wales Northern Ireland', USA: 'USA United States of America America', ARE: 'UAE Emirates', NLD: 'Holland',
    MKD: 'Macedonia', FSM: 'Federated States of Micronesia', KNA: 'St Kitts Nevis', LCA: 'St Lucia', VCT: 'St Vincent Grenadines', STP: 'Sao Tome Principe' };
  G.mount = function (root, opts) {
    opts = opts || {};
    var S = {
      continent: null, country: null, adm1: null, adm2: null, city: null, school: null,
      resources: [], statuses: [], view: opts.view || 'map', page: 1
    };
    /* Final corrections: the Overview shows at most six schools and a View all action; the map page shows 20 per page. */
    var EMBED = root.classList.contains('is-embed'), PAGE_SIZE = EMBED ? 6 : 20, lastKey = null, lastSchool = null;
    /* On narrow screens the map key starts closed (one tap opens it) so the school list is reached sooner. */
    if (window.innerWidth < 768) { var lg = root.querySelector('.eo-legend'); if (lg) lg.open = false; }
    var map = null, worldLayer = null, adm1Layer = null, adm2Layer = null, schoolLayer = null, badgeLayer = null, worldGeo = null;
    /* Visual integration (21 Dec 2026): every one of the 195 countries is discoverable. Small states get a point marker;
       country names appear as the map is zoomed, and are only drawn where they overlap nothing else. */
    var cpoints = null, dotLayer = null, labelLayer = null, dots = {}, labels = {}, placeQueued = false;
    var adm1Feats = {}, adm2Feats = {};
    var el = {
      panel: root.querySelector('.eo-panel'), ctx: root.querySelector('.eo-ctx'), list: root.querySelector('.eo-list'),
      crumbs: root.querySelector('.eo-crumbs'), mapEl: root.querySelector('.eo-map'), status: root.querySelector('.eo-load'),
      search: root.querySelector('.eo-search-input'), results: root.querySelector('.eo-search-results'),
      count: root.querySelector('.eo-count'), filters: root.querySelector('.eo-filters'),
      cbQ: root.querySelector('.eo-cb-q'), cbC: root.querySelector('.eo-cb-c'), cbList: root.querySelector('.eo-cb-list'), cbCount: root.querySelector('.eo-cb-count')
    };
    var destroyed = false;

    function say(t) { if (el.status) el.status.textContent = t || ''; }

    /* ---------- state from the URL ---------- */
    if (opts.route) {
      var r = opts.route;
      S.country = r.country || null; S.adm1 = r.adm1 || null; S.adm2 = r.adm2 || null;
      S.city = r.city || null; S.school = r.school || null; S.continent = r.continent || null;
      S.resources = r.resources || []; S.statuses = r.statuses || [];
      S.page = r.page > 1 ? r.page : 1;
    }
    function mapUrl(withPage) {
      var p = '/sponsors/map' + (S.country ? '/' + S.country : '') + (S.country && S.adm1 ? '/' + S.adm1 : '') + (S.country && S.adm1 && S.adm2 ? '/' + S.adm2 : '');
      var q = [];
      if (!S.country && S.continent) q.push('continent=' + encodeURIComponent(S.continent));
      if (S.city) q.push('city=' + encodeURIComponent(S.city));
      if (S.school) q.push('school=' + encodeURIComponent(S.school));
      if (S.resources.length) q.push('need=' + S.resources.join(','));
      if (S.statuses.length) q.push('status=' + S.statuses.join(','));
      if (S.view === 'list') q.push('view=list');
      if (withPage && S.page > 1) q.push('page=' + S.page);
      return p + (q.length ? '?' + q.join('&') : '');
    }
    function syncUrl() {
      if (!opts.syncUrl) return;
      WSC.replaceUrl(mapUrl(true));
    }
    function filters() {
      return { country: S.country, continent: S.country ? null : S.continent, adm1: S.adm1, adm2: S.adm2, city: S.city, resources: S.resources, statuses: S.statuses };
    }

    /* ---------- the panel (breadcrumbs, context, accessible list) ---------- */
    function crumbs() {
      var c = [['World', 'world']];
      var cont = S.country ? (M.byIso[S.country] || {}).continent : S.continent;
      if (cont) c.push([cont, 'continent']);
      if (S.country) c.push([M.countryName(S.country), 'country']);
      if (S.adm1) c.push([(adm1Feats[S.adm1] || {}).name || nameOfDivision(S.adm1), 'adm1']);
      if (S.adm2) c.push([(adm2Feats[S.adm2] || {}).name || nameOfDivision(S.adm2), 'adm2']);
      if (S.city) c.push([S.city, 'city']);
      if (S.school) c.push([S.school, 'school']);
      el.crumbs.innerHTML = '<ol>' + c.map(function (x, i) {
        var last = i === c.length - 1;
        return '<li>' + (last ? '<span aria-current="location">' + esc(x[0]) + '</span>' : '<button type="button" data-crumb="' + x[1] + '">' + esc(x[0]) + '</button>') + '</li>';
      }).join('') + '</ol>';
    }
    function nameOfDivision(id) {
      var s = M.allSchools().filter(function (x) { return x.adm1 === id || x.adm2 === id; })[0];
      if (s) return s.adm1 === id ? s.adm1Name : s.adm2Name;
      var d = (G._divs || []).filter(function (x) { return x[2] === id; })[0];
      return d ? d[3] : id;
    }
    function statusRows(sum) {
      return '<ul class="eo-statrows">' + WSC.STATUS_ORDER.map(function (k) {
        var n = sum.byStatus[k], w = sum.total ? Math.max(n ? 3 : 0, Math.round(100 * n / sum.total)) : 0;
        return '<li>' + WSC.statusIcon(k, 16) + '<span class="eo-statrows-l">' + WSC.STATUS[k].label + '</span><span class="eo-statrows-bar" aria-hidden="true"><i style="width:' + w + '%;background:' + WSC.STATUS[k].color + '"></i></span><b>' + n + '</b></li>';
      }).join('') + '</ul>';
    }
    function readinessRows(sum) {
      return '<p class="eo-k" style="margin-top:var(--s3)">Competition readiness (separate indicator) ' + WSC.tag.proposed + '</p><ul class="eo-statrows eo-readyrows">' + WSC.READINESS_ORDER.map(function (k) {
        return '<li>' + WSC.readinessBadge(k) + '<b>' + sum.byReadiness[k] + '</b></li>';
      }).join('') + '</ul>';
    }
    function coverageNote(sum) {
      if (!sum.total) return '';   // nothing published: the panel already says so; never show 0 as a count of schools
      return '<p class="eo-cover">' + sum.total + ' published school record' + (sum.total === 1 ? '' : 's') + ' (not a national total); ' + sum.assessed + ' with a valid verified assessment' + (sum.renewal ? '; ' + sum.renewal + ' awaiting renewal' : '') +
        (sum.assessedFrom ? ', dated ' + WSC.fmtDate(sum.assessedFrom) + ' – ' + WSC.fmtDate(sum.assessedTo) : '') + '.</p>';
    }
    function renderContext() {
      var html = '';
      if (S.school) {
        var s = M.school(S.school);
        if (s) {
          var st = M.status(s), tot = M.schoolTotals(s), top = s.needs.map(function (n) { return [n, M.needStats(s, n)]; }).filter(function (x) { return x[1].remaining > 0; }).slice(0, 4);
          html = '<div class="eo-card eo-schoolcard"><p class="eo-k">School · ' + WSC.tag.demo + '</p><h3>' + esc(s.name) + '</h3>' +
            '<p class="eo-meta">' + esc(s.city) + ' · ' + esc(s.adm2Name ? s.adm2Name + ', ' : '') + esc(s.adm1Name) + ' · ' + esc(M.countryName(s.country)) + '</p>' +
            '<p class="eo-badges">' + WSC.statusBadge(st) + WSC.readinessBadge(M.readiness(s)) + '</p>' +
            (st === 'pending' ? '<p class="eo-small">' + esc(WSC.pendingReason(s)) + ' Missing or expired information does not mean that no support is needed.</p>' :
              '<p class="eo-small">Assessment verified ' + WSC.fmtDate(s.verification.date) + ', valid until ' + WSC.fmtDate(s.verification.validUntil) + '. ' + esc(s.locationNote || '') + '.</p>' +
              (top.length ? '<ul class="eo-mini-needs">' + top.map(function (x) { return '<li><span>' + esc(x[0].item) + '</span><b>' + x[1].remaining + ' remaining</b></li>'; }).join('') + '</ul>' : '<p class="eo-small">All verified needs are committed or delivered.</p>') +
              progressBar(tot)) +
            '<p class="eo-btns"><a class="btn btn-primary btn-small" href="/sponsors/school/' + s.id + '">View school profile</a>' +
            WSC.becomeButton({ school: s.id, country: s.country, region: s.adm1 }, 'small') + '</p></div>';
        }
      } else if (S.country) {
        var demo = M.demoCountries.indexOf(S.country) >= 0, c = M.byIso[S.country] || { name: S.country };
        if (!demo) {
          html = '<div class="eo-card"><p class="eo-k">' + esc(c.continent || '') + '</p><h3>' + esc(c.name) + '</h3>' + WSC.statusBadge('pending') +
            '<p><strong>School assessment is pending.</strong> No verified educational information has been published for ' + esc(c.name) + ' yet. Missing information never means that no support is needed.</p>' +
            '<p><strong>You can still express your interest in supporting education here.</strong> Regions, districts and schools appear on the map once assessments are verified and published.</p>' +
            '<p class="eo-small">World STEM Cup’s long-term goal is to reach schools in 195 countries. It does not currently have participating schools in every country.</p>' +
            '<p class="eo-btns">' + WSC.becomeButton({ country: S.country }, 'small') + '<a class="btn btn-small" href="/sponsors/country/' + S.country + '">Country profile</a></p></div>';
        } else {
          var all = M.filterSchools({ country: S.country, adm1: S.adm1, adm2: S.adm2, city: S.city });
          var sum = M.summary(all), lv = M.levelNames(S.country);
          var title = S.city ? S.city : S.adm2 ? ((adm2Feats[S.adm2] || {}).name || nameOfDivision(S.adm2)) : S.adm1 ? ((adm1Feats[S.adm1] || {}).name || nameOfDivision(S.adm1)) : c.name;
          var kind = S.city ? 'City or town' : S.adm2 ? lv[1] : S.adm1 ? lv[0] : 'Country summary';
          html = '<div class="eo-card"><p class="eo-k">' + esc(kind) + '</p><h3>' + esc(title) + '</h3>' + coverageNote(sum) +
            (sum.total ? statusRows(sum) + readinessRows(sum) +
              '<dl class="eo-facts">' +
              fact('Assessed schools', sum.assessed + ' of ' + sum.total + ' records (' + WSC.pct(sum.assessed, sum.total) + '%)') +
              fact('Critical needs', sum.byStatus.critical) +
              fact('Awaiting verification or renewal', sum.byStatus.pending + (S.country === 'KEN' && !S.adm1 ? ' (+ ' + M.state.submissions.filter(function (x) { var sc = M.school(x.school); return sc && sc.country === 'KEN' && x.state !== 'published'; }).length + ' assessments in the review workflow)' : '')) +
              fact('Computers still required', WSC.fmtInt(sum.computersNeeded)) +
              fact('Schools needing reliable internet', sum.noInternet) +
              fact('Schools needing reliable electricity', sum.noElectricity) +
              fact('Teacher training places needed', sum.trainingPlaces) +
              fact('Needs awaiting a sponsor', sum.awaitingSupport) +
              fact('Support awaiting delivery', sum.awaitingDelivery) +
              fact('Delivered and verified projects', sum.completed) +
              '</dl>' +
              (!S.adm1 ? '<p class="eo-small">These figures describe published World STEM Cup school records only. They do not describe ' + esc(c.name) + '’s education system, and they are not a ranking.</p>' : '')
              : '<p>No school records are published here yet. This does not mean that no support is needed.</p>') +
            drill(all, lv) +
            '<p class="eo-btns">' + WSC.becomeButton({ country: S.country, region: S.adm1, district: S.adm2, city: S.city }, 'small') + '<a class="btn btn-small" href="/sponsors/country/' + S.country + '">Country profile</a></p>' +
            '</div>';
        }
      } else {
        var w = M.summary(M.filterSchools({ continent: S.continent }));
        html = '<div class="eo-card"><p class="eo-k">' + (S.continent ? 'Continent' : 'World overview') + '</p><h3>' + esc(S.continent || 'Global Education Opportunity Map') + '</h3>' +
          '<p>World STEM Cup’s long-term goal is to reach schools in <strong>195 countries</strong>. ' + (M.summary(M.filterSchools({})).total ? 'Published school records exist in ' + M.demoCountries.filter(hasRecords).length + ' countries; every other country can be selected and shows an honest “assessment pending” state.'
            : 'No school records are published yet. Every country can be selected; each shows that school assessment is pending.') + '</p>' +
          coverageNote(w) + (w.total ? statusRows(w) : '') +
          (S.continent ? '' : '<p class="eo-small">Select a country on the map, choose a continent, or search for a country, city or school.</p>') + '</div>';
      }
      el.ctx.innerHTML = html;
    }
    /* Keyboard and screen-reader route through the same hierarchy as the map (region > district > city). */
    function drill(all, lv) {
      var groups = {}, kind, attr, title;
      var hasAdm2 = !!(M.geoIndex[S.country].files.ADM2);
      if (S.city) return '';
      if (!S.adm1) { kind = 'adm1'; title = lv[0]; all.forEach(function (s) { (groups[s.adm1] = groups[s.adm1] || { n: s.adm1Name, c: 0 }).c++; }); }
      else if (hasAdm2 && !S.adm2) { kind = 'adm2'; title = lv[1]; all.forEach(function (s) { if (s.adm2) (groups[s.adm2] = groups[s.adm2] || { n: s.adm2Name, c: 0 }).c++; }); }
      else { kind = 'city'; title = 'City or town'; all.forEach(function (s) { (groups[s.city] = groups[s.city] || { n: s.city, c: 0 }).c++; }); }
      var keys = Object.keys(groups).sort(function (a, b) { return groups[a].n.localeCompare(groups[b].n); });
      if (!keys.length) return '';
      title = title.replace(/ \(.*\)$/, '');
      var total = kind === 'adm1' ? (M.geoIndex[S.country].files.ADM1 || {}).count : null;
      return '<details class="eo-fbox" style="margin-top:var(--s3)"' + (keys.length <= 8 ? ' open' : '') + '><summary>Explore by ' + esc(title.toLowerCase()) + ' (' + keys.length + (total ? ' of ' + total : '') + ' with records)</summary><ul class="eo-mini-needs" style="margin-top:0">' +
        keys.map(function (k) { return '<li><button type="button" class="eo-linkbtn" data-' + kind + '="' + esc(k) + '">' + esc(groups[k].n) + '</button><b>' + groups[k].c + '</b></li>'; }).join('') + '</ul>' +
        (total && total > keys.length ? '<p class="eo-small" style="margin-top:0">The other ' + (total - keys.length) + ' have no published school records: not assessed, which does not mean no need.</p>' : '') + '</details>';
    }
    function fact(k, v) { return '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>'; }
    function progressBar(t) {
      if (!t.gapValue) return '';
      var d = WSC.pct(t.deliveredValue, t.gapValue), c = WSC.pct(t.committedValue, t.gapValue);
      return '<div class="eo-prog" role="img" aria-label="Estimated cost of verified needs: ' + d + '% delivered, ' + c + '% committed, ' + (100 - d - c) + '% remaining">' +
        '<span class="eo-prog-d" style="width:' + d + '%"></span><span class="eo-prog-c" style="width:' + c + '%"></span></div>' +
        '<p class="eo-prog-l"><span><i class="eo-key-d"></i>Delivered ' + d + '%</span><span><i class="eo-key-c"></i>Committed ' + c + '%</span><span><i class="eo-key-r"></i>Remaining ' + (100 - d - c) + '%</span></p>';
    }
    function renderList() {
      var f = filters(), all = M.filterSchools(f);
      var total = M.publicSchools().length, key = JSON.stringify(f);
      if (lastKey !== null && key !== lastKey) S.page = 1;          // a new place or filter starts again at page 1
      lastKey = key;
      var pages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
      if (S.page > pages) S.page = pages;
      if (S.school && S.school !== lastSchool && !EMBED) {            // a school chosen on the map: show the page that holds it
        var ix = all.map(function (s) { return s.id; }).indexOf(S.school);
        if (ix >= 0) S.page = Math.floor(ix / PAGE_SIZE) + 1;
      }
      lastSchool = S.school;
      var rows;
      if (EMBED) {
        rows = all.slice(0, PAGE_SIZE);
        var picked = S.school && all.filter(function (s) { return s.id === S.school; })[0];
        if (picked && rows.indexOf(picked) < 0) rows = [picked].concat(rows.slice(0, PAGE_SIZE - 1));
      } else rows = all.slice((S.page - 1) * PAGE_SIZE, S.page * PAGE_SIZE);
      var filtered = all.length !== total;
      el.count.textContent = !total ? 'No school records are published yet.' : !all.length ? 'No matching schools (' + total + ' published schools in total)' :
        EMBED ? 'Showing ' + rows.length + ' of ' + all.length + (filtered ? ' matching schools (' + total + ' published in total)' : ' published schools') :
        'Showing ' + WSC.range(all.length, S.page, PAGE_SIZE) + ' of ' + all.length + (filtered ? ' matching schools (' + total + ' published in total)' : ' published schools');
      if (!all.length) {
        el.list.innerHTML = '<p class="eo-empty">No school matches these filters here.' + (S.country && M.demoCountries.indexOf(S.country) < 0 ? ' This country has no published school records yet.' : '') + ' No match does not mean no need.</p>';
        return;
      }
      el.list.innerHTML = '<ol class="eo-results"' + (EMBED ? '' : ' start="' + ((S.page - 1) * PAGE_SIZE + 1) + '"') + '>' + rows.map(function (s) {
        var st = M.status(s), rem = s.needs.filter(function (n) { return M.needStats(s, n).remaining > 0; }).length;
        return '<li' + (S.school === s.id ? ' class="is-on"' : '') + '><div class="eo-r-main">' + WSC.statusIcon(st, 18) +
          '<div><a href="/sponsors/school/' + s.id + '" class="eo-r-name">' + esc(s.name) + '</a>' +
          '<span class="eo-r-meta">' + esc(s.city) + ', ' + esc(s.adm1Name) + ', ' + esc(M.countryName(s.country)) + '</span>' +
          '<span class="eo-r-st">' + WSC.STATUS[st].label + (st === 'pending' ? '' : ' · ' + rem + ' need' + (rem === 1 ? '' : 's') + ' open') + ' · Readiness: ' + WSC.READINESS[M.readiness(s)].short + '</span></div></div>' +
          (S.view === 'map' ? '<button type="button" class="eo-r-show" data-school="' + s.id + '">Show on map<span class="sr-only">: ' + esc(s.name) + '</span></button>' : '') + '</li>';
      }).join('') + '</ol>' +
        (EMBED ? (all.length > rows.length ? '<p class="eo-viewall"><a class="btn btn-primary btn-small" href="' + esc(mapUrl(false)) + '">View all ' + all.length + ' schools</a></p>' : '')
          : WSC.pager(all.length, S.page, PAGE_SIZE, 'School results'));
    }
    function renderPanel() { crumbs(); renderContext(); renderList(); syncUrl(); }
    /* All 195 countries, A–Z by continent: the keyboard and low-bandwidth way to reach every country, including small states. */
    function renderBrowser() {
      if (!el.cbList) return;
      var q = norm((el.cbQ.value || '').trim()), cont = el.cbC.value;
      var rows = M.countries.filter(function (c) {
        if (cont && c.continent !== cont) return false;
        return !q || norm(c.name + ' ' + c.iso3 + ' ' + (G.ALIASES[c.iso3] || '')).indexOf(q) >= 0;
      }).sort(function (a, b) { return a.name.localeCompare(b.name); });
      el.cbCount.textContent = 'Showing ' + rows.length + ' of ' + M.countries.length + ' countries' + (cont ? ' in ' + cont : '') + (q ? ' matching “' + el.cbQ.value.trim() + '”' : '') + '.';
      if (!rows.length) { el.cbList.innerHTML = '<p class="eo-empty">No country matches. Try another spelling, or clear the search.</p>'; return; }
      var groups = Object.keys(G.CONTINENTS).filter(function (k) { return !cont || k === cont; });
      el.cbList.innerHTML = groups.map(function (k) {
        var list = rows.filter(function (c) { return c.continent === k; });
        if (!list.length) return '';
        return '<section class="eo-cb-group" aria-label="' + esc(k) + '"><h4>' + esc(k) + ' <span>' + list.length + '</span></h4><ul>' + list.map(function (c) {
          var demo = hasRecords(c.iso3);
          return '<li><button type="button" data-cpick="' + c.iso3 + '" aria-pressed="' + (S.country === c.iso3 ? 'true' : 'false') + '"><span class="eo-cb-n">' + esc(c.name) + '</span>' +
            '<span class="eo-cb-s' + (demo ? ' is-demo' : '') + '">' + (demo ? 'Published records' : 'Assessment pending') + '</span></button></li>';
        }).join('') + '</ul></section>';
      }).join('');
    }

    /* ---------- filters ---------- */
    function renderFilters() {
      el.filters.innerHTML =
        '<details class="eo-fbox"' + (S.resources.length || S.statuses.length ? ' open' : '') + '><summary>Filter by need and status' + (S.resources.length + S.statuses.length ? ' <span class="eo-fcount">' + (S.resources.length + S.statuses.length) + ' active</span>' : '') + '</summary>' +
        '<fieldset><legend>Needs (any of)</legend><div class="eo-checks">' + WSC.RESOURCE_FILTERS.map(function (r) {
          return '<label><input type="checkbox" name="need" value="' + r[0] + '"' + (S.resources.indexOf(r[0]) >= 0 ? ' checked' : '') + '> ' + r[1] + '</label>';
        }).join('') + '</div></fieldset>' +
        '<fieldset><legend>Status</legend><div class="eo-checks">' + WSC.STATUS_ORDER.map(function (k) {
          var lab = k === 'critical' ? 'Critical needs' : k === 'partial' ? 'Partially supported projects' : k === 'pending' ? 'Schools awaiting assessment' : WSC.STATUS[k].label;
          return '<label><input type="checkbox" name="status" value="' + k + '"' + (S.statuses.indexOf(k) >= 0 ? ' checked' : '') + '> ' + WSC.statusIcon(k, 14) + ' ' + lab + '</label>';
        }).join('') + '</div></fieldset>' +
        '<p><button type="button" class="eo-linkbtn" data-clear-filters>Clear filters</button></p></details>';
    }
    el.filters.addEventListener('change', function () {
      S.resources = WSC.qsa('input[name=need]:checked', el.filters).map(function (i) { return i.value; });
      S.statuses = WSC.qsa('input[name=status]:checked', el.filters).map(function (i) { return i.value; });
      var sum = el.filters.querySelector('summary');
      sum.innerHTML = 'Filter by need and status' + (S.resources.length + S.statuses.length ? ' <span class="eo-fcount">' + (S.resources.length + S.statuses.length) + ' active</span>' : '');
      drawSchools(); drawBadges(); renderPanel();
    });
    el.filters.addEventListener('click', function (e) {
      if (!e.target.closest('[data-clear-filters]')) return;
      S.resources = []; S.statuses = []; renderFilters(); drawSchools(); drawBadges(); renderPanel();
    });

    /* ---------- map layers ---------- */
    /* Visual integration: a country is shown as having records only when published records exist for it. With Demo Data off
       nothing is shaded and no badge reads "0", because no records is not the same as zero schools or zero need. */
    function hasRecords(iso) { return M.demoCountries.indexOf(iso) >= 0 && M.filterSchools({ country: iso }).length > 0; }
    function countryStyle(f) {
      var c = M.byNum[f.id], iso = c && c.iso3, demo = iso && hasRecords(iso);
      var sel = iso && iso === S.country, dim = S.country && !sel;
      return {
        color: sel ? '#14213D' : '#8E97A8', weight: sel ? 1.6 : 0.6, fillOpacity: 1,
        fillColor: sel ? '#FFFFFF' : !c ? '#E9E6DF' : demo ? (dim ? '#E4E8EF' : '#D6DEEA') : (dim ? '#EFECE6' : '#F6F3EC')
      };
    }
    function drawWorld(topo) {
      worldGeo = topojson.feature(topo, topo.objects.countries);
      if (worldLayer) map.removeLayer(worldLayer);
      worldLayer = L.geoJSON(worldGeo, {
        style: countryStyle,
        onEachFeature: function (f, layer) {
          var c = M.byNum[f.id];
          var label = c ? c.name + (hasRecords(c.iso3) ? ' · published school records' : ' · assessment pending') : (f.properties.name + ' · outside the 195-country list');
          layer.bindTooltip(esc(label), { sticky: true, direction: 'top', className: 'eo-tip' });
          if (!c) return;
          layer.on('click', function () { if (S.country !== c.iso3) selectCountry(c.iso3, true); });
          layer.on('mouseover', function () { if (c.iso3 !== S.country) layer.setStyle({ weight: 1.4, color: '#1D4E89' }); });
          layer.on('mouseout', function () { worldLayer.resetStyle(layer); });
        }
      }).addTo(map);
      worldLayer.bringToBack();
    }
    function drawBadges() {
      if (!map) return;
      if (badgeLayer) { map.removeLayer(badgeLayer); badgeLayer = null; }
      if (S.country) return;
      badgeLayer = L.layerGroup();
      M.demoCountries.forEach(function (iso) {
        var v = G.COUNTRY_VIEW[iso]; if (!v || !v.lp || !hasRecords(iso)) return;
        if (S.continent && M.byIso[iso].continent !== S.continent) return;
        var n = M.filterSchools({ country: iso, resources: S.resources, statuses: S.statuses }).length;
        var name = M.countryName(iso);
        var icon = L.divIcon({ className: 'eo-badge', html: '<span class="eo-badge-n">' + n + '</span><span class="eo-badge-t">' + esc(name) + '</span>', iconSize: null });
        var m = L.marker(v.lp, { icon: icon, keyboard: true, title: name + ': ' + n + ' published school records. Open country.', alt: name, riseOnHover: true });
        m.on('click', function () { selectCountry(iso, true); });
        keyActivate(m, function () { selectCountry(iso, true); });
        m._wscN = n;
        badgeLayer.addLayer(m);
      });
      badgeLayer.addTo(map);
    }
    function drawSchools() {
      if (!map) return;
      if (schoolLayer) { map.removeLayer(schoolLayer); schoolLayer = null; }
      if (!S.country) return;
      schoolLayer = L.layerGroup();
      M.filterSchools({ country: S.country, resources: S.resources, statuses: S.statuses }).forEach(function (s) {
        var st = M.status(s);
        var icon = L.divIcon({ className: 'eo-pin eo-pin-' + st + (S.school === s.id ? ' is-on' : ''), html: WSC.statusIcon(st, 22), iconSize: [34, 34], iconAnchor: [17, 17] });
        var m = L.marker([s.lat, s.lng], { icon: icon, keyboard: true, title: s.name + ', ' + s.city + ': ' + WSC.STATUS[st].label, alt: s.name, riseOnHover: true, zIndexOffset: S.school === s.id ? 1000 : 0 });
        m.bindTooltip(esc(s.name) + '<br>' + WSC.STATUS[st].label, { direction: 'top', offset: [0, -14], className: 'eo-tip' });
        m.on('click', function () { selectSchool(s.id, true); });
        keyActivate(m, function () { selectSchool(s.id, 'focus'); });
        schoolLayer.addLayer(m);
      });
      schoolLayer.addTo(map);
    }
    /* Leaflet 1.9 makes keyboard markers focusable but does not activate them: Enter or Space now does what a click does. */
    function keyActivate(m, fn) {
      m.on('add', function () {
        var e = m.getElement(); if (!e || e._wscKey) return; e._wscKey = true;
        e.setAttribute('role', 'button');
        e.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); ev.stopPropagation(); fn(); } });
      });
      return m;
    }
    function cpointOf(iso) { return cpoints && cpoints[iso]; }
    function drawCountryPoints() {
      if (!map || !cpoints) return;
      if (!dotLayer) { dotLayer = L.layerGroup().addTo(map); labelLayer = L.layerGroup().addTo(map); }
      Object.keys(cpoints).forEach(function (iso) {
        var p = cpoints[iso], c = M.byIso[iso]; if (!c) return;
        var demo = hasRecords(iso);
        if (p.small && !dots[iso]) {
          var d = L.marker([p.lat, p.lng], {
            icon: L.divIcon({ className: 'eo-cdot' + (demo ? ' is-demo' : ''), html: '<span></span>', iconSize: [16, 16], iconAnchor: [8, 8] }),
            keyboard: true, riseOnHover: true, alt: c.name,
            title: c.name + (demo ? ': published school records. Open country.' : ': school assessment pending. Open country.') + (p.approximate ? ' Approximate location.' : '')
          });
          d.on('click', function () { selectCountry(iso, true); });
          keyActivate(d, function () { selectCountry(iso, true); });
          dots[iso] = d;
        }
        if (!labels[iso]) labels[iso] = L.marker([p.lat, p.lng], { icon: L.divIcon({ className: 'eo-clabel' + (p.small ? ' is-small' : ''), html: esc(c.name), iconSize: null }), interactive: false, keyboard: false });
      });
      queuePlace();
    }
    function queuePlace() { if (placeQueued) return; placeQueued = true; requestAnimationFrame(function () { placeQueued = false; placeCountryPoints(); }); }
    /* Greedy placement: badges and school pins first, then small-state dots (larger first), then names (larger countries first).
       Anything that would overlap is left out at this zoom; it stays available through search and the country list. */
    function placeCountryPoints() {
      if (!map || destroyed) return;
      var size = map.getSize(), z = map.getZoom(), box = map.getContainer().getBoundingClientRect(), taken = [];
      function hit(r) { for (var i = 0; i < taken.length; i++) { var t = taken[i]; if (r[0] < t[2] && r[2] > t[0] && r[1] < t[3] && r[3] > t[1]) return true; } return false; }
      function onScreen(pt, m) { return pt.x > -m && pt.y > -m && pt.x < size.x + m && pt.y < size.y + m; }
      function rectOf(e) { var r = e.getBoundingClientRect(); return [r.left - box.left - 3, r.top - box.top - 3, r.right - box.left + 3, r.bottom - box.top + 3]; }
      /* Country badges: the country with most records keeps its name; a badge that would overlap shows its number only
         (its name stays in the marker's title, the tooltip and the list). */
      if (badgeLayer) {
        var bs = []; badgeLayer.eachLayer(function (m) { bs.push(m); });
        bs.sort(function (a, b) { return (b._wscN || 0) - (a._wscN || 0); }).forEach(function (m) {
          var e = m.getElement && m.getElement(); if (!e) return;
          e.classList.remove('is-compact'); e.style.marginLeft = ''; e.style.marginTop = '';
          var r = rectOf(e);
          if (hit(r)) {
            e.classList.add('is-compact'); r = rectOf(e);
            /* still touching a neighbour: move the number a short way aside (never more than one badge width) */
            var offs = [[0, 0], [-30, 0], [30, 0], [0, -30], [0, 30], [-30, -30], [30, 30], [-30, 30], [30, -30]];
            for (var i = 0; i < offs.length; i++) {
              var t = [r[0] + offs[i][0], r[1] + offs[i][1], r[2] + offs[i][0], r[3] + offs[i][1]];
              if (!hit(t)) { e.style.marginLeft = offs[i][0] + 'px'; e.style.marginTop = offs[i][1] + 'px'; r = t; break; }
            }
          }
          taken.push(r);
        });
      }
      if (schoolLayer) schoolLayer.eachLayer(function (m) { var e = m.getElement && m.getElement(); if (e) taken.push(rectOf(e)); });
      if (!cpoints) return;
      var isos = Object.keys(cpoints).filter(function (iso) { return M.byIso[iso]; });
      var showDots = !S.country || z < 7;
      isos.filter(function (iso) { return cpoints[iso].small; }).sort(function (a, b) { return cpoints[b].area - cpoints[a].area; }).forEach(function (iso) {
        var d = dots[iso], pt = map.latLngToContainerPoint([cpoints[iso].lat, cpoints[iso].lng]), r = [pt.x - 9, pt.y - 9, pt.x + 9, pt.y + 9];
        var ok = showDots && onScreen(pt, 20) && !hit(r) && !(badgeLayer && hasRecords(iso));
        if (ok) { taken.push(r); if (!dotLayer.hasLayer(d)) dotLayer.addLayer(d); } else if (dotLayer.hasLayer(d)) dotLayer.removeLayer(d);
        if (d.getElement && d.getElement()) d.getElement().classList.toggle('is-on', S.country === iso);
      });
      var showLabels = z >= 2.75;
      isos.sort(function (a, b) { return cpoints[b].area - cpoints[a].area; }).forEach(function (iso) {
        var p = cpoints[iso], lab = labels[iso], name = M.byIso[iso].name, ok = false;
        if (showLabels && !(badgeLayer && hasRecords(iso))) {
          var pt = map.latLngToContainerPoint([p.lat, p.lng]), w = Math.round(name.length * (z >= 5 ? 7.4 : 6.6)) + 8, h = 18;
          if (onScreen(pt, 40)) {
            var r;
            if (p.small) { ok = z >= 4.5 && dotLayer.hasLayer(dots[iso]); r = [pt.x + 10, pt.y - h / 2, pt.x + 10 + w, pt.y + h / 2]; }
            else {
              var span = Math.abs(map.latLngToContainerPoint([p.lat, p.lng - (p.w || 0) / 2]).x - map.latLngToContainerPoint([p.lat, p.lng + (p.w || 0) / 2]).x);
              ok = span >= w * 0.9; r = [pt.x - w / 2, pt.y - h / 2, pt.x + w / 2, pt.y + h / 2];
            }
            if (ok && hit(r)) ok = false;
            if (ok) taken.push(r);
          }
        }
        if (ok && !labelLayer.hasLayer(lab)) labelLayer.addLayer(lab);
        else if (!ok && labelLayer.hasLayer(lab)) labelLayer.removeLayer(lab);
        if (ok && lab.getElement()) lab.getElement().classList.toggle('is-sel', S.country === iso);
      });
    }
    function divisionCount(id, lvl) {
      return M.filterSchools({ country: S.country }).filter(function (s) { return (lvl === 1 ? s.adm1 : s.adm2) === id; }).length;
    }
    function drawAdm1() {
      if (!map) return Promise.resolve();
      if (adm1Layer) { map.removeLayer(adm1Layer); adm1Layer = null; }
      if (!S.country || M.demoCountries.indexOf(S.country) < 0) return Promise.resolve();
      var f = M.geoIndex[S.country].files.ADM1, iso = S.country;
      say('Loading ' + M.levelNames(iso)[0].toLowerCase() + ' boundaries for ' + M.countryName(iso) + ' (' + Math.round(f.bytes / 1024) + ' KB)…');
      return getJSON(f.path).then(function (gj) {
        if (destroyed || S.country !== iso) return;
        adm1Feats = {}; gj.features.forEach(function (ft) { adm1Feats[ft.properties.id] = ft.properties; });
        adm1Layer = L.geoJSON(gj, {
          style: function (ft) {
            var on = ft.properties.id === S.adm1, has = divisionCount(ft.properties.id, 1) > 0;
            return { color: on ? '#14213D' : '#7F8899', weight: on ? 2 : 0.7, fillColor: on ? '#FFFFFF' : has ? '#EEF2F8' : '#FBFAF7', fillOpacity: S.adm1 && !on ? 0.55 : 1 };
          },
          onEachFeature: function (ft, layer) {
            var n = divisionCount(ft.properties.id, 1);
            layer.bindTooltip(esc(ft.properties.name) + ' · ' + M.levelNames(iso)[0] + '<br>' + (n ? n + ' published school' + (n === 1 ? '' : 's') : 'school assessment pending'), { sticky: true, className: 'eo-tip' });
            layer.on('click', function () { selectAdm1(ft.properties.id, true); });
            layer.on('mouseover', function () { if (ft.properties.id !== S.adm1) layer.setStyle({ weight: 1.6, color: '#1D4E89' }); });
            layer.on('mouseout', function () { adm1Layer.resetStyle(layer); });
          }
        }).addTo(map);
        if (schoolLayer) schoolLayer.eachLayer(function (m) { m.setZIndexOffset(m.options.zIndexOffset); });
        say('');
        renderPanel();
      }).catch(function () { say('Boundaries could not be loaded. The list below still works.'); });
    }
    function drawAdm2() {
      if (!map) return Promise.resolve();
      if (adm2Layer) { map.removeLayer(adm2Layer); adm2Layer = null; }
      var gi = S.country && M.geoIndex[S.country];
      if (!S.adm1 || !gi || !gi.files.ADM2 || (gi.adm2Parents || []).indexOf(S.adm1) < 0) return Promise.resolve();
      var url = gi.files.ADM2.path.replace('{parent}', S.adm1), adm1 = S.adm1;
      say('Loading ' + M.levelNames(S.country)[1].toLowerCase() + ' boundaries…');
      return getJSON(url).then(function (gj) {
        if (destroyed || S.adm1 !== adm1) return;
        adm2Feats = {}; gj.features.forEach(function (ft) { adm2Feats[ft.properties.id] = ft.properties; });
        adm2Layer = L.geoJSON(gj, {
          style: function (ft) {
            var on = ft.properties.id === S.adm2;
            return { color: on ? '#14213D' : '#A3ABB9', weight: on ? 2 : 0.6, dashArray: on ? null : '3 3', fillColor: '#FFFFFF', fillOpacity: on ? 0.9 : 0.15 };
          },
          onEachFeature: function (ft, layer) {
            var n = divisionCount(ft.properties.id, 2);
            layer.bindTooltip(esc(ft.properties.name) + ' · ' + M.levelNames(S.country)[1] + '<br>' + (n ? n + ' published school' + (n === 1 ? '' : 's') : 'school assessment pending'), { sticky: true, className: 'eo-tip' });
            layer.on('click', function () { selectAdm2(ft.properties.id, true); });
          }
        }).addTo(map);
        say('');
        renderPanel();
      }).catch(function () { say('District boundaries could not be loaded. The list below still works.'); });
    }
    function fit(bounds, padding) {
      if (!map) return;
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      map.flyToBounds(bounds, { padding: padding || [24, 24], duration: reduce ? 0 : 0.8, animate: !reduce, maxZoom: 11 });
    }
    function countryBounds(iso) {
      var v = G.COUNTRY_VIEW[iso];
      if (v && v.bb) return L.latLngBounds(v.bb);
      if (adm1Layer && S.country === iso) return adm1Layer.getBounds();
      var c = M.byIso[iso];
      if (c && !c.boundary && c.point) return L.latLngBounds([c.point, c.point]).pad(3);
      var b = null;
      worldLayer && worldLayer.eachLayer(function (l) { if (l.feature && M.byNum[l.feature.id] && M.byNum[l.feature.id].iso3 === iso) b = l.getBounds(); });
      var p = cpointOf(iso);
      if (p && p.small) return L.latLngBounds([[p.lat - 1.5, p.lng - 2], [p.lat + 1.5, p.lng + 2]]);
      return b;
    }

    /* ---------- selection ---------- */
    function selectWorld(move) {
      S.continent = null; S.country = null; S.adm1 = null; S.adm2 = null; S.city = null; S.school = null;
      refreshAll(); if (move && map) map.flyTo([15, 10], minZoom(), { duration: 0.8 });
    }
    function selectContinent(c, move) {
      S.continent = c; S.country = null; S.adm1 = null; S.adm2 = null; S.city = null; S.school = null;
      refreshAll(); if (move) fit(L.latLngBounds(G.CONTINENTS[c]));
    }
    function selectCountry(iso, move) {
      S.country = iso; S.continent = (M.byIso[iso] || {}).continent || null; S.adm1 = null; S.adm2 = null; S.city = null; S.school = null;
      adm1Feats = {}; adm2Feats = {};
      if (adm2Layer) { map.removeLayer(adm2Layer); adm2Layer = null; }
      refreshAll();
      var p = map ? drawAdm1() : Promise.resolve();
      if (move && map) { var b = countryBounds(iso); if (b) fit(b); else p.then(function () { var bb = countryBounds(iso); if (bb) fit(bb); }); }
      return p;
    }
    function selectAdm1(id, move) {
      S.adm1 = id; S.adm2 = null; S.city = null; S.school = null; adm2Feats = {};
      if (adm1Layer) adm1Layer.setStyle(adm1Layer.options.style);
      refreshAll();
      if (move && adm1Layer) adm1Layer.eachLayer(function (l) { if (l.feature.properties.id === id) fit(l.getBounds()); });
      return map ? drawAdm2() : Promise.resolve();
    }
    function selectAdm2(id, move) {
      S.adm2 = id; S.city = null; S.school = null;
      if (adm2Layer) { adm2Layer.setStyle(adm2Layer.options.style); if (move) adm2Layer.eachLayer(function (l) { if (l.feature.properties.id === id) fit(l.getBounds(), [40, 40]); }); }
      refreshAll();
    }
    function selectCity(name, move) {
      S.city = name; S.adm2 = null; S.school = null;
      refreshAll();
      var pts = M.filterSchools({ country: S.country, city: name }).map(function (s) { return [s.lat, s.lng]; });
      if (move && map && pts.length) fit(L.latLngBounds(pts).pad(0.6), [60, 60]);
    }
    function selectSchool(id, move) {
      var s = M.school(id); if (!s) return;
      var countryChanged = S.country !== s.country;
      S.school = id;
      var go = function () {
        S.school = id;
        refreshAll();
        if (move && map) map.flyTo([s.lat, s.lng], Math.max(map.getZoom(), 9), { duration: 0.8 });
        var first = el.ctx.querySelector('h3'); if (first && move === 'focus') { first.tabIndex = -1; first.focus(); }
      };
      if (countryChanged) { selectCountry(s.country, false).then(function () { S.adm1 = s.adm1; if (adm1Layer) adm1Layer.setStyle(adm1Layer.options.style); drawAdm2(); go(); }); }
      else go();
    }
    function minZoom() { return window.innerWidth < 600 ? 1 : 2; }
    function refreshAll() {
      if (worldLayer) worldLayer.setStyle(countryStyle);
      drawBadges(); drawSchools(); renderPanel(); renderBrowser(); queuePlace();
    }

    /* ---------- events from the panel ---------- */
    root.addEventListener('click', function (e) {
      var pg = e.target.closest('[data-page]');
      if (pg && !pg.disabled) {
        S.page = +pg.getAttribute('data-page') || 1; renderList(); syncUrl();
        var lt = root.querySelector('.eo-listtitle'); lt.tabIndex = -1; lt.focus({ preventScroll: true });
        root.querySelector('.eo-listhead').scrollIntoView({ block: 'start' });
        if (el.panel && el.panel.scrollHeight > el.panel.clientHeight) el.panel.scrollTop = root.querySelector('.eo-listhead').offsetTop - el.panel.offsetTop - 8;
        return;
      }
      var b = e.target.closest('[data-crumb]');
      if (b) {
        var k = b.getAttribute('data-crumb');
        if (k === 'world') selectWorld(true);
        else if (k === 'continent') selectContinent(S.country ? M.byIso[S.country].continent : S.continent, true);
        else if (k === 'country') selectCountry(S.country, true);
        else if (k === 'adm1') selectAdm1(S.adm1, true);
        else if (k === 'adm2') selectAdm2(S.adm2, true);
        else if (k === 'city') selectCity(S.city, true);
        return;
      }
      var dv = e.target.closest('[data-adm1],[data-adm2],[data-city]');
      if (dv) {
        if (dv.hasAttribute('data-adm1')) selectAdm1(dv.getAttribute('data-adm1'), true);
        else if (dv.hasAttribute('data-adm2')) { var a2 = dv.getAttribute('data-adm2'); drawAdm2().then(function () { selectAdm2(a2, true); }); S.adm2 = a2; refreshAll(); }
        else selectCity(dv.getAttribute('data-city'), true);
        var h3 = el.ctx.querySelector('h3'); if (h3) { h3.tabIndex = -1; h3.focus(); }
        return;
      }
      var cp = e.target.closest('[data-cpick]');
      if (cp) {
        var iso = cp.getAttribute('data-cpick');
        selectCountry(iso, true);
        if (window.innerWidth < 1024 && el.mapEl && S.view === 'map') el.mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        var hc = el.ctx.querySelector('h3'); if (hc) { hc.tabIndex = -1; hc.focus({ preventScroll: window.innerWidth < 1024 }); }
        return;
      }
      var c = e.target.closest('[data-continent]');
      if (c) { selectContinent(c.getAttribute('data-continent'), true); return; }
      var sh = e.target.closest('[data-school]');
      if (sh) { selectSchool(sh.getAttribute('data-school'), 'focus'); if (window.innerWidth < 1024 && el.mapEl) el.mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      var wv = e.target.closest('[data-world]');
      if (wv) { selectWorld(true); return; }
      var vw = e.target.closest('[data-view]');
      if (vw) { setView(vw.getAttribute('data-view')); }
    });

    /* ---------- search: countries, divisions, cities and schools ---------- */
    var searchItems = null, active = -1, shown = [];
    function buildSearch() {
      if (searchItems) return Promise.resolve();
      return getJSON('/sponsors-geo/search-divisions.json').then(function (divs) {
        G._divs = divs;
        var items = M.countries.map(function (c) { return { key: 'country:' + c.iso3, t: 'Country', name: c.name, al: G.ALIASES[c.iso3] || '', sub: c.continent, go: function () { selectCountry(c.iso3, true); } }; });
        divs.forEach(function (d) {
          var lv = M.levelNames(d[0])[d[1] - 1].replace(/ \(.*\)$/, '');
          items.push({ key: 'division:' + d[2], t: lv, name: d[3], sub: M.countryName(d[0]), go: function () { goDivision(d); } });
        });
        var cities = {};
        M.publicSchools().forEach(function (s) { var k = s.country + '|' + s.city; if (!cities[k]) cities[k] = s; });
        Object.keys(cities).forEach(function (k) {
          var s = cities[k];
          items.push({ t: 'City or town', name: s.city, sub: s.adm1Name + ', ' + M.countryName(s.country), go: function () { selectCountry(s.country, false).then(function () { S.adm1 = s.adm1; adm1Layer && adm1Layer.setStyle(adm1Layer.options.style); drawAdm2(); selectCity(s.city, true); }); } });
        });
        M.publicSchools().forEach(function (s) { items.push({ key: 'school:' + s.id, t: 'School', name: s.name, sub: s.city + ', ' + M.countryName(s.country), go: function () { selectSchool(s.id, 'focus'); } }); });
        searchItems = items;
      });
    }
    function goDivision(d) {
      var iso = d[0];
      var after = function () {
        if (d[1] === 1) selectAdm1(d[2], true);
        else { S.adm1 = d[4]; adm1Layer && adm1Layer.setStyle(adm1Layer.options.style); drawAdm2().then(function () { selectAdm2(d[2], true); }); fit(L.latLngBounds([[d[5][0], d[5][1]], [d[5][2], d[5][3]]]), [40, 40]); }
      };
      if (S.country !== iso) selectCountry(iso, false).then(after); else after();
      if (d[1] === 1) fit(L.latLngBounds([[d[5][0], d[5][1]], [d[5][2], d[5][3]]]));
    }
    function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i'); }
    function runSearch() {
      var q = norm(el.search.value.trim());
      if (q.length < 2 || !searchItems) { el.results.hidden = true; el.search.setAttribute('aria-expanded', 'false'); return; }
      var starts = [], contains = [];
      searchItems.forEach(function (it) { var n = norm(it.name); if (n.indexOf(q) === 0) starts.push(it); else if (n.indexOf(q) > 0 || (it.al && norm(it.al).indexOf(q) >= 0)) contains.push(it); });
      shown = starts.concat(contains).slice(0, 12); active = -1;
      paintResults();
      /* Alternative and multilingual names (e.g. “Turkey”, “Wan”, “Jamhuri ya Kenya”) come from the local database. */
      var raw = el.search.value.trim(), seq = ++searchSeq;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        WSC.apiGet('/api/search?q=' + encodeURIComponent(raw)).then(function (r) {
          if (seq !== searchSeq) return;
          var have = {}; shown.forEach(function (it) { have[it.key] = 1; });
          r.results.forEach(function (x) {
            var key = x.kind + ':' + x.id; if (have[key] || shown.length >= 14) return;
            var it = { key: key, t: x.kind === 'country' ? 'Country' : x.kind === 'school' ? 'School' : 'Region', name: x.label, sub: x.sub };
            if (x.kind === 'country') it.go = function () { selectCountry(x.id, true); };
            else if (x.kind === 'school') { if (!M.school(x.id)) return; it.go = function () { selectSchool(x.id, 'focus'); }; }
            else { var d = (G._divs || []).filter(function (y) { return y[2] === x.id; })[0]; if (!d) return; it.go = function () { goDivision(d); }; }
            shown.push(it); have[key] = 1;
          });
          paintResults();
        }).catch(function () {});
      }, 180);
    }
    var searchSeq = 0, searchTimer = null;
    function paintResults() {
      el.results.innerHTML = shown.length ? shown.map(function (it, i) {
        return '<li role="option" id="eo-sr-' + i + '" aria-selected="false" data-i="' + i + '"><span class="eo-sr-n">' + esc(it.name) + '</span><span class="eo-sr-t">' + esc(it.t) + ' · ' + esc(it.sub) + '</span></li>';
      }).join('') : '<li class="eo-sr-none" role="option" aria-disabled="true">No match. Try a country, county, province, state, city or school code (for example “KE-03”).</li>';
      el.results.hidden = false; el.search.setAttribute('aria-expanded', 'true');
    }
    function pick(i) {
      var it = shown[i]; if (!it) return;
      el.results.hidden = true; el.search.setAttribute('aria-expanded', 'false'); el.search.value = it.name;
      it.go();
    }
    el.search.addEventListener('focus', function () { buildSearch().then(runSearch); });
    el.search.addEventListener('input', function () { buildSearch().then(runSearch); });
    el.search.addEventListener('keydown', function (e) {
      if (el.results.hidden) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        active = Math.max(0, Math.min(shown.length - 1, active + (e.key === 'ArrowDown' ? 1 : -1)));
        WSC.qsa('[role=option]', el.results).forEach(function (o, i) { o.setAttribute('aria-selected', i === active ? 'true' : 'false'); });
        el.search.setAttribute('aria-activedescendant', 'eo-sr-' + active);
      } else if (e.key === 'Enter') { e.preventDefault(); pick(active < 0 ? 0 : active); }
      else if (e.key === 'Escape') { el.results.hidden = true; el.search.setAttribute('aria-expanded', 'false'); }
    });
    el.results.addEventListener('mousedown', function (e) { var o = e.target.closest('[data-i]'); if (o) { e.preventDefault(); pick(+o.getAttribute('data-i')); } });
    var onDocClick = function (e) { if (!e.target.closest('.eo-search')) { el.results.hidden = true; el.search.setAttribute('aria-expanded', 'false'); } };
    document.addEventListener('click', onDocClick);   // live site: removed again in destroy()

    /* ---------- view: map or list (list-only view never loads Leaflet or boundaries) ---------- */
    function setView(v) {
      S.view = v;
      root.classList.toggle('is-list', v === 'list');
      WSC.qsa('[data-view]', root).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-view') === v ? 'true' : 'false'); });
      if (v === 'map' && !map) startMap();
      if (map) setTimeout(function () { map.invalidateSize(); }, 50);
      renderPanel();
    }

    /* ---------- start ---------- */
    function startMap() {
      say('Loading the map…');
      G.loadLeaflet().then(function () { return getJSON('/sponsors-geo/countries-110m.json'); }).then(function (topo) {
        if (destroyed) return;
        map = L.map(el.mapEl, {
          zoomControl: false, attributionControl: true, minZoom: minZoom(), maxZoom: 12, zoomSnap: 0.25, worldCopyJump: false,
          maxBounds: [[-75, -230], [85, 230]], maxBoundsViscosity: 0.8, keyboard: true, tap: true
        }).setView([15, 10], minZoom());
        L.control.zoom({ position: 'topright', zoomInTitle: 'Zoom in', zoomOutTitle: 'Zoom out' }).addTo(map);
        map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
        map.attributionControl.addAttribution('Boundaries: <a href="/sponsors/about-data">Natural Earth; geoBoundaries (CC BY / ODbL / CC BY-SA, see sources)</a>; some boundaries © OpenStreetMap contributors');
        var home = L.control({ position: 'topright' });
        home.onAdd = function () { var d = L.DomUtil.create('div', 'leaflet-bar eo-homebtn'); d.innerHTML = '<a href="#" role="button" title="Return to world view" aria-label="Return to world view">World</a>'; L.DomEvent.on(d, 'click', function (ev) { L.DomEvent.preventDefault(ev); selectWorld(true); }); L.DomEvent.disableClickPropagation(d); return d; };
        home.addTo(map);
        drawWorld(topo);
        refreshAll();
        say('');
        map.on('zoomend moveend resize', queuePlace);
        getJSON('/sponsors-geo/country-points.json').then(function (d) {
          if (destroyed || !map) return;
          cpoints = {}; d.countries.forEach(function (x) { cpoints[x.iso3] = x; });
          drawCountryPoints();
        }).catch(function () { /* names and dots are an enhancement; search and the country list still work */ });
        // restore a deep link (country / region / district / city / school)
        if (S.country) {
          var want = { adm1: S.adm1, adm2: S.adm2, city: S.city, school: S.school };
          selectCountry(S.country, !want.adm1 && !want.school).then(function () {
            if (want.adm1) return selectAdm1(want.adm1, !want.adm2 && !want.school);
          }).then(function () {
            if (want.adm2) selectAdm2(want.adm2, true);
            if (want.city) selectCity(want.city, true);
            if (want.school) selectSchool(want.school, true);
          });
        } else if (S.continent) fit(L.latLngBounds(G.CONTINENTS[S.continent]));
        // progressive detail: the 1:50m world outline (adds small states) once the page is idle
        if (!G.lowBandwidth()) {
          var idle = window.requestIdleCallback || function (f) { return setTimeout(f, 1200); };
          idle(function () {
            getJSON('/sponsors-geo/countries-50m.json').then(function (t50) { if (!destroyed && map) { drawWorld(t50); if (adm1Layer) adm1Layer.bringToFront(); if (adm2Layer) adm2Layer.bringToFront(); } });
          });
        }
      }).catch(function () { say('The map could not be loaded. The list of schools below still works.'); setView('list'); });
    }

    renderFilters();
    renderPanel();
    if (el.cbQ) { el.cbQ.addEventListener('input', renderBrowser); el.cbC.addEventListener('change', renderBrowser); renderBrowser(); }
    root.classList.toggle('is-list', S.view === 'list');
    WSC.qsa('[data-view]', root).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-view') === S.view ? 'true' : 'false'); });
    if (S.view === 'map') startMap();
    var off = M.onChange(function () { if (!destroyed) refreshAll(); });
    var onResize = function () { if (map) map.setMinZoom(minZoom()); };
    window.addEventListener('resize', onResize);
    return function destroy() { destroyed = true; off(); window.removeEventListener('resize', onResize); document.removeEventListener('click', onDocClick); if (map) { map.remove(); map = null; } };
  };

  /* Markup shared by the full map page and the map section of the Sponsors page. */
  G.markup = function (o) {
    o = o || {};
    return '<div class="eo-mapx' + (o.embed ? ' is-embed' : '') + '">' +
      '<div class="eo-mapx-bar">' +
        '<div class="eo-search" role="search"><label for="eo-search-' + (o.id || 'm') + '" class="eo-search-l">Search by country, region, city or school</label>' +
          '<input id="eo-search-' + (o.id || 'm') + '" class="eo-search-input" type="search" autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="eo-sr-list-' + (o.id || 'm') + '" placeholder="For example: Kenya, Kisumu, Van, KE-03">' +
          '<ul class="eo-search-results" id="eo-sr-list-' + (o.id || 'm') + '" role="listbox" hidden></ul></div>' +
        '<div class="eo-viewtoggle" role="group" aria-label="View"><button type="button" data-view="map" aria-pressed="true">Map</button><button type="button" data-view="list" aria-pressed="false">List only <span class="eo-vt-sub">(low bandwidth)</span></button></div>' +
      '</div>' +
      '<div class="eo-continents" role="group" aria-label="Explore a continent">' + Object.keys(G.CONTINENTS).map(function (c) { return '<button type="button" data-continent="' + c + '">' + c + '</button>'; }).join('') + '</div>' +
      '<nav class="eo-crumbs" aria-label="Map location"></nav>' +
      '<div class="eo-mapx-grid">' +
        '<div class="eo-mapx-mapcol">' +
          '<div class="eo-map" role="region" aria-label="Interactive world map. Use the arrow keys to pan and the plus and minus keys to zoom. The list beside the map offers the same information."></div>' +
          '<p class="eo-load" role="status" aria-live="polite"></p>' +
          '<details class="eo-legend" open><summary>Map key</summary><ul>' + WSC.STATUS_ORDER.map(function (k) {
            return '<li>' + WSC.statusIcon(k, 18) + '<span><b>' + WSC.STATUS[k].label + '</b> ' + WSC.STATUS[k].desc + '</span></li>';
          }).join('') + '<li><span class="eo-key-note" aria-hidden="true"></span><span><b>Two separate indicators.</b> Marker colour and shape show Outstanding Educational Needs. Competition Readiness is shown as a separate badge. A school can be competition ready and still have educational needs.</span></li><li><span class="eo-key-country" aria-hidden="true"></span><span><b>Shaded country</b> Published school records exist. Countries are never coloured by need.</span></li></ul></details>' +
        '</div>' +
        '<div class="eo-panel">' +
          '<div class="eo-ctx" aria-live="polite"></div>' +
          '<div class="eo-filters"></div>' +
          (o.embed ? '' : '<div class="eo-listhead"><h3 class="eo-listtitle">Schools</h3><p class="eo-count"></p></div><div class="eo-list"></div>') +
        '</div>' +
      '</div>' +
      '<details class="eo-cbrowse"' + (o.browseOpen ? ' open' : '') + '><summary><span class="eo-cbrowse-t">Browse all 195 countries</span>' +
        '<span class="eo-cbrowse-sub">Every country can be selected, including small island states and countries where school assessment is pending.</span></summary>' +
        '<div class="eo-cbrowse-tools"><div class="eo-field"><label for="eo-cbq-' + (o.id || 'm') + '">Find a country</label><input id="eo-cbq-' + (o.id || 'm') + '" class="eo-cb-q" type="search" autocomplete="off" placeholder="For example: Malta, Peru, Vietnam"></div>' +
        '<div class="eo-field"><label for="eo-cbc-' + (o.id || 'm') + '">Continent</label><select id="eo-cbc-' + (o.id || 'm') + '" class="eo-cb-c"><option value="">All continents</option>' +
          Object.keys(G.CONTINENTS).map(function (c) { return '<option>' + c + '</option>'; }).join('') + '</select></div></div>' +
        '<p class="eo-cb-count" aria-live="polite"></p><div class="eo-cb-list"></div></details>' +
      /* Overview only: at most six schools and "View all" sit in a full-width row under the map, never inside the scrolling panel. */
      (o.embed ? '<div class="eo-embedlist"><div class="eo-listhead"><h3 class="eo-listtitle">Schools</h3><p class="eo-count"></p></div><div class="eo-list"></div></div>' : '') +
      '</div>';
  };
})();
