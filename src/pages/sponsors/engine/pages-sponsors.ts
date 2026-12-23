// @ts-nocheck
/* Sponsors module, ported from the approved local module (5218), frozen baseline file js/pages-sponsors.js
   (SHA-256 d2e9fa6cfe3f46f018854ead2d045ee067f83a86368349fb4268b95197638ca9). Static-file paths moved to /sponsors-assets, /sponsors-geo and /sponsors-vendor.
   Further changes are hand edits listed in records/FRONTEND-PORT-CHANGES.md. */
/* Sponsors Completion (21 Dec 2026): shared pieces of the visitor journey and three pages that complete it.
     /sponsors/opportunities           Sponsorship Opportunities: which programmes exist and how to choose one
     /sponsors/become/confirmation     Application Confirmation: reference, status "Pending review", what happens next
     /sponsors/privacy-notice          DRAFT privacy notice for sponsor applications (R-4: needs Product Owner and legal approval)
   Uses the existing page components and styles only (eo-* classes); no new visual design. */
(function () {
  'use strict';
  var esc = WSC.esc, T = WSC.tag;
  function route(path, fn) { WSC.ROUTES.push({ path: path, fn: fn }); }
  function ruled(title, text) { return '<div class="eo-ruled"><h3>' + title + '</h3>' + text + '</div>'; }
  function ul(items) { return '<ul>' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>'; }

  /* The public country profile shows the published country facts with the same formatting as the staff research pages. That
     formatter lives in pages-research.js, which the public site does not load, so an identical copy is defined here. */
  if (!WSC.ciFieldValue) {
    var fmt = function (v, unit) {
      if (v === null || v === undefined) return '<span class="eo-na">Data not yet available</span>';
      var n = +v, s = Math.abs(n) >= 1000 ? Math.round(n).toLocaleString('en-US') : String(Math.round(n * 10) / 10);
      if (unit && unit.charAt(0) === '%') return s + '%';
      if (unit === 'current US$') return 'US$ ' + s;
      return s + (unit ? ' ' + esc(unit) : '');
    };
    WSC.ciFormat = fmt;
    WSC.ciFieldValue = function (f) {
      if (f.code === 'F01') return (f.flag ? '<img class="rs-flag" src="' + esc(f.flag) + '" alt="">' : '') + esc(f.value || '');
      if (f.code === 'F09') return f.value && (f.value.divisions || f.value.settlements) ? WSC.fmtInt(f.value.divisions) + ' first-level divisions · ' + WSC.fmtInt(f.value.settlements) + ' settlements (1,000+ inhabitants)' : '<span class="eo-na">Data not yet available</span>';
      if (f.status === 'operational') return WSC.fmtInt(f.value) + ' ' + esc(f.unit || '');
      if (typeof f.value === 'number') return fmt(f.value, f.unit);
      return f.value ? esc(f.value) : '<span class="eo-na">Data not yet available</span>';
    };
  }

  var SP = WSC.SP = {};
  SP.PRIVACY_VERSION = 'draft-2026-12-23';
  var STORE = 'wsc-sp:last-application';

  SP.newKey = function () {
    var b = new Uint8Array(16); window.crypto.getRandomValues(b);
    return 'sk-' + Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
  };
  /* The confirmation page reads what the form just received. Only the reference and status are kept, in this browser tab only;
     no name or e-mail address is stored in the browser. */
  SP.rememberSubmission = function (r) {
    try { sessionStorage.setItem(STORE, JSON.stringify({ kind: r.kind || 'application', reference: r.reference, duplicate: r.duplicate, message: r.message, warnings: r.warnings,
      requestedNeeds: r.requestedNeeds, suggestion: r.suggestion, programme: r.programme, at: new Date().toISOString() })); } catch (e) { /* storage disabled */ }
  };
  SP.readSubmission = function () { try { return JSON.parse(sessionStorage.getItem(STORE) || 'null'); } catch (e) { return null; } };

  /* What happens after an application: the same six steps everywhere (form, confirmation, opportunities). */
  SP.STEPS = [
    ['Application received', 'You receive a reference. Status: pending review. Nothing is charged or committed.'],
    ['Review', 'A sponsor relations officer reviews your application and checks that the needs you chose are still open.'],
    ['Conversation', 'We contact you to discuss your preferences and, where needed, ask for more information.'],
    ['Written agreement', 'Any support is agreed with you in writing before anything is allocated to a school.'],
    ['Allocation and delivery', 'Support is matched to verified needs, re-checked at the time, and delivered.'],
    ['Verification and report', 'Delivery is independently verified, and you receive a report on what your support achieved.']
  ];
  /* A short enquiry commits to nothing: only the first steps apply until the person decides to apply. */
  SP.ENQUIRY_STEPS = [
    ['Enquiry received', 'You receive a reference. Status: pending review. Nothing is charged or committed.'],
    ['Review', 'A member of the sponsorship team reviews your enquiry and your message.'],
    ['Conversation', 'In the real service the team would answer your questions. You then decide whether to apply; an enquiry commits you to nothing.']
  ];
  SP.nextSteps = function (enq) {
    return '<ol class="eo-flow">' + (enq ? SP.ENQUIRY_STEPS : SP.STEPS).map(function (s) { return '<li><b>' + s[0] + '</b>' + s[1] + '</li>'; }).join('') + '</ol>';
  };
  SP.reporting = function () {
    return '<div class="eo-cols">' +
      ruled('Each contribution is counted once', '<p>Every contribution is reported in exactly one state: pledged, committed, delivered or verified. An application or pledge is never reported as delivered.</p>') +
      ruled('Restricted support stays restricted', '<p>Support given for a school, place or programme is used there. If that need has already been met, we contact you before redirecting it.</p>') +
      ruled('Reports to sponsors', '<p>Sponsors receive reports on what their support achieved. Public reports show totals by place and programme, never information about individual students.</p>') +
      '</div><p class="eo-btns"><a class="btn" href="/sponsors/transparency">Transparency and reporting methodology</a></p>';
  };
  SP.beforeYouStart = function () {
    return '<div class="eo-cols-3" style="margin-top:var(--s5)">' +
      ruled('What you will be asked', '<p>Who you are, where you would like to help, what you could provide, and how you would like to be recognised. About five minutes.</p>') +
      ruled('What happens next', '<p>A sponsor relations officer reviews your application and contacts you. Nothing is agreed, charged or published without you. <a href="/sponsors/opportunities#after">See the steps</a>.</p>') +
      ruled('Your information', '<p>Used only to review your application and contact you about it. <a href="/sponsors/privacy-notice">Privacy notice</a> (draft).</p>') +
      '</div>';
  };
  /* R-4: notice shown at the point of collection. The retention period is NOT invented: it is shown as not yet decided. */
  SP.privacyBox = function () {
    return '<div class="eo-note" style="margin:var(--s4) 0"><strong>How your information is used.</strong> We use the details on this form only to review your application and to contact you about it. ' +
      'They are seen by authorised sponsor relations staff only and are never published, sold or shared for marketing. Your name is published only if you ask for public recognition and your support has been agreed. ' +
      'You can ask us to correct or delete your details. How long applications are kept has not yet been decided. ' +
      '<a href="/sponsors/privacy-notice" target="_blank" rel="noopener">Read the privacy notice</a> (draft awaiting approval; opens in a new tab).</div>';
  };

  /* Final corrections (21 Dec 2026): the clearly visible alternative to the full application. */
  SP.TALK_LABEL = 'I would like to speak with your sponsorship team before making a decision.';
  SP.talkBox = function (compact) {
    return '<div class="eo-card eo-talk"' + (compact ? '' : ' style="margin-top:var(--s5)"') + '><p class="eo-k">Not ready to apply?</p>' +
      '<h2 class="eo-talk-h">' + esc(SP.TALK_LABEL) + '</h2>' +
      (WSC.SP_FORMS_OPEN ? '<p>Send a short enquiry with your contact details and, if you like, a message. No amount, commitment, school or category is needed. It joins the same review as applications and creates no commitment.</p>' +
      '<p class="eo-btns" style="margin-top:var(--s3)"><a class="btn btn-primary" href="/sponsors/talk-to-us">Send a short enquiry</a></p></div>' : '<p>Sponsor applications and enquiries will open soon. This website does not collect any personal information at this stage.</p></div>');
  };

  /* Staff and review pages do not exist on the public site. An old link to one of them gets a plain explanation. */
  if (WSC.SURFACE === 'public') ['/sponsors/dashboard', '/sponsors/admin', '/sponsors/school-portal', '/sponsors/guide', '/sponsors/packages'].forEach(function (p) {
    route(p, function () {
      return { title: 'Not available on the public site', html: WSC.pageHead('Sponsors', 'This page is not available on the public website',
        'Sponsor and staff areas are reached only through a separate, access-controlled staff system. Applications are reviewed there by authorised Sponsor Relations staff.') +
        '<div class="eo-body"><div class="wrap"><p class="btn-row"><a class="btn btn-primary" href="/sponsors">Return to Sponsors</a><a class="btn" href="/sponsors/opportunities">Sponsorship opportunities</a></p></div></div>' };
    });
  });

  /* ======================================================================================================== */
  /* /sponsors/opportunities — Sponsorship Opportunities                                                      */
  /* ======================================================================================================== */
  route('/sponsors/opportunities', function () {
    /* PO decision 4 (21 Dec 2026): every programme stays Proposed until it receives separate operational approval. */
    function prog(title, status, suits, choose, actions) {
      return '<div class="eo-card" style="margin-top:0"><p class="eo-k">' + status + '</p><h3>' + title + '</h3>' +
        '<p><b>Suits:</b> ' + suits + '</p><p style="margin-top:var(--s2)"><b>You choose:</b> ' + choose + '</p>' +
        '<p class="eo-btns" style="margin-top:var(--s3)">' + actions + '</p></div>';
    }
    var html = WSC.pageHead('Equal Opportunity Initiative / Sponsorship Opportunities', 'Sponsorship opportunities',
      'Choose how you would like to help. Every opportunity starts with an application that our sponsor relations team reviews with you; nothing is agreed, charged or published without you.') +
      '<div class="eo-body"><div class="wrap">' +
      '<section style="padding:0" aria-labelledby="op-how"><h2 id="op-how" style="font-size:1.5rem;margin-bottom:var(--s4)">How to choose an opportunity</h2>' +
      '<ol class="eo-flow"><li><b>Choose where</b>Worldwide, the greatest verified need, a country or region, your hometown, or one school.</li>' +
      '<li><b>Choose a programme</b>One of the programmes below, or a general application if you are not sure.</li>' +
      '<li><b>Tell us what you could provide</b>' + (WSC.SP_FORMS_OPEN ? 'Money, equipment' : 'Equipment') + ', services or expertise; once, yearly or over several years.</li>' +
      '<li><b>Apply</b>Send an application. A sponsor relations officer contacts you to agree the details.</li></ol>' +
      '<p class="eo-btns" style="margin-top:var(--s4)">' + WSC.becomeButton({ via: 'opportunities' }) + '<a class="btn" href="/sponsors/map">Explore the Global Needs Map</a></p>' + SP.talkBox() + '</section>' +

      '<section aria-labelledby="op-prog" style="padding:0;margin-top:var(--s7)"><h2 id="op-prog" style="font-size:1.5rem;margin-bottom:var(--s4)">Programmes</h2>' +
      '<div class="eo-cols-2">' +
      prog('Greatest verified need', T.proposed, 'Sponsors who want their support to go where it is needed most.', (WSC.SP_FORMS_OPEN ? 'An amount or kind of support' : 'A kind of support') + '; we propose schools with the most critical verified needs.',
        WSC.becomeButton({ programme: 'general', via: 'opportunities-greatest' }, 'small', 'APPLY')) +
      prog('My Hometown, My School', T.proposed, 'Alumni, families and diaspora communities with a connection to a place.', 'Your former school, hometown or region, even if you now live in another country.',
        '<a class="btn btn-small" href="/sponsors/hometown">Find your school</a>' + WSC.becomeButton({ programme: 'hometown', via: 'opportunities-hometown' }, 'small', 'APPLY')) +
      prog('Together for One School', T.proposed, 'Several sponsors who would like to complete one school’s verified needs together.', 'A share of a school project; each contribution is counted once.',
        '<a class="btn btn-small" href="/sponsors/together/ke-05-computer-room">See an example project</a>' + WSC.becomeButton({ programme: 'together', via: 'opportunities-together' }, 'small', 'APPLY')) +
      prog('Adopt a School', T.proposed, 'Sponsors ready to support one school over one, three or five years.', 'A school with verified needs and a term; several sponsors can share one school.',
        '<a class="btn btn-small" href="/sponsors/adopt">About Adopt a School</a>' + WSC.becomeButton({ programme: 'adopt', via: 'opportunities-adopt' }, 'small', 'APPLY')) +
      prog('Country and regional partnerships', T.proposed, 'Companies, foundations, universities and institutions.', 'A continent, country or region, a programme area, or a named group of schools. Terms are agreed in writing; no prices or benefits are published for these partnerships.',
        WSC.becomeButton({ programme: 'partnership', via: 'opportunities-partnership' }, 'small', 'APPLY')) +
      prog('Digital access and equipment', T.proposed, 'Technology, connectivity and energy providers, and donors of equipment.', 'Computers, connectivity, power or robotics for schools that need them. Equipment donations are not yet accepted: offers are recorded and assessed first.',
        '<a class="btn btn-small" href="/education-fund/digital-access">Digital Access Initiative</a>' + WSC.becomeButton({ programme: 'digital_access', via: 'opportunities-digital' }, 'small', 'APPLY')) +
      '</div>' +
      '<div class="eo-note" style="margin-top:var(--s5)"><strong>Education Fund.</strong> The Education Fund is proposed and not yet established, so it does not accept contributions. <a href="/education-fund">About the Education Fund</a>.</div>' +
      '<div class="eo-note" style="margin-top:var(--s3)"><strong>Event sponsorship packages.</strong> Packages for World STEM Cup events are being reviewed and are not offered on this page. If you are interested in event sponsorship, send a general application and tell us in the comments.</div></section>' +

      '<section id="after" aria-labelledby="op-after" style="padding:0;margin-top:var(--s7)"><h2 id="op-after" style="font-size:1.5rem;margin-bottom:var(--s4)">What happens after you apply</h2>' + SP.nextSteps() + '</section>' +
      '<section aria-labelledby="op-rep" style="padding:0;margin-top:var(--s7)"><h2 id="op-rep" style="font-size:1.5rem;margin-bottom:var(--s4)">How contributions and impact are reported</h2>' + SP.reporting() + '</section>' +
      '<section aria-labelledby="op-ind" style="padding:0;margin-top:var(--s7)"><h2 id="op-ind" style="font-size:1.5rem;margin-bottom:var(--s4)">Support without influence</h2>' +
      '<p style="max-width:46em">Sponsors never influence competition questions, academic standards, student selection, scoring, rankings, qualification decisions or outcomes. No sponsor receives control over a school or access to individual students.</p></section>' +
      '</div></div>' +
      /* Visual integration: the detailed sections moved here from the Overview, content unchanged. */
      WSC.sponsorDetails();
    return { title: 'Sponsorship opportunities', html: html };
  });

  /* ======================================================================================================== */
  /* /sponsors/become/confirmation — Application Confirmation                                                  */
  /* ======================================================================================================== */
  route('/sponsors/become/confirmation', function () {
    var r = SP.readSubmission();
    if (!r || !r.reference) {
      return { title: 'Application confirmation', html: WSC.pageHead('Equal Opportunity Initiative / Become a Sponsor', 'No recent application in this tab',
        'The confirmation, with your reference, is shown only in the browser tab where the form was sent.') +
        '<div class="eo-body"><div class="wrap"><p class="btn-row">' + WSC.becomeButton({ via: 'confirmation' }) + '<a class="btn" href="/sponsors">Return to Sponsors</a></p></div></div>' };
    }
    var enq = r.kind === 'enquiry', what = enq ? 'enquiry' : 'application';
    var html = WSC.pageHead('Equal Opportunity Initiative / ' + (enq ? 'Speak with our sponsorship team' : 'Become a Sponsor'),
      r.duplicate ? 'This ' + what + ' was already received' : 'Thank you. Your ' + what + ' has been received.',
      r.duplicate ? 'We recognised that the same ' + what + ' was sent again, so no second copy was created. Your reference is unchanged.'
        : 'It is now pending review by the sponsorship team. ' + T.sim) +
      '<div class="eo-body"><div class="wrap">' +
      '<div class="eo-form" role="status" tabindex="-1" id="cf-box"><p class="eo-k">' + (enq ? 'Enquiry' : 'Application') + ' reference</p><p style="margin:var(--s2) 0"><span class="eo-ref">' + esc(r.reference) + '</span></p>' +
      '<dl class="pt-kv"><dt>Status</dt><dd><b>Pending review</b></dd>' + (enq ? '<dt>Type</dt><dd>Short enquiry: you would like to speak with the sponsorship team before deciding</dd>' : '<dt>Programme</dt><dd>' + esc(r.programme || 'General sponsorship') + '</dd>') +
      (r.requestedNeeds ? '<dt>Specific needs</dt><dd>' + r.requestedNeeds + ' requested. They are not reserved until support is agreed.</dd>' : '') +
      (r.suggestion ? '<dt>School suggestion</dt><dd><span class="eo-ref">' + esc(r.suggestion) + '</span> The school will be researched and verified before it can receive support.</dd>' : '') +
      '</dl>' +
      '<div class="eo-note" style="margin-top:var(--s4)"><strong>This is not a sponsorship, commitment or payment.</strong> Nothing has been charged and nothing is published. Support begins only after it is agreed with you in writing.</div>' +
      '<div class="eo-note" style="margin-top:var(--s3)"><strong>Your reference.</strong> Please keep the reference shown on this page.</div>' +
      '<div class="eo-note" style="margin-top:var(--s3)"><strong>When you will hear from us.</strong> We contact you to talk about the possibilities and answer your questions. We cannot yet promise when this will be.</div>' +
      ((r.warnings || []).length ? '<div class="eo-note eo-note-warn" style="margin-top:var(--s3)"><strong>Please note:</strong> ' + r.warnings.map(esc).join(' ') + '</div>' : '') +
      '</div>' +
      '<section aria-labelledby="cf-next" style="padding:0;margin-top:var(--s7)"><h2 id="cf-next" style="font-size:1.5rem;margin-bottom:var(--s4)">What happens next</h2>' + SP.nextSteps(enq) + (enq ? '<p class="eo-small" style="margin-top:var(--s3)">If you later apply, the full steps are set out on the <a href="/sponsors/become">Become a Sponsor</a> page.</p>' : '') + '</section>' +
      (enq ? '' : '<section aria-labelledby="cf-rep" style="padding:0;margin-top:var(--s7)"><h2 id="cf-rep" style="font-size:1.5rem;margin-bottom:var(--s4)">How your contribution and its impact will be reported</h2>' + SP.reporting() + '</section>') +
      '<p class="btn-row" style="margin-top:var(--s6)"><a class="btn btn-primary" href="/sponsors">Return to Sponsors</a><a class="btn" href="/sponsors/map">Explore the Global Needs Map</a><a class="btn" href="/sponsors/privacy-notice">How your information is used</a></p>' +
      '</div></div>';
    return { title: enq ? 'Enquiry received' : 'Application received', html: html, init: function (main) { var b = main.querySelector('#cf-box'); if (b) b.focus({ preventScroll: true }); } };
  });

  /* ======================================================================================================== */
  /* /sponsors/privacy-notice — DRAFT (R-4)                                                                    */
  /* ======================================================================================================== */
  route('/sponsors/privacy-notice', function () {
    var html = WSC.pageHead('Sponsors', 'Privacy notice for sponsor applications',
      'How the information you give on a sponsor application is used.') +
      '<div class="eo-body"><div class="wrap" style="max-width:52em">' +
      '<div class="eo-note eo-note-warn"><strong>Draft, not legally approved.</strong> This draft describes how the Become a Sponsor form and the short enquiry work today. The responsible legal entity, the privacy contact and the retention period are proposals awaiting legal review and Product Owner approval. Version ' + esc(SP.PRIVACY_VERSION) + '.</div>' +
      '<div class="eo-cols-2" style="margin-top:var(--s5)">' +
      ruled('Who is responsible', '<p>To be confirmed. The responsible organisation is expected to be World STEM Cup Foundation, Inc., whose incorporation in Delaware is pending. The final notice will name it with its registered address.</p>') +
      ruled('Contact for privacy requests', '<p>Proposed address: privacy@worldstemcup.com (not yet active). Until it is active, write to the sponsorship team at sponsors@worldstemcup.com and quote your reference.</p>') +
      ruled('What we collect', ul(['Both forms: your name as you write it, your e-mail address and, if you tell us, your organisation, the country where you live and a message',
        'The short enquiry may also include how you would like to be addressed, how you prefer to be contacted and, if you leave that option ticked, the choices you made before writing to us',
        'The full form may also include whether you apply as an individual or an organisation (and its type), a telephone number with its dialling code, how and where you would like to help (countries, regions, schools or projects), a hometown or former-school connection, and any school you suggest (its name, place and website)',
        'Your offer, if you make one: the type of contribution, equipment details, a short description of professional services and, only while that part of the form is open, the amount you intend to give, its currency and how often. An offer is not a payment',
        'Your confirmation that you read this notice, the version you read, the date and time, and a random key that stops the same form being stored twice'])) +
      ruled('What we never collect', ul(['No payment, card or bank details: nothing is charged through this website', 'No information about students', 'No recognition or publicity preferences: these are discussed only if support is agreed'])) +
      ruled('Why we use it', ul(['To review your application or enquiry', 'To contact you about it and agree any support with you', 'To keep a record of what you offered (an intention, not a payment)', 'To protect the forms against repeated or automated submissions']) + '<p class="eo-small">The legal basis for each use will be stated after legal review.</p>') +
      ruled('Who can see it', ul(['Authorised sponsor relations staff, signed in to the staff area', 'The providers that host this website, its server and database, on our behalf (to be listed in the final notice, with where they process data)', 'Staff notification e-mails carry only a reference and the type of submission, not your details', 'It is never sold, shared for marketing or published', 'Schools never receive your contact details without your agreement'])) +
      ruled('How long it is kept', '<p><strong>Proposed, subject to legal review:</strong> enquiries and applications that do not lead to agreed support are deleted after 12 months without activity. Records of agreed support are kept for as long as accounting and legal duties require; that period is still to be confirmed. You can ask us to delete your information sooner (see below).</p>') +
      ruled('Your rights and how to use them', ul(['Ask to see the information we hold about you', 'Ask us to correct it', 'Ask us to delete it, or withdraw your application or enquiry at any time']) + '<p>Write from the e-mail address you used and quote your reference (it starts with WSC-SA- or WSC-SE-). We may ask you to confirm the request from that address before we act, and we aim to answer within one month. You can also complain to the data protection authority where you live.</p>') +
      ruled('How it is protected', ul(['Encrypted connections between your browser and our server', 'Access limited to signed-in, authorised staff', 'Your contact details are never kept in your browser, and none of your information is put in web addresses or analytics', 'The network address of your device is used only briefly, in the server\'s memory, to limit repeated submissions; it is not stored with your application', 'Database backups are encrypted'])) +
      '</div><p class="eo-small" style="margin-top:var(--s5)">See also the <a href="/governance/data-protection-child-safety">Data Protection &amp; Child Safety</a> statement. Sponsor applications are for adults and never include information about students.</p>' +
      '</div></div>';
    return { title: 'Privacy notice for sponsor applications (draft)', html: html };
  });
})();

/* ======================================================================================================== */
/* /sponsors/talk-to-us — short enquiry (final corrections 21 Dec 2026)                                      */
/* ======================================================================================================== */
(function () {
  'use strict';
  var esc = WSC.esc, M = WSC.M, T = WSC.tag, SP = WSC.SP;
  WSC.ROUTES.push({ path: '/sponsors/talk-to-us', fn: function () {
    var key = SP.newKey(), sending = false;
    var countries = M.countries.map(function (c) { return [c.iso3, c.name]; }).sort(function (x, y) { return x[1].localeCompare(y[1]); });
    var html = WSC.pageHead('Equal Opportunity Initiative / Speak with our sponsorship team', 'Speak with our sponsorship team',
      SP.TALK_LABEL + ' Send a short enquiry: no amount, commitment, school or category is needed. ' + T.sim,
      '<p class="eo-small">Your enquiry joins the same review as sponsor applications. It is not a sponsorship, commitment or payment, and it creates none. This demonstration stores it in the local database only, sends no e-mail and accepts demo details only. Prefer to apply now? <a href="/sponsors/become">Use the full application</a>.</p>') +
      '<div class="eo-body"><div class="wrap" style="max-width:46em">' +
      '<form class="eo-form" id="tk-form" novalidate><h2 tabindex="-1" id="tk-h" style="font-size:1.3rem">Your enquiry</h2>' +
      '<div class="eo-field"><label for="tk-name">Your full name, as you write it <span class="eo-r-meta" style="display:inline">(required; demo names only)</span></label>' +
        '<input id="tk-name" maxlength="100" autocomplete="off" aria-describedby="tk-name-h" placeholder="For example: Demo Sponsor"><p class="eo-help" id="tk-name-h">A single name is fine. We do not split your name into parts.</p></div>' +
      '<div class="eo-field"><label for="tk-addr">How should we address you? <span class="eo-r-meta" style="display:inline">(optional)</span></label><input id="tk-addr" maxlength="80" autocomplete="off"></div>' +
      '<div class="eo-field"><label for="tk-email">E-mail for our reply <span class="eo-r-meta" style="display:inline">(required; in this demonstration it must end in “.invalid”)</span></label><input id="tk-email" type="email" maxlength="120" autocomplete="off" inputmode="email" placeholder="name@example.invalid"></div>' +
      '<div class="eo-field-row"><div class="eo-field"><label for="tk-org">Organisation <span class="eo-r-meta" style="display:inline">(optional; demo)</span></label><input id="tk-org" maxlength="160" autocomplete="off"></div>' +
        '<div class="eo-field"><label for="tk-res">Country where you live <span class="eo-r-meta" style="display:inline">(optional)</span></label><select id="tk-res"><option value="">Not stated</option>' + countries.map(function (c) { return '<option value="' + c[0] + '">' + esc(c[1]) + '</option>'; }).join('') + '</select></div></div>' +
      '<div class="eo-field"><label for="tk-channel">Preferred way to talk <span class="eo-r-meta" style="display:inline">(optional)</span></label><select id="tk-channel"><option value="">No preference</option><option value="email">E-mail</option><option value="telephone">Telephone</option><option value="video_call">Video call</option></select></div>' +
      '<div class="eo-field"><label for="tk-msg">Message <span class="eo-r-meta" style="display:inline">(optional)</span></label><textarea id="tk-msg" maxlength="2000" rows="5" aria-describedby="tk-msg-h"></textarea><p class="eo-help" id="tk-msg-h">For example, what you would like to discuss. Please do not include information about students.</p></div>' +
      SP.privacyBox() +
      '<div class="eo-choices">' +
        '<label class="eo-choice"><input type="checkbox" id="tk-privacy"> <span>I have read how my information will be used (<a href="/sponsors/privacy-notice" target="_blank" rel="noopener">privacy notice</a>, draft, opens in a new tab). <small>Required.</small></span></label>' +
        '<label class="eo-choice"><input type="checkbox" id="tk-demo"> <span>I confirm that this is a demonstration and that I have entered demo details only. <small>Required.</small></span></label></div>' +
      '<p class="eo-error" id="tk-err" role="alert" hidden></p>' +
      '<div class="eo-formnav"><a class="btn" href="/sponsors/become">Full application instead</a><button type="submit" class="btn btn-gold">Send enquiry (demo)</button></div></form>' +
      '</div></div>';
    function init(main) {
      var f = main.querySelector('#tk-form'), err = f.querySelector('#tk-err');
      function v(id) { return f.querySelector('#' + id).value.trim(); }
      function fail(msg, id) { err.textContent = msg; err.hidden = false; if (id) { var e = f.querySelector('#' + id); e.setAttribute('aria-invalid', 'true'); e.focus(); } }
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        if (sending) return;                                  // a second click while the first is on its way does nothing
        WSC.qsa('[aria-invalid]', f).forEach(function (x) { x.removeAttribute('aria-invalid'); }); err.hidden = true;
        var email = v('tk-email');
        if (!v('tk-name')) return fail('Please enter a demo name. A single name is fine.', 'tk-name');
        if (!email) return fail('Please enter an e-mail address so that the sponsorship team can reply.', 'tk-email');
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) return fail('Please enter a valid e-mail address, for example name@example.invalid.', 'tk-email');
        if (!/\.invalid$/i.test(email)) return fail('This demonstration accepts only addresses ending in “.invalid”, so that no real address is stored.', 'tk-email');
        if (!f.querySelector('#tk-privacy').checked) return fail('Please confirm that you have read how your information will be used (privacy notice).', 'tk-privacy');
        if (!f.querySelector('#tk-demo').checked) return fail('Please confirm that this is a demonstration with demo details.', 'tk-demo');
        sending = true;
        var btn = f.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = 'Sending…';
        M.submitApplication({ kind: 'enquiry', name: v('tk-name'), addressAs: v('tk-addr') || null, email: email, organisation: v('tk-org') || null,
          residenceCountry: v('tk-res') || null, channel: v('tk-channel') || null, message: v('tk-msg') || null,
          privacyAcknowledged: true, privacyNoticeVersion: SP.PRIVACY_VERSION, submissionKey: key
        }).then(function (r) {
          SP.rememberSubmission({ kind: 'enquiry', reference: r.reference, duplicate: !!r.duplicate, message: r.message, warnings: r.warnings || [], requestedNeeds: 0 });
          WSC.go('/sponsors/become/confirmation');
        }).catch(function (x) { sending = false; btn.disabled = false; btn.textContent = 'Send enquiry (demo)'; fail(x.message); });
      });
    }
    return { title: 'Speak with our sponsorship team', html: html, init: init };
  } });
})();
