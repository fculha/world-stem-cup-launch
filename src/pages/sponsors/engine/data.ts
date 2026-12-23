// @ts-nocheck
/* Sponsors module: data access for the live site (Sponsors integration, 22 Dec 2026). NEW file, replaces the local API
   of the approved module (js/model.js WSC.api), which called the prototype's own Python server.

   Reading. The public pages keep asking for the same addresses (/api/state, /api/countries, ...). They are answered from
   static files exported from the approved module WITHOUT demonstration data (tools/export_public_data.py):
     /sponsors-data/state.json            no schools, needs, pledges, adoptions or projects (none are verified yet)
     /sponsors-data/countries.json        the 195 countries
     /sponsors-data/country/ISO3.json     country profiles (World Bank, GeoNames and other cited sources only)
     /sponsors-data/divisions/ISO3.json   first- and second-level divisions
     /sponsors-data/search-index.json     country and division names, alternative names included
   School lookups and Together projects answer "none published", exactly as the approved module does without demo data.

   Writing. Only the Become a Sponsor form (and the two programme forms) write: POST to the FastAPI backend
   ${VITE_API_URL}/api/public/sponsors/applications. Nothing else leaves the browser. No personal data goes into a URL,
   browser storage or analytics. */
import { API_URL } from '../../../lib/api';

