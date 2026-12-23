// @ts-nocheck
/* Sponsors module, ported from the approved local module (5218), frozen baseline file js/core.js
   (SHA-256 0c28fc5b35acdf1c6e863aff6c47ae6a0388abffdfbdf2646d0bd54dc5bec16f). Static-file paths moved to /sponsors-assets, /sponsors-geo and /sponsors-vendor.
   Further changes are hand edits listed in records/FRONTEND-PORT-CHANGES.md. */
/* World STEM Cup — Global Education Opportunity prototype v1.0 (local).
   Shared configuration and helpers. This prototype makes NO requests to any World STEM Cup server: no API, no database,
   no email, no payment. Demonstration state lives only in this browser (localStorage) and can be reset at any time. */
'use strict';

var WSC = window.WSC = {};
/* Sponsors Completion: which listener served this page. 'public' = the visitor site (no sign-in, no portal); 'internal' = staff. */
/* Live site (Sponsors integration, 22 Dec 2026): always the public visitor site. */
WSC.SURFACE = 'public';

/* Approved Navigation v1.1 (unchanged). Pages outside this prototype show a neutral notice. */
WSC.NAV = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Parents & Schools', href: '/parents-schools' },
  { label: 'Education Fund', href: '/education-fund' },
  { label: 'Sponsors', href: '/sponsors' },
  { label: 'Students', id: 'students', items: [
    { label: 'For Students', href: '/students/for-students' },
    { label: 'Study & Practice', href: '/students/study-practice' },
    { label: 'Recognition & Rewards', href: '/rewards' }
  ]},
  { label: 'Governance', id: 'governance', items: [
    { label: 'Overview', href: '/governance' },
    { label: 'Academic Independence', href: '/governance/academic-independence' },
    { label: 'Conflict of Interest', href: '/governance/conflict-of-interest' },
    { label: 'Data Protection & Child Safety', href: '/governance/data-protection-child-safety' },
    { label: 'Organizational Structure', href: '/governance/organizational-structure' }
  ]},
  { label: 'Competition', id: 'competition', right: true, items: [
    { label: 'World Overview', href: '/world' },
    { label: 'All States', href: '/states' },
    { label: 'Maryland Pilot', href: '/state/MD' },
    { label: 'DoDEA Schools', href: '/dodea' },
    { label: 'Playoff Bracket', href: '/bracket/current' },
    { label: 'Leaderboard', href: '/leaderboard' },
    { label: 'Find Schools', href: '/find-schools' },
    { label: 'Integrity & Fair Play', href: '/how-it-works#integrity' }
  ]}
];

/* Sub-navigation of the Equal Opportunity Initiative (inside Sponsors).
   Final corrections (21 Dec 2026): compact structure requested by the Product Owner. Programmes is a disclosure menu; every
   earlier address still works. The demonstration staff entries exist only on the INTERNAL listener, in a "Staff (demo)" menu. */
WSC.SUBNAV = [
  { label: 'Overview', href: '/sponsors' },
  { label: 'Opportunities', href: '/sponsors/opportunities' },
  { label: 'Global Needs Map', href: '/sponsors/map', also: ['/sponsors/school/'] },
  { label: 'Programmes', id: 'programmes', children: [
    { label: 'My Hometown, My School', href: '/sponsors/hometown' },
    { label: 'Adopt a School', href: '/sponsors/adopt' },
    { label: 'Together for One School', href: '/sponsors/together/ke-05-computer-room', also: ['/sponsors/together/'] }] },
  { label: 'Countries', href: '/sponsors/countries', also: ['/sponsors/country/'] },
  { label: 'Transparency', href: '/sponsors/transparency' },
  { label: 'Staff (demo)', id: 'staff', demo: true, children: [
    { label: 'Sponsor Dashboard', href: '/sponsors/dashboard' },
    { label: 'School Portal', href: '/sponsors/school-portal' },
    { label: 'Administration', href: '/sponsors/admin' }] },
  { label: 'BECOME A SPONSOR', href: '/sponsors/become', gold: true, also: ['/sponsors/talk-to-us'] }
].filter(function (s) { return !(s.demo && WSC.SURFACE === 'public'); });

