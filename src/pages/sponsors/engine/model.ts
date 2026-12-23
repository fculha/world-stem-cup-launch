// @ts-nocheck
/* Sponsors module, ported from the approved local module (5218), frozen baseline file js/model.js
   (SHA-256 47ec111159ac3ba86556b6923527fca905b9091872d1f55e2b8f3b5011c0ec1f). Static-file paths moved to /sponsors-assets, /sponsors-geo and /sponsors-vendor.
   Further changes are hand edits listed in records/FRONTEND-PORT-CHANGES.md. */
/* v1.1 data model. The single source of truth is the LOCAL PostgreSQL database, read through the local API.
   The server applies every rule (eligibility, assessment expiry, overfunding, permissions, scope) and computes both indicators:
     - Competition Readiness            (ready / not ready / pending)
     - Outstanding Educational Needs    (critical / high / partial / met / pending)
   This file keeps the v1.0 read helpers so the map, profiles and summaries use exactly the server's records.
   Quantities are DERIVED from commitment records, each in exactly one lifecycle state:
     open      = pledged, under review, approved      (shown as "offers under review"; never counted)
     committed = allocated, purchased, shipped        (counted once, as committed)
     delivered = delivered, verified, completed       (counted once, as delivered) */
(function () {
  'use strict';
  var M = WSC.M = { base: null, countries: [], geoIndex: null, state: null, listeners: [], me: null };

  /* Live site: WSC.api and WSC.apiGet are defined in data.ts (static public data; submissions to the FastAPI backend). */

  function adopt(st) {
    M.base = st; M.me = st.me;
    M.state = { pledges: st.pledges, submissions: st.submissions, adoptions: st.adoptions, offers: st.equipmentOffers, disputes: st.disputes,
      audit: st.audit || [], projects: st.projects || [] };
    M.bySchool = {};
    st.schools.forEach(function (s) { M.bySchool[s.id] = s; if (s.wscId) M.bySchool[s.wscId] = s; });
  }
  function notify() { M.listeners.forEach(function (f) { try { f(); } catch (e) {} }); }
  M.reload = function () { return WSC.apiGet('/api/state').then(function (st) { adopt(st); notify(); return M; }); };
  M.save = notify;
  M.onChange = function (f) { M.listeners.push(f); return function () { M.listeners = M.listeners.filter(function (g) { return g !== f; }); }; };
  M.today = function () { return M.base.demoDate; };
  M.validityMonths = function () { return M.base.assessmentExpiryMonths; };

  /* Live site: loaded when the Sponsors area first opens (M.load), and again after a failed attempt. */
  function json(r) { if (!r.ok) throw new Error('The data could not be loaded (' + r.status + ').'); return r.json(); }
  M.load = function () {
    if (!M.ready) {
      M.ready = Promise.all([
        WSC.apiGet('/api/state'),
        fetch('/sponsors-geo/countries-195.json').then(json),
        fetch('/sponsors-geo/index.json').then(json)
      ]).then(function (res) {
        adopt(res[0]); M.countries = res[1].countries; M.geoIndex = res[2];
        M.byIso = {}; M.countries.forEach(function (c) { M.byIso[c.iso3] = c; });
        M.byNum = {}; M.countries.forEach(function (c) { M.byNum[c.num] = c; });
        M.demoCountries = Object.keys(M.geoIndex).filter(function (k) { return k[0] !== '_'; });
        return M;
      });
      M.ready.catch(function () { M.ready = null; });
    }
    return M.ready;
  };

  /* ---------------- schools: the public state carries PUBLISHED records only ---------------- */
  M.school = function (id) { return M.bySchool[id] || null; };
  M.allSchools = function () { return M.base.schools; };
  M.publicSchools = function () { return M.base.schools.filter(function (s) { return s.published; }); };

  M.monthsSince = function (iso) {
    if (!iso) return Infinity;
    var a = new Date(iso + 'T00:00:00Z'), b = new Date(M.today() + 'T00:00:00Z');
    return (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + (b.getUTCMonth() - a.getUTCMonth());
  };
  M.verification = function (s) { return (s.verification || {}).status || 'pending'; };

  M.pledgesFor = function (schoolId, r) {
    return M.state.pledges.filter(function (p) { return p.school === schoolId && (!r || p.r === r); });
  };
  M.needStats = function (s, n) {
    var open = 0, committed = 0, delivered = 0, verifiedQ = 0;
    M.state.pledges.forEach(function (p) {
      if (p.lineId !== n.lineId) return;
      var b = WSC.pledgeBucket(p.state);
      if (b === 'open') open += p.qty; else if (b === 'committed') committed += p.qty;
      else if (b === 'delivered') { delivered += p.qty; if (p.state !== 'delivered') verifiedQ += p.qty; }
    });
    var gap = Math.max(0, n.req - n.avail);
    delivered = Math.min(delivered, gap); committed = Math.min(committed, gap - delivered);
    var remaining = Math.max(0, gap - committed - delivered);
    return { gap: gap, open: open, committed: committed, delivered: delivered, verified: verifiedQ, remaining: remaining,
      gapValue: gap * n.cost, committedValue: committed * n.cost, deliveredValue: delivered * n.cost, remainingValue: remaining * n.cost,
      effective: n.avail + delivered };
  };
  M.schoolTotals = function (s) {
    var t = { gapValue: 0, committedValue: 0, deliveredValue: 0, remainingValue: 0, openValue: 0, lines: 0, linesOpen: 0 };
    s.needs.forEach(function (n) {
      var st = M.needStats(s, n);
      t.gapValue += st.gapValue; t.committedValue += st.committedValue; t.deliveredValue += st.deliveredValue; t.remainingValue += st.remainingValue;
      t.openValue += st.open * n.cost; t.lines += 1; if (st.remaining > 0) t.linesOpen += 1;
    });
    return t;
  };

  /* Two separate indicators (fix C), both computed by the server. */
  M.status = function (s) { return s.needsStatus || 'pending'; };     // Outstanding Educational Needs: map colour
  M.readiness = function (s) { return s.readiness || 'pending'; };    // Competition Readiness
  M.eligible = function (s) { return !!s.eligible; };                 // can receive new support (published, valid assessment, remaining need)
  M.hasNeed = function (s, r) {
    return s.needs.some(function (n) { return n.r === r && n.ver === 'verified' && M.needStats(s, n).remaining > 0; });
  };

  M.filterSchools = function (f) {
    f = f || {};
    return M.publicSchools().filter(function (s) {
      if (f.country && s.country !== f.country) return false;
      if (f.continent && (!M.byIso[s.country] || M.byIso[s.country].continent !== f.continent)) return false;
      if (f.adm1 && s.adm1 !== f.adm1) return false;
      if (f.adm2 && s.adm2 !== f.adm2) return false;
      if (f.city && s.city !== f.city) return false;
      var st = M.status(s);
      if (f.statuses && f.statuses.length && f.statuses.indexOf(st) < 0) return false;
      if (f.readiness && f.readiness.length && f.readiness.indexOf(M.readiness(s)) < 0) return false;
      if (f.resources && f.resources.length) {
        if (st === 'pending') return false;
        if (!f.resources.some(function (r) { return M.hasNeed(s, r); })) return false;
      }
      if (f.text) {
        var t = f.text.toLowerCase();
        if ((s.name + ' ' + s.id + ' ' + s.city + ' ' + s.adm1Name + ' ' + (s.adm2Name || '')).toLowerCase().indexOf(t) < 0) return false;
      }
      return true;
    });
  };

  /* Summary of a set of records. Figures describe ONLY records in this prototype database, never a country's total. */
  M.summary = function (schools) {
    var o = { total: schools.length, assessed: 0, byStatus: { critical: 0, high: 0, partial: 0, met: 0, pending: 0 }, byReadiness: { ready: 0, not_ready: 0, pending: 0 },
      computersNeeded: 0, noInternet: 0, noElectricity: 0, trainingPlaces: 0, awaitingSupport: 0, awaitingDelivery: 0, completed: 0, students: 0,
      gapValue: 0, remainingValue: 0, assessedFrom: null, assessedTo: null, renewal: 0 };
    schools.forEach(function (s) {
      var st = M.status(s);
      o.byStatus[st] = (o.byStatus[st] || 0) + 1; o.byReadiness[M.readiness(s)] += 1; o.students += s.students || 0;
      if (M.verification(s) === 'expired') o.renewal += 1;
      if (st === 'pending') return;
      o.assessed += 1;
      var d = s.verification.date;
      if (d) { if (!o.assessedFrom || d < o.assessedFrom) o.assessedFrom = d; if (!o.assessedTo || d > o.assessedTo) o.assessedTo = d; }
      s.needs.forEach(function (n) {
        if (n.ver !== 'verified') return;
        var x = M.needStats(s, n);
        if (n.r === 'computers') o.computersNeeded += x.remaining;
        if (n.r === 'internet' && x.effective < n.req) o.noInternet += 1;
        if (n.r === 'electricity' && x.effective < n.req) o.noElectricity += 1;
        if (n.r === 'training') o.trainingPlaces += x.remaining;
        if (x.remaining > 0 && x.open === 0 && x.committed === 0) o.awaitingSupport += 1;
        o.gapValue += x.gapValue; o.remainingValue += x.remainingValue;
      });
      M.pledgesFor(s.id).forEach(function (p) {
        var b = WSC.pledgeBucket(p.state);
        if (b === 'committed') o.awaitingDelivery += 1;
        if (p.state === 'completed' || p.state === 'verified') o.completed += 1;
      });
    });
    return o;
  };

  /* ---------------- sponsors (public names already applied by the server) ---------------- */
  M.pledge = function (id) { return M.state.pledges.filter(function (p) { return p.id === id; })[0]; };
  M.sponsor = function (id) { return M.base.sponsors.filter(function (x) { return x.id === id; })[0] || null; };
  M.sponsorName = function (id) { var s = M.sponsor(id); return s ? s.name : 'Private sponsor'; };
  M.needFor = function (schoolId, r) { var s = M.school(schoolId); return s ? s.needs.filter(function (n) { return n.r === r; })[0] : null; };

  /* Every application is recorded by the server as an INQUIRY with a demonstration reference, never as a contribution. */
  M.submitApplication = function (payload) {
    return WSC.api('POST', '/api/applications', payload).then(function (r) { return M.reload().then(function () { return r; }); });
  };

  M.EQUIPMENT_STEPS = ['Equipment offer', 'Technical assessment', 'Data sanitization confirmation', 'Condition and suitability verification', 'School matching',
    'Logistics and delivery planning', 'Installation', 'Receipt confirmation', 'Ongoing maintenance', 'Impact reporting'];
  M.ADOPT_STAGES = ['Initial needs assessment', 'Agreed objectives', 'Equipment acquisition', 'Installation', 'Teacher training', 'Progress verification', 'Maintenance', 'Sustainability', 'Completion review'];

  M.countryName = function (iso3) { return (M.byIso[iso3] || {}).name || iso3; };
  M.levelNames = function (iso3) { return (M.geoIndex[iso3] || {}).levels || ['First-level division', 'Second-level division']; };
})();