(function () {
  'use strict';
  var cache = {};

  function getStatic(path) {
    if (!cache[path]) {
      cache[path] = fetch(path, { headers: { Accept: 'application/json' } }).then(function (r) {
        if (!r.ok) { var e = new Error(r.status === 404 ? 'Not found.' : 'The data could not be loaded (' + r.status + ').'); e.status = r.status; throw e; }
        return r.json();
      });
      cache[path].catch(function () { delete cache[path]; });   // a failed load can be retried
    }
    return cache[path];
  }
  function notFound(msg) { var e = new Error(msg); e.status = 404; e.body = { error: msg }; return Promise.reject(e); }

  /* The same matching as the approved server: accent- and case-insensitive, contains; exact, then prefix, then the rest. */
  function norm(s) { return String(s || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function search(q) {
    q = (q || '').trim();
    if (q.length < 2) return Promise.resolve({ results: [] });
    var nq = norm(q);
    return getStatic('/sponsors-data/search-index.json').then(function (ix) {
      var out = [];
      ix.countries.filter(function (c) { return norm(c[1]).indexOf(nq) >= 0 || c[2].some(function (a) { return norm(a).indexOf(nq) >= 0; }); })
        .slice(0, 8).forEach(function (c) {
          var main = norm(c[1]).indexOf(nq) >= 0, alt = main ? null : c[2].filter(function (a) { return norm(a).indexOf(nq) >= 0; })[0];
          out.push({ kind: 'country', id: c[0], label: c[1], sub: 'Country' + (alt ? ' · also known as ' + alt : '') });
        });
      function rank(d) {
        var names = [d[3]].concat(d[7]).map(norm);
        if (names.some(function (n) { return n === nq; })) return 0;
        if (names.some(function (n) { return n.indexOf(nq) === 0; })) return 1;
        return 2;
      }
      var hits = ix.divisions.filter(function (d) { return norm(d[3]).indexOf(nq) >= 0 || d[7].some(function (a) { return norm(a).indexOf(nq) >= 0; }); });
      hits.sort(function (a, b) { return rank(a) - rank(b) || a[2] - b[2] || (a[3] < b[3] ? -1 : a[3] > b[3] ? 1 : 0); });
      hits.slice(0, 12).forEach(function (d) {
        var alt = norm(d[3]).indexOf(nq) >= 0 ? null : d[7].filter(function (a) { return norm(a).indexOf(nq) >= 0; })[0];
        out.push({ kind: 'division', id: d[0], iso3: d[1], level: d[2], label: d[3],
          sub: d[4] + ' · ' + (d[5] ? d[5] + ', ' : '') + d[6] + (alt ? ' · also “' + alt + '”' : '') });
      });
      return { results: out };
    });
  }

  function divisions(params) {
    var parent = params.get('parent'), iso3 = parent ? parent.slice(0, 3) : params.get('iso3');
    if (!/^[A-Z]{3}$/.test(iso3 || '')) return Promise.resolve({ divisions: [] });
    return getStatic('/sponsors-data/divisions/' + iso3 + '.json').then(function (d) {
      var rows = d.divisions.filter(function (x) { return parent ? x.parent === parent : x.level === 1; });
      return { divisions: rows.map(function (x) { return { id: x.id, name: x.name, level: x.level, level_label: x.level_label, kind: x.kind }; }) };
    }, function (e) { if (e.status === 404) return { divisions: [] }; throw e; });
  }

  function read(url) {
    var u = new URL(url, location.origin), p = u.pathname, m;
    if (p === '/api/state') {
      return getStatic('/sponsors-data/state.json').then(function (st) {
        var copy = JSON.parse(JSON.stringify(st));
        var d = new Date();
        copy.demoDate = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        return copy;
      });
    }
    if (p === '/api/countries') return getStatic('/sponsors-data/countries.json');
    if ((m = p.match(/^\/api\/countries\/([A-Z]{3})$/))) {
      return getStatic('/sponsors-data/country/' + m[1] + '.json').catch(function (e) { if (e.status === 404) return notFound('Unknown country.'); throw e; });
    }
    if (p === '/api/divisions') return divisions(u.searchParams);
    if (p === '/api/search') return search(u.searchParams.get('q'));
    if (p === '/api/schools-lookup') return Promise.resolve({ schools: [] });      // no verified school is published yet
    if (/^\/api\/together\/[a-z0-9-]+$/.test(p)) return notFound('Unknown project.');
    return notFound('Not available.');
  }

  /* The approved form payload, mapped to the backend contract. Demonstration fields are never sent. */
  function toBackend(b) {
    var out = {};
    Object.keys(b).forEach(function (k) { if (k !== 'demoAcknowledged' && k !== 'phone' && b[k] !== undefined) out[k] = b[k]; });
    return out;
  }
  function errorMessage(status, j) {
    if (status === 429) return (j && typeof j.detail === 'string') ? j.detail : 'Too many submissions were received. Please try again later.';
    if (status === 413) return 'The form is too large to send. Please shorten your message.';
    if (j && typeof j.detail === 'string') return j.detail;
    if (j && Array.isArray(j.detail) && j.detail.length) {
      var msg = String(j.detail[0].msg || '').replace(/^Value error, /, '');
      return msg || 'Please check the form and try again.';
    }
    return 'The submission could not be recorded (' + status + ').';
  }
  function submit(body) {
    if (!WSC.SP_FORMS_OPEN) { var c = new Error(WSC.FORMS_CLOSED_TEXT); c.status = 0; return Promise.reject(c); }
    return fetch(API_URL.replace(/\/+$/, '') + '/api/public/sponsors/applications', {
      method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(toBackend(body || {}))
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) { var e = new Error(errorMessage(r.status, j)); e.status = r.status; e.body = j; throw e; }
        return j;
      });
    }, function () {
      var e = new Error('We could not reach our server. Please check your connection and try again.'); e.status = 0; throw e;
    });
  }

  WSC.api = function (method, url, body) {
    if (method === 'GET') return read(url);
    if (method === 'POST' && url === '/api/applications') return submit(body);
    var e = new Error('Not available.'); e.status = 405; return Promise.reject(e);
  };
  WSC.apiGet = function (url) { return WSC.api('GET', url); };
  /* Informational release (23 Dec 2026): forms that ask for personal information open only in a build made with
     VITE_SPONSORS_FORMS=open. Otherwise those forms are not shown (shell.ts) and nothing is ever sent from here. */
  WSC.SP_FORMS_OPEN = import.meta.env.VITE_SPONSORS_FORMS === 'open';
  WSC.FORMS_CLOSED_TEXT = 'We are completing the final preparations before we accept sponsor applications and enquiries. This website does not collect any personal information at this stage.';
  /* Financial offer switch (23 Dec 2026): the server says whether amounts may be asked for. Until it answers, and on
     any failure, amounts are not asked for (fails closed). The server applies the same rule to every submission. */
  var settingsP = null;
  WSC.SP_FIN = false;
  WSC.formSettings = function () {
    if (!settingsP) settingsP = (!WSC.SP_FORMS_OPEN ? Promise.resolve({}) : fetch(API_URL.replace(/\/+$/, '') + '/api/public/sponsors/form-settings', { credentials: 'omit', headers: { Accept: 'application/json' } })
      .then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }))
      .then(function (j) { WSC.SP_FIN = !!(j && j.financialOffers === true); return { financialOffers: WSC.SP_FIN }; });
    return settingsP;
  };
})();