WSC.esc = function (s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
};
WSC.fmtInt = function (n) { return (Math.round(n) || 0).toLocaleString('en-US'); };
WSC.fmtUSD = function (n) { return 'USD ' + WSC.fmtInt(n); };
WSC.pct = function (a, b) { return b > 0 ? Math.round(100 * a / b) : 0; };
WSC.fmtDate = function (iso) {
  if (!iso) return '—';
  var d = new Date(iso + 'T12:00:00Z');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
};
WSC.toast = function (msg) {
  var t = document.getElementById('toast'); if (!t) return;   /* live site: the Sponsors area may have been left */
  t.textContent = msg; t.classList.add('show');
  clearTimeout(WSC._tt); WSC._tt = setTimeout(function () { t.classList.remove('show'); }, 4800);
};
WSC.qs = function (sel, el) { return (el || document).querySelector(sel); };
WSC.qsa = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };

/* Labels that mark the nature of content (directive §22: demonstration data / proposed / future). */
WSC.tag = {
  demo: '',   // live site (PO, 23 Dec 2026): no demonstration data is published, so the "Demonstration data" label is not shown
  proposed: '<span class="eo-tag eo-tag-proposed" title="Proposed: requires Product Owner and governance approval">Proposed</span>',
  future: '<span class="eo-tag eo-tag-future" title="Not built yet: shown to illustrate a future feature">Future feature</span>',
  sim: ''   // live site (PO, 23 Dec 2026): forms are sent to the World STEM Cup backend, so the "Local demo only" label is not shown
};

/* Outstanding Educational Support Needs (v1.1 indicator 2). It is SEPARATE from Competition Readiness (indicator 1, below).
   Needs classification (directive §6). Colour is never the only signal: every status has a shape and a label. */
WSC.STATUS = {
  critical: { label: 'Critical Need', short: 'Critical', color: '#B42318', desc: 'A critical resource or infrastructure gap prevents adequate participation.' },
  high:     { label: 'High Priority', short: 'High priority', color: '#C2410C', desc: 'Significant resource gaps require assistance.' },
  partial:  { label: 'Partially Supported', short: 'Partially supported', color: '#B7791F', desc: 'Some needs have been met, with remaining requirements.' },
  met:      { label: 'Needs Met', short: 'Needs met', color: '#1E7145', desc: 'Every verified educational need has been met (committed or delivered).' },
  pending:  { label: 'Pending Assessment', short: 'Pending assessment', color: '#5B6473', desc: 'Reliable assessment information is unavailable or requires renewal.' }
};
WSC.STATUS_ORDER = ['critical', 'high', 'partial', 'met', 'pending'];
/* Competition Readiness (v1.1 indicator 1). Thresholds are PROPOSALS requiring approval. */
WSC.READINESS = {
  ready:     { label: 'Competition Ready', short: 'Ready', desc: 'Proposed: verified competition-suitable computers, reliable electricity and reliable internet meet the requirement.' },
  not_ready: { label: 'Not Yet Competition Ready', short: 'Not yet ready', desc: 'Proposed: at least one core condition (computers, electricity, internet) is not yet met.' },
  pending:   { label: 'Readiness Pending', short: 'Pending', desc: 'No valid assessment (missing, incomplete, under review or expired), so readiness cannot be stated.' }
};
WSC.READINESS_ORDER = ['ready', 'not_ready', 'pending'];
WSC.readinessBadge = function (r) {
  var x = WSC.READINESS[r] || WSC.READINESS.pending;
  return '<span class="eo-ready eo-ready-' + r + '"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false">' +
    (r === 'ready' ? '<rect x="1" y="1" width="12" height="12" rx="2" fill="#0B3D63"/><path d="m3.8 7.2 2.1 2.1 4.3-4.4" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>'
      : r === 'not_ready' ? '<rect x="1.6" y="1.6" width="10.8" height="10.8" rx="2" fill="#fff" stroke="#0B3D63" stroke-width="1.6"/><path d="M4.3 7h5.4" stroke="#0B3D63" stroke-width="1.7" stroke-linecap="round"/>'
      : '<rect x="1.6" y="1.6" width="10.8" height="10.8" rx="2" fill="#fff" stroke="#5B6473" stroke-width="1.5" stroke-dasharray="2.4 1.8"/>') +
    '</svg><span>' + x.label + '</span></span>';
};
/* Shape glyphs as inline SVG (used on the map, in lists and in the legend). */
WSC.statusIcon = function (st, size) {
  size = size || 18;
  var c = WSC.STATUS[st].color, s = size;
  var body = {
    critical: '<path d="M9 1.6 17 16H1Z" fill="' + c + '" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/><path d="M9 6.2v4.6" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/><circle cx="9" cy="13.2" r="1.05" fill="#fff"/>',
    high: '<path d="M9 1.2 16.8 9 9 16.8 1.2 9Z" fill="' + c + '" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/><path d="M9 5.4v4.4" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><circle cx="9" cy="12.4" r="1" fill="#fff"/>',
    partial: '<circle cx="9" cy="9" r="7.4" fill="#fff" stroke="' + c + '" stroke-width="2.2"/><path d="M9 1.6a7.4 7.4 0 0 1 0 14.8Z" fill="' + c + '"/>',
    met: '<circle cx="9" cy="9" r="7.6" fill="' + c + '" stroke="#fff" stroke-width="1.4"/><path d="m5.3 9.2 2.5 2.5 4.9-5" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
    pending: '<circle cx="9" cy="9" r="6.9" fill="#fff" stroke="' + c + '" stroke-width="2" stroke-dasharray="3 2.2"/><circle cx="9" cy="9" r="1.6" fill="' + c + '"/>'
  }[st];
  return '<svg class="eo-sico" width="' + s + '" height="' + s + '" viewBox="0 0 18 18" aria-hidden="true" focusable="false">' + body + '</svg>';
};
WSC.statusBadge = function (st) {
  return '<span class="eo-status eo-status-' + st + '">' + WSC.statusIcon(st, 16) + '<span>' + WSC.STATUS[st].label + '</span></span>';
};

