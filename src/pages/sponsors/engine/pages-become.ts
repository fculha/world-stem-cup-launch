// @ts-nocheck
/* Sponsors module, ported from the approved local module (5218), frozen baseline file js/pages-become.js
   (SHA-256 a38cacd63e17d074688dac14111c6b6df747fd48e410fdca48ce6825f92f5308). Static-file paths moved to /sponsors-assets, /sponsors-geo and /sponsors-vendor.
   Further changes are hand edits listed in records/FRONTEND-PORT-CHANGES.md. */
/* BECOME A SPONSOR: the approved three-stage experience (Product Owner approval and decisions B-1 to B-5, 22 Dec 2026),
   integrated into the LOCAL Version B working copy inside the site's own header, navigation and footer.

   Stages: 1 How, 2 Where, 3 Contact, then an unnumbered Review, and a confirmation shown ONLY after the server accepted the
   submission. "I would prefer to speak with your team" (the short enquiry) is offered at every stage.

   It submits to the EXISTING endpoint POST /api/applications with the EXISTING field names. The endpoint and the database
   are unchanged. Where the new design collects something the endpoint has no dedicated field for, it is mapped to an
   existing field and documented (BACKEND-REQUIREMENTS.md); nothing is dropped silently.

   Privacy: personal details (name, e-mail, telephone, organisation, message, typed school and town names) live only in this
   script's memory: never in the address bar, browser storage, cookies or analytics. Non-personal selections (codes) are kept in
   sessionStorage for this tab only. Entry parameters are read once and removed from the address bar.

   The original seven-step form (js/pages-apply.js) is kept unchanged; these routes take precedence over it. */
