// @ts-nocheck
/* Sponsors module, ported from the approved local module (5218), frozen baseline file js/pages-v11.js
   (SHA-256 0a99c438e0b80795fd9ac98743982d1dbb0f136bc0cb32cc2b245950518d2706). Static-file paths moved to /sponsors-assets, /sponsors-geo and /sponsors-vendor.
   Further changes are hand edits listed in records/FRONTEND-PORT-CHANGES.md. */
/* v1.1 public pages (v1.2: country profiles show the 20 country-intelligence fields): My Hometown, My School (§7) · Together for One School (§19) · Country list and profiles (§8, §9).
   Everything is read from the local database API. Demo Data only; nothing is sent anywhere. */
(function () {
  'use strict';
  var esc = WSC.esc, M = WSC.M, T = WSC.tag;
  function route(path, fn) { WSC.ROUTES.push({ path: path, fn: fn }); }
  function head(a, b, c, d) { return WSC.pageHead(a, b, c, d); }
  function countrySelect(id, label, val, first) {
    return '<div class="eo-field"><label for="' + id + '">' + label + '</label><select id="' + id + '"><option value="">' + (first || 'Choose a country') + '</option>' +
      M.countries.slice().sort(function (a, b) { return a.name.localeCompare(b.name); }).map(function (c) { return '<option value="' + c.iso3 + '"' + (c.iso3 === val ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</select></div>';
  }
  function loading(el) { el.innerHTML = '<p class="eo-small" role="status">Loading…</p>'; }
  function fail(el, e) { el.innerHTML = '<div class="eo-note eo-note-warn" role="alert">' + esc(e.message || 'Could not load.') + '</div>'; }

  /* ================================================================================================= */
  /* §7 My Hometown, My School                                                                          */
  /* ================================================================================================= */
  route('/sponsors/hometown', function (ctx) {
    var html = head('Equal Opportunity Initiative / My Hometown, My School ' + T.proposed, 'My Hometown, My School', '',
      '<p class="eo-hometown-sub">Your roots. Their future.</p>' +
      '<p class="lede eo-lede-gold" style="margin-top:var(--s4)">You may live thousands of miles away. Your support can still reach the classroom where your journey began.</p>') +
      '<div class="eo-body"><div class="wrap">' +
      '<div class="eo-cols-2">' +
        '<div class="eo-form"><h2 style="font-size:1.3rem">1. Where you live, and where your roots are</h2>' +
        '<p class="eo-help">These are recorded separately. You may live in Germany and support a school in Türkiye.</p>' +
        countrySelect('ht-res', 'I live in', '', 'Choose your country of residence') +
        countrySelect('ht-root', 'My roots are in', ctx.query.get('country') || '', 'Choose the country you want to support') +
        '<div class="eo-field"><label for="ht-div">Region, province, state or county</label><select id="ht-div" disabled><option value="">Choose a country first</option></select></div>' +
        '</div>' +
        '<div class="eo-form"><h2 style="font-size:1.3rem">2. Find your former school</h2>' +
        '<div class="eo-field"><label for="ht-q">School name, town or WSC code</label><input id="ht-q" type="search" maxlength="80" autocomplete="off" placeholder="For example: Van, Kisumu, KE-03"></div>' +
        '<p class="eo-small">Searches published records, including local and alternative names. The published records do not include every school in any country.</p>' +
        '<div id="ht-results" aria-live="polite"></div>' +
        '<p style="margin-top:var(--s4)"><button type="button" class="btn" id="ht-missing" aria-expanded="false" aria-controls="ht-suggest">I CANNOT FIND MY SCHOOL</button></p>' +
        '</div>' +
      '</div>' +
      '<form class="eo-form" id="ht-suggest" hidden novalidate style="margin-top:var(--s5)"><h2 style="font-size:1.3rem">Suggest your former school ' + T.sim + '</h2>' +
        '<div class="eo-note"><strong>What happens to a suggestion.</strong> It goes to a verification queue. A database manager researches it with official or approved sources. It is <strong>never published automatically</strong> and <strong>cannot receive contributions</strong> until a verified record and a valid assessment exist. Nobody is contacted automatically.</div>' +
        '<div class="eo-field-row"><div class="eo-field"><label for="hs-name">School name (as you remember it)</label><input id="hs-name" maxlength="200" autocomplete="off"></div>' +
        '<div class="eo-field"><label for="hs-loc">Town or village</label><input id="hs-loc" maxlength="120" autocomplete="off"></div></div>' +
        '<div class="eo-field-row"><div class="eo-field"><label for="hs-rel">Your relationship to the school</label><select id="hs-rel"><option>Former student</option><option>Former teacher</option><option>Family connection</option><option>Community member</option><option>Other</option></select></div>' +
        '<div class="eo-field"><label for="hs-note">Anything that helps us find it (optional)</label><input id="hs-note" maxlength="500" autocomplete="off"></div></div>' +
        '<h3 style="font-size:1.05rem;margin-top:var(--s4)">About you</h3>' +
        '<div class="eo-field-row"><div class="eo-field"><label for="hs-you">Your name</label><input id="hs-you" maxlength="100" autocomplete="off"></div>' +
        '<div class="eo-field"><label for="hs-mail">E-mail for our reply (required)</label><input id="hs-mail" type="email" maxlength="120" autocomplete="email"></div></div>' +
        WSC.SP.privacyBox() +
        '<label class="eo-choice"><input type="checkbox" id="hs-contact" checked> <span>Contact me before any support is directed elsewhere.</span></label>' +
        '<label class="eo-choice"><input type="checkbox" id="hs-privacy"> <span>I have read how my information will be used (<a href="/sponsors/privacy-notice" target="_blank" rel="noopener">privacy notice</a>).</span></label>' +
        '<p class="eo-error" id="hs-err" role="alert" hidden></p>' +
        '<div class="eo-formnav"><span></span><button type="submit" class="btn btn-gold">Send suggestion</button></div>' +
      '</form>' +
      '<div id="ht-done" aria-live="polite"></div>' +
      '<div class="eo-cols" style="margin-top:var(--s6)">' +
        '<div class="eo-ruled"><h3>Your support stays where you put it</h3><p>Support restricted to a school is never redirected without your agreement. If the school no longer needs help, we contact you first.</p></div>' +
        '<div class="eo-ruled"><h3>Your name, your choice</h3><p>Public, private, anonymous, or in honour or memory of someone. An anonymous sponsor’s identity is never published.</p></div>' +
        '<div class="eo-ruled"><h3>Together with others</h3><p>Other alumni may support the same school. Every contribution is tracked separately, so nothing is counted twice and no need is overfunded.</p></div>' +
      '</div></div></div>';
    return { title: 'My Hometown, My School', html: html, init: function (main) {
      var res = main.querySelector('#ht-res'), root = main.querySelector('#ht-root'), div = main.querySelector('#ht-div'), q = main.querySelector('#ht-q'), out = main.querySelector('#ht-results');
      var form = main.querySelector('#ht-suggest'), btn = main.querySelector('#ht-missing'), done = main.querySelector('#ht-done'), timer = null;
      function loadDiv() {
        var iso = root.value; div.disabled = !iso;
        if (!iso) { div.innerHTML = '<option value="">Choose a country first</option>'; return; }
        div.innerHTML = '<option value="">Loading…</option>';
        WSC.apiGet('/api/divisions?iso3=' + iso).then(function (r) {
          var lab = r.divisions[0] ? r.divisions[0].level_label.replace(/ \(.*\)$/, '') : '';
          div.innerHTML = '<option value="">' + (r.divisions.length ? 'Any ' + esc(lab.toLowerCase() || 'region') : 'No divisions recorded yet: any region') + '</option>' +
            r.divisions.map(function (d) { return '<option value="' + esc(d.id) + '">' + esc(d.name) + '</option>'; }).join('');
        });
      }
      function search() {
        var params = [];
        if (q.value.trim()) params.push('q=' + encodeURIComponent(q.value.trim()));
        if (root.value) params.push('iso3=' + root.value);
        if (div.value) params.push('division=' + encodeURIComponent(div.value));
        if (!params.length) { out.innerHTML = ''; return; }
        loading(out);
        WSC.apiGet('/api/schools-lookup?' + params.join('&')).then(function (r) {
          if (!r.schools.length) { out.innerHTML = '<p>No published record matches. This does not mean your school does not exist: use <b>I cannot find my school</b> below.</p>'; return; }
          out.innerHTML = '<ul class="eo-results">' + r.schools.map(function (s) {
            var link = WSC.becomeHref({ school: s.id, country: s.country, programme: 'hometown', connection: 'former-school', via: 'hometown' });
            return '<li><div class="eo-r-main">' + WSC.statusIcon(s.needsStatus, 18) + '<div><a class="eo-r-name" href="/sponsors/school/' + esc(s.id) + '">' + esc(s.name) + '</a><span class="eo-r-meta">' + esc(s.city + ', ' + (s.region || '') + ', ' + M.countryName(s.country)) + '</span>' +
              '<span class="eo-r-st">' + WSC.STATUS[s.needsStatus].label + (s.eligible ? '' : ' · cannot receive new support until a valid assessment is published') + '</span></div></div>' +
              (s.eligible ? '<a class="btn btn-gold btn-small" href="' + link.replace(/&/g, '&amp;') + '">BECOME A SPONSOR<span class="sr-only"> for ' + esc(s.name) + '</span></a>' :
                '<a class="btn btn-small" href="' + WSC.becomeHref({ country: s.country, programme: 'hometown', connection: 'hometown', hometown: root.value || '', via: 'hometown-region' }).replace(/&/g, '&amp;') + '">Support the region instead</a>') + '</li>';
          }).join('') + '</ul>';
        }).catch(function (e) { fail(out, e); });
      }
      root.addEventListener('change', function () { loadDiv(); search(); });
      div.addEventListener('change', search);
      q.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(search, 250); });
      if (root.value) loadDiv();
      btn.addEventListener('click', function () {
        form.hidden = !form.hidden; btn.setAttribute('aria-expanded', form.hidden ? 'false' : 'true');
        if (!form.hidden) { if (q.value && !form.querySelector('#hs-name').value) form.querySelector('#hs-name').value = q.value; form.querySelector('#hs-name').focus(); }
      });
      /* From the Overview: ?find=1 puts the cursor in the school search; ?suggest=1 opens the suggestion form (staff review only). */
      if (ctx && ctx.query) {
        if (ctx.query.get('suggest') === '1') setTimeout(function () { btn.click(); form.scrollIntoView({ block: 'start' }); }, 0);
        else if (ctx.query.get('find') === '1') setTimeout(function () { q.focus(); }, 0);
      }
      var key = WSC.SP.newKey();
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var err = form.querySelector('#hs-err'); err.hidden = true;
        function v(id) { return form.querySelector(id).value.trim(); }
        var problem = !root.value ? 'Choose the country of your roots (step 1).' : !v('#hs-name') ? 'Enter the school name.' : !v('#hs-you') ? 'Enter your name.' :
          !res.value ? 'Choose the country where you live (step 1).' : !v('#hs-mail') ? 'Enter an e-mail address so that we can reply.' :
          !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v('#hs-mail')) ? 'Enter a valid e-mail address, for example name@example.org.' :
          !form.querySelector('#hs-privacy').checked ? 'Please confirm that you have read how your information will be used (privacy notice).' : null;
        if (problem) { err.textContent = problem; err.hidden = false; return; }
        var b = form.querySelector('button[type=submit]'); if (b.disabled) return; b.disabled = true;
        var prefs = [{ kind: 'country', ref: root.value, label: 'Country: ' + M.countryName(root.value) }];
        if (div.value) prefs.push({ kind: 'division', ref: div.value, label: 'Region: ' + div.options[div.selectedIndex].text });
        M.submitApplication({ submissionKey: key, privacyAcknowledged: true, privacyNoticeVersion: WSC.SP.PRIVACY_VERSION,
          sponsorType: 'diaspora', name: v('#hs-you'), email: v('#hs-mail') || null, residenceCountry: res.value || null, programme: 'hometown',
          connections: ['My former school', 'My hometown'], schoolRelationship: v('#hs-rel'), contactBeforeRedirect: form.querySelector('#hs-contact').checked,
          preferences: prefs, schoolSuggestion: { name: v('#hs-name'), country: root.value, division1: div.value || null, locality: v('#hs-loc'), relationship: v('#hs-rel'), note: v('#hs-note') }
        }).then(function (r) {
          WSC.SP.rememberSubmission({ reference: r.reference, duplicate: !!r.duplicate, message: r.message, warnings: r.warnings || [], requestedNeeds: 0,
            suggestion: r.suggestion || null, programme: 'My Hometown, My School', email: v('#hs-mail') });
          return WSC.go('/sponsors/become/confirmation');
          form.hidden = true; btn.setAttribute('aria-expanded', 'false');
          done.innerHTML = '<div class="eo-note eo-note-ok" role="status"><p><strong>Thank you. Your suggestion is in the verification queue.</strong></p>' +
            '<p>Suggestion reference <span class="eo-ref">' + esc(r.suggestion) + '</span> · Inquiry reference <span class="eo-ref">' + esc(r.reference) + '</span></p>' +
            '<p>The school is not published and cannot receive contributions until it is verified. Your inquiry is not a contribution.</p></div>';
          done.querySelector('.eo-note').setAttribute('tabindex', '-1'); done.querySelector('.eo-note').focus();
        }).catch(function (x) { err.textContent = x.message; err.hidden = false; }).then(function () { b.disabled = false; });
      });
    } };
  });

  /* ================================================================================================= */
  /* §19 Together for One School                                                                        */
  /* ================================================================================================= */
  route('/sponsors/together/:slug', function (ctx) {
    var slug = ctx.params.slug;
    return { title: 'Together for One School', html: head('Equal Opportunity Initiative / Together for One School ' + T.proposed, 'Together for One School',
      'Many sponsors, one verified plan. Each contribution is recorded separately and counted once.') +
      '<div class="eo-body"><div class="wrap" id="tg"></div></div>', init: function (main) {
      var el = main.querySelector('#tg'); loading(el);
      WSC.apiGet('/api/together/' + encodeURIComponent(slug)).then(function (r) {
        var p = r.project, t = r.totals, d = WSC.pct(t.deliveredValue, t.gapValue), c = WSC.pct(t.committedValue, t.gapValue);
        el.innerHTML = '<div class="eo-profile"><div>' +
          '<p class="eo-k">' + T.demo + '</p><h2 style="font-size:1.6rem">' + esc(p.title) + '</h2><p>' + esc(p.summary || '') + '</p>' +
          '<p><a href="/sponsors/school/' + esc(p.school) + '">' + esc(p.schoolName) + '</a>, ' + esc(p.locality) + ', ' + esc(M.countryName(p.country)) + '</p>' +
          (r.eligible ? '' : '<div class="eo-note eo-note-warn"><strong>New support is paused.</strong> ' + esc((r.reasons || []).join(' ')) + ' Existing commitments are not affected.</div>') +
          '<div class="eo-tablewrap"><table class="eo-table"><caption>Shared plan (costs are illustrative)' + T.demo + '</caption><thead><tr><th scope="col">Need</th><th scope="col" class="n">Required gap</th><th scope="col" class="n">Committed</th><th scope="col" class="n">Delivered</th><th scope="col" class="n">Remaining</th><th scope="col" class="n">Offers under review</th></tr></thead><tbody>' +
          r.lines.map(function (l) { return '<tr><th scope="row">' + esc(l.item) + '<span class="eo-r-meta">' + WSC.fmtUSD(l.cost) + ' per ' + esc(l.unit) + '</span></th><td class="n">' + l.gap + '</td><td class="n">' + l.committed + '</td><td class="n">' + l.delivered + '</td><td class="n"><b>' + l.remaining + '</b></td><td class="n">' + l.open + '</td></tr>'; }).join('') +
          '</tbody></table></div>' +
          '<div class="eo-cols" style="margin-top:var(--s5)">' +
            '<div class="eo-ruled"><h3>No double counting</h3><p>Every contribution is in exactly one stage. Offers under review are shown separately and are not counted as committed.</p></div>' +
            '<div class="eo-ruled"><h3>No over-allocation</h3><p>An offer can never exceed what remains. If a need is met while an offer is pending, the sponsor is asked before anything is redirected.</p></div>' +
            '<div class="eo-ruled"><h3>Privacy</h3><p>Contributors are named only with their agreement. Private and anonymous contributors are counted, never named.</p></div>' +
          '</div></div>' +
          '<aside class="eo-profile-side"><div class="eo-card"><p class="eo-k">Progress</p><p class="eo-bignum">' + d + '% <small style="font:400 14px var(--sans);color:var(--ink-3)">delivered</small></p>' +
          '<div class="eo-prog" role="img" aria-label="' + d + '% delivered, ' + c + '% committed"><span class="eo-prog-d" style="width:' + d + '%"></span><span class="eo-prog-c" style="width:' + c + '%"></span></div>' +
          '<p class="eo-prog-l"><span><i class="eo-key-d"></i>Delivered ' + WSC.fmtUSD(t.deliveredValue) + '</span><span><i class="eo-key-c"></i>Committed ' + WSC.fmtUSD(t.committedValue) + '</span><span><i class="eo-key-r"></i>Remaining ' + WSC.fmtUSD(t.remainingValue) + '</span></p>' +
          '<p class="eo-small">Offers under review: ' + WSC.fmtUSD(t.openValue) + ' (not counted). All amounts use illustrative unit costs.</p>' +
          '<p class="eo-k" style="margin-top:var(--s4)">Contributors</p><p><b>' + r.contributors.total + '</b> sponsor' + (r.contributors.total === 1 ? '' : 's') + ', each counted once' +
          (r.contributors.named.length ? ': ' + r.contributors.named.map(esc).join(', ') : '') + (r.contributors.private ? '; ' + r.contributors.private + ' private' : '') + (r.contributors.anonymous ? '; ' + r.contributors.anonymous + ' anonymous' : '') + '.</p>' +
          '<div class="eo-actions">' + (r.eligible ? WSC.becomeButton({ school: p.school, country: p.country, project: p.slug, programme: 'together', via: 'together' }) : '') + '</div></div>' +
          '<p class="eo-small">' + esc(r.note) + '</p></aside></div>';
      }).catch(function (e) {
        if (e.status !== 404 && !/Unknown project/.test(e.message)) return fail(el, e);
        /* Sponsors Completion: no open project (for example when demonstration records are hidden): explain the programme instead of an error. */
        el.innerHTML = '<div class="eo-note"><strong>No Together for One School project is open for support at the moment.</strong> A project opens only after a school\'s needs have been independently verified and published.</div>' +
          '<div class="eo-cols" style="margin-top:var(--s5)"><div class="eo-ruled"><h3>How it works</h3><p>Several sponsors complete one school\'s verified plan together. Each contribution is recorded separately and counted once, and every sponsor receives the same report.</p></div>' +
          (WSC.SP_FORMS_OPEN ? '<div class="eo-ruled"><h3>Express interest now</h3><p>Send an application for this programme. We will contact you when a suitable project opens.</p></div></div>'
            : '<div class="eo-ruled"><h3>Applications will open soon</h3><p>Sponsor applications for this programme are not open yet.</p></div></div>') +   // informational release
          '<p class="eo-btns" style="margin-top:var(--s4)">' + WSC.becomeButton({ programme: 'together', via: 'together-empty' }) + '<a class="btn" href="/sponsors/opportunities">Sponsorship opportunities</a></p>';
      });
    } };
  });

  /* ================================================================================================= */
  /* §8 Country list (all 195)                                                                          */
  /* ================================================================================================= */
  var SOURCE_LABEL = { official_dataset: 'Official open dataset', official_directory: 'Official directory (no dataset)', ministry_contact: 'Ministry contact needed',
    embassy_assistance: 'Embassy assistance needed', volunteer_research: 'Volunteer research', partial_data: 'Partial data', verification_pending: 'Source verification pending' };
  WSC.SOURCE_LABEL = SOURCE_LABEL;
  route('/sponsors/countries', function () {
    return { title: 'Countries', html: head('Equal Opportunity Initiative / Countries', 'Country profiles',
      'All 195 countries. World STEM Cup’s long-term goal is to reach schools in every one of them.',
      '<p class="eo-small">Record counts are published World STEM Cup school records only. They are never the number of schools in a country, and no claim of worldwide completeness is made.</p>') +
      '<div class="eo-body"><div class="wrap"><div class="pt-filters"><div class="eo-field"><label for="ct-q">Search (any language)</label><input id="ct-q" type="search" maxlength="60" autocomplete="off" placeholder="For example: Turkey, Kenya"></div>' +
      '<div class="eo-field"><label for="ct-c">Continent</label><select id="ct-c"><option value="">All continents</option></select></div>' +
      '<div class="eo-field"><label class="eo-choice" style="margin-top:22px"><input type="checkbox" id="ct-rec"> <span>Only countries with records</span></label></div></div>' +
      '<p class="eo-small" id="ct-n" role="status"></p><div id="ct-list"></div></div></div>', init: function (main) {
      var list = main.querySelector('#ct-list'), qq = main.querySelector('#ct-q'), cc = main.querySelector('#ct-c'), rec = main.querySelector('#ct-rec'), n = main.querySelector('#ct-n'), all = [], alt = null, timer;
      var page = 1, SIZE = 20;   // final corrections: 20 countries per page
      loading(list);
      function filterChanged() { page = 1; draw(); }
      list.addEventListener('click', function (e) {
        var b = e.target.closest('[data-page]'); if (!b || b.disabled) return;
        page = +b.getAttribute('data-page') || 1; draw();
        n.tabIndex = -1; n.focus({ preventScroll: true }); main.querySelector('.pt-filters').scrollIntoView({ block: 'start' });
      });
      function draw() {
        var t = qq.value.trim().toLowerCase();
        var rows = all.filter(function (c) {
          if (cc.value && c.continent !== cc.value) return false;
          if (rec.checked && !c.records) return false;
          if (t && c.name.toLowerCase().indexOf(t) < 0 && !(alt && alt[c.iso3])) return false;
          return true;
        });
        var pages = Math.max(1, Math.ceil(rows.length / SIZE)); if (page > pages) page = pages;
        var shown = rows.slice((page - 1) * SIZE, page * SIZE);
        n.textContent = rows.length === all.length ? 'Showing ' + WSC.range(rows.length, page, SIZE) + ' of ' + all.length + ' countries'
          : rows.length + ' of ' + all.length + ' countries match' + (rows.length ? '; showing ' + WSC.range(rows.length, page, SIZE) : '');
        if (!rows.length) { list.innerHTML = '<p class="eo-empty">No country matches this search. Try another spelling, or choose All continents.</p>'; return; }
        list.innerHTML = '<div class="eo-tablewrap"><table class="eo-table eo-ct-table"><caption class="sr-only">Countries</caption><thead><tr><th scope="col">Country</th><th scope="col">Continent</th><th scope="col">Programme</th><th scope="col" class="n">Records in this database</th><th scope="col" class="n">Published</th><th scope="col" class="n">Boundary units</th><th scope="col">School data source</th></tr></thead><tbody>' +
          shown.map(function (c) {
            return '<tr><th scope="row"><a href="/sponsors/country/' + c.iso3 + '">' + esc(c.name) + '</a></th><td>' + esc(c.continent) + '</td><td>' + esc(c.programme_status === 'demonstration' ? 'Demonstration records' : 'Not yet active') + '</td>' +
              '<td class="n">' + (c.records || '<span class="eo-na">none yet</span>') + '</td><td class="n">' + (c.published || '<span class="eo-na">none yet</span>') + '</td><td class="n">' + (c.divisions || '<span class="eo-na">none yet</span>') + '</td><td>' + esc(SOURCE_LABEL[c.source_status] || 'Not reviewed') + '</td></tr>';
          }).join('') + '</tbody></table></div>' + WSC.pager(rows.length, page, SIZE, 'Country list');
      }
      WSC.apiGet('/api/countries').then(function (r) {
        all = r.countries;
        var conts = {}; all.forEach(function (c) { conts[c.continent] = 1; });
        cc.innerHTML += Object.keys(conts).sort().map(function (x) { return '<option>' + esc(x) + '</option>'; }).join('');
        draw();
      }).catch(function (e) { fail(list, e); });
      qq.addEventListener('input', function () {
        clearTimeout(timer); alt = null; filterChanged();
        var v = qq.value.trim(); if (v.length < 2) return;
        timer = setTimeout(function () {
          WSC.apiGet('/api/search?q=' + encodeURIComponent(v)).then(function (r) {
            alt = {}; r.results.forEach(function (x) { if (x.kind === 'country') alt[x.id] = 1; }); draw();
          }).catch(function () {});
        }, 200);
      });
      cc.addEventListener('change', filterChanged); rec.addEventListener('change', filterChanged);
    } };
  });

  /* ================================================================================================= */
  /* §9 Country profile: general, education and WSC information kept apart; provenance on every figure  */
  /* ================================================================================================= */
  function indicatorBlock(list) {
    if (!list.length) return '<p class="eo-na">No indicators are loaded yet. Data not yet available.</p>';
    return '<div class="eo-statgrid">' + list.map(function (x) {
      var has = x.value !== null && x.value !== undefined;
      return '<div class="eo-stat"><p class="eo-k">' + esc(x.name) + '</p>' + (has ? '<b>' + esc(WSC.fmtNum(x.value, x.unit)) + '</b>' : '<b class="eo-na">Data not yet available</b>') +
        '<small>' + (has ? esc(x.source_institution) + ', ' + esc(x.ref_year) + '. Retrieved ' + WSC.fmtDate(x.retrieved_on) + (x.verification ? ' · ' + esc(x.verification) : '') : 'Source: ' + esc(x.source_institution || 'to be confirmed')) + '</small>' +
        (x.limitations ? '<small>' + esc(x.limitations) + '</small>' : '') + '</div>';
    }).join('') + '</div>';
  }
  WSC.fmtNum = function (v, unit) {
    var n = +v; if (isNaN(n)) return v;
    var s = Math.abs(n) >= 1000 ? Math.round(n).toLocaleString('en-US') : (Math.round(n * 10) / 10).toString();
    return s + (unit === '%' ? '%' : unit ? ' ' + unit : '');
  };

  /* v1.2: the 20 country-intelligence fields, official and World STEM Cup kept apart */
  var CI_VERIF = { as_published: 'As published by the source; not independently verified', verified: 'Verified by World STEM Cup review', disputed: 'Disputed', reference: 'Reference information' };
  function ciCard(f) {
    var has = f.status !== 'missing' && f.status !== 'pending_review' && f.value !== null && f.value !== undefined;
    var meta = has ? [f.source ? esc(f.source) + (f.sourceTitle ? ', ' + esc(f.sourceTitle) : '') : '', f.refYear ? 'Reference year ' + esc(String(f.refYear)) : '',
      f.retrievedOn ? 'Retrieved ' + WSC.fmtDate(String(f.retrievedOn).slice(0, 10)) : '', CI_VERIF[f.verification] || ''].filter(Boolean).join(' · ') :
      (f.sourceStatus === 'loaded' ? 'Source: ' + esc(String(f.proposedSource).replace(/\.$/, '')) + '. It publishes no value for this country.' : 'Proposed source: ' + esc(f.proposedSource));
    return '<div class="eo-stat"><p class="eo-k">' + esc(f.label) + (f.status === 'outdated' ? ' <span class="pt-pill pt-pill-warn">Outdated</span>' : '') + '</p>' +
      (has ? '<b' + (f.code === 'F09' || f.code === 'F03' ? ' style="font-size:1.15rem;line-height:1.35"' : '') + '>' + WSC.ciFieldValue(f) + '</b>' : '<b class="eo-na">Data not yet available</b>') + '<small>' + meta + '</small><small>' + esc(f.definition) + '</small></div>';
  }
  function ciSection(r) {
    var ci = r.intelligence; if (!ci) return '';
    var F = ci.fields, codes = Object.keys(F).sort();
    var off = codes.filter(function (k) { return F[k].section === 'official'; }), wsc = codes.filter(function (k) { return F[k].section === 'wsc'; });
    return '<section style="margin-top:var(--s6)"><h2 style="font-size:1.4rem">Official national statistics and reference information</h2>' +
      '<p class="eo-small">' + ci.available + ' of 15 fields available and current' + (ci.outdated ? ', ' + ci.outdated + ' outdated' : '') + '. Other fields are being researched from official sources.</p>' +
      '<div class="eo-statgrid">' + off.map(function (k) { return ciCard(F[k]); }).join('') + '</div></section>' +
      '<section style="margin-top:var(--s6)"><h2 style="font-size:1.4rem">World STEM Cup operational records ' + T.demo + '</h2>' +
      '<p class="eo-small">Counted from published World STEM Cup school records only. These are not national statistics.</p>' +
      '<div class="pt-kpis">' + wsc.map(function (k) { return '<div class="pt-kpi">' + (F[k].value === null || F[k].value === undefined ? '<b class="eo-na">Data not yet available</b>' : '<b>' + WSC.fmtInt(F[k].value) + '</b>') + '<span>' + esc(F[k].label) + '</span></div>'; }).join('') + '</div>' +
      '<details><summary>Definitions</summary><ul class="eo-small">' + wsc.map(function (k) { return '<li><b>' + esc(F[k].label) + ':</b> ' + esc(F[k].definition) + '</li>'; }).join('') + '</ul></details></section>';
  }
  function kpiCount(v) { return v ? '<b>' + v + '</b>' : '<b class="eo-na">none yet</b>'; }   // PO, 23 Dec 2026: missing is never shown as 0
  route('/sponsors/country/:iso3', function (ctx) {
    var iso = ctx.params.iso3.toUpperCase();
    return { title: M.countryName(iso), html: '<div id="cp"></div>', init: function (main) {
      var el = main.querySelector('#cp'); loading(el);
      WSC.apiGet('/api/countries/' + iso).then(function (r) {
        var c = r.country, w = r.wsc, inv = w.sourceInventory || {};
        var alts = c.names.filter(function (n) { return n.name !== c.name; });
        var html = head('<a href="/sponsors/countries" style="color:inherit">Countries</a> / ' + esc(c.continent), (c.flag ? '<img src="' + esc(c.flag) + '" alt="" width="48" height="36" style="vertical-align:middle;margin-right:12px;border:1px solid #D5DCE6">' : '') + esc(c.name),
          alts.length ? 'Also known as: ' + alts.map(function (n) { return esc(n.name) + ' <span class="eo-r-meta" style="display:inline">(' + esc(n.lang) + ')</span>'; }).join(', ') : '',
          '<p class="btn-row">' + WSC.becomeButton({ country: c.iso3, via: 'country' }) + '<a class="btn" href="/sponsors/map/' + c.iso3 + '">Open on the map</a><a class="btn" href="/sponsors/hometown?country=' + c.iso3 + '">My Hometown, My School</a></p>') +
          '<div class="eo-body"><div class="wrap">' +
          '<div class="eo-note"><strong>Official statistics and World STEM Cup records are kept apart.</strong> Official national statistics describe the country as a whole and always show their source, reference year, definition, retrieval date and verification status. They are never used to estimate the needs of any school. Missing values are shown as missing, never as zero.</div>' +
          ciSection(r) +
          '<p class="eo-small">' + (c.currency ? 'Currency: ' + esc(c.currency) + '. ' : '') + (c.languages ? 'Languages: ' + esc([].concat(c.languages).join(', ')) + '. ' : '') +
          (c.factsSource ? 'Capital, currency and languages: ' + esc(c.factsSource.institution) + ' (' + esc(c.factsSource.licence) + '), retrieved ' + WSC.fmtDate(c.factsSource.retrieved_on) + '. Reference facts, not official statistics.' : '') + '</p>' +
          (r.context && r.context.some(function (x) { return x.value !== null && x.value !== undefined; }) ? '<details style="margin-top:var(--s5)"><summary>Additional context indicators (population-level, ' + r.context.length + ')</summary><p class="eo-small">National averages for the whole population. They say nothing about any individual school; for example, population electricity access is not school electricity access.</p>' + indicatorBlock(r.context) + '</details>' : '') +
          '<section style="margin-top:var(--s6)"><h2 style="font-size:1.4rem">World STEM Cup information ' + T.demo + '</h2>' +
          '<div class="pt-kpis"><div class="pt-kpi">' + kpiCount(w.recordsInDatabase) + '<span>school records</span></div><div class="pt-kpi">' + kpiCount(w.published) + '<span>published</span></div>' +
          '<div class="pt-kpi">' + kpiCount(w.assessedValid) + '<span>with a valid assessment</span></div><div class="pt-kpi">' + kpiCount(w.renewalRequired) + '<span>awaiting renewal</span></div></div>' +
          '<p class="eo-small">' + esc(w.note) + '</p>' +
          (w.published ? '<div class="eo-cols-2"><div class="eo-ruled"><h3>Outstanding Educational Needs</h3><ul>' + WSC.STATUS_ORDER.map(function (k) { return '<li>' + WSC.statusIcon(k, 14) + ' ' + WSC.STATUS[k].label + ': <b>' + (w.byNeeds[k] || 0) + '</b></li>'; }).join('') + '</ul></div>' +
            '<div class="eo-ruled"><h3>Competition Readiness ' + T.proposed + '</h3><ul>' + WSC.READINESS_ORDER.map(function (k) { return '<li>' + WSC.READINESS[k].label + ': <b>' + (w.byReadiness[k] || 0) + '</b></li>'; }).join('') + '</ul></div></div>' : '') +
          '<h3 style="font-size:1.1rem;margin-top:var(--s5)">Administrative hierarchy in this database</h3>' +
          (w.levels.length ? '<ul>' + w.levels.map(function (l) { return '<li>Level ' + l.level + ': ' + esc(l.level_label) + ' (' + l.n + ', ' + esc(l.kind) + ' units)</li>'; }).join('') + '</ul>' : '<p class="eo-na">No boundary data loaded yet.</p>') +
          (c.hierarchyNote ? '<p class="eo-small">' + esc(c.hierarchyNote) + '</p>' : '') +
          '<h3 style="font-size:1.1rem;margin-top:var(--s5)">School data source</h3><p>' + esc(SOURCE_LABEL[inv.classification] || 'Not reviewed') + (inv.dataset_title ? ': ' + esc(inv.dataset_title) : '') + '</p>' +
          (inv.notes ? '<p class="eo-small">' + esc(inv.notes) + '</p>' : '') +
          (w.boundarySources.length ? '<p class="eo-small">Boundaries: ' + w.boundarySources.map(function (s) { return esc(s.title) + ' (' + esc(s.licence) + ')'; }).join('; ') + '</p>' : '') +
          '</section><p class="eo-small" style="margin-top:var(--s5)">' + esc(r.statisticsNote) + '</p></div></div>';
        el.innerHTML = html; document.title = c.name + ' | World STEM Cup';
      }).catch(function (e) { el.innerHTML = head('Countries', 'Country not found', esc(e.message)); });
    } };
  });
})();