/* Resource filters (directive §6) and support categories (directive §10). */
WSC.RESOURCE_FILTERS = [
  ['computers', 'Computers'], ['internet', 'Internet'], ['electricity', 'Electricity'], ['labs', 'STEM laboratories'],
  ['robotics', 'Robotics equipment'], ['training', 'Teacher training'], ['materials', 'Educational resources'],
  ['accessibility', 'Accessibility'], ['transport', 'Transportation'], ['scholarships', 'Scholarships']
];
WSC.SUPPORT_TYPES = [
  ['computers', 'Computers and Technology'], ['internet', 'Internet Connectivity'], ['electricity', 'Electricity and Renewable Energy'],
  ['labs', 'STEM Laboratories'], ['robotics', 'Robotics and Engineering Kits'], ['materials', 'Books and Educational Materials'],
  ['software', 'Software and Educational Licenses'], ['training', 'Teacher Training'], ['scholarships', 'Scholarships'],
  ['transport', 'Travel and Accommodation'], ['accessibility', 'Accessibility and Assistive Technology'],
  ['infrastructure', 'School Infrastructure'], ['participation', 'Competition Participation Support'],
  ['fund', 'General Education Fund'], ['services', 'Professional and Technical Services']
];
WSC.supportName = function (k) { var x = WSC.SUPPORT_TYPES.filter(function (t) { return t[0] === k; })[0]; return x ? x[1] : k; };

/* Pledge lifecycle (directive §17). Each pledge is in exactly one state, so nothing is counted twice. */
WSC.PLEDGE_STATES = [
  ['pledged', 'Pledged', 'open'], ['under_review', 'Under review', 'open'], ['approved', 'Approved', 'open'],
  ['allocated', 'Allocated', 'committed'], ['purchased', 'Purchased', 'committed'], ['shipped', 'Shipped', 'committed'],
  ['delivered', 'Delivered', 'delivered'], ['verified', 'Verified', 'delivered'], ['completed', 'Completed', 'delivered']
];
WSC.pledgeLabel = function (s) {
  if (s === 'declined') return 'Declined'; if (s === 'withdrawn') return 'Withdrawn'; if (s === 'awaiting_sponsor') return 'Awaiting sponsor decision';
  var x = WSC.PLEDGE_STATES.filter(function (p) { return p[0] === s; })[0]; return x ? x[1] : s;
};
WSC.pledgeBucket = function (s) { var x = WSC.PLEDGE_STATES.filter(function (p) { return p[0] === s; })[0]; return x ? x[2] : 'closed'; };
WSC.pledgeIndex = function (s) { for (var i = 0; i < WSC.PLEDGE_STATES.length; i++) if (WSC.PLEDGE_STATES[i][0] === s) return i; return -1; };

/* Simple accessible tabs: [data-tabs] container with [role=tab] buttons and [role=tabpanel] panels. */
WSC.wireTabs = function (root, onChange) {
  var tabs = WSC.qsa('[role=tab]', root);
  function select(t, focus) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute('aria-selected', on ? 'true' : 'false');
      x.tabIndex = on ? 0 : -1;
      var p = document.getElementById(x.getAttribute('aria-controls'));
      if (p) p.hidden = !on;
    });
    if (focus) t.focus();
    if (onChange) onChange(t.getAttribute('data-tab'));
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
      if (j === null) return;
      e.preventDefault(); select(tabs[(j + tabs.length) % tabs.length], true);
    });
  });
  return select;
};