(function () {
  'use strict';
  var M = WSC.M, SP = WSC.SP, esc = WSC.esc;
  var BASE = '/sponsors/become';
  /* Demonstration environment: the local backend accepts only ".invalid" e-mail addresses and fictional telephone numbers.
     All wording about those rules goes through demo() and disappears when this is false. */
  /* Live site (Sponsors integration, 22 Dec 2026): the demonstration rules are OFF. Real e-mail addresses and telephone
     numbers are accepted, and every demo() text disappears (FE-6, B-8). */
  var DEMO = false;
  function demo(s) { return DEMO ? s : ''; }

  /* ---------------------------------------------------------------- reference lists (existing identifiers) */
  var SUPPORT_TYPES = WSC.SUPPORT_TYPES;          // the 15 categories, unchanged
  var PROGRAMMES = [['general', 'General sponsorship'], ['hometown', 'My Hometown, My School'], ['adopt', 'Adopt a School'], ['together', 'Together for One School'],
    ['digital_access', 'Digital Access and computer donation'], ['partnership', 'Corporate or institutional partnership']];   // pages-apply.js PROGRAMMES
  var ORG_TYPES = WSC.SPONSOR_TYPES.filter(function (t) { return WSC.ORG_TYPES.indexOf(t[0]) >= 0; });
  var CONTINENTS = ['Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania'];
  var RELATIONSHIPS = ['Former student', 'Former teacher', 'Parent or family member of a former student', 'Other connection'];
  var ADOPT_TERMS = ['One-year support', 'Three-year support', 'Five-year support', 'Project-based support'];   // the Adopt a School form's terms
  var CHANNELS = [['email', 'E-mail'], ['telephone', 'Telephone'], ['video_call', 'Video call']];
  var MAX_SCHOOLS = 10, MAX_PREFS = 12;          // the endpoint records at most 12 location preferences
  /* Contribution offer (PO instruction "Final Sponsors completion", 23 Dec 2026): a compact section of stage 1, shown once a
     way to help is chosen. Non-binding: no payment is taken, no card or bank details are asked for and nothing is charged
     automatically. Identifiers match the backend (app/models/sponsor_application.py, routers/public_sponsor_applications.py). */
  var AMOUNTS = ['50', '100', '250', '500', '1000', '2500', '5000', '10000'];
  var CURRENCIES = [['USD', 'US dollar'], ['EUR', 'Euro'], ['GBP', 'Pound sterling'], ['CAD', 'Canadian dollar'], ['AUD', 'Australian dollar'],
    ['NZD', 'New Zealand dollar'], ['CHF', 'Swiss franc'], ['JPY', 'Japanese yen'], ['CNY', 'Chinese yuan'], ['HKD', 'Hong Kong dollar'], ['SGD', 'Singapore dollar'],
    ['INR', 'Indian rupee'], ['KRW', 'South Korean won'], ['AED', 'UAE dirham'], ['SAR', 'Saudi riyal'], ['QAR', 'Qatari riyal'], ['TRY', 'Turkish lira'],
    ['ZAR', 'South African rand'], ['NGN', 'Nigerian naira'], ['KES', 'Kenyan shilling'], ['GHS', 'Ghanaian cedi'], ['EGP', 'Egyptian pound'], ['MAD', 'Moroccan dirham'],
    ['BRL', 'Brazilian real'], ['MXN', 'Mexican peso'], ['SEK', 'Swedish krona'], ['NOK', 'Norwegian krone'], ['DKK', 'Danish krone'], ['PLN', 'Polish zloty']];
  var ZERO_DEC = ['JPY', 'KRW'];
  var FREQS = [['one_time', 'One-time'], ['monthly', 'Monthly'], ['annual', 'Annual']];
  var EQUIP = [['computers', 'Computers or laptops'], ['tablets', 'Tablets'], ['networking', 'Networking and internet equipment'], ['assistive', 'Assistive technology'],
    ['lab', 'Science laboratory equipment'], ['robotics', 'Robotics and engineering kits'], ['power', 'Solar or power equipment'], ['books', 'Books and educational materials'],
    ['furniture', 'School furniture'], ['other', 'Other equipment']];
  var CONDS = [['new', 'New'], ['used_good', 'Used, in good working order'], ['refurbished', 'Refurbished'], ['not_sure', 'Not sure yet']];
  var OFFER_TYPES = [['financial', 'Financial support'], ['equipment', 'Equipment donation'], ['services', 'Professional services and expertise']];

  /* Stage 1 cards: every one of the 15 categories belongs to exactly one card. */
  var CARDS = [
    { id: 'computers', t: 'Computers and technology', d: 'Laptops, software and assistive technology for classrooms.', cats: ['computers', 'software', 'accessibility'], provide: ['Equipment'], ic: 'laptop' },
    { id: 'internet', t: 'Internet and connectivity', d: 'Connect a classroom to the world’s knowledge.', cats: ['internet'], provide: ['Services'], ic: 'wifi' },
    { id: 'labs', t: 'STEM laboratories', d: 'Science equipment, robotics and engineering kits.', cats: ['labs', 'robotics'], provide: ['Equipment'], ic: 'flask' },
    { id: 'energy', t: 'Energy and infrastructure', d: 'Reliable power and safe, usable learning spaces.', cats: ['electricity', 'infrastructure'], provide: ['Equipment'], ic: 'bolt' },
    { id: 'people', t: 'Teachers and students', d: 'Teacher training, scholarships, books and help to take part.', cats: ['training', 'scholarships', 'materials', 'participation', 'transport'], provide: ['Training'], ic: 'people' },
    { id: 'adopt', t: 'Adopt a School', d: 'Support one school over time, alone or with other sponsors.', cats: [], programme: 'adopt', proposed: true, ic: 'school' },
    { id: 'financial', t: 'Financial support', d: 'Say how much you intend to give. No payment is taken.', cats: ['fund'], provide: ['Financial assistance'], ic: 'coin' },
    { id: 'partnership', t: 'Corporate and institutional partnerships', d: 'For companies, foundations, universities and institutions.', cats: [], programme: 'partnership', proposed: true, ic: 'building' },
    { id: 'services', t: 'Professional services and expertise', d: 'Your skills, time or professional services.', cats: ['services'], provide: ['Services'], ic: 'tools' },
    { id: 'other', t: 'Other forms of support', d: 'Something else? Tell us about it in your message.', cats: [], provide: ['Other support'], ic: 'plus' },
    { id: 'unsure', t: 'I am not sure yet and would like to speak with you', d: 'We will help you find the right way. No decision is needed.', cats: [], ic: 'chat', wide: true }];
  (function selfCheck() {            // all 15 identifiers must be reachable, each exactly once
    var all = []; CARDS.forEach(function (c) { all = all.concat(c.cats); });
    var ids = SUPPORT_TYPES.map(function (t) { return t[0]; });
    if (all.length !== ids.length || ids.some(function (k) { return all.indexOf(k) < 0; })) console.error('Become a Sponsor: support category mapping is incomplete');
  })();
  var WHERE = [['world', 'Anywhere in the world'], ['greatest', 'Greatest verified need'], ['continent', 'A continent'], ['country', 'A country'],
    ['place', 'A region, province, state, city or district'], ['hometown', 'My hometown'], ['former', 'My former school'],
    ['schools', 'One or more schools'], ['programme', 'A specific programme']];

  /* ---------------------------------------------------------------- small helpers */
  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function catName(k) { var x = SUPPORT_TYPES.filter(function (t) { return t[0] === k; })[0]; return x ? x[1] : k; }
  function progName(k) { var x = PROGRAMMES.filter(function (t) { return t[0] === k; })[0]; return x ? x[1] : k; }
  function card(id) { return CARDS.filter(function (c) { return c.id === id; })[0]; }
  function uniq(a) { return a.filter(function (x, i) { return x && a.indexOf(x) === i; }); }
  function on(k) { return S.where.indexOf(k) >= 0; }
  function label(list, k) { var x = list.filter(function (t) { return t[0] === k; })[0]; return x ? x[1] : ''; }
  function money(v, cur, whole) {         // "€250.10"; the ISO code is shown beside it where it matters
    var n = Number(v), dec = ZERO_DEC.indexOf(cur) >= 0 || whole ? 0 : 2;
    try { return new Intl.NumberFormat('en', { style: 'currency', currency: cur, minimumFractionDigits: dec, maximumFractionDigits: dec }).format(n); }
    catch (e) { return n.toFixed(dec) + ' ' + cur; }
  }
  var ICON = {
    laptop: '<path d="M5 6h14v9H5z"/><path d="M3 18h18"/>', wifi: '<path d="M2.5 9a14 14 0 0 1 19 0"/><path d="M6 12.5a9 9 0 0 1 12 0"/><path d="M9.5 16a4 4 0 0 1 5 0"/><circle cx="12" cy="19" r=".8"/>',
    flask: '<path d="M9 3h6"/><path d="M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>', bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.2A5 5 0 0 1 21 19"/>',
    school: '<path d="M3 10 12 4l9 6"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>', coin: '<circle cx="12" cy="12" r="8.5"/><path d="M14.8 9.2c-.5-1-1.6-1.5-2.8-1.5-1.6 0-2.8.8-2.8 2.1 0 2.9 5.8 1.5 5.8 4.4 0 1.3-1.3 2.1-3 2.1-1.3 0-2.5-.6-3-1.6M12 6v1.7m0 8.6V18"/>',
    building: '<path d="M4 21V5l8-2v18"/><path d="M12 9h8v12"/><path d="M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2"/>', tools: '<path d="M14.5 6.5a4 4 0 0 0 5 5L13 18l-3.5 3.5a2 2 0 0 1-3-3L10 15l6.5-6.5"/><path d="M4 4l5 5"/>',
    plus: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>', chat: '<path d="M4 5h16v10H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', review: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M8.5 9h7M8.5 12.5h7M8.5 16h4"/>' };
  function icon(n, size) { return '<svg width="' + (size || 24) + '" height="' + (size || 24) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + ICON[n] + '</svg>'; }

  /* ---------------------------------------------------------------- data from this copy's own API (isolated test database) */
  var CL = null;
  function countries() { if (!CL) CL = M.countries.slice().sort(function (a, b) { return a.name.localeCompare(b.name); }); return CL; }
  function cname(iso) { return iso ? M.countryName(iso) : ''; }
  var DIV = { adm1: {}, adm2: {}, busy: {} };
  function loadAdm1(iso) {
    if (!iso || DIV.adm1[iso] || DIV.busy[iso]) return;
    DIV.busy[iso] = 1;
    WSC.apiGet('/api/divisions?iso3=' + encodeURIComponent(iso)).then(function (r) {
      DIV.adm1[iso] = { label: r.divisions[0] ? r.divisions[0].level_label.replace(/ \(.*\)$/, '') : '', items: r.divisions.map(function (d) { return [d.id, d.name]; }) };
    }, function () { DIV.adm1[iso] = { label: '', items: [], failed: true }; }).then(function () { delete DIV.busy[iso]; rerender(); });
  }
  function loadAdm2(adm1) {
    if (!adm1 || DIV.adm2[adm1] || DIV.busy[adm1]) return;
    DIV.busy[adm1] = 1;
    WSC.apiGet('/api/divisions?parent=' + encodeURIComponent(adm1)).then(function (r) {
      DIV.adm2[adm1] = { label: r.divisions[0] ? r.divisions[0].level_label.replace(/ \(.*\)$/, '') : '', items: r.divisions.map(function (d) { return [d.id, d.name]; }) };
    }, function () { DIV.adm2[adm1] = { label: '', items: [], failed: true }; }).then(function () { delete DIV.busy[adm1]; rerender(); });
  }
  function regionLabel(iso) { var r = DIV.adm1[iso]; return r && r.label ? r.label : 'Region, province or state'; }
  function regionName(iso, id) { var r = DIV.adm1[iso]; if (!r) { loadAdm1(iso); return ''; } var x = r.items.filter(function (i) { return i[0] === id; })[0]; return x ? x[1] : ''; }
  function districtLabel(adm1) { var r = DIV.adm2[adm1]; return r && r.label ? r.label : 'District'; }
  function districtName(adm1, id) { var r = DIV.adm2[adm1]; if (!r) { loadAdm2(adm1); return ''; } var x = r.items.filter(function (i) { return i[0] === id; })[0]; return x ? x[1] : ''; }
  function schoolsIn(iso, adm1) {
    return M.publicSchools().filter(function (s) { return s.country === iso && (!adm1 || s.adm1 === adm1); })
      .sort(function (a, b) { return a.name.localeCompare(b.name); });
  }
  function school(id) { return M.school(id); }
  function project(slug) { return ((M.state && M.state.projects) || []).filter(function (p) { return p.slug === slug; })[0] || null; }
  function needOf(s, lineId) { return s ? s.needs.filter(function (n) { return n.ver === 'verified' && String(n.lineId) === String(lineId); })[0] : null; }
  function schoolStatus(s) { return s.eligible ? '' : 'Assessment pending'; }

  /* ---------------------------------------------------------------- state */
  var SEL_KEY = 'wsc-sp:become-selections';     // non-personal codes only, this tab only
  function blank() {
    return { cards: [], cats: [], where: [], continent: '', country: '', adm1: '', adm2: '', district: '', city: '',
      schools: [], need: null, programme: '', project: '', via: '',
      hometown: { country: '', adm1: '', town: '' }, former: { country: '', adm1: '', school: '', relationship: '' },
      suggest: { on: false, for: '', name: '', locality: '', website: '' }, adopt: { term: 'Three-year support', shared: true, pre: false }, carried: [],
      offer: { equipment: false, amount: '', other: '', currency: 'USD', frequency: 'one_time', eqType: '', eqQty: '', eqCond: '', svc: '' } };
  }
  var S = blank();
  var P = { name: '', email: '', residence: '', dial: '', phone: '', isOrg: false, orgTouched: false, organisation: '', orgType: '', message: '', privacy: false, channel: '', include: true };
  var ERR = {}, ERR_ORDER = [];                 // field id -> message, shown beside the field
  var SENDERR = '';                             // a refusal from the server, shown beside the send button
  var ACCEPTED = null;                          // what the server accepted (memory only)
  var lastStep = BASE;

  function persist() {
    var s = JSON.parse(JSON.stringify(S));
    s.district = ''; s.city = ''; s.hometown.town = ''; s.suggest.name = ''; s.suggest.locality = ''; s.suggest.website = '';   // free text: memory only
    s.offer.svc = '';
    try { sessionStorage.setItem(SEL_KEY, JSON.stringify(s)); } catch (e) { /* storage unavailable: memory still works */ }
  }
  (function restore() {
    try {
      var s = JSON.parse(sessionStorage.getItem(SEL_KEY) || 'null');
      if (s && s.cards) { var b = blank(); Object.keys(b).forEach(function (k) { if (s[k] !== undefined) b[k] = s[k]; }); S = b; }
    } catch (e) { /* ignore */ }
  })();
  function clearAll() {
    S = blank(); ERR = {}; ERR_ORDER = []; SENDERR = '';
    try { sessionStorage.removeItem(SEL_KEY); } catch (e) { /* ignore */ }
    Object.keys(P).forEach(function (k) { P[k] = typeof P[k] === 'boolean' ? k === 'include' : ''; });
  }

  /* ---------------------------------------------------------------- entry handover (every gold button uses WSC.becomeHref) */
  function importEntry(q) {
    var got = [], v;
    function addCard(id) { if (S.cards.indexOf(id) < 0) S.cards.push(id); }
    function addWhere(k) { if (S.where.indexOf(k) < 0) S.where.push(k); }
    function addCat(k) { if (S.cats.indexOf(k) < 0) S.cats.push(k); }
    if ((v = q.get('support'))) { var c = CARDS.filter(function (x) { return x.cats.indexOf(v) >= 0; })[0]; if (c) { addCard(c.id); addCat(v); got.push('support:' + v); } }
    if ((v = q.get('programme')) && PROGRAMMES.some(function (p) { return p[0] === v; }) && v !== 'general') {
      S.programme = v; addWhere('programme'); got.push('programme');
      if (v === 'adopt') addCard('adopt');
      if (v === 'partnership') addCard('partnership');
      if (v === 'digital_access') addCard('computers');
      if (v === 'hometown' && q.get('connection') !== 'former-school') addWhere('hometown');
    }
    if ((v = q.get('continent')) && CONTINENTS.indexOf(v) >= 0) { S.continent = v; addWhere('continent'); got.push('continent'); }
    var iso = (q.get('country') || '').toUpperCase(), conn = q.get('connection');
    var sid = (q.get('school') || '').toUpperCase(), sch = sid && school(sid);
    if (sch && sch.published && conn === 'former-school') {
      addWhere('former'); S.former.country = sch.country; S.former.adm1 = sch.adm1 || ''; S.former.school = sch.id; got.push('former');
    } else {
      if (iso && M.byIso[iso] && iso !== S.country) { S.country = iso; S.adm1 = ''; S.adm2 = ''; }
      if (iso && M.byIso[iso]) { addWhere('country'); got.push('country'); }
      if (sch && sch.published) {
        if (!S.country || S.country !== sch.country) { S.country = sch.country; S.adm1 = ''; S.adm2 = ''; addWhere('country'); if (got.indexOf('country') < 0) got.push('country'); }
        if (S.schools.indexOf(sch.id) < 0 && S.schools.length < MAX_SCHOOLS) S.schools.push(sch.id);
        addWhere('schools'); got.push('school:' + sch.id);
        var n = q.get('need') && needOf(sch, q.get('need'));
        if (n) { S.need = { school: sch.id, lineId: n.lineId, item: n.item, r: n.r }; got.push('need'); var c2 = CARDS.filter(function (x) { return x.cats.indexOf(n.r) >= 0; })[0]; if (c2) { addCard(c2.id); addCat(n.r); } }
      }
      var reg = q.get('region');
      if (reg && S.country && reg.indexOf(S.country + '-') === 0) { S.adm1 = reg; if (!sch) { addWhere('place'); got.push('region'); } }
      if ((v = q.get('district')) && S.adm1 && v.indexOf(S.country + '-') === 0) { S.adm2 = v; addWhere('place'); got.push('district'); if (got.indexOf('region') < 0) got.push('region'); }
      if ((v = q.get('city'))) { S.city = v.slice(0, 80); addWhere('place'); got.push('city'); }
    }
    if (conn === 'hometown') {
      addWhere('hometown'); got.push('hometown');
      var h = (q.get('hometown') || '').toUpperCase();      // only an explicit roots country; never inferred from "country"
      if (h && M.byIso[h]) S.hometown.country = h;
    }
    if ((v = q.get('project')) && project(v)) { S.project = v; if (!S.programme) { S.programme = 'together'; addWhere('programme'); got.push('programme'); } got.push('project'); }
    if ((v = q.get('via'))) S.via = v.slice(0, 60);
    S.carried = uniq(got);
    if (S.adm1) loadAdm2(S.adm1);
    return got.length;
  }
  function carriedLabel(k) {
    if (k.indexOf('support:') === 0) return 'Support category: ' + catName(k.slice(8));
    if (k.indexOf('school:') === 0) { var s = school(k.slice(7)); return s ? 'School: ' + s.name + (s.eligible ? '' : ' (assessment pending)') : ''; }
    return { programme: S.programme ? 'Programme: ' + progName(S.programme) + ' (Proposed)' : '', continent: 'Continent: ' + S.continent, country: 'Country: ' + cname(S.country),
      region: S.adm1 ? regionLabel(S.country) + ': ' + (regionName(S.country, S.adm1) || '…') : '', district: S.adm2 ? districtLabel(S.adm1) + ': ' + (districtName(S.adm1, S.adm2) || '…') : '',
      city: S.city ? 'City or town: ' + S.city : '', need: S.need ? 'Specific need: ' + S.need.item : '', project: S.project ? 'Together project: ' + ((project(S.project) || {}).title || S.project) : '',
      hometown: 'Hometown connection', former: S.former.school ? 'Former school: ' + ((school(S.former.school) || {}).name || S.former.school) : 'Former school connection' }[k] || '';
  }

  /* ---------------------------------------------------------------- summaries (one line per meaning, no repeated geography) */
  function howItems() {
    return S.cards.map(function (id) {
      var c = card(id), picked = S.cats.filter(function (k) { return c.cats.indexOf(k) >= 0; });
      return c.t + (c.proposed ? ' (Proposed)' : '') + (picked.length && c.cats.length > 1 ? ': ' + picked.map(catName).join(', ') : '');
    });
  }
  /* ---------------------------------------------------------------- contribution offer */
  /* Financial offer switch (server: WSC_SPONSOR_FINANCIAL_OFFERS_OPEN). While closed, no amount, currency or frequency is
     shown, checked or sent; the Financial support card stays as an interest, with its earlier wording. */
  function finOn() { return WSC.SP_FIN === true; }
  function cardDesc(c) { return c.id === 'financial' && !finOn() ? 'Tell us you would like to give money. No amount is asked now.' : c.d; }
  WSC.formSettings().then(function (s) { if (s.financialOffers) rerender(); });
  function offerShown() { return S.cards.some(function (id) { return id !== 'unsure'; }); }
  function offerTypes() {
    if (!offerShown()) return [];
    var t = [];
    if (finOn() && S.cards.indexOf('financial') >= 0) t.push('financial');
    if (S.offer.equipment) t.push('equipment');
    if (S.cards.indexOf('services') >= 0) t.push('services');
    return t;
  }
  function amountValue() { return S.offer.amount === 'other' ? S.offer.other.replace(/[\s,]/g, '') : S.offer.amount; }
  function amountProblem() {
    var v = amountValue(), cur = S.offer.currency;
    if (!v) return 'Enter the amount you intend to give.';
    if (!/^\d+(\.\d{1,2})?$/.test(v)) return 'Enter the amount as a number with at most two decimal places, for example 750 or 750.50.';
    if (Number(v) <= 0) return 'Enter an amount greater than zero.';
    if (Number(v) > 100000000) return 'Enter a smaller amount, or tell us about a larger offer in your message.';
    if (ZERO_DEC.indexOf(cur) >= 0 && v.indexOf('.') >= 0) return 'Amounts in ' + cur + ' are whole numbers.';
    return '';
  }
  function offerItems() {
    var t = offerTypes(), o = S.offer, out = [];
    if (!t.length) return out;
    var n = t.map(function (k, i) { var l = label(OFFER_TYPES, k); return i ? l.charAt(0).toLowerCase() + l.slice(1) : l; });
    out.push('Contribution type: ' + (n.length > 1 ? n.slice(0, -1).join(', ') + ' and ' + n[n.length - 1] + ' (a combination)' : n[0]));
    if (t.indexOf('financial') >= 0) {
      out.push('Proposed amount: ' + (amountValue() && !amountProblem() ? money(amountValue(), o.currency) + ' (' + o.currency + ')' : 'not chosen yet'));
      out.push('Frequency: ' + label(FREQS, o.frequency));
    }
    if (t.indexOf('equipment') >= 0) out.push('Equipment: ' + [o.eqType ? label(EQUIP, o.eqType) : 'type to be discussed', o.eqQty ? 'quantity ' + o.eqQty : '', o.eqCond ? label(CONDS, o.eqCond).toLowerCase() : ''].filter(Boolean).join(', '));
    if (t.indexOf('services') >= 0) out.push('Professional services: ' + (o.svc ? '“' + (o.svc.length > 140 ? o.svc.slice(0, 140) + '…' : o.svc) + '”' : 'details to be discussed'));
    return out;
  }
  function offerBlock() {
    if (!offerShown()) return '';
    var o = S.offer, fin = finOn() && S.cards.indexOf('financial') >= 0, svc = S.cards.indexOf('services') >= 0;
    var h = '<div class="bc-detail" id="bc-offer"><h3>Your contribution</h3><p class="bc-help">A non-binding offer. No payment is taken, no card or bank details are asked for, and nothing is charged automatically. Anything you have not decided can be left for the conversation with our team.</p>';
    if (fin) {
      h += '<h4 id="o-amt-l">Financial support: the amount you intend to give</h4>' + groupStart('o-amt', ' role="radiogroup" aria-labelledby="o-amt-l"') + '<div class="bc-chips" style="margin-top:8px">' +
        AMOUNTS.concat(['other']).map(function (a) { return '<label class="bc-chip"><input type="radio" name="o-amt" value="' + a + '"' + (o.amount === a ? ' checked' : '') + '><span>' + esc(a === 'other' ? 'Other amount' : money(a, o.currency, true)) + '</span></label>'; }).join('') + '</div></div>' +
        (o.amount === 'other' ? input('o-other', 'Other amount (' + o.currency + ')', o.other, { max: 16, inputmode: 'decimal', help: 'Numbers only, for example 750 or 750.50.' }) : '') +
        '<div class="bc-row" style="margin-top:12px">' + fieldWrap('o-cur', 'Currency', '<select id="o-cur">' + CURRENCIES.map(function (c) { return '<option value="' + c[0] + '"' + (c[0] === o.currency ? ' selected' : '') + '>' + c[0] + ' – ' + esc(c[1]) + '</option>'; }).join('') + '</select>') +
        '<div class="bc-group" id="o-freq" role="radiogroup" aria-labelledby="o-freq-l"><span class="bc-lab" id="o-freq-l">How often</span><div class="bc-checks" style="margin-top:4px">' +
        FREQS.map(function (f) { return '<label class="bc-check" style="min-height:36px;padding:2px 0"><input type="radio" name="o-freq" value="' + f[0] + '"' + (o.frequency === f[0] ? ' checked' : '') + '><span>' + f[1] + '</span></label>'; }).join('') + '</div></div></div>';
    }
    h += '<label class="bc-check" style="margin-top:12px"><input type="checkbox" id="o-equip"' + (o.equipment ? ' checked' : '') + '><span>I would like to donate equipment</span></label>';
    if (o.equipment) {
      h += '<div class="bc-row bc-row3">' + fieldWrap('o-eqtype', 'Type of equipment', '<select id="o-eqtype"><option value="">Choose</option>' + EQUIP.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === o.eqType ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select>', { optional: true }) +
        input('o-eqqty', 'Quantity', o.eqQty, { optional: true, max: 6, inputmode: 'numeric' }) +
        fieldWrap('o-eqcond', 'Condition', '<select id="o-eqcond"><option value="">Choose</option>' + CONDS.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === o.eqCond ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select>', { optional: true }) + '</div>';
    }
    if (svc) h += '<div class="bc-f"><label for="o-svc">Professional services: what you would like to offer <span class="bc-opt-l">(optional)</span></label><textarea id="o-svc" maxlength="1000" aria-describedby="o-svc-h">' + esc(o.svc) + '</textarea><p class="bc-help" id="o-svc-h">For example network set-up, teacher workshops or legal advice. A few words are enough.</p></div>';
    return h + '</div>';
  }
  function offerPayload() {
    var t = offerTypes(), o = S.offer;
    if (!t.length) return null;
    var fin = t.indexOf('financial') >= 0, eq = t.indexOf('equipment') >= 0, sv = t.indexOf('services') >= 0;
    return { types: t, amount: fin ? amountValue() : null, currency: fin ? o.currency : null, frequency: fin ? o.frequency : null,
      equipmentType: eq ? (o.eqType || null) : null, equipmentQuantity: eq && o.eqQty ? o.eqQty : null, equipmentCondition: eq ? (o.eqCond || null) : null,
      servicesDescription: sv ? (o.svc || null) : null };
  }
  function placeLine() {                 // the chosen place as ONE line, most specific first: "Kilimani, Nairobi County, Kenya"
    if (!S.country) return '';
    var parts = [];
    if (on('place')) {
      if (S.city) parts.push(S.city);
      if (S.adm2) parts.push(districtName(S.adm1, S.adm2) + ' (' + districtLabel(S.adm1).toLowerCase() + ')'); else if (S.district) parts.push(S.district + ' (district)');
      if (S.adm1) parts.push(regionName(S.country, S.adm1) + ' (' + regionLabel(S.country).toLowerCase() + ')');
    }
    parts.push(cname(S.country));
    return parts.filter(Boolean).join(', ');
  }
  function whereItems() {
    var w = [], placeShown = (on('country') || on('place')) && S.country;
    S.where.forEach(function (k) {
      if (k === 'world') w.push('Anywhere in the world');
      if (k === 'greatest') w.push('Greatest verified need');
      if (k === 'continent') w.push(S.continent ? 'Continent: ' + S.continent : 'A continent (to be chosen)');
      if ((k === 'country' && !on('place')) || k === 'place') w.push(S.country ? (k === 'country' || (!S.adm1 && !S.adm2 && !S.city && !S.district) ? 'Country: ' : 'Place: ') + placeLine() : 'A place (country to be chosen)');
      if (k === 'hometown') w.push(S.hometown.country ? 'My hometown: ' + [S.hometown.town, S.hometown.adm1 ? regionName(S.hometown.country, S.hometown.adm1) : '', cname(S.hometown.country)].filter(Boolean).join(', ') : 'My hometown (place to be chosen)');
      if (k === 'former') {
        var fs = S.former.school && school(S.former.school);
        w.push(fs ? 'My former school: ' + fs.name + ', ' + fs.city + (S.former.relationship ? ' · ' + S.former.relationship : '')
          : S.suggest.on && S.suggest.for === 'former' ? 'My former school: ' + (S.suggest.name || 'school to be named') + ' (suggested, to be verified)' + (S.former.relationship ? ' · ' + S.former.relationship : '')
          : 'My former school (to be chosen)');
      }
      if (k === 'schools') {
        var names = S.schools.map(function (id) { var s = school(id); return s ? s.name + (s.eligible ? '' : ' (assessment pending)') : id; });
        if (S.suggest.on && S.suggest.for === 'schools') names.push((S.suggest.name || 'a school to be named') + ' (suggested, to be verified)');
        w.push(names.length ? (names.length > 1 ? 'Schools: ' : 'School: ') + names.join('; ') + (placeShown ? '' : ' (' + cname(S.country) + ')') : 'Schools (to be chosen)');
      }
      if (k === 'programme') w.push(S.programme ? 'Programme: ' + progName(S.programme) + ' (Proposed)' : 'A programme (to be chosen)');
    });
    if (S.need) w.push('Specific need: ' + S.need.item + ' (quantity agreed later)');
    if (S.project) w.push('Together project: ' + ((project(S.project) || {}).title || S.project));
    if (adoptOn() && S.programme !== 'adopt') w.push('Adopt a School: ' + S.adopt.term.toLowerCase() + (S.adopt.shared ? ', shared with other sponsors' : ', as the only sponsor'));
    else if (adoptOn()) w.push('Adoption term: ' + S.adopt.term.toLowerCase() + (S.adopt.shared ? ', shared with other sponsors' : ', as the only sponsor'));
    return w;
  }
  function adoptOn() { return S.cards.indexOf('adopt') >= 0 || S.programme === 'adopt'; }
  function ul(items) { return items.length ? '<ul>' + items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '<p class="bc-none">Nothing chosen yet</p>'; }
  function mineHtml() {
    function blk(title, items, href) {
      return '<dt>' + title + '</dt><dd>' + ul(items) + ' <a class="bc-edit" href="' + href + '">Edit<span class="bc-sr"> ' + title.toLowerCase() + '</span></a></dd>';
    }
    return '<h2>Your choices</h2><dl>' + blk('How you would like to help', howItems(), BASE) + (offerItems().length ? blk('Your contribution', offerItems(), BASE) : '') + blk('Where', whereItems(), BASE + '/where') + '</dl>' +
      '<p class="bc-help" style="margin-top:12px">Kept in this tab while you move between steps. Your contact details are never saved in the browser.</p>';
  }
  function countFilled() { return howItems().length + offerItems().length + whereItems().length; }

  /* ---------------------------------------------------------------- page frame */
  var STAGES = [['how', 'How', BASE], ['where', 'Where', BASE + '/where'], ['contact', 'Contact', BASE + '/contact']];
  function band() {
    var ph = (WSC.SP_PHOTOS || {}).c;
    return '<section class="bc-band" aria-labelledby="bc-h1"><div class="bc-wrap bc-band-grid"><div><p class="bc-eyebrow">Become a Sponsor</p>' +
      '<h1 id="bc-h1">Thank you for wanting to <em>help a school</em>.</h1>' +
      '<p class="bc-lede">Tell us how and where you would like to help. Our sponsorship team will then talk it through with you.</p>' +
      '<ul class="bc-reassure"><li>' + icon('check', 18) + 'About two minutes</li><li>' + icon('check', 18) + 'No payment</li><li>' + icon('check', 18) + 'No commitment</li></ul></div>' +
      (ph ? '<figure class="bc-photo"><img src="' + ph.src + '" width="' + ph.w + '" height="' + ph.h + '" alt="' + esc(ph.alt) + '"><figcaption>A school computer laboratory. Photo credit below.</figcaption></figure>' : '') + '</div></section>';
  }
  function credit() {
    var ph = (WSC.SP_PHOTOS || {}).c;
    return ph ? '<p class="bc-credit">Photograph: “<a href="' + ph.page + '" rel="noopener">' + esc(ph.title) + '</a>” by ' + esc(ph.author) + ', ' + esc(ph.place) + ', <a href="' + ph.licUrl + '" rel="noopener">' + esc(ph.lic) + '</a>, via Wikimedia Commons, ' + esc(ph.mod) + '.</p>' : '';
  }
  function progress(cur) {
    var i = STAGES.map(function (s) { return s[0]; }).indexOf(cur), rv = cur === 'review';
    if (rv) i = 3;
    return '<nav class="bc-prog" aria-label="Progress"><div class="bc-prog-in"><ol>' + STAGES.map(function (s, j) {
      var cls = j < i ? 'done' : j === i ? 'now' : '', inner = '<span class="bc-n">' + (j < i ? '✓' : j + 1) + '</span><span class="bc-lbl">' + s[1] + '</span>';
      var sr = '<span class="bc-sr">' + (j < i ? ' (stage ' + (j + 1) + ' of 3, completed)' : j === i ? ' (stage ' + (j + 1) + ' of 3, current)' : ' (stage ' + (j + 1) + ' of 3)') + '</span>';
      return '<li class="' + cls + '"' + (j === i ? ' aria-current="step"' : '') + '>' + (j < i ? '<button type="button" data-goto="' + s[2] + '">' + inner + sr + '</button>' : inner + sr) + '</li>';
    }).join('') + '</ol><p class="bc-prog-rv' + (rv ? ' now' : '') + '"' + (rv ? ' aria-current="step"' : '') + '>' + icon('review', 22) + '<span class="bc-lbl">Review</span><span class="bc-sr">' + (rv ? ' (final check, current)' : ' (final check)') + '</span></p></div></nav>';
  }
  function talkLine() { return '<p class="bc-talk"><span>Would you rather talk first?</span><a href="' + BASE + '/talk">I would prefer to speak with your team</a></p>'; }
  function carriedHtml() {
    var items = (S.carried || []).map(carriedLabel).filter(Boolean);
    return items.length ? '<div class="bc-carried" role="status"><p><strong>Carried over from the page you came from:</strong> ' + items.map(esc).join(' · ') + '. You can change any of it.</p></div>' : '';
  }
  function layout(step, inner) {
    return progress(step) + '<div class="bc-stage"><div class="bc-wrap bc-cols"><div>' +
      '<details class="bc-mine-m"><summary>Your choices (' + countFilled() + ')</summary><div class="bc-mine">' + mineHtml() + '</div></details>' +
      inner.replace('%%CARRIED%%', carriedHtml()) + '</div><aside class="bc-mine" aria-label="Your choices">' + mineHtml() + '</aside></div></div>';
  }
  function page(title, html, init) { return { title: title, html: '<div class="bc">' + html + '</div>', init: init }; }

  /* ---------------------------------------------------------------- fields with errors beside them */
  function errHtml(id) { return ERR[id] ? '<p class="bc-ferr" id="' + id + '-err">' + esc(ERR[id]) + '</p>' : ''; }
  function described(id, help) { var d = [help ? id + '-h' : '', ERR[id] ? id + '-err' : ''].filter(Boolean).join(' '); return (d ? ' aria-describedby="' + d + '"' : '') + (ERR[id] ? ' aria-invalid="true"' : ''); }
  function fieldWrap(id, label, control, o) {
    o = o || {};
    return '<div class="bc-f' + (ERR[id] ? ' bc-bad' : '') + '" id="' + id + '-f"><label for="' + id + '">' + label + (o.optional ? ' <span class="bc-opt-l">(optional)</span>' : '') + '</label>' +
      control + errHtml(id) + (o.help ? '<p class="bc-help" id="' + id + '-h">' + o.help + '</p>' : '') + '</div>';
  }
  function input(id, label, value, o) {
    o = o || {};
    return fieldWrap(id, label, '<input type="' + (o.type || 'text') + '" id="' + id + '" maxlength="' + (o.max || 120) + '" autocomplete="' + (o.ac || 'off') + '"' + (o.inputmode ? ' inputmode="' + o.inputmode + '"' : '') +
      ' value="' + esc(value) + '"' + described(id, o.help) + '>', o);
  }
  function countrySelect(id, val, label, o) {
    o = o || {};
    return fieldWrap(id, label, '<select id="' + id + '"' + described(id, o.help) + '><option value="">' + (o.empty || 'Choose a country') + '</option>' +
      CONTINENTS.map(function (ct) {
        return '<optgroup label="' + ct + '">' + countries().filter(function (c) { return c.continent === ct; }).map(function (c) { return '<option value="' + c.iso3 + '"' + (c.iso3 === val ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</optgroup>';
      }).join('') + '</select>', o);
  }
  function regionSelect(id, iso, val) {
    if (!iso) return '<div class="bc-f"><label for="' + id + '">Region, province or state <span class="bc-opt-l">(optional)</span></label><select id="' + id + '" disabled><option>Choose a country first</option></select></div>';
    var r = DIV.adm1[iso];
    if (!r) { loadAdm1(iso); return '<div class="bc-f"><label for="' + id + '">Region, province or state <span class="bc-opt-l">(optional)</span></label><select id="' + id + '" disabled><option>Loading…</option></select></div>'; }
    if (!r.items.length) return '<div class="bc-f"><span class="bc-lab">Region, province or state</span><p class="bc-help">' + (r.failed ? 'The list of regions could not be loaded.' : 'No regions are recorded for ' + esc(cname(iso)) + ' yet.') + ' You can name the place in the fields below or in your message.</p></div>';
    return fieldWrap(id, esc(r.label || 'Region'), '<select id="' + id + '"' + described(id) + '><option value="">Any ' + esc((r.label || 'region').toLowerCase()) + '</option>' +
      r.items.map(function (x) { return '<option value="' + esc(x[0]) + '"' + (x[0] === val ? ' selected' : '') + '>' + esc(x[1]) + '</option>'; }).join('') + '</select>', { optional: true });
  }
  function groupStart(id, extra) { return '<div class="bc-group' + (ERR[id] ? ' bc-bad' : '') + '" id="' + id + '"' + (extra || '') + '>' + errHtml(id); }

  /* ---------------------------------------------------------------- stage 1: How */
  function viewHow() {
    var h = '<form class="bc-panel" id="bc-form" novalidate><p class="bc-k">Stage 1 of 3</p><h2 id="bc-step-h" tabindex="-1">How would you like to help?</h2>' +
      '<p class="bc-sub">Choose as many as you like. You can refine each one, or leave it broad.</p>' + '%%CARRIED%%' +
      groupStart('bc-cards', ' role="group" aria-labelledby="bc-step-h"' + (ERR['bc-cards'] ? ' aria-describedby="bc-cards-err"' : '')) + '<div class="bc-cards">' + CARDS.map(function (c) {
        var sel = S.cards.indexOf(c.id) >= 0;
        var refine = sel && c.cats.length > 1 ? '<div class="bc-refine"><p id="rf-' + c.id + '">Any particular area? <span class="bc-opt-l">(optional)</span></p><div class="bc-chips" role="group" aria-labelledby="rf-' + c.id + '">' +
          c.cats.map(function (k) { return '<label class="bc-chip"><input type="checkbox" name="cat" value="' + k + '"' + (S.cats.indexOf(k) >= 0 ? ' checked' : '') + '><span>' + esc(catName(k)) + '</span></label>'; }).join('') + '</div></div>' : '';
        return '<div class="bc-card' + (sel ? ' on' : '') + (c.wide ? ' wide' : '') + (c.id === 'unsure' ? ' unsure' : '') + '"><label><input class="bc-pick" type="checkbox" name="card" value="' + c.id + '"' + (sel ? ' checked' : '') + '>' +
          '<span class="bc-ic">' + icon(c.ic, 24) + '</span><span><span class="bc-t">' + esc(c.t) + (c.proposed ? '<span class="bc-tag bc-tag-proposed" title="Proposed: not yet operationally approved. You can still express interest.">Proposed</span>' : '') + '</span><span class="bc-d">' + esc(cardDesc(c)) + '</span></span>' +
          '<span class="bc-box">' + icon('check', 16) + '</span></label>' + refine + '</div>';
      }).join('') + '</div></div>' +
      (S.cards.indexOf('unsure') >= 0 ? '<p class="bc-note bc-note-gold" role="status">That is perfectly fine. You can continue and tell us where you would like to help, or <a href="' + BASE + '/talk">speak with our team first</a>.</p>' : '') +
      (S.cards.indexOf('adopt') >= 0 || S.cards.indexOf('partnership') >= 0 ? '<p class="bc-note">Adopt a School and corporate partnerships are <strong>Proposed</strong> programmes: they are not yet operationally approved. You can express non-binding interest now; it does not mean that applications are open, that funding is available or that delivery is guaranteed.</p>' : '') +
      offerBlock() +
      '<div class="bc-actions"><span></span><button class="bc-btn bc-btn-navy" type="submit">Continue to where</button></div>' + talkLine() + '</form>';
    return page('Become a Sponsor', band() + layout('how', h) + '<div class="bc-wrap">' + credit() + '</div>', function (m) {
      var f = $('#bc-form', m);
      f.addEventListener('change', function (e) {
        var t = e.target;
        if (t.name === 'card') {
          clearErr('bc-cards');
          if (t.checked) S.cards.push(t.value); else { S.cards = S.cards.filter(function (x) { return x !== t.value; }); var c = card(t.value); S.cats = S.cats.filter(function (k) { return c.cats.indexOf(k) < 0; }); if (c.programme && S.programme === c.programme) { S.programme = ''; } }
          persist(); rerender('input[name=card][value="' + t.value + '"]');
        } else if (t.name === 'cat') {
          if (t.checked) S.cats.push(t.value); else S.cats = S.cats.filter(function (x) { return x !== t.value; });
          persist(); refreshMine();
        } else if (t.name === 'o-amt') {
          S.offer.amount = t.value; clearErr('o-amt'); clearErr('o-other'); persist(); rerender('input[name=o-amt][value="' + t.value + '"]');
        } else if (t.id === 'o-cur') {
          S.offer.currency = t.value; clearErr('o-other'); persist(); rerender('#o-cur');
        } else if (t.name === 'o-freq') {
          S.offer.frequency = t.value; persist(); refreshMine();
        } else if (t.id === 'o-equip') {
          S.offer.equipment = t.checked; persist(); rerender('#o-equip');
        } else if (t.id === 'o-eqtype' || t.id === 'o-eqcond') {
          S.offer[t.id === 'o-eqtype' ? 'eqType' : 'eqCond'] = t.value; persist(); refreshMine();
        }
      });
      f.addEventListener('input', function (e) {
        var t = e.target, k = { 'o-other': 'other', 'o-eqqty': 'eqQty', 'o-svc': 'svc' }[t.id];
        if (!k) return;
        S.offer[k] = t.id === 'o-svc' ? t.value : t.value.trim(); clearErr(t.id); persist(); refreshMine();
      });
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        if (fail(checkHow())) return;
        go(BASE + '/where');
      });
    });
  }
  function checkHow() {
    if (!S.cards.length) return [['bc-cards', 'Choose at least one way to help, or “I am not sure yet”.', 'input[name=card]']];
    var p = [], o = S.offer;
    if (finOn() && S.cards.indexOf('financial') >= 0) {
      if (!o.amount) p.push(['o-amt', 'Choose the amount you intend to give, or “Other amount”. Not decided yet? Untick Financial support, or speak with our team first.', 'input[name=o-amt]']);
      else if (o.amount === 'other' && amountProblem()) p.push(['o-other', amountProblem(), '#o-other']);
    }
    if (offerTypes().indexOf('equipment') >= 0 && o.eqQty && !(/^\d{1,6}$/.test(o.eqQty) && Number(o.eqQty) >= 1 && Number(o.eqQty) <= 100000)) p.push(['o-eqqty', 'Enter the quantity as a whole number between 1 and 100,000, or leave it empty.', '#o-eqqty']);
    return p;
  }

  /* ---------------------------------------------------------------- stage 2: Where */
  function pendingNote(iso) {
    if (!iso || schoolsIn(iso).length) return '';
    return '<p class="bc-note">School assessments in ' + esc(cname(iso)) + ' are pending. You can still express your interest: it will be considered as verified information becomes available.</p>';
  }
  function schoolItem(s, type, name, checked) {
    return '<li><label><input type="' + type + '" name="' + name + '" value="' + s.id + '"' + (checked ? ' checked' : '') + '><span>' + esc(s.name) +
      '<span class="bc-m">' + esc(s.city) + (s.adm1Name ? ', ' + esc(s.adm1Name) : '') + ' · ' + (s.eligible ? '<span class="bc-tag bc-tag-verified">Verified needs</span>' : '<span class="bc-tag bc-tag-pending">Assessment pending</span>') + '</span></span></label></li>';
  }
  /* "I cannot find my school": one minimal suggestion, reusing the country and region already chosen. */
  function suggestBlock(forWhat, iso, adm1) {
    var other = S.suggest.on && S.suggest.for && S.suggest.for !== forWhat;
    if (other) return '<p class="bc-help" style="margin-top:12px">You are already suggesting one school above. One suggestion can be sent with each expression of interest; please mention any other school in your message.</p>';
    if (!(S.suggest.on && S.suggest.for === forWhat)) return '';
    var where = [adm1 ? regionName(iso, adm1) : '', cname(iso)].filter(Boolean).join(', ');
    return '<div class="bc-suggest"><h4 style="margin-top:0">Suggest a school</h4><p class="bc-help">In: <strong>' + esc(where || 'the country chosen above') + '</strong> (from your choices above). ' +
      'A suggested school is reviewed by authorised Global School Data Center staff. It is never verified, published or treated as having confirmed needs automatically.</p>' +
      '<div class="bc-row">' + input('w-sg-name', 'School name', S.suggest.name, { max: 200 }) + input('w-sg-loc', 'City, town or district', S.suggest.locality, { optional: true, max: 120 }) + '</div>' +
      input('w-sg-web', 'School website', S.suggest.website, { optional: true, type: 'url', max: 200, inputmode: 'url', help: 'Only if you know it.' }) + '</div>';
  }
  function schoolsBlock() {
    var iso = S.country, list = iso ? schoolsIn(iso, S.adm1) : [], cannot = S.suggest.on && S.suggest.for === 'schools';
    var h = '<div class="bc-detail" id="bc-sch-d"><h3 id="bc-sch-h">Which school or schools?</h3>';
    if (!iso) return h + '<p class="bc-help">Choose the country above to see its schools.</p>' + groupStart('bc-sch') + '</div>' + suggestBlock('schools', iso, '') + '</div>';
    h += '<p class="bc-help">Choose one school or several' + (S.adm1 ? ' in ' + esc(regionName(iso, S.adm1) || 'the chosen region') : ' in ' + esc(cname(iso))) + '. Schools whose assessment is pending can still be chosen: that records your interest only. It is not a verified need, an approved sponsorship or a confirmed delivery.</p>';
    h += groupStart('bc-sch', ' role="group" aria-labelledby="bc-sch-h"');
    if (list.length) h += '<ul class="bc-list">' + list.map(function (s) { return schoolItem(s, 'checkbox', 'sch', S.schools.indexOf(s.id) >= 0); }).join('') + '</ul>';
    else h += '<p class="bc-note">No school records are published for ' + esc(S.adm1 ? (regionName(iso, S.adm1) || 'this region') + ', ' : '') + esc(cname(iso)) + ' yet. Your interest in this place is still recorded, and you can suggest a school below.</p>';
    h += '<label class="bc-check" style="margin-top:8px"><input type="checkbox" id="w-cannot"' + (cannot ? ' checked' : '') + (S.suggest.on && S.suggest.for === 'former' ? ' disabled' : '') + '><span>I cannot find my school</span></label></div>';
    if (S.schools.length >= MAX_SCHOOLS) h += '<p class="bc-help">Up to ' + MAX_SCHOOLS + ' schools can be chosen at once. Please mention any others in your message.</p>';
    return h + suggestBlock('schools', iso, S.adm1) + '</div>';
  }
  function viewWhere() {
    if (adoptOn() && !S.adopt.pre) { S.adopt.pre = true; if (!on('schools')) S.where.push('schools'); persist(); }
    var needsCountry = on('country') || on('place') || on('schools');
    var d = '';
    if (on('continent')) d += '<div class="bc-detail"><h3>Continent</h3>' + fieldWrap('w-cont', 'Continent', '<select id="w-cont"' + described('w-cont') + '><option value="">Choose a continent</option>' + CONTINENTS.map(function (c) { return '<option' + (c === S.continent ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select>') + '</div>';
    if (needsCountry) d += '<div class="bc-detail"><h3>Country</h3>' + countrySelect('w-country', S.country, 'Country you would like to support', { help: 'All 195 countries can be chosen.' }) + pendingNote(S.country) + '</div>';
    if (on('place')) {
      var a2 = S.adm1 ? DIV.adm2[S.adm1] : null; if (S.adm1 && !a2) loadAdm2(S.adm1);
      d += '<div class="bc-detail" id="bc-place"><h3>Region, province, state, city or district</h3>' + groupStart('bc-place-g') + '<div class="bc-row">' + regionSelect('w-adm1', S.country, S.adm1) +
        (a2 && a2.items.length ? fieldWrap('w-adm2', esc(a2.label || 'District'), '<select id="w-adm2"><option value="">Any ' + esc((a2.label || 'district').toLowerCase()) + '</option>' + a2.items.map(function (x) { return '<option value="' + esc(x[0]) + '"' + (x[0] === S.adm2 ? ' selected' : '') + '>' + esc(x[1]) + '</option>'; }).join('') + '</select>', { optional: true })
          : input('w-district', 'District', S.district, { optional: true, max: 80 })) +
        '</div>' + input('w-city', 'City or town', S.city, { optional: true, max: 80 }) + '</div></div>';
    }
    if (on('schools')) d += schoolsBlock();
    if (adoptOn()) {
      d += '<div class="bc-detail" id="bc-adopt"><h3>Adopt a School <span class="bc-tag bc-tag-proposed">Proposed</span></h3>' + groupStart('bc-adopt-g') +
        '<p class="bc-help">Adopting means supporting one school until agreed objectives are reached, starting with an initial needs assessment. Several sponsors may share one school. Choose the school under “One or more schools”, or suggest it.</p>' +
        fieldWrap('w-ad-term', 'Term you have in mind', '<select id="w-ad-term">' + ADOPT_TERMS.map(function (t) { return '<option' + (t === S.adopt.term ? ' selected' : '') + '>' + t + '</option>'; }).join('') + '</select>', { optional: true }) +
        '<label class="bc-check" style="margin-top:8px"><input type="checkbox" id="w-ad-shared"' + (S.adopt.shared ? ' checked' : '') + '><span>I am willing to share this school’s support with other sponsors<span class="bc-help" style="display:block">Recommended: needs are divided so that no item is funded twice.</span></span></label>' +
        S.schools.map(function (id) {
          var s = school(id), ex = s && (M.state.adoptions || []).filter(function (x) { return x.school === s.id; })[0];
          return ex ? '<p class="bc-note">' + esc(s.name) + ' already has a shared adoption plan with ' + ex.sponsors.length + ' sponsors. A new proposal would be added as a further share of the remaining needs only.</p>' : '';
        }).join('') + '</div></div>';
    }
    if (on('hometown')) {
      d += '<div class="bc-detail" id="bc-ht"><h3>Your hometown</h3><p class="bc-help">Where your journey began. This can be different from where you live today.</p><div class="bc-row">' +
        countrySelect('w-ht-country', S.hometown.country, 'Country') + regionSelect('w-ht-adm1', S.hometown.country, S.hometown.adm1) + '</div>' +
        input('w-ht-town', 'Town or village', S.hometown.town, { optional: true, max: 80 }) + '</div>';
    }
    if (on('former')) {
      var fc = S.former.country, cand = fc ? schoolsIn(fc, S.former.adm1) : [], fNew = S.suggest.on && S.suggest.for === 'former';
      d += '<div class="bc-detail" id="bc-fs"><h3 id="bc-fs-h">Your former school</h3><div class="bc-row">' + countrySelect('w-fs-country', fc, 'Country of the school') + regionSelect('w-fs-adm1', fc, S.former.adm1) + '</div>' +
        (fc ? groupStart('bc-fs-g', ' role="radiogroup" aria-labelledby="bc-fs-h"') + '<ul class="bc-list">' + cand.map(function (s) { return schoolItem(s, 'radio', 'former', S.former.school === s.id); }).join('') +
          '<li class="bc-new"><label><input type="radio" name="former" value="__new"' + (fNew ? ' checked' : '') + (S.suggest.on && S.suggest.for === 'schools' ? ' disabled' : '') + '><span>I cannot find my school</span></label></li></ul></div>' + suggestBlock('former', fc, S.former.adm1) : '') +
        fieldWrap('w-fs-rel', 'Your connection to the school', '<select id="w-fs-rel"><option value="">Choose</option>' + RELATIONSHIPS.map(function (r) { return '<option' + (r === S.former.relationship ? ' selected' : '') + '>' + r + '</option>'; }).join('') + '</select>', { optional: true }) + '</div>';
    }
    if (on('programme')) d += '<div class="bc-detail"><h3 id="bc-pg-h">Programme</h3><p class="bc-help">All programmes are <strong>Proposed</strong>: not yet operationally approved. Your interest is non-binding and does not mean that an application is open, that funding is available or that delivery is guaranteed.</p>' +
      groupStart('bc-prog-g', ' role="radiogroup" aria-labelledby="bc-pg-h"') + '<div class="bc-checks">' +
      PROGRAMMES.filter(function (p) { return p[0] !== 'general'; }).map(function (p) { return '<label class="bc-check"><input type="radio" name="prog" value="' + p[0] + '"' + (S.programme === p[0] ? ' checked' : '') + '><span>' + esc(p[1]) + ' <span class="bc-tag bc-tag-proposed">Proposed</span></span></label>'; }).join('') + '</div></div></div>';
    if (S.need) d += '<div class="bc-detail"><h3>Specific educational need</h3><p>' + esc(S.need.item) + ' at ' + esc((school(S.need.school) || {}).name || S.need.school) + '</p><p class="bc-help">A verified need. The quantity is agreed later with our team; nothing is reserved now.</p><p style="margin-top:8px"><button type="button" class="bc-linkbtn" id="w-need-x">Remove this need</button></p></div>';
    if (S.project) d += '<div class="bc-detail"><h3>Together for One School</h3><p>' + esc((project(S.project) || {}).title || S.project) + '</p><p style="margin-top:8px"><button type="button" class="bc-linkbtn" id="w-proj-x">Remove this project</button></p></div>';

    var h = '<form class="bc-panel" id="bc-form" novalidate><p class="bc-k">Stage 2 of 3</p><h2 id="bc-step-h" tabindex="-1">Where would you like to help?</h2>' +
      '<p class="bc-sub">Choose one or more. Every country can be chosen, even where school assessments are still pending.</p>' + '%%CARRIED%%' +
      groupStart('bc-where', ' role="group" aria-labelledby="bc-step-h"') + '<div class="bc-opts">' + WHERE.map(function (w) { return '<label class="bc-opt"><input type="checkbox" name="where" value="' + w[0] + '"' + (on(w[0]) ? ' checked' : '') + '><span>' + w[1] + '</span></label>'; }).join('') + '</div></div>' +
      d + '<div class="bc-actions"><a class="bc-btn" href="' + BASE + '">Back</a><button class="bc-btn bc-btn-navy" type="submit">Continue to contact details</button></div>' + talkLine() + '</form>';
    return page('Where would you like to help? | Become a Sponsor', layout('where', h), function (m) {
      var f = $('#bc-form', m);
      f.addEventListener('change', function (e) {
        var t = e.target, id = t.id;
        clearErr(id); clearErr('bc-where');
        if (t.name === 'where') {
          if (t.checked) S.where.push(t.value); else S.where = S.where.filter(function (x) { return x !== t.value; });
          if (!on('schools')) { S.schools = []; if (S.suggest.for === 'schools') S.suggest = blank().suggest; }
          if (!on('former')) { if (S.suggest.for === 'former') S.suggest = blank().suggest; S.former = blank().former; }
          persist(); return rerender('input[name=where][value="' + t.value + '"]');
        }
        if (id === 'w-cont') S.continent = t.value;
        if (id === 'w-country') { if (t.value !== S.country) { S.adm1 = ''; S.adm2 = ''; S.schools = []; } S.country = t.value; loadAdm1(S.country); persist(); return rerender('#w-country'); }
        if (id === 'w-adm1') { S.adm1 = t.value; S.adm2 = ''; S.schools = S.schools.filter(function (s) { return !S.adm1 || (school(s) || {}).adm1 === S.adm1; }); loadAdm2(S.adm1); clearErr('bc-place-g'); persist(); return rerender('#w-adm1'); }
        if (id === 'w-adm2') { S.adm2 = t.value; clearErr('bc-place-g'); }
        if (id === 'w-ht-country') { S.hometown.country = t.value; S.hometown.adm1 = ''; loadAdm1(t.value); persist(); return rerender('#w-ht-country'); }
        if (id === 'w-ht-adm1') S.hometown.adm1 = t.value;
        if (id === 'w-fs-country') { S.former.country = t.value; S.former.adm1 = ''; S.former.school = ''; loadAdm1(t.value); persist(); return rerender('#w-fs-country'); }
        if (id === 'w-fs-adm1') { S.former.adm1 = t.value; S.former.school = ''; persist(); return rerender('#w-fs-adm1'); }
        if (t.name === 'former') {
          clearErr('bc-fs-g');
          if (t.value === '__new') { S.former.school = ''; S.suggest.on = true; S.suggest.for = 'former'; } else { S.former.school = t.value; if (S.suggest.for === 'former') S.suggest = blank().suggest; }
          persist(); return rerender('input[name=former][value="' + t.value + '"]');
        }
        if (id === 'w-cannot') { clearErr('bc-sch'); clearErr('bc-adopt-g'); if (t.checked) { S.suggest.on = true; S.suggest.for = 'schools'; } else S.suggest = blank().suggest; persist(); return rerender('#w-cannot'); }
        if (id === 'w-fs-rel') S.former.relationship = t.value;
        if (id === 'w-ad-term') S.adopt.term = t.value;
        if (id === 'w-ad-shared') S.adopt.shared = t.checked;
        if (t.name === 'sch') {
          clearErr('bc-sch'); clearErr('bc-adopt-g');
          S.schools = $$('input[name=sch]:checked', f).map(function (i) { return i.value; });
          if (S.schools.length > MAX_SCHOOLS) { t.checked = false; S.schools = S.schools.filter(function (x) { return x !== t.value; }); }
          persist(); return rerender('input[name=sch][value="' + t.value + '"]');
        }
        if (t.name === 'prog') { clearErr('bc-prog-g'); S.programme = t.value; }
        persist(); refreshMine();
      });
      f.addEventListener('input', function (e) {
        var t = e.target;
        if (t.type === 'checkbox' || t.type === 'radio' || t.tagName === 'SELECT') return;
        clearErr(t.id);
        if (t.id === 'w-city') { S.city = t.value.trim(); clearErr('bc-place-g'); }
        if (t.id === 'w-district') { S.district = t.value.trim(); clearErr('bc-place-g'); }
        if (t.id === 'w-ht-town') S.hometown.town = t.value.trim();
        if (t.id === 'w-sg-name') S.suggest.name = t.value.trim();
        if (t.id === 'w-sg-loc') S.suggest.locality = t.value.trim();
        if (t.id === 'w-sg-web') S.suggest.website = t.value.trim();
        persist(); refreshMine();
      });
      f.addEventListener('click', function (e) {
        if (e.target.id === 'w-need-x') { S.need = null; persist(); rerender('#bc-step-h'); }
        if (e.target.id === 'w-proj-x') { S.project = ''; persist(); rerender('#bc-step-h'); }
      });
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        if (fail(checkWhere())) return;
        go(BASE + '/contact');
      });
    });
  }
  function checkWhere() {
    var p = [];
    if (!S.where.length && !S.need && !S.project) return [['bc-where', 'Choose at least one option, for example “Anywhere in the world”.', 'input[name=where]']];
    if (on('continent') && !S.continent) p.push(['w-cont', 'Choose the continent.', '#w-cont']);
    if ((on('country') || on('place') || on('schools')) && !S.country) p.push(['w-country', 'Choose the country.', '#w-country']);
    if (on('place') && S.country && !S.adm1 && !S.adm2 && !S.city && !S.district) p.push(['bc-place-g', 'Choose a region, or type a city, town or district.', '#w-adm1:not([disabled]), #w-district, #w-city']);
    if (on('schools') && S.country && !S.schools.length && !(S.suggest.on && S.suggest.for === 'schools')) p.push(['bc-sch', 'Choose at least one school, or tick “I cannot find my school”.', 'input[name=sch], #w-cannot']);
    if (S.suggest.on && !S.suggest.name) p.push(['w-sg-name', 'Enter the name of the school you would like to suggest.', '#w-sg-name']);
    if (S.suggest.website && !/^(https?:\/\/)?[^\s/$.?#][^\s]*\.[^\s]{2,}$/i.test(S.suggest.website)) p.push(['w-sg-web', 'Enter the website address, for example www.example.org, or leave it empty.', '#w-sg-web']);
    if (adoptOn() && !S.schools.length && !(S.suggest.on && S.suggest.name)) p.push(['bc-adopt-g', 'To adopt a school, tick “One or more schools” and choose it, or use “I cannot find my school”.', on('schools') ? 'input[name=sch], #w-cannot' : 'input[name=where][value=schools]']);
    if (on('hometown') && !S.hometown.country) p.push(['w-ht-country', 'Choose the country of your hometown.', '#w-ht-country']);
    if (on('former') && !S.former.country) p.push(['w-fs-country', 'Choose the country of your former school.', '#w-fs-country']);
    else if (on('former') && !S.former.school && !(S.suggest.on && S.suggest.for === 'former')) p.push(['bc-fs-g', 'Choose your former school, or “I cannot find my school”.', 'input[name=former]']);
    if (on('programme') && !S.programme) p.push(['bc-prog-g', 'Choose a programme.', 'input[name=prog]']);
    if (!p.length && preferences().length > MAX_PREFS) p.push(['bc-where', 'Up to ' + MAX_PREFS + ' places, schools and programmes can be recorded at once. Please remove some, or mention them in your message.', 'input[name=where]']);
    return p;
  }

  /* ---------------------------------------------------------------- stage 3: Contact */
  function phoneField() {
    var dial = P.dial || (P.residence && WSC.DIALLING ? P.residence : '');
    var opts = countries().map(function (c) { var code = (WSC.DIALLING || {})[c.iso3]; return code ? '<option value="' + c.iso3 + '"' + (c.iso3 === dial ? ' selected' : '') + '>' + esc(c.name) + ' (' + code + ')</option>' : ''; }).join('');
    var help = 'Choose the country code, then the number.' + (DEMO ? ' <span class="bc-demo">Demonstration: use a fictional number; it is stored marked “(demo)”.</span>' : '');
    return '<div class="bc-f' + (ERR['c-phone'] ? ' bc-bad' : '') + '" id="c-phone-f"><span class="bc-lab" id="c-phone-l">Telephone <span class="bc-opt-l">(optional)</span></span><div class="bc-tel">' +
      '<select id="c-dial" aria-label="Country dialling code" aria-describedby="c-phone-h"><option value="">Country code</option>' + opts + '</select>' +
      '<input type="tel" id="c-phone" maxlength="20" autocomplete="off" inputmode="tel" aria-labelledby="c-phone-l" value="' + esc(P.phone) + '"' + described('c-phone', true) + '></div>' +
      errHtml('c-phone') + '<p class="bc-help" id="c-phone-h">' + help + '</p></div>';
  }
  function contactFields(short) {
    if (S.cards.indexOf('partnership') >= 0 && !P.orgTouched) P.isOrg = true;
    return '<div class="bc-row">' + input('c-name', 'Full name', P.name, { max: 100, ac: 'off', help: 'As you write it. A single name is fine.' }) +
      input('c-email', 'E-mail address', P.email, { type: 'email', inputmode: 'email', help: 'Used only to reply to you.' + demo(' <span class="bc-demo">Demonstration: use an address ending in “.invalid”.</span>') }) + '</div>' +
      '<div class="bc-row">' + countrySelect('c-res', P.residence, 'Country where you live', { optional: short, empty: short ? 'Not stated' : 'Choose a country' }) + phoneField() + '</div>' +
      '<label class="bc-check" style="margin-top:12px"><input type="checkbox" id="c-isorg"' + (P.isOrg ? ' checked' : '') + '><span>I am contacting you on behalf of an organisation</span></label>' +
      (P.isOrg ? '<div class="bc-row">' + input('c-org', 'Organisation name', P.organisation, { max: 160 }) +
        fieldWrap('c-orgtype', 'Type of organisation', '<select id="c-orgtype"><option value="">Choose</option>' + ORG_TYPES.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === P.orgType ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>', { optional: true }) + '</div>' : '');
  }
  function privacyCheck() {
    return '<div class="bc-group' + (ERR['c-privacy'] ? ' bc-bad' : '') + '" id="c-privacy-f"><label class="bc-check"><input type="checkbox" id="c-privacy"' + (P.privacy ? ' checked' : '') + described('c-privacy') + '><span>I have read <a href="/sponsors/privacy-notice">how my information will be used</a> (draft privacy notice). Your choices on this form are kept if you open it.</span></label>' + errHtml('c-privacy') + '</div>';
  }
  function bindContact(f) {
    var map = { 'c-name': 'name', 'c-email': 'email', 'c-res': 'residence', 'c-dial': 'dial', 'c-phone': 'phone', 'c-org': 'organisation', 'c-orgtype': 'orgType', 'c-msg': 'message', 'c-channel': 'channel' };
    function take(t) { if (map[t.id]) { P[map[t.id]] = t.value.trim(); clearErr(t.id === 'c-dial' ? 'c-phone' : t.id); } }
    f.addEventListener('input', function (e) { take(e.target); });
    f.addEventListener('change', function (e) {
      var t = e.target; take(t);
      if (t.id === 'c-res' && !P.dial && P.residence) { P.dial = P.residence; var d = $('#c-dial', f); if (d) d.value = P.residence; }
      if (t.id === 'c-res' && on('hometown') && $('#c-msg', f) && !$('#c-include', f)) rerender('#c-res');   // updates the hometown/residence note
      if (t.id === 'c-isorg') { P.isOrg = t.checked; P.orgTouched = true; clearErr('c-org'); rerender('#c-isorg'); }
      if (t.id === 'c-privacy') { P.privacy = t.checked; clearErr('c-privacy'); }
      if (t.id === 'c-include') P.include = t.checked;
    });
  }
  function checkContact(short) {
    var p = [];
    if (!P.name) p.push(['c-name', 'Enter your full name. A single name is fine.', '#c-name']);
    if (!P.email) p.push(['c-email', 'Enter your e-mail address so that we can reply.', '#c-email']);
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(P.email)) p.push(['c-email', 'Enter a valid e-mail address, for example name@example.org.'.replace('example.org', DEMO ? 'example.invalid' : 'example.org'), '#c-email']);
    else if (DEMO && !/\.invalid$/i.test(P.email)) p.push(['c-email', 'Demonstration: use an address ending in “.invalid”, so that no real address is stored.', '#c-email']);
    if (!short && !P.residence) p.push(['c-res', 'Choose the country where you live.', '#c-res']);
    if (P.phone) {
      var digits = P.phone.replace(/\D/g, '');
      if (!/^[0-9 ()./-]+$/.test(P.phone) || digits.length < 4 || digits.length > 15) p.push(['c-phone', 'Enter the number with digits only (spaces are fine), without the country code, or leave it empty.', '#c-phone']);
      else if (!P.dial) p.push(['c-phone', 'Choose the country code for your telephone number.', '#c-dial']);
    }
    if (P.isOrg && !P.organisation) p.push(['c-org', 'Enter the organisation name, or untick “on behalf of an organisation”.', '#c-org']);
    if (!P.privacy) p.push(['c-privacy', 'Confirm that you have read how your information will be used.', '#c-privacy']);
    return p;
  }
  function viewContact() {
    var h = '<form class="bc-panel" id="bc-form" novalidate><p class="bc-k">Stage 3 of 3</p><h2 id="bc-step-h" tabindex="-1">Let us get in touch</h2>' +
      '<p class="bc-sub">Just enough for our team to reply. No payment or commitment is asked.</p><p class="bc-req">Everything is required unless marked “optional”.</p>' + '%%CARRIED%%' +
      contactFields(false) +
      (on('hometown') && P.residence && S.hometown.country && P.residence !== S.hometown.country ? '<p class="bc-note">You live in ' + esc(cname(P.residence)) + ' and your hometown is in ' + esc(cname(S.hometown.country)) + '. Both are recorded separately.</p>' : '') +
      '<div class="bc-f"><label for="c-msg">Message <span class="bc-opt-l">(optional)</span></label><textarea id="c-msg" maxlength="2000" aria-describedby="c-msg-h">' + esc(P.message) + '</textarea><p class="bc-help" id="c-msg-h">Anything you would like us to know, such as why this place matters to you.</p></div>' +
      '<div class="bc-checks">' + privacyCheck() + '</div>' +
      (DEMO ? '<p class="bc-note bc-note-demo">Demonstration: please enter fictional details only. Nothing is sent by e-mail.</p>' : '') +
      '<div class="bc-actions"><a class="bc-btn" href="' + BASE + '/where">Back</a><button class="bc-btn bc-btn-navy" type="submit">Review before sending</button></div>' + talkLine() + '</form>';
    return page('Let us get in touch | Become a Sponsor', layout('contact', h), function (m) {
      var f = $('#bc-form', m); bindContact(f);
      f.addEventListener('submit', function (e) { e.preventDefault(); if (fail(checkContact(false))) return; go(BASE + '/review'); });
    });
  }

  /* ---------------------------------------------------------------- review and submission */
  function phoneText() { var code = P.phone && P.dial ? (WSC.DIALLING || {})[P.dial] : ''; return P.phone ? (code ? code + ' ' : '') + P.phone : ''; }
  function contactItems(short) {
    return [P.name, P.email, P.residence ? 'Lives in ' + cname(P.residence) : '', P.phone ? 'Telephone ' + phoneText() : '',
      P.isOrg && P.organisation ? 'On behalf of ' + P.organisation + (P.orgType ? ' (' + ORG_TYPES.filter(function (o) { return o[0] === P.orgType; })[0][1] + ')' : '') : '',
      short && P.channel ? 'Prefers to talk by ' + CHANNELS.filter(function (c) { return c[0] === P.channel; })[0][1].toLowerCase() : '',
      P.message ? 'Message: “' + (P.message.length > 140 ? P.message.slice(0, 140) + '…' : P.message) + '”' : ''].filter(Boolean);
  }
  function viewReview() {
    if (checkHow().length) return redirect(BASE);
    if (checkWhere().length) return redirect(BASE + '/where');
    if (checkContact(false).length) return redirect(BASE + '/contact');
    var h = '<form class="bc-panel" id="bc-form" novalidate><p class="bc-k">Review</p><h2 id="bc-step-h" tabindex="-1">Is everything right?</h2>' +
      '<p class="bc-sub">This is an <strong>expression of interest</strong>: it creates no financial obligation, and nothing is agreed until you and our team agree it in writing.</p>' +
      '<div class="bc-sum">' +
      '<section><div><h3>How you would like to help</h3>' + ul(howItems()) + '</div><a href="' + BASE + '">Edit<span class="bc-sr"> how you would like to help</span></a></section>' +
      (offerItems().length ? '<section><div><h3>Your proposed contribution</h3>' + ul(offerItems()) + '</div><a href="' + BASE + '">Edit<span class="bc-sr"> your proposed contribution</span></a></section>' : '') +
      '<section><div><h3>Where</h3>' + ul(whereItems()) + '</div><a href="' + BASE + '/where">Edit<span class="bc-sr"> where</span></a></section>' +
      '<section><div><h3>Your contact details</h3>' + ul(contactItems(false)) + '</div><a href="' + BASE + '/contact">Edit<span class="bc-sr"> contact details</span></a></section></div>' +
      '<div class="bc-note bc-note-gold" style="margin-top:16px" id="bc-total"><strong>Total due today: ' + esc(offerTypes().indexOf('financial') >= 0 ? money('0', S.offer.currency) + ' (' + S.offer.currency + ')' : '0') + '.</strong> This offer is non-binding. No payment is taken, no card or bank details are asked for, and nothing will be charged automatically, now or later.</div>' +
      '<div class="bc-actions"><a class="bc-btn" href="' + BASE + '/contact">Back</a><button class="bc-btn bc-btn-gold" type="submit" id="bc-send">Submit my support offer</button></div>' +
      (SENDERR ? '<p class="bc-senderr" id="bc-send-err" role="alert">' + esc(SENDERR) + '</p>' : '') + talkLine() + '</form>';
    return page('Review | Become a Sponsor', layout('review', h), function (m) {
      var f = $('#bc-form', m), key = SP.newKey();
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var b = $('#bc-send', f); if (b.disabled) return;
        b.disabled = true; b.textContent = 'Sending…'; SENDERR = '';
        var old = $('#bc-send-err', f); if (old) old.remove();
        send(payload('application', key), 'application').then(function () { go(BASE + '/thank-you'); }, function (err) {
          SENDERR = 'We could not record your expression of interest, so nothing has been saved. Please try again. ' + (err.status && err.status < 500 ? '(' + err.message + ')' : '');
          b.disabled = false; b.textContent = 'Submit my support offer';
          b.closest('.bc-actions').insertAdjacentHTML('afterend', '<p class="bc-senderr" id="bc-send-err" role="alert">' + esc(SENDERR) + '</p>');
          b.focus();
        });
      });
    });
  }

  /* Location preferences in the existing kinds (worldwide, greatest_need, continent, country, division, settlement, school, programme, need). */
  function preferences() {
    var prefs = [];
    function add(p) { if (!prefs.some(function (x) { return x.kind === p.kind && x.ref === p.ref && x.label === p.label; })) prefs.push(p); }
    S.where.forEach(function (k) {
      if (k === 'world') add({ kind: 'worldwide', label: 'Worldwide' });
      if (k === 'greatest') add({ kind: 'greatest_need', label: 'Greatest verified need' });
      if (k === 'continent' && S.continent) add({ kind: 'continent', ref: S.continent, label: 'Continent: ' + S.continent });
      if ((k === 'country' || k === 'place') && S.country) add({ kind: 'country', ref: S.country, label: 'Country: ' + cname(S.country) });
      if (k === 'place') {
        if (S.adm1) add({ kind: 'division', ref: S.adm1, label: regionLabel(S.country) + ': ' + regionName(S.country, S.adm1) });
        if (S.adm2) add({ kind: 'division', ref: S.adm2, label: districtLabel(S.adm1) + ': ' + districtName(S.adm1, S.adm2) });
        if (S.district) add({ kind: 'settlement', ref: S.country + ':' + S.district, label: 'District: ' + S.district });
        if (S.city) add({ kind: 'settlement', ref: S.country + ':' + S.city, label: 'City or town: ' + S.city });
      }
      if (k === 'schools') S.schools.forEach(function (id) { var s = school(id); if (s) add({ kind: 'school', ref: s.wscId, label: (s.eligible ? 'School: ' : 'School (assessment pending; interest only): ') + s.id + ' ' + s.name, interestOnly: !s.eligible }); });
      if (k === 'programme' && S.programme) add({ kind: 'programme', ref: S.programme, label: 'Programme: ' + progName(S.programme) + ' (Proposed)' });
      if (k === 'hometown' && S.hometown.country) {
        if (S.hometown.adm1) add({ kind: 'division', ref: S.hometown.adm1, label: 'Hometown region: ' + regionName(S.hometown.country, S.hometown.adm1) + ', ' + cname(S.hometown.country) });
        else add({ kind: 'country', ref: S.hometown.country, label: 'Hometown country: ' + cname(S.hometown.country) });
        if (S.hometown.town) add({ kind: 'settlement', ref: S.hometown.country + ':' + S.hometown.town, label: 'Hometown: ' + S.hometown.town });
      }
      if (k === 'former' && S.former.school) { var fs = school(S.former.school); if (fs) add({ kind: 'school', ref: fs.wscId, label: 'Former school' + (fs.eligible ? '' : ' (assessment pending; interest only)') + ': ' + fs.id + ' ' + fs.name, interestOnly: !fs.eligible }); }
    });
    if (S.need) add({ kind: 'need', ref: String(S.need.lineId), label: 'Specific verified need: ' + S.need.item + ' at ' + S.need.school + ' (quantity to be agreed)' });
    if (S.project) add({ kind: 'programme', ref: 'together', label: 'Together project: ' + ((project(S.project) || {}).title || S.project) + ' (' + S.project + ')' });
    return prefs;
  }
  function chosenText() { return ['How: ' + (howItems().join('; ') || 'not chosen'), 'Where: ' + (whereItems().join('; ') || 'not chosen')].join(' | '); }
  function cut(s, n) { return s.length > n ? s.slice(0, n - 30) + ' … (full list on the form summary)' : s; }
  /* Existing field names only (server/app.py create_application). Mapping decisions are documented in BACKEND-REQUIREMENTS.md. */
  function payload(kind, key) {
    var conn = []; if (on('hometown')) conn.push('My hometown'); if (on('former')) conn.push('My former school');
    var base = {
      kind: kind === 'enquiry' ? 'enquiry' : undefined, submissionKey: key,
      sponsorType: kind === 'enquiry' ? (P.isOrg && P.orgType ? P.orgType : undefined) : P.isOrg ? (P.orgType || 'other') : (conn.length && P.residence && S.hometown.country && P.residence !== S.hometown.country ? 'diaspora' : 'individual'),
      name: P.name, email: P.email, residenceCountry: P.residence || null,
      phoneCountry: P.phone ? (P.dial || null) : null, phoneNumber: P.phone || null,   // F-01: dialling-code country (ISO3) and number, stored separately
      organisation: P.isOrg ? P.organisation : null,
      message: P.message || null, privacyAcknowledged: P.privacy === true, privacyNoticeVersion: SP.PRIVACY_VERSION
    };
    var cats = []; S.cards.forEach(function (id) { var c = card(id), picked = S.cats.filter(function (k) { return c.cats.indexOf(k) >= 0; }); cats = cats.concat(picked.length ? picked : c.cats); });
    if (kind === 'enquiry') {
      base.channel = P.channel || null;
      if (P.include && countFilled()) { base.supportTypes = uniq(cats); base.connections = conn; base.connectionDetail = cut('Choices made before this enquiry. ' + chosenText(), 500); }
      return base;
    }
    var forms = []; S.cards.forEach(function (id) { forms = forms.concat(card(id).provide || []); });
    if (S.cards.indexOf('unsure') >= 0) forms.push('Undecided: would like to talk first');
    if (adoptOn()) forms.push(S.adopt.term);
    var prog = S.programme || (S.cards.indexOf('adopt') >= 0 ? 'adopt' : S.cards.indexOf('partnership') >= 0 ? 'partnership' : on('hometown') || on('former') ? 'hometown' : 'general');
    var detail = [];
    if (on('hometown') && S.hometown.country) detail.push('Hometown: ' + [S.hometown.town, S.hometown.adm1 ? regionName(S.hometown.country, S.hometown.adm1) : '', cname(S.hometown.country)].filter(Boolean).join(', '));
    if (on('former') && S.former.school) { var fs = school(S.former.school); detail.push('Former school: ' + (fs ? fs.id + ' ' + fs.name + ', ' + fs.city : S.former.school)); }
    var sg = S.suggest.on && S.suggest.name ? (S.suggest.for === 'former'
      ? { name: S.suggest.name, country: S.former.country, division1: S.former.adm1 || null, locality: S.suggest.locality || null, relationship: S.former.relationship || null }
      : { name: S.suggest.name, country: S.country, division1: S.adm1 || null, locality: S.suggest.locality || S.city || null, relationship: null }) : null;
    if (sg) {
      sg.note = 'Suggested through Become a Sponsor (' + (S.suggest.for === 'former' ? 'former school' : 'school selection') + '). For review by authorised Global School Data Center staff; not verified.';
      /* F-07: the website goes into its own field (never verified automatically); an address typed without http(s) gets https://. */
      sg.website = S.suggest.website ? (/^https?:\/\//i.test(S.suggest.website) ? S.suggest.website : 'https://' + S.suggest.website) : null;
    }
    return Object.assign(base, {
      programme: prog, supportTypes: uniq(cats), forms: uniq(forms).slice(0, 8), connections: conn,
      connectionDetail: detail.length ? detail.join(' | ').slice(0, 500) : null, schoolRelationship: on('former') && S.former.relationship ? S.former.relationship : null,
      preferences: preferences(), projectSlug: S.project || null, needs: [],
      /* F-02 and F-06 as structured fields */
      hometown: on('hometown') && S.hometown.country ? { country: S.hometown.country, division1: S.hometown.adm1 || null, locality: S.hometown.town || null } : null,
      talkFirst: S.cards.indexOf('unsure') >= 0,
      duration: adoptOn() ? S.adopt.term : null,
      conditions: adoptOn() ? (S.adopt.shared ? 'Willing to share the school with other sponsors.' : 'Prefers to be the only sponsor.') : null,
      schoolSuggestion: sg, contactBeforeRedirect: true, recognition: null, amount: null, currency: null, frequency: null,   // never top-level
      contribution: offerPayload()          // the non-binding offer: amount (exact text), ISO 4217 currency, frequency, equipment, services
    });
  }
  /* The real endpoint. A confirmation is shown ONLY when it answers with ok and a reference. */
  function send(body, kind) {
    return WSC.api('POST', '/api/applications', body).then(function (r) {
      if (!r || r.ok !== true || !r.reference) { var e = new Error('The server did not confirm the submission.'); throw e; }
      ACCEPTED = { kind: kind, reference: r.reference, duplicate: !!r.duplicate, message: r.message, warnings: r.warnings || [], suggestion: r.suggestion || null,
        help: howItems(), offer: kind === 'enquiry' ? [] : offerItems(), where: whereItems(), included: kind !== 'enquiry' || (P.include && countFilled() > 0), firstName: P.name.split(/\s+/)[0] };
      SP.rememberSubmission({ kind: kind, reference: r.reference, duplicate: !!r.duplicate, message: r.message, warnings: r.warnings || [], requestedNeeds: 0, suggestion: r.suggestion || null,
        programme: kind === 'enquiry' ? 'Enquiry' : 'Expression of interest' });
      M.reload().catch(function () { /* the submission is already accepted; a failed refresh does not change that */ });
      clearAll();
      return ACCEPTED;
    });
  }

  /* ---------------------------------------------------------------- confirmation */
  function viewThanks(kind) {
    var a = ACCEPTED && ACCEPTED.kind === kind ? ACCEPTED : null, enq = kind === 'enquiry';
    if (!a) {
      var last = SP.readSubmission();
      var h0 = last && last.kind === kind && last.reference
        ? '<h2 id="bc-step-h" tabindex="-1">Your ' + (enq ? 'enquiry' : 'expression of interest') + ' was received</h2><p class="bc-sub">Reference <strong>' + esc(last.reference) + '</strong>, status pending review. The details you entered are not kept in the browser, so they are not shown again here.</p>'
        : '<h2 id="bc-step-h" tabindex="-1">Nothing has been sent from this tab</h2><p class="bc-sub">A confirmation is shown only after your ' + (enq ? 'enquiry' : 'expression of interest') + ' has actually been received.</p>';
      return page('Become a Sponsor', '<div class="bc-stage"><div class="bc-wrap"><div class="bc-panel">' + h0 + '<div class="bc-actions"><a class="bc-btn bc-btn-navy" href="' + (enq ? BASE + '/talk' : BASE) + '">Go to the form</a><a class="bc-btn" href="/sponsors">Return to Sponsors</a></div></div></div></div>');
    }
    var ph = (WSC.SP_PHOTOS || {}).c;
    var h = '<section class="bc-ok"><div class="bc-wrap bc-ok-grid"><div><p class="bc-eyebrow">' + (enq ? 'Enquiry received' : 'Expression of interest received') + '</p>' +
      '<h1 id="bc-step-h" tabindex="-1">Thank you' + (a.firstName ? ', ' + esc(a.firstName) : '') + '. <em>' + (enq ? 'We look forward to talking with you.' : 'Your wish to help has been received.') + '</em></h1>' +
      '<p class="bc-lede">' + (enq ? 'Your enquiry is with our sponsorship team.' : 'Every computer, every connection and every trained teacher starts with someone who decides to help. Thank you for being that person.') + '</p>' +
      '<span class="bc-ref">Reference ' + esc(a.reference) + '</span></div>' +
      (ph ? '<figure class="bc-photo"><img src="' + ph.src + '" width="' + ph.w + '" height="' + ph.h + '" alt="' + esc(ph.alt) + '"></figure>' : '') + '</div></section>' +
      '<div class="bc-stage"><div class="bc-wrap" style="max-width:900px">' +
      (a.duplicate ? '<p class="bc-note" role="status">' + esc(a.message) + '</p>' : '') +
      (a.included ? '<div class="bc-panel"><h2 style="font-size:1.4rem">What you told us</h2><div class="bc-sum"><section><div><h3>How you would like to help</h3>' + ul(a.help) + '</div></section>' + (a.offer && a.offer.length ? '<section><div><h3>Your proposed contribution</h3>' + ul(a.offer) + '</div></section>' : '') + '<section><div><h3>Where</h3>' + ul(a.where) + '</div></section></div></div>' : '') +
      (a.suggestion ? '<p class="bc-note" style="margin-top:24px"><strong>School suggestion ' + esc(a.suggestion) + '.</strong> The school you suggested will be reviewed by authorised Global School Data Center staff before it can be listed. Until then it is not published, not verified and has no confirmed needs.</p>' : '') +
      '<div class="bc-note bc-note-gold" style="margin-top:24px"><strong>No financial obligation.</strong> ' + (enq ? 'An enquiry' : 'An expression of interest') + ' is not a sponsorship, a commitment or a payment. Nothing has been charged, nothing is published, and nothing is agreed until you and our team agree it in writing. Interest in a school is not a verified need, an approved sponsorship or a confirmed delivery.</div>' +
      '<h2 style="font-size:1.4rem;margin-top:32px">What happens next</h2><ol class="bc-steps3">' +
      '<li><b>Review</b>Our sponsorship team reads ' + (enq ? 'your enquiry' : 'what you have told us') + '.</li>' +
      '<li><b>A conversation</b>We contact you to talk about the possibilities and answer your questions. We cannot yet promise when this will be.</li>' +
      '<li><b>Only if you agree</b>Any support is agreed with you in writing. Schools and needs are verified first; approval is never automatic.</li></ol>' +
      (DEMO ? '<p class="bc-note bc-note-demo" style="margin-top:24px">Demonstration: recorded in the isolated local test database only. No e-mail was sent.</p>' : '') +
      '<div class="bc-actions"><a class="bc-btn" href="/sponsors">Return to Sponsors</a><a class="bc-btn bc-btn-navy" href="' + BASE + '" id="bc-again">Start a new expression of interest</a></div>' + credit() + '</div></div>';
    return page(enq ? 'Enquiry received' : 'Thank you | Become a Sponsor', h, function (m) { $('#bc-again', m).addEventListener('click', function () { ACCEPTED = null; }); });
  }

  /* ---------------------------------------------------------------- short enquiry */
  function viewTalk() {
    var items = howItems().concat(whereItems());
    var h = '<section class="bc-band" aria-labelledby="bc-h1"><div class="bc-wrap bc-band-grid" style="padding-top:24px;padding-bottom:20px"><div><p class="bc-eyebrow">Become a Sponsor</p><h1 id="bc-h1" style="font-size:clamp(1.6rem,3vw,2.2rem)">Talk to us first. <em>No decision needed.</em></h1></div></div></section>' +
      '<div class="bc-stage"><div class="bc-wrap" style="max-width:860px"><form class="bc-panel" id="bc-form" novalidate><p class="bc-k">Short enquiry</p><h2 id="bc-step-h" tabindex="-1">I would prefer to speak with your team</h2>' +
      '<p class="bc-sub">No decision, amount or category is needed. Leave your details and we will get in touch to talk it through.</p><p class="bc-req">Everything is required unless marked “optional”.</p>' +
      (items.length ? '<div class="bc-carried"><p><strong>What you have chosen so far</strong></p>' + ul(items) + '<label class="bc-check" style="margin-top:8px"><input type="checkbox" id="c-include"' + (P.include ? ' checked' : '') + '><span>Include these choices with my enquiry</span></label></div>' : '') +
      contactFields(true) +
      fieldWrap('c-channel', 'How would you like to talk?', '<select id="c-channel"><option value="">No preference</option>' + CHANNELS.map(function (c) { return '<option value="' + c[0] + '"' + (P.channel === c[0] ? ' selected' : '') + '>' + c[1] + '</option>'; }).join('') + '</select>', { optional: true }) +
      '<div class="bc-f"><label for="c-msg">Message <span class="bc-opt-l">(optional)</span></label><textarea id="c-msg" maxlength="2000">' + esc(P.message) + '</textarea></div>' +
      '<div class="bc-checks">' + privacyCheck() + '</div>' +
      (DEMO ? '<p class="bc-note bc-note-demo">Demonstration: please enter fictional details only. Nothing is sent by e-mail.</p>' : '') +
      '<div class="bc-actions"><a class="bc-btn" href="' + lastStep + '">Continue with the full expression of interest</a><button class="bc-btn bc-btn-gold" type="submit" id="bc-send">Send my enquiry</button></div>' +
      (SENDERR ? '<p class="bc-senderr" id="bc-send-err" role="alert">' + esc(SENDERR) + '</p>' : '') + '</form></div></div>';
    return page('Speak with our sponsorship team', h, function (m) {
      var f = $('#bc-form', m), key = SP.newKey(); bindContact(f);
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        if (fail(checkContact(true))) return;
        var b = $('#bc-send', f); if (b.disabled) return; b.disabled = true; b.textContent = 'Sending…'; SENDERR = '';
        var old = $('#bc-send-err', f); if (old) old.remove();
        send(payload('enquiry', key), 'enquiry').then(function () { go(BASE + '/talk/thank-you'); }, function (err) {
          SENDERR = 'We could not record your enquiry, so nothing has been saved. Please try again. ' + (err.status && err.status < 500 ? '(' + err.message + ')' : '');
          b.disabled = false; b.textContent = 'Send my enquiry';
          b.closest('.bc-actions').insertAdjacentHTML('afterend', '<p class="bc-senderr" id="bc-send-err" role="alert">' + esc(SENDERR) + '</p>');
          b.focus();
        });
      });
    });
  }

  /* ---------------------------------------------------------------- navigation, focus and error display */
  var MODE = { rerender: false, focus: null, errors: null };
  function headH() { var hd = document.querySelector('.wsc-header');   /* live site: the shared SiteHeader (sticky) */ return hd ? Math.round(hd.getBoundingClientRect().height) : 0; }
  function settle(m) {
    document.documentElement.style.setProperty('--bc-head', headH() + 'px');
    $$('[data-goto]', m).forEach(function (b) { b.addEventListener('click', function () { go(b.getAttribute('data-goto')); }); });
    var mode = MODE; MODE = { rerender: false, focus: null, errors: null };
    setTimeout(function () {                        // after the shell's own scroll/focus handling
      if (mode.errors) return showErrors(m, mode.errors);
      if (mode.rerender) { var el = mode.focus && $(mode.focus, m); if (el) el.focus({ preventScroll: true }); return; }
      var hgt = $('#bc-step-h', m), prog = $('.bc-prog', m);
      if (prog && location.pathname !== BASE) window.scrollTo(0, Math.max(0, prog.getBoundingClientRect().top + window.scrollY - headH()));
      else window.scrollTo(0, 0);
      if (hgt) hgt.focus({ preventScroll: true });
    }, 0);
  }
  function rerender(focusSel) {
    if (!document.querySelector('#main > .bc')) return;     // only while one of these pages is shown
    var a = document.activeElement;
    MODE.rerender = true; MODE.focus = focusSel || (a && a.id && a.closest('.bc') ? '#' + a.id : null);
    WSC.rerender();
  }
  function refreshMine() {
    var main = document.getElementById('main');
    $$('aside.bc-mine, .bc-mine-m .bc-mine', main).forEach(function (el) { el.innerHTML = mineHtml(); });
    var s = $('.bc-mine-m summary', main); if (s) s.textContent = 'Your choices (' + countFilled() + ')';
  }
  function go(url) {
    if (S.carried && S.carried.length && /\/(where|contact|review)$/.test(url)) { S.carried = []; persist(); }   // shown once; the choices stay in "Your choices"
    ERR = {}; ERR_ORDER = []; SENDERR = '';
    WSC.go(url);
  }
  function redirect(to) { return { title: '', html: '', init: function () { setTimeout(function () { WSC.replaceUrl(to); MODE.rerender = false; WSC.rerender(); }, 0); } }; }
  /* Validation: errors are drawn beside their fields, the first invalid field is scrolled into view below the fixed header
     and receives keyboard focus, and the problems are announced to screen readers. Nothing already entered is lost. */
  function fail(problems) {
    if (!problems.length) return false;
    ERR = {}; ERR_ORDER = [];
    problems.forEach(function (p) { if (!ERR[p[0]]) { ERR[p[0]] = p[1]; ERR_ORDER.push(p); } });
    MODE.rerender = true; MODE.errors = ERR_ORDER.slice();
    WSC.rerender();
    return true;
  }
  function showErrors(m, list) {
    var first = list[0], target = null;
    first[2].split(',').some(function (sel) { var el = $(sel.trim(), m); if (el && !el.disabled) { target = el; return true; } return false; });
    var box = (target && target.closest('.bc-f, .bc-group, .bc-detail')) || $('#' + first[0], m) || target;
    if (box) window.scrollTo(0, Math.max(0, box.getBoundingClientRect().top + window.scrollY - headH() - 16));
    if (target) target.focus({ preventScroll: true });
    announce(list.length === 1 ? 'There is a problem: ' + list[0][1] : 'There are ' + list.length + ' problems. First: ' + list[0][1]);
  }
  function clearErr(id) {
    if (!id || !ERR[id]) return;
    delete ERR[id];
    var main = document.getElementById('main'), e = $('#' + id + '-err', main), w = $('#' + id + '-f', main) || $('#' + id, main);
    if (e) e.remove();
    if (w) w.classList.remove('bc-bad');
    var el = $('#' + id, main); if (el && el.removeAttribute) { el.removeAttribute('aria-invalid'); var d = (el.getAttribute('aria-describedby') || '').split(' ').filter(function (x) { return x && x !== id + '-err'; }).join(' '); if (d) el.setAttribute('aria-describedby', d); else el.removeAttribute('aria-describedby'); }
  }
  var live = null;
  function announce(text) {
    if (!live) { live = document.createElement('div'); live.className = 'bc-sr'; live.setAttribute('aria-live', 'assertive'); live.setAttribute('role', 'status'); live.id = 'bc-live'; live.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)'; document.body.appendChild(live); }
    live.textContent = ''; setTimeout(function () { live.textContent = text; }, 60);
  }

  /* ---------------------------------------------------------------- routes (they take precedence over the original form) */
  function wrap(fn, stepPath) {
    return function (ctx) {
      if (ctx.query && ctx.query.toString() && /^\/sponsors\/(become|apply)$/.test(ctx.path)) {
        if (importEntry(ctx.query) || ctx.query.get('via')) persist();
        WSC.replaceUrl(BASE);                               // nothing stays in the address bar
      }
      if (stepPath) lastStep = stepPath;
      var v = fn();
      var init = v.init;
      v.init = function (m) { if (init) init(m); settle(m); };
      return v;
    };
  }
  function gated(fn, need) { return function () { return need() || fn(); }; }
  var R = [
    ['/sponsors/become', wrap(viewHow, BASE)],
    ['/sponsors/apply', wrap(viewHow, BASE)],
    ['/sponsors/become/where', wrap(gated(viewWhere, function () { return checkHow().length ? redirect(BASE) : null; }), BASE + '/where')],
    ['/sponsors/become/contact', wrap(gated(viewContact, function () { return checkHow().length ? redirect(BASE) : checkWhere().length ? redirect(BASE + '/where') : null; }), BASE + '/contact')],
    ['/sponsors/become/review', wrap(viewReview, BASE + '/review')],
    ['/sponsors/become/thank-you', wrap(function () { return viewThanks('application'); })],
    ['/sponsors/become/talk', wrap(viewTalk)],
    ['/sponsors/talk-to-us', wrap(viewTalk)],
    ['/sponsors/become/talk/thank-you', wrap(function () { return viewThanks('enquiry'); })]];
  R.slice().reverse().forEach(function (r) { WSC.ROUTES.unshift({ path: r[0], fn: r[1] }); });
})();