/* Local, file-free download of a generated sample report (CSV or HTML). Nothing is uploaded. */
WSC.download = function (name, mime, text) {
  var blob = new Blob([text], { type: mime }), a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
};

/* §4 The gold BECOME A SPONSOR button. It appears in every sponsor context and carries the selected
   country, region, district, city, school, need or project into the application, where each can be changed. */
WSC.becomeHref = function (p) {
  p = p || {};
  var q = [];
  ['school', 'country', 'region', 'district', 'city', 'continent', 'need', 'project', 'programme', 'support', 'connection', 'hometown', 'via'].forEach(function (k) { if (p[k]) q.push(k + '=' + encodeURIComponent(p[k])); });
  return '/sponsors/become' + (q.length ? '?' + q.join('&') : '');
};
WSC.becomeButton = function (p, size, label) {
  return '<a class="btn btn-gold' + (size === 'small' ? ' btn-small' : '') + '" href="' + WSC.becomeHref(p).replace(/&/g, '&amp;') + '">' + (label || 'BECOME A SPONSOR') + '</a>';
};
/* Plain-language reason why a school shows "pending" (server reasons, never guessed). */
WSC.pendingReason = function (s) {
  var v = s.verification || {};
  if (v.status === 'expired') return 'The last assessment (' + WSC.fmtDate(v.date) + ') is past its validity period and must be renewed.';
  if (v.state && v.state !== 'published') return 'The assessment is in the review workflow (current stage: ' + (v.stateLabel || v.state).toLowerCase() + ').';
  return (s.reasons && s.reasons[0]) || 'No valid verified assessment is available.';
};
/* §5 Ten sponsor types (organisations are stored separately from their contact people). */
WSC.SPONSOR_TYPES = [
  ['individual', 'Individual'], ['business_leader', 'Business leader or entrepreneur'], ['company', 'Company'], ['foundation', 'Foundation or charity'],
  ['university', 'University or research institution'], ['alumni', 'Alumni organisation'], ['diaspora', 'Diaspora individual or community'],
  ['government', 'Government institution'], ['international_org', 'International organisation'], ['other', 'Other organisation']
];
WSC.ORG_TYPES = ['company', 'foundation', 'university', 'alumni', 'government', 'international_org', 'other'];
WSC.sponsorTypeName = function (k) { var x = WSC.SPONSOR_TYPES.filter(function (t) { return t[0] === k; })[0]; return x ? x[1] : k; };
WSC.CURRENCIES = ['USD', 'EUR', 'GBP', 'CHF', 'CAD', 'AUD', 'JPY', 'KES', 'TRY', 'NGN', 'ZAR', 'INR', 'BRL', 'GHS', 'TZS', 'UGX'];

/* Final corrections (21 Dec 2026): one accessible pager for long result lists (schools, countries).
   Buttons carry data-page; the caller re-renders. Page numbers are hidden on narrow screens, where Previous / Next remain. */
WSC.pager = function (total, page, size, what) {
  var pages = Math.max(1, Math.ceil(total / size));
  if (pages <= 1) return '';
  var nums = [], i;
  for (i = 1; i <= pages; i++) if (i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i);
  var html = '', prev = 0;
  nums.forEach(function (n) {
    if (n - prev > 1) html += '<li class="eo-pg-num" aria-hidden="true"><span class="eo-pg-gap">…</span></li>';
    html += '<li class="eo-pg-num">' + (n === page ? '<span class="eo-pg-cur" aria-current="page">' + n + '<span class="sr-only"> (current page)</span></span>'
      : '<button type="button" data-page="' + n + '"><span class="sr-only">Page </span>' + n + '</button>') + '</li>';
    prev = n;
  });
  return '<nav class="eo-pager" aria-label="' + WSC.esc(what) + ' pages"><ul>' +
    '<li><button type="button" class="eo-pg-step" data-page="' + (page - 1) + '"' + (page <= 1 ? ' disabled' : '') + '>Previous<span class="sr-only"> page</span></button></li>' + html +
    '<li class="eo-pg-of">Page ' + page + ' of ' + pages + '</li>' +
    '<li><button type="button" class="eo-pg-step" data-page="' + (page + 1) + '"' + (page >= pages ? ' disabled' : '') + '>Next<span class="sr-only"> page</span></button></li></ul></nav>';
};
WSC.range = function (total, page, size) {
  if (!total) return '0';
  var a = (page - 1) * size + 1, b = Math.min(total, page * size);
  return a === b ? String(a) : a + '–' + b;
};
