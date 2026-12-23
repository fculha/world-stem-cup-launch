// @ts-nocheck
/* Sponsors module, ported from the approved local module (5218), frozen baseline file js/pages-public.js
   (SHA-256 d1a5eb364ed2519f6d69c8a614f29e805e473fe25ba9b810cdcbd8a2acdf7e51). Static-file paths moved to /sponsors-assets, /sponsors-geo and /sponsors-vendor.
   Further changes are hand edits listed in records/FRONTEND-PORT-CHANGES.md. */
/* Public pages of the Equal Opportunity Initiative (Sponsors). Local prototype only. */
(function () {
  'use strict';
  var esc = WSC.esc, M = WSC.M, T = WSC.tag;
  WSC.ROUTES = WSC.ROUTES || [];
  function route(path, fn) { WSC.ROUTES.push({ path: path, fn: fn }); }

  function head(eyebrow, title, lede, extra) {
    return '<header class="eo-head"><div class="wrap"><p class="eyebrow">' + eyebrow + '</p><h1>' + title + '</h1>' + (lede ? '<p class="lede">' + lede + '</p>' : '') + (extra || '') + '</div></header>';
  }
  WSC.pageHead = head;
  function sec(id, letter, eyebrow, title, intro, body, cls) {
    return '<section class="eo-sec' + (cls ? ' ' + cls : '') + '" id="' + id + '" aria-labelledby="' + id + '-h"><div class="wrap"><div class="eo-sec-head"><p class="eyebrow">' + (letter ? '<span class="eo-sec-letter" aria-hidden="true">' + letter + '</span>' : '') + eyebrow + '</p><h2 id="' + id + '-h">' + title + '</h2>' + (intro ? '<p>' + intro + '</p>' : '') + '</div>' + body + '</div></section>';
  }
  function ruled(title, text) { return '<div class="eo-ruled"><h3>' + title + '</h3>' + text + '</div>'; }
  function ul(items) { return '<ul>' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>'; }

  /* Query helpers for the map route */
  function mapRoute(ctx) {
    var q = ctx.query, p = ctx.params;
    var c = p.country && M.byIso[p.country.toUpperCase()] ? p.country.toUpperCase() : null;
    var st = (q.get('status') || '').split(',').filter(function (x) { return WSC.STATUS[x]; });
    var nd = (q.get('need') || '').split(',').filter(function (x) { return WSC.RESOURCE_FILTERS.some(function (r) { return r[0] === x; }); });
    var cont = q.get('continent'); if (cont && !WSC.Geo.CONTINENTS[cont]) cont = null;
    var sc = q.get('school'); if (sc && !M.school(sc)) sc = null;
    return { country: c, adm1: c ? p.adm1 || null : null, adm2: c ? p.adm2 || null : null, city: q.get('city') || null, school: sc, continent: cont, statuses: st, resources: nd,
      view: q.get('view') === 'list' ? 'list' : 'map', page: Math.max(1, parseInt(q.get('page'), 10) || 1) };
  }

  /* ======================================================================================================== */
  /* /sponsors — Overview, Version B (visual integration, 21 Dec 2026)                                        */
  /* The Overview tells the story and invites action. The detailed sections of Version A (why support matters, */
  /* where and how to support, philanthropy, partnership models, equipment donation, Education Fund, partners) */
  /* are kept unchanged on /sponsors/opportunities (WSC.sponsorDetails below).                                */
  /* ======================================================================================================== */

  /* Photographs: defined once. Every entry is in the Photo Registry; full credits are listed at the foot of the page.
     None of the people shown are World STEM Cup participants, beneficiaries or sponsors. No AI-generated images. */
  var PHOTOS = {
    h1: { reg: 'PH-111', src: '/sponsors-assets/sponsors/h1-rwanda-empty-classroom-960x540.jpg', w: 960, h: 540, alt: 'An empty classroom with wooden desks and benches in front of a blackboard.',
      place: 'Kigali, Rwanda', title: 'Surprisingly empty classroom (no drawings on the wall etc.)', page: 'https://commons.wikimedia.org/wiki/File:Surprisingly_empty_classroom_(no_drawings_on_the_wall_etc.)_(5966993850).jpg',
      author: 'SuSanA Secretariat', lic: 'CC BY 2.0', licUrl: 'https://creativecommons.org/licenses/by/2.0/', mod: 'cropped' },
    m1: { reg: 'PH-112', src: '/sponsors-assets/sponsors/m1-ghana-school-buildings-960x540.jpg', w: 960, h: 540, alt: 'Single-storey school buildings along a paved courtyard with young trees.',
      place: 'Tamale, Ghana', title: 'Beautiful school buildings', page: 'https://commons.wikimedia.org/wiki/File:Beautiful_school_buildings.jpg',
      author: 'KBimam 1997', lic: 'CC0 1.0', licUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', mod: 'cropped' },
    c: { reg: 'PH-103', src: '/sponsors-assets/sponsors/ph103-baraboo-lab-960x720.jpg', w: 960, h: 720, alt: 'An empty school computer laboratory with rows of desks, computers and chairs.',
      place: 'Baraboo, Wisconsin, United States', title: 'Computer Lab Baraboo', page: 'https://commons.wikimedia.org/wiki/File:Computer_Lab_Baraboo.jpg',
      author: 'JackFromWisconsin', lic: 'CC0 1.0', licUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', mod: 'cropped' }
  };
  WSC.SP_PHOTOS = PHOTOS;
  /* Which photograph goes where. 23 Dec 2026: PH-104 and PH-106 replaced by PH-111 and PH-112 (no people; PO approval); PH-104/105/106 archived, not published. */
  var SLOTS = { hero: 'h1', hometown: 'm1', together: 'c' };

  function figure(p, cls, eager) {
    return '<figure class="sp-photo' + (cls ? ' ' + cls : '') + '"><img src="' + p.src + '" width="' + p.w + '" height="' + p.h + '" alt="' + esc(p.alt) + '"' + (eager ? '' : ' loading="lazy"') + ' decoding="async">' +
      '<figcaption>Illustrative photo, ' + esc(p.place) + '. Not World STEM Cup participants. <a href="#photo-credits">Photo credit</a></figcaption></figure>';
  }
  var ICONS = {
    computers: '<path d="M4 5h16v10H4z"/><path d="M9 19h6M12 15v4"/>',
    internet: '<path d="M2.5 9a14 14 0 0 1 19 0"/><path d="M5.5 12.5a9.5 9.5 0 0 1 13 0"/><path d="M8.6 15.8a5 5 0 0 1 6.8 0"/><circle cx="12" cy="19" r="1.2"/>',
    labs: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M7.5 15h9"/>',
    electricity: '<path d="M13 2 5 14h6l-1 8 8-12h-6z"/>',
    training: '<circle cx="8" cy="7" r="3"/><path d="M3 20v-2a5 5 0 0 1 10 0v2"/><path d="M14 4h7v7h-5"/><path d="M14 11l3 3"/>',
    participation: '<path d="M8 4h8v4a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4"/><path d="M12 12v4M9 20h6M10 16h4v4h-4z"/>'
  };
  function icon(k) { return '<span class="sp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + ICONS[k] + '</svg></span>'; }
  function head2(id, eyebrow, title, intro, cls) {
    return '<div class="sp-head' + (cls ? ' ' + cls : '') + '"><p class="sp-eyebrow">' + eyebrow + '</p><h2 id="' + id + '-h">' + title + '</h2>' + (intro ? '<p class="sp-intro">' + intro + '</p>' : '') + '</div>';
  }

  route('/sponsors', function (ctx) {
    var pubs = M.publicSchools(), sum = M.summary(pubs);
    var heroKey = ctx && ctx.query && PHOTOS[ctx.query.get('hero')] ? ctx.query.get('hero') : SLOTS.hero;
    var used = [heroKey, SLOTS.hometown, SLOTS.together].filter(function (k, i, a) { return a.indexOf(k) === i; });
    var CARDS = [
      ['computers', 'Offer a computer', 'A working computer lets a student run the code she wrote, find the first bug and try again.'],
      ['internet', 'Connect a classroom', 'A reliable connection lets a whole class join online practice sessions and competition rounds.'],
      ['labs', 'Equip a STEM laboratory', 'Sensors, kits and tools turn theory into experiments that student teams run themselves.'],
      ['electricity', 'Power a classroom', 'Solar or backup power keeps the computers running when the electricity supply fails.'],
      ['training', 'Support a teacher', 'Training and materials a teacher can use again with every new class.'],
      ['participation', 'Help a team participate', 'Travel and participation support so a qualified team can take its place.']
    ];
    var html =
      /* Hero */
      '<section class="sp-hero" aria-labelledby="eo-hero-h"><div class="wrap sp-hero-grid"><div class="sp-hero-text">' +
        '<p class="sp-eyebrow">World STEM Cup · Equal Opportunity Initiative</p>' +
        '<h1 id="eo-hero-h">Every Child Deserves an <em>Equal Opportunity.</em></h1>' +
        '<p class="sp-vision">All the children of the world are our children.</p>' +
        '<p class="sp-story"><span class="sp-tag">An illustrative scenario</span>Imagine a student who has written her first computer program on paper. A working computer would let her run it, find the first bug and try again.</p>' +
        '<p class="sp-ask">Could you give a student that first chance?</p>' +
        '<div class="sp-actions"><a class="btn btn-light" href="#ways">See what I can do</a><a class="btn btn-ghost-light" href="#hometown">Find my hometown</a>' + WSC.becomeButton({ via: 'hero' }) + '</div>' +
      '</div>' + figure(PHOTOS[heroKey], 'sp-hero-photo', true) + '</div>' +
      '<div class="wrap"><p class="sp-talent">Talent exists everywhere. Opportunity must too.</p></div></section>' +

      /* What could your support make possible? */
      '<section class="sp-sec" id="ways" aria-labelledby="ways-h"><div class="wrap">' +
        head2('ways', 'Ways to help', 'What could your support make possible?', 'Six places to start. You choose what you can offer: ' + (WSC.SP_FORMS_OPEN ? 'money, ' : '') + 'equipment, services or expertise, once or over several years.') +
        '<ul class="sp-cards">' + CARDS.map(function (c) {
          return '<li class="sp-card">' + icon(c[0]) + '<h3>' + c[1] + '</h3><p>' + c[2] + '</p>' +
            '<a class="sp-card-go" href="' + WSC.becomeHref({ support: c[0], via: 'overview-' + c[0] }).replace(/&/g, '&amp;') + '">I can help with this<span class="sr-only">: ' + c[1].toLowerCase() + '</span> <span aria-hidden="true">→</span></a></li>';
        }).join('') + '</ul>' +
        '<p class="sp-more">These are six of the ' + WSC.SUPPORT_TYPES.length + ' areas of support. <a href="/sponsors/opportunities#how">See all ' + WSC.SUPPORT_TYPES.length + ' areas and every way to ' + (WSC.SP_FORMS_OPEN ? 'give' : 'help') + '</a>.</p>' +
      '</div></section>' +

      /* My Hometown, My School */
      '<section class="sp-sec sp-home" id="hometown" aria-labelledby="hometown-h"><div class="wrap sp-split">' +
        figure(PHOTOS[SLOTS.hometown], 'sp-home-photo') +
        '<div>' + head2('hometown', 'My Hometown, My School', 'Remember Where Your Journey Began.', '') +
          '<p class="sp-lead">Somewhere in the world, there is a school where your journey began.</p>' +
          '<p class="sp-lines">A classroom where you learned.<br>A teacher who believed in you.<br>A community that helped shape your future.</p>' +
          '<p class="sp-lead"><strong>Today, you have the opportunity to give something back.</strong></p>' +
          '<div class="sp-actions"><a class="btn btn-primary" href="/sponsors/hometown?find=1">Find my school</a>' + WSC.becomeButton({ programme: 'hometown', via: 'overview-hometown' }, '', 'SUPPORT MY HOMETOWN') +
            '<a class="btn" href="/sponsors/hometown?suggest=1">Suggest my former school</a></div>' +
          '<p class="sp-small">You can live in one country and support a school in another. A suggested school goes to staff review; it is never published or funded automatically.</p>' +
        '</div></div></section>' +

      /* All 195 countries */
      '<section class="sp-sec sp-world" id="map" aria-labelledby="map-h"><div class="wrap">' +
        head2('map', 'Global Education Opportunity Map', 'Explore all 195 countries.',
          'Choose any country, from the largest to the smallest island state. Where verified school records exist you can go down to a region, district and single school. Everywhere else, school assessment is pending, and you can still express your interest. ' +
          (sum.total ? 'Only published school records are shown.' : 'No school records are published yet.')) +
        WSC.Geo.markup({ embed: true, id: 'home' }) +
        '<p class="sp-links"><a href="/sponsors/map">Open the full-page map</a><a href="/sponsors/map?view=list">Low-bandwidth list</a><a href="/sponsors/countries">Country profiles</a></p>' +
      '</div></section>' +

      /* Together for One School */
      '<section class="sp-sec" id="together" aria-labelledby="together-h"><div class="wrap sp-split sp-split-rev">' +
        '<div>' + head2('together', 'Together for One School', 'One computer can be your part of a whole lab.',
          (WSC.SP_FORMS_OPEN ? 'You do not need to fund a whole project. ' : 'You do not need to take on a whole project. ') + 'Individuals, companies and organisations can each take one part of a school’s verified needs, and every contribution is counted once.') +
          '<div class="sp-example"><span class="sp-tag sp-tag-dark">Illustrative example</span><p>Imagine a school planning a 30-seat computer lab. You could offer one computer. A local business could connect the room. Other sponsors could equip the remaining desks.</p>' +
            '<p class="sp-small">No active project or funding is implied.</p></div>' +
          '<p class="sp-small">On a shared project page, requested, pledged, approved and delivered support are always shown separately. <a href="/sponsors/together/ke-05-computer-room">See how a shared project works</a>.</p>' +
          '<div class="sp-actions">' + WSC.becomeButton({ programme: 'together', via: 'overview-together' }, '', 'JOIN A SHARED EFFORT') + '<a class="btn" href="/sponsors/adopt">Adopt a School</a></div>' +
        '</div>' + figure(PHOTOS[SLOTS.together], 'sp-together-photo') + '</div></section>' +

      /* Adopt a School and partnerships */
      '<section class="sp-sec sp-duo-sec" id="adopt" aria-label="Adopt a School and partnerships"><div class="wrap"><div class="sp-duo">' +
        '<article class="sp-panel"><p class="sp-eyebrow">Adopt a School ' + T.proposed + '</p><h3>Help one school build its future.</h3>' +
          '<p>Stay with one school until agreed educational goals are met: over one, three or five years, alone or with other sponsors.</p>' +
          '<p class="sp-small">No sponsor receives control over a school or access to individual students.</p>' +
          '<p><a class="sp-card-go" href="/sponsors/adopt">How adoption works <span aria-hidden="true">→</span></a></p></article>' +
        '<article class="sp-panel sp-panel-dark" id="partners"><p class="sp-eyebrow">Companies and institutions</p><h3>Partnership pathways for organisations.</h3>' +
          '<p>Technology, connectivity, energy and logistics companies, universities and foundations can support a country, a region, a programme or a group of schools.</p>' +
          '<p class="sp-small">No prices, benefits or recognition are published or promised. Terms are agreed in writing and reviewed under the governance policies.</p>' +
          '<p><a class="sp-card-go" href="/sponsors/opportunities#partners">See the partnership pathways <span aria-hidden="true">→</span></a></p></article>' +
      '</div></div></section>' +

      /* Transparency and trust */
      '<section class="sp-sec sp-trust" id="transparency" aria-labelledby="transparency-h"><div class="wrap">' +
        head2('transparency', 'Transparency', 'You Will Know Where Your Support Goes.', '') +
        '<ol class="sp-journey">' + [
          ['Verify the need', 'Coordinators check a school’s request before any sponsor sees it.'],
          ['Agree on the support', 'What is provided, where it goes and who delivers it is agreed with you in writing.'],
          ['Arrange delivery', 'Support is matched to the verified need and checked again at delivery.'],
          ['Independently verify', 'The school confirms receipt and an independent reviewer checks it.'],
          ['Report the impact', 'You receive a report on what your support made possible.']
        ].map(function (x) { return '<li><b>' + x[0] + '</b><span>' + x[1] + '</span></li>'; }).join('') + '</ol>' +
        '<p class="sp-small sp-trust-note">Every contribution is recorded as requested, pledged, approved and delivered, and a pledge is never reported as delivered. ' +
          'Independent verification and impact reporting are not yet operating with real sponsors. <strong>Support never buys an academic advantage:</strong> sponsors never influence competition questions, scoring, student selection or results. ' +
          '<a href="/sponsors/transparency">How transparency works</a></p>' +
      '</div></section>' +

      /* Final call to action */
      '<section class="sp-final" id="become" aria-labelledby="become-h"><div class="wrap">' +
        '<p class="sp-eyebrow">Individuals and organisations</p>' +
        '<h2 id="become-h">Talent Is Everywhere. <em>Opportunity Is Not.</em></h2>' +
        '<p class="sp-final-msg">Somewhere in the world, a student is waiting for the opportunity to discover what they are capable of.</p>' +
        '<p class="sp-final-msg"><strong>You could be the reason they get that opportunity.</strong></p>' +
        '<div class="sp-actions">' + WSC.becomeButton({ via: 'final' }) + '<a class="btn btn-ghost-light" href="/sponsors/talk-to-us">Talk to our team</a></div>' +
        '<p class="sp-final-small">' + (WSC.SP_FORMS_OPEN ? 'Not ready to decide? A short enquiry needs no amount, commitment or school. ' : 'Sponsor applications and enquiries will open soon. ') + '<a href="/sponsors/opportunities#after">What happens after you apply</a>. ' +
          (WSC.SURFACE === 'public' ? '' : '<a href="/sponsors/dashboard">Sponsor dashboard (demo sign-in, internal)</a>') + '</p>' +
      '</div></section>' +

      /* Photo credits */
      '<section class="sp-credits" id="photo-credits" aria-labelledby="photo-credits-h"><div class="wrap"><h2 id="photo-credits-h">Photo credits</h2><ul>' +
        used.map(function (k) { var p = PHOTOS[k];
          return '<li>“<a href="' + p.page + '" rel="noopener">' + esc(p.title) + '</a>” by ' + esc(p.author) + ', <a href="' + p.licUrl + '" rel="noopener">' + p.lic + '</a>, via Wikimedia Commons; ' + p.mod + '. ' + esc(p.place) + '.</li>'; }).join('') +
        '</ul><p>The people shown are not World STEM Cup participants, beneficiaries or sponsors. No image on this page is AI-generated. Map: Natural Earth and geoBoundaries, see <a href="/sponsors/about-data">map data and sources</a>.</p></div></section>';
    return {
      title: 'Sponsors: Equal Opportunity Initiative', html: html,
      init: function (main) {
        var moved = ['why', 'where', 'how', 'philanthropy', 'digital', 'fund', 'supporters'];
        if (location.hash && moved.indexOf(location.hash.slice(1)) >= 0) { setTimeout(function () { WSC.go('/sponsors/opportunities' + location.hash); }, 0); }
        return WSC.Geo.mount(main.querySelector('.eo-mapx'), { view: 'map' });
      }
    };
  });

  /* The detailed sections of the Version A Overview, unchanged in content, shown on /sponsors/opportunities. */
  WSC.sponsorDetails = function () {
    var pubs = M.publicSchools(), sum = M.summary(pubs);
    return '<div class="sp-details"><div class="wrap"><h2 class="sp-details-h">More detail: every way to support</h2></div>' +
      sec('why', '', 'Why your support matters', 'Capable students should not be held back by the resources around them.',
        'Many schools have committed teachers and talented students but lack some of the conditions needed to prepare and compete on comparable terms. These are practical barriers, not a measure of a school or its community, and each can be addressed.',
        '<ul class="eo-barrier-list">' + [
          ['Computers', 'Too few working computers for students to practise and take part in online rounds.'],
          ['Reliable internet', 'Connections that are unavailable, slow or interrupted during the school day.'],
          ['Electricity', 'Power supplies that are intermittent, or absent, for a computer room.'],
          ['STEM laboratories', 'Science and computing rooms without the equipment that practical learning needs.'],
          ['Learning materials', 'Limited access to up-to-date books, study materials and educational software.'],
          ['Teacher development', 'Few opportunities for STEM teachers to train in new subjects and tools.'],
          ['Accessibility', 'Students with disabilities who need assistive technology or adapted spaces.'],
          ['Travel and accommodation', 'Distance and cost that prevent qualified students from attending national rounds.']
        ].map(function (b) { return '<li><b>' + b[0] + '</b>' + b[1] + '</li>'; }).join('') + '</ul>', 'bg-white') +

      sec('where', '', 'Choose where to support', 'Support can follow your own connection to a place.',
        'You may express one or several preferences. Restricted support is never redirected without your agreement.',
        '<div class="eo-cols">' + [
          ['Worldwide', 'Global unrestricted support, allocated to verified needs under published principles.'],
          ['Greatest verified need', 'Directed to schools whose verified needs are most critical.'],
          ['A continent or country', 'For example Africa, or Kenya, Türkiye or the United States.'],
          ['A region, city or district', 'A county, province, state, city or district you know.'],
          ['A specific school, or several', 'Schools whose verified needs you can see on the map.'],
          ['A programme', 'Such as computers, connectivity, energy or teacher training, wherever it is needed.']
        ].map(function (x) { return ruled(x[0], '<p>' + x[1] + '</p>'); }).join('') + '</div>' +
        '<div class="eo-note"><strong>Personal connections are welcome.</strong> Your country of origin, your hometown, your former school, your family’s community, a country where your company operates, or a region with limited educational access. ' +
        'The country where you live and the country you support are recorded separately: you may live in Germany and support a school in Türkiye. ' +
        'You can ask us to <strong>contact you before redirecting your support</strong> if your preferred school no longer requires assistance.</div>') +

      sec('how', '', 'Choose how to support', 'Fifteen ways to help, in ' + (WSC.SP_FORMS_OPEN ? 'money, ' : '') + 'equipment, services or expertise.',
        'These are expressions of interest only. No payment is taken on these pages.',
        '<div class="eo-cols-3" style="margin-bottom:var(--s4)">' +
        ruled('Areas of support', '<ol class="eo-list-num" style="margin-top:var(--s2)">' + WSC.SUPPORT_TYPES.map(function (t) { return '<li>' + t[1] + (t[0] === 'fund' && !WSC.SP_FORMS_OPEN ? ' (proposed)' : '') + '</li>'; }).join('') + '</ol>') +
        ruled('Forms of support', ul((WSC.SP_FORMS_OPEN ? ['Financial contribution'] : []).concat(['New equipment', 'Refurbished equipment', 'Equipment sponsorship', 'Internet services', 'Educational services', 'Volunteer professional expertise', 'Transportation and logistics', 'Multi-year commitments', 'Combined contributions']))) +
        ruled('Frequency', ul(['One-time support', 'Monthly intention', 'Annual intention', 'Multi-year partnership', 'Specific project', 'Custom support proposal']) + '<p class="eo-small">“Intention” means that no recurring payment is set up. Any commitment would require a separate written agreement.</p>') +
        '</div>', 'bg-white') +

      sec('philanthropy', '', 'Individual and family philanthropy', 'Support education in your own name, or in someone else’s.',
        'For individual philanthropists, business leaders, entrepreneurs, families, alumni, diaspora communities, community organisations and retired professionals.',
        '<div class="eo-cols-2">' +
        ruled('In whose name', ul(['In your own name', 'In your family’s name', 'In your company’s name', 'In honour of someone', 'In memory of someone', 'Anonymously: an anonymous sponsor’s identity is never published'])) +
        ruled('Educational legacy programme ' + T.proposed, '<p>A proposed way for a family or individual to support a school or programme over several years, with annual reports on what the support achieved.</p>' +
          '<p class="eo-small">Recognition or naming opportunities would remain subject to the school’s authorisation, governance review and a written agreement. No naming rights are promised.</p>') +
        '</div>') +

      sec('partners', '', 'Corporate and institutional partnerships', 'Partnership pathways for organisations.',
        'For international corporations, technology manufacturers, telecommunications providers, energy companies, financial institutions, universities, research institutions, educational foundations, charitable organisations, government institutions, international organisations and logistics companies.',
        '<div class="eo-cols" style="margin-bottom:var(--s4)">' + [
          ['Global Education Partner', 'Supports the Initiative worldwide.'], ['Continental Education Partner', 'Focuses on one continent.'],
          ['Country Education Partner', 'Focuses on one country.'], ['Regional Education Partner', 'Focuses on a region, province, state or county.'],
          ['School Education Partner', 'Supports one or more named schools.'], ['Technology Partner', 'Provides or sponsors computers and equipment.'],
          ['Connectivity Partner', 'Provides internet services.'], ['Academic Partner', 'Universities and research institutions.'],
          ['Education Fund Partner', WSC.SP_FORMS_OPEN ? 'Contributes to the proposed Education Fund process.' : 'Would support the proposed Education Fund once it is established.'], ['Competition Operations Partner', 'Supports logistics and operations of competition rounds.']
        ].map(function (x) { return ruled(x[0], '<p>' + x[1] + '</p>'); }).join('') + '</div>' +
        '<div class="eo-note"><strong>No pricing or benefits are published for these models.</strong> Terms would be agreed in writing and reviewed under the governance policies. ' + (WSC.SURFACE === 'public' ? 'Event sponsorship packages are being reviewed and are not offered yet.'
          : 'The existing sponsorship package information is <a href="/sponsors/packages">preserved separately for later review</a> (internal only).') + '</div>' +
        '<p class="eo-btns">' + WSC.becomeButton({ programme: 'partnership', via: 'partners' }) + '</p>', 'bg-white') +

      sec('digital', '', 'Digital access and computer donation', 'Equipment that works where it is needed.',
        'Linked to the Digital Access initiative. Offers can include desktop and laptop computers, tablets, monitors, network equipment, internet connectivity, solar energy systems, backup power and robotics equipment.',
        '<ol class="eo-flow" style="margin-bottom:var(--s4)">' + M.EQUIPMENT_STEPS.map(function (s) { return '<li><b>' + s + '</b></li>'; }).join('') + '</ol>' +
        '<div class="eo-note">Not all donated equipment is suitable for distribution. Each offer is assessed for <strong>suitability, repairability, warranty, local compatibility (power, keyboard layout, language), transport, customs, maintenance and responsible end-of-life recycling</strong>.</div>') +

      sec('fund', '', 'Education Fund ' + T.proposed, 'How sponsorship, the Education Fund, Digital Access and governance fit together.', '',
        '<ol class="eo-flow">' +
        '<li><b>Sponsors</b>identify and offer support.</li><li><b>Education Fund (proposed)</b>would manage approved financial allocations.</li>' +
        '<li><b>Digital Access</b>coordinates technology needs and delivery.</li><li><b>Governance</b>provides oversight, accountability and academic independence.</li></ol>' +
        '<p style="margin-top:var(--s4)">Reporting would keep six categories separate: unrestricted contributions, geographically restricted contributions, school-specific allocations, programme-specific allocations, equipment donations, and administrative and delivery expenses. See the <a href="/sponsors/transparency#reporting">reporting categories</a>.</p>' +
        '<div class="eo-note eo-note-warn">The World STEM Cup does not state that it currently holds charitable status, that contributions are tax-deductible, or that an established financial fund exists. These would require independent verification and approval. No financial transactions take place on these pages.</div>', 'bg-white') +

      sec('supporters', '', 'Our partners and supporters', 'Partners will be listed only with their written agreement.', '',
        '<div class="eo-card"><p>No partner or supporter is listed yet. Names and logos will appear here only after a written agreement and approval, and anonymous supporters will never be named.</p>' +
        (WSC.SURFACE === 'public' ? '' : '<p class="eo-small">The demonstration dashboards use clearly fictional names such as “Demo Technology Company B”.</p>') + '</div>' +
        '<p class="eo-small" style="margin-top:var(--s4)">' + (sum.total ? 'Currently ' + sum.total + ' published school records. These are not national totals.' : 'No school records are published yet.') + '</p>') +
      '</div>';
  };

  /* ======================================================================================================== */
  /* /sponsors/map — full-page map with deep links                                                            */
  /* ======================================================================================================== */
  function mapPage(ctx) {
    var r = mapRoute(ctx);
    return {
      title: 'Global Education Opportunity Map',
      html: head('Equal Opportunity Initiative', 'Global Education Opportunity Map',
        'Explore verified school needs by continent, country, region, city and school.',
        '<p class="eo-small">World STEM Cup’s long-term goal is to reach schools in 195 countries. ' + (M.summary(M.filterSchools({})).total ? 'Published school records exist in some countries; every other country shows an honest “assessment pending” state.' : 'No school records are published yet. Every country can be selected; each shows that school assessment is pending.') + ' Assessment dates are shown with each summary. <a href="/sponsors/about-data">Map data and sources</a>.</p>') +
        '<div class="eo-body"><div class="wrap">' + WSC.Geo.markup({ id: 'page' }) + '</div></div>',
      init: function (main) { return WSC.Geo.mount(main.querySelector('.eo-mapx'), { route: r, view: r.view, syncUrl: true }); }
    };
  }
  route('/sponsors/map', mapPage);
  route('/sponsors/map/:country', mapPage);
  route('/sponsors/map/:country/:adm1', mapPage);
  route('/sponsors/map/:country/:adm1/:adm2', mapPage);

  /* ======================================================================================================== */
  /* /sponsors/school/:id — school profile                                                                    */
  /* ======================================================================================================== */
  function yesno(b) { return b ? 'Yes' : 'No'; }
  WSC.needsTable = function (s, opts) {
    opts = opts || {};
    var rows = s.needs.map(function (n) {
      var x = M.needStats(s, n);
      return '<tr><th scope="row">' + esc(n.item) + '<span class="eo-r-meta">' + esc(WSC.supportName(n.r)) + '</span></th>' +
        '<td class="n">' + n.req + '</td><td class="n">' + n.avail + '</td><td class="n">' + x.committed + '</td><td class="n">' + x.delivered + '</td>' +
        '<td class="n"><b>' + x.remaining + '</b>' + (x.open ? '<span class="eo-r-meta">' + x.open + ' offered, under review</span>' : '') + '</td>' +
        '<td class="n">' + WSC.fmtUSD(x.remainingValue) + '<span class="eo-r-meta">' + WSC.fmtUSD(n.cost) + ' / ' + esc(n.unit) + '</span></td>' +
        '<td><span class="eo-ver eo-ver-' + (n.ver === 'verified' ? 'verified' : 'pending') + '">' + (n.ver === 'verified' ? 'Verified' : 'Not verified') + '</span></td>' +
        (opts.actions ? '<td>' + (x.remaining > 0 && opts.canSupport && n.ver === 'verified' ? '<a class="btn btn-small" href="' + WSC.becomeHref({ school: s.id, country: s.country, region: s.adm1, need: n.lineId }).replace(/&/g, '&amp;') + '">Support this need<span class="sr-only">: ' + esc(n.item) + '</span></a>' : '<span class="eo-r-meta">' + (x.remaining > 0 ? 'Awaiting a valid assessment' : 'Fully covered') + '</span>') + '</td>' : '') +
        '</tr>';
    }).join('');
    var t = M.schoolTotals(s);
    return '<div class="eo-tablewrap"><table class="eo-table"><caption>Needs table (costs are illustrative)' + T.demo + '</caption><thead><tr><th scope="col">Resource</th><th scope="col" class="n">Required</th><th scope="col" class="n">Available</th><th scope="col" class="n">Committed</th><th scope="col" class="n">Delivered</th><th scope="col" class="n">Remaining</th><th scope="col" class="n">Est. cost of remaining</th><th scope="col">Verification</th>' + (opts.actions ? '<th scope="col">Action</th>' : '') + '</tr></thead><tbody>' + rows + '</tbody>' +
      '<tfoot><tr><th scope="row">Total estimated cost</th><td colspan="4" class="n">Gap ' + WSC.fmtUSD(t.gapValue) + '</td><td></td><td class="n">' + WSC.fmtUSD(t.remainingValue) + '</td><td colspan="' + (opts.actions ? 2 : 1) + '"></td></tr></tfoot></table></div>';
  };
  route('/sponsors/school/:id', function (ctx) {
    var s = M.school(ctx.params.id);
    if (!s || (!s.published && !ctx.query.get('preview'))) {
      return { title: 'School not found', html: head('Global Education Opportunity Map', 'This school record is not published', 'The record does not exist or has not completed verification. Unverified needs are never published on the public map.') +
        '<div class="eo-body"><div class="wrap"><a class="btn" href="/sponsors/map">Return to the map</a></div></div>' };
    }
    var st = M.status(s), v = M.verification(s), t = M.schoolTotals(s), canSupport = M.eligible(s);
    var adoption = M.state.adoptions.filter(function (a) { return a.school === s.id; })[0];
    var pls = M.pledgesFor(s.id).slice().sort(function (a, b) { return WSC.pledgeIndex(b.state) - WSC.pledgeIndex(a.state); });
    var dispute = M.state.disputes.filter(function (d) { return d.school === s.id && d.state === 'open'; })[0];
    var d = WSC.pct(t.deliveredValue, t.gapValue), c = WSC.pct(t.committedValue, t.gapValue);
    var lv = M.levelNames(s.country);
    var html = head('<a href="/sponsors/map/' + s.country + '" style="color:inherit">' + esc(M.countryName(s.country)) + '</a> / ' + esc(s.adm1Name) + (s.adm2Name ? ' / ' + esc(s.adm2Name) : '') + ' / School profile',
      esc(s.name), '', '<p class="eo-badges">' + WSC.statusBadge(st) + WSC.readinessBadge(M.readiness(s)) + ' ' + T.demo + '</p>' + (!s.published ? '<div class="eo-note eo-note-warn">Preview of an <strong>unpublished</strong> record. It is not visible on the public map until it is verified and approved.</div>' : '')) +
      '<div class="eo-body"><div class="wrap eo-profile"><div>' +
      (st === 'pending' ? '<div class="eo-note"><strong>Pending assessment.</strong> ' + esc(WSC.pendingReason(s)) +
        ' Needs are shown for information only and cannot receive new support until a valid assessment is published. Missing or expired information does not mean that no support is needed.</div>' : '') +
      '<div class="eo-indicators">' +
        '<div class="eo-indicator"><h3>Outstanding Educational Needs</h3>' + WSC.statusBadge(st) + '<p class="eo-small">Looks at every verified need: computers, connectivity, energy, laboratories, materials, training, accessibility and more.</p></div>' +
        '<div class="eo-indicator"><h3>Competition Readiness ' + T.proposed + '</h3>' + WSC.readinessBadge(M.readiness(s)) + '<p class="eo-small">Looks only at the proposed core conditions: competition-suitable computers, reliable electricity and reliable internet. It is separate from educational needs.</p></div>' +
      '</div>' +
      (dispute ? '<div class="eo-note eo-note-warn"><strong>Information under review.</strong> The school has asked for a correction (' + WSC.fmtDate(dispute.raised) + '): “' + esc(dispute.text) + '”</div>' : '') +
      '<h2 style="font-size:1.4rem;margin-bottom:var(--s3)">School information</h2>' +
      '<dl class="eo-dl">' + [
        ['Country', M.countryName(s.country)], [lv[0].replace(/ \(.*\)$/, ''), s.adm1Name], [lv[1].replace(/ \(.*\)$/, ''), s.adm2Name || 'Not available (no verified boundary data)'],
        ['City or town', s.city + ' <span class="eo-r-meta">' + esc(s.locationNote) + '</span>'], ['School type', s.type], ['Grades served', s.grades],
        ['Students (aggregate)', WSC.fmtInt(s.students)], ['STEM teachers', s.stemTeachers],
        ['Computers available', s.computers.total], ['Functional computers', s.computers.functional], ['Suitable for competition', s.computers.suitable],
        ['Internet', { none: 'No connection', mobile: 'Mobile data', fixed: 'Fixed broadband', satellite: 'Satellite' }[s.internet.type] || s.internet.type],
        ['Internet reliability', s.internet.type === 'none' ? 'Not applicable' : s.internet.reliability + (s.internet.mbps ? ' (about ' + s.internet.mbps + ' Mbps)' : '')],
        ['Electricity', { reliable: 'Reliable grid supply', intermittent: 'Intermittent grid supply', none: 'No grid supply' }[s.electricity.grid] || s.electricity.grid],
        ['Backup power', s.electricity.backup || 'None'],
        ['Laboratories', ['physics', 'chemistry', 'biology', 'computer'].filter(function (k) { return s.labs[k]; }).map(function (k) { return k[0].toUpperCase() + k.slice(1); }).join(', ') || 'None'],
        ['Accessibility requirements', s.accessibility.length ? s.accessibility.join('; ') : 'None recorded'], ['Current equipment', s.equipment],
        ['Verification status', v === 'verified' ? 'Verified' : v === 'expired' ? 'Expired: renewal required' : 'In review: ' + esc((s.verification.stateLabel || '').toLowerCase())],
        ['Assessment date', s.verification.date ? WSC.fmtDate(s.verification.date) : 'Not yet assessed'],
        ['Valid until', s.verification.validUntil ? WSC.fmtDate(s.verification.validUntil) + ' <span class="eo-r-meta" style="display:inline">(' + M.validityMonths() + '-month validity, proposed)</span>' : '—'],
        ['Location accuracy', esc(s.locationNote || '—')],
        ['WSC identifier', esc(s.wscId)]
      ].map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + (typeof x[1] === 'number' ? x[1] : x[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<h2 style="font-size:1.4rem;margin:var(--s6) 0 var(--s2)">Outstanding needs</h2>' +
      '<p class="eo-small" style="margin-top:0">Each contribution is counted once, in its current state: <b>committed</b> = allocated, purchased or shipped; <b>delivered</b> = delivered, verified or completed. Offers still under review are shown separately and are not counted.</p>' +
      WSC.needsTable(s, { actions: true, canSupport: canSupport }) +
      '<h2 style="font-size:1.4rem;margin:var(--s6) 0 var(--s2)">Contributions to this school</h2>' +
      (pls.length ? '<div class="eo-tablewrap"><table class="eo-table"><caption>Contribution records ' + T.demo + '</caption><thead><tr><th scope="col">Record</th><th scope="col">Sponsor</th><th scope="col">Resource</th><th scope="col" class="n">Quantity</th><th scope="col">Current state</th><th scope="col">Last update</th></tr></thead><tbody>' +
        pls.map(function (p) { var h = p.history[p.history.length - 1]; return '<tr><td>' + p.id + '</td><td>' + esc(M.sponsorName(p.sponsor, true)) + '</td><td>' + esc(WSC.supportName(p.r)) + '</td><td class="n">' + p.qty + '</td><td>' + WSC.pledgeLabel(p.state) + '</td><td>' + WSC.fmtDate(h.date) + '</td></tr>'; }).join('') +
        '</tbody></table></div>' : '<p>No contributions recorded yet.</p>') +
      (adoption ? '<h2 style="font-size:1.4rem;margin:var(--s6) 0 var(--s2)">Adopt a School plan</h2><p>' + esc(adoption.term) + ', shared by ' + adoption.sponsors.length + ' sponsors since ' + WSC.fmtDate(adoption.start) + '.</p>' + WSC.stageList(adoption.stages) : '') +
      '</div><aside class="eo-profile-side" aria-label="Progress and support">' +
      '<div class="eo-card"><p class="eo-k">Funding and resource progress</p>' +
        '<p class="eo-bignum">' + d + '% <small style="font:400 14px var(--sans);color:var(--ink-3)">delivered</small></p>' +
        '<div class="eo-prog" role="img" aria-label="' + d + '% delivered, ' + c + '% committed, ' + (100 - d - c) + '% remaining"><span class="eo-prog-d" style="width:' + d + '%"></span><span class="eo-prog-c" style="width:' + c + '%"></span></div>' +
        '<p class="eo-prog-l"><span><i class="eo-key-d"></i>Delivered ' + WSC.fmtUSD(t.deliveredValue) + '</span><span><i class="eo-key-c"></i>Committed ' + WSC.fmtUSD(t.committedValue) + '</span><span><i class="eo-key-r"></i>Remaining ' + WSC.fmtUSD(t.remainingValue) + '</span></p>' +
        '<details style="margin-top:var(--s3)"><summary style="cursor:pointer;font-size:14px;font-weight:600">How this is calculated</summary><div class="eo-small" style="margin-top:var(--s2)">' +
          '<p>For each need: <b>gap</b> = required − available. <b>Remaining</b> = gap − committed − delivered.</p><p>The bar weights each need by its estimated cost (quantity × illustrative unit cost): delivered value ÷ total gap value = ' + d + '%; committed value ÷ total gap value = ' + c + '%.</p>' +
          '<p>Offers under review (' + WSC.fmtUSD(t.openValue) + ') are not counted until approved and allocated. Unit costs are illustrative and not quotations.</p></div></details>' +
        '<div class="eo-actions">' +
          (canSupport ? WSC.becomeButton({ school: s.id, country: s.country, region: s.adm1 }) + '<a class="btn" href="/sponsors/adopt?school=' + s.id + '">Adopt This School</a>'
            : '<p class="eo-small">New support for this school opens once a valid assessment is published. You can still express interest in ' + esc(M.countryName(s.country)) + ' or its region.</p>' + WSC.becomeButton({ school: s.id, country: s.country, region: s.adm1, via: 'school-pending' })) +
        '</div></div>' +
      '<div class="eo-card"><p class="eo-k">Privacy</p><p class="eo-small" style="margin-top:var(--s2)">Profiles never show student names, photographs, private addresses, personal contact details or security information. Locations are approximate.</p></div>' +
      '<p style="margin-top:var(--s4)"><a href="/sponsors/map/' + s.country + '/' + s.adm1 + (s.adm2 ? '/' + s.adm2 : '') + '?school=' + s.id + '">Show on the map</a></p>' +
      '</aside></div></div>';
    return { title: s.name, html: html };
  });

  WSC.stageList = function (stages) {
    return '<ol class="eo-stage-list">' + stages.map(function (x, i) {
      var lab = { done: 'Completed', in_progress: 'In progress', not_started: 'Not started' }[x.state];
      return '<li class="' + x.state + '"><span>' + (i + 1) + '</span><div>' + esc(x.step) + '<span>' + lab + '</span></div></li>';
    }).join('') + '</ol>';
  };

  /* ======================================================================================================== */
  /* /sponsors/adopt                                                                                          */
  /* ======================================================================================================== */
  route('/sponsors/adopt', function (ctx) {
    var pre = ctx.query.get('school');
    var options = M.publicSchools().filter(function (s) { return M.eligible(s); })
      .sort(function (a, b) { return a.id < b.id ? -1 : 1; });
    var a = M.state.adoptions[0];
    var html = head('Equal Opportunity Initiative / Adopt a School ' + T.proposed, 'Help a School Build Its Future.',
      'Propose to support one school until agreed educational and technological objectives are achieved. Several sponsors may share the support of one school.') +
      '<div class="eo-body"><div class="wrap">' +
      '<div class="eo-cols">' + [
        ['One-year support', 'A defined set of objectives within one school year.'], ['Three-year support', 'Equipment, training and maintenance over three years.'],
        ['Five-year support', 'A long-term partnership through to sustainability.'], ['Project-based support', 'One clearly defined project, such as a computer room.'],
        ['Shared sponsorship', 'Several contributors share the plan; each contribution is tracked separately.']
      ].map(function (x) { return ruled(x[0], '<p>' + x[1] + '</p>'); }).join('') + '</div>' +
      '<h2 style="margin:var(--s7) 0 var(--s3);font-size:1.6rem">Proposed improvement plan</h2>' +
      '<ol class="eo-flow">' + M.ADOPT_STAGES.map(function (s) { return '<li><b>' + s + '</b></li>'; }).join('') + '</ol>' +
      '<div class="eo-cols-2" style="margin-top:var(--s6)">' +
      ruled('Safeguards', ul(['Multiple sponsors may jointly support a school.', 'Every contribution is matched to a specific verified need, and allocations are capped at the remaining requirement, so a school cannot be overfunded and the same need cannot be allocated twice.',
        'No sponsor receives control over the school or access to individual students.', 'Support does not affect competition questions, selection, scoring, rankings or outcomes.', 'Recognition requires the school’s authorisation and a written agreement.'])) +
      (a ? ruled('An adopted school', '<p><a href="/sponsors/school/' + a.school + '">' + esc(M.school(a.school).name) + '</a>, ' + esc(M.school(a.school).city) + '. ' + esc(a.term) + ', shared by ' + a.sponsors.length + ' sponsors (' + a.sponsors.map(function (x) { return esc(M.sponsorName(x, true)); }).join(' and ') + ').</p>' + WSC.stageList(a.stages)) : '') +
      '</div>' +
      /* B-3 (Product Owner, 22 Dec 2026): Adopt a School uses the shared Become a Sponsor experience; its programme-specific questions
         (school, term, sharing) appear there as conditional fields. The previous form markup is preserved unchanged in the frozen Version B baseline and on 5212; its submit handler below is kept but inactive. */
      '<section class="eo-form" id="adopt-cta" style="margin-top:var(--s7)" aria-labelledby="adopt-cta-h"><h2 id="adopt-cta-h">Propose to adopt a school ' + T.proposed + '</h2>' +
      '<p class="eo-help">Adopt a School uses the shared Become a Sponsor form. You choose the school, the term you have in mind and whether you would share the school with other sponsors. It is a non-binding expression of interest: nothing is agreed until it is agreed with you in writing.</p>' +
      '<div class="eo-formnav">' + WSC.becomeButton({ programme: 'adopt', school: pre && M.school(pre) ? pre : '', via: 'adopt' }, null, 'PROPOSE TO ADOPT A SCHOOL') + '</div></section>' +

      '</div></div>';
    return {
      title: 'Adopt a School', html: html,
      init: function (main) {
        if (!main.querySelector('#adopt-form')) return;   // B-3: the shared form is used instead
        var f = main.querySelector('#adopt-form'), sel = f.querySelector('#ad-school'), info = f.querySelector('#ad-info'), key = WSC.SP.newKey();
        function show() {
          var s = M.school(sel.value);
          if (!s) { info.innerHTML = ''; return; }
          var t = M.schoolTotals(s), ex = M.state.adoptions.filter(function (x) { return x.school === s.id; })[0];
          var mine = 0;
          info.innerHTML = '<div class="eo-note' + (ex || mine ? ' eo-note-warn' : '') + '"><strong>' + esc(s.name) + '</strong>: remaining verified needs estimated at ' + WSC.fmtUSD(t.remainingValue) + ' (' + t.linesOpen + ' of ' + t.lines + ' needs open).' +
            (ex ? ' This school already has a shared adoption plan with ' + ex.sponsors.length + ' sponsors. A new proposal would be added as a further share of the <em>remaining</em> needs only.' : '') +
            (mine ? ' You already proposed to adopt this school in this demonstration; a duplicate proposal will not be recorded.' : '') + '</div>';
        }
        sel.addEventListener('change', show); show();
        f.addEventListener('submit', function (e) {
          e.preventDefault();
          var s = M.school(sel.value);
          if (!s) { info.innerHTML = '<p class="eo-error" role="alert">Please choose a school.</p>'; sel.focus(); return; }
          var nm = f.querySelector('#ad-name').value.trim(), mail = f.querySelector('#ad-mail').value.trim(), typ = f.querySelector('#ad-type').value;
          function bad(msg, sel) { info.innerHTML = '<p class="eo-error" role="alert">' + msg + '</p>'; if (sel) f.querySelector(sel).focus(); }
          if (!nm) return bad('Please enter a demo name.', '#ad-name');
          if (WSC.ORG_TYPES.indexOf(typ) >= 0 && !f.querySelector('#ad-org').value.trim()) return bad('Please enter the (demo) organisation name.', '#ad-org');
          if (!f.querySelector('#ad-res').value) return bad('Please choose the country where you live.', '#ad-res');
          if (!mail) return bad('Please enter an e-mail address so that we can reply.', '#ad-mail');
          if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(mail)) return bad('Please enter a valid e-mail address, for example name@example.invalid.', '#ad-mail');
          if (!/\.invalid$/i.test(mail)) return bad('This demonstration accepts only addresses ending in “.invalid”, so that no real address is stored.', '#ad-mail');
          if (!f.querySelector('#ad-privacy').checked) return bad('Please confirm that you have read how your information will be used (privacy notice).', '#ad-privacy');
          if (!f.querySelector('#ad-ack').checked) return bad('Please confirm that this is a demonstration with demo details.', '#ad-ack');
          var btn = f.querySelector('button[type=submit]'); if (btn.disabled) return; btn.disabled = true;
          M.submitApplication({ submissionKey: key, privacyAcknowledged: true, privacyNoticeVersion: WSC.SP.PRIVACY_VERSION, demoAcknowledged: true,
            email: mail, residenceCountry: f.querySelector('#ad-res').value, organisation: f.querySelector('#ad-org').value.trim() || null,
            sponsorType: typ, name: nm, programme: 'adopt', supportTypes: [], forms: [f.querySelector('#ad-term').value],
            duration: f.querySelector('#ad-term').value, conditions: f.querySelector('#ad-shared').checked ? 'Willing to share the school with other sponsors.' : 'Prefers to be the only sponsor.',
            preferences: [{ kind: 'school', ref: s.wscId, label: 'Specific school: ' + s.id }], contactBeforeRedirect: true }).then(function (r) {
            WSC.SP.rememberSubmission({ reference: r.reference, duplicate: !!r.duplicate, message: r.message, warnings: r.warnings || [], requestedNeeds: 0,
              suggestion: null, programme: 'Adopt a School', email: mail });
            WSC.go('/sponsors/become/confirmation');
          }).catch(function (e) { info.innerHTML = '<p class="eo-error" role="alert">' + esc(e.message) + '</p>'; btn.disabled = false; });
        });
      }
    };
  });

  /* ======================================================================================================== */
  /* /sponsors/transparency — methodology, safeguards, readiness framework, demo report                        */
  /* ======================================================================================================== */
  route('/sponsors/transparency', function () {
    var p = M.state.pledges, committed = 0, delivered = 0, equip = 0, fin = 0, open = 0;
    p.forEach(function (x) {
      var b = WSC.pledgeBucket(x.state);
      if (b === 'committed') committed += x.value; else if (b === 'delivered') delivered += x.value; else if (b === 'open') open += x.value;
      if (b === 'committed' || b === 'delivered') { if (/equipment/i.test(x.kind)) equip += x.value; else fin += x.value; }
    });
    var restricted = { school: 0, region: 0, country: 0, global: 0 };
    p.forEach(function (x) { var b = WSC.pledgeBucket(x.state); if (b === 'committed' || b === 'delivered') restricted[x.restricted] = (restricted[x.restricted] || 0) + x.value; });
    var html = head('Equal Opportunity Initiative / Transparency', 'Transparency and accountability',
      'How needs would be assessed, how support would be allocated and delivered, and how sponsors are kept apart from every academic decision.') +
      '<div class="eo-body"><div class="wrap">' +
      '<div class="eo-note eo-note-warn"><strong>Sponsors never influence</strong> competition questions, academic standards, student selection, scoring, rankings, qualification decisions or competition outcomes. Support must not create an academic advantage outside the established competition rules.</div>' +
      '<div class="eo-cols" style="margin-top:var(--s5)">' +
      ruled('Assessment methodology ' + T.proposed, '<p>Schools submit needs and existing resources through an authorised school administrator. A country coordinator checks completeness and consistency; a regional coordinator verifies on site or by documentation; a technical assessment officer checks the figures; the school confirms them and consents to publication; World STEM Cup gives final approval (never the person who submitted). Assessments are valid for a configurable period: ' + M.validityMonths() + ' months (proposed).</p>') +
      ruled('Verification process', '<p>Nothing a school submits is published automatically. Records move from submission to country review, regional review, approval and publication, and can be returned for correction at each stage.</p>') +
      ruled('Sponsor allocation principles', ul(['Support is matched to a specific verified need.', 'Allocation is capped at the remaining requirement.', 'Restricted support is never redirected without the sponsor’s agreement.', 'Greatest-need support follows published criteria, not sponsor preference.'])) +
      ruled('Procurement principles ' + T.proposed, '<p>Purchases would follow documented quotations, preference for local suppliers and serviceable equipment, conflict-of-interest declarations, and separation between those who approve and those who buy.</p>') +
      ruled('Delivery verification', '<p>The school confirms receipt; an independent reviewer verifies delivery and installation before a contribution is closed as completed.</p>') +
      ruled('Reporting methodology', '<p>Contributions are reported once, in their current state. Pledges and offers under review are never reported as delivered. Aggregate figures never identify students.</p>') +
      ruled('Conflict-of-interest safeguards', '<p>Coordinators and reviewers declare interests and step aside from decisions about schools or sponsors they are connected to. <a href="/docs/governance/WSC_Conflict_of_Interest_Public_Statement.pdf">Conflict of Interest statement (PDF)</a></p>') +
      ruled('Academic independence', '<p>The academic committee is independent of sponsorship. <a href="/docs/governance/WSC_Academic_Independence_Statement.pdf">Academic Independence statement (PDF)</a></p>') +
      ruled('Child protection', '<p>No sponsor has access to individual student records or direct contact with minors. <a href="/docs/governance/WSC_Data_Protection_Child_Safety_Statement.pdf">Data Protection &amp; Child Safety statement (PDF)</a></p>') +
      ruled('Complaints and corrections', '<p>Schools can dispute information about them; sponsors and the public can report concerns. Disputed information is marked as under review until resolved.</p>') +
      '</div>' +

      '<section id="readiness" style="padding:var(--s7) 0 0"><p class="eyebrow">Minimum competition readiness ' + T.proposed + '</p><h2 style="font-size:1.6rem;margin:var(--s3) 0">A proposed framework for comparable conditions</h2>' +
      '<p style="max-width:52em;color:var(--ink-2)">Every threshold below is a <strong>proposal requiring Product Owner and academic committee approval</strong>. A school that does not meet them is offered a support assessment. It is never automatically or permanently excluded.</p>' +
      '<div class="eo-tablewrap"><table class="eo-table"><caption>Proposed readiness criteria</caption><thead><tr><th scope="col">Condition</th><th scope="col">Proposed minimum (for approval)</th><th scope="col">Used in the status shown?</th></tr></thead><tbody>' +
      [['Functional computer availability', 'At least one competition-suitable computer per participating team member (the verified requirement for each school)', 'Yes'],
       ['Reliable electricity', 'Grid or backup power able to run the computer room for a full competition round', 'Yes'],
       ['Internet connectivity', 'A connection that stays available for a full round (proposal: at least 5 Mbps shared)', 'Yes'],
       ['Appropriate testing environment', 'A quiet, supervised room with one workstation per student', 'No (future assessment item)'],
       ['Accessibility accommodations', 'Assistive technology and adaptations for every registered student who needs them', 'No (shown as a need)'],
       ['Teacher supervision', 'At least one trained supervising teacher per session', 'No (shown as a need)'],
       ['Educational resource access', 'Access to the official study and practice materials', 'No (shown as a need)'],
       ['Technical support', 'A named person able to resolve equipment problems during a round', 'No (future assessment item)'],
       ['Contingency procedures', 'An agreed fallback (alternative venue or time slot) if power or connection fails', 'No (future assessment item)']
      ].map(function (r) { return '<tr><th scope="row">' + r[0] + '</th><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<h3 style="margin:var(--s6) 0 var(--s2);font-size:1.25rem">Two separate indicators</h3>' +
      '<p style="max-width:52em;color:var(--ink-2)">Version 1.0 combined readiness and needs in one status. They are now separate: a school can be competition ready and still need laboratories, books or teacher training. Both are calculated by the server from verified assessment lines; an empty or missing needs list, an assessment under review or an expired assessment always gives <b>Pending</b>, never Ready.</p>' +
      '<div class="eo-cols-2">' +
      ruled('1. Competition Readiness ' + T.proposed, '<ul>' + WSC.READINESS_ORDER.map(function (k) { return '<li>' + WSC.readinessBadge(k) + ' ' + esc(WSC.READINESS[k].desc) + '</li>'; }).join('') + '</ul>') +
      ruled('2. Outstanding Educational Needs', '<ul>' + WSC.STATUS_ORDER.map(function (k) {
        var rule = { critical: 'No competition-suitable computer, no electricity at all, or no internet connection at all, with the need still open.', high: 'Core needs open and no support committed yet.',
          partial: 'Some support committed or delivered; verified needs remain.', met: 'Every verified need is committed or delivered.', pending: 'No valid verified assessment (missing, incomplete, under review or older than ' + M.validityMonths() + ' months).' }[k];
        return '<li>' + WSC.statusIcon(k, 16) + ' <b>' + WSC.STATUS[k].label + '.</b> ' + rule + '</li>';
      }).join('') + '</ul>') +
      '</div></section>' +

      '<section id="reporting" style="padding:var(--s7) 0 0"><p class="eyebrow">Reporting ' + T.demo + '</p><h2 style="font-size:1.6rem;margin:var(--s3) 0">Separate reporting categories</h2>' +
      '<p style="max-width:52em;color:var(--ink-2)">Figures are calculated live from published records. They are not financial statements and involve no money. Amounts are in USD at illustrative values; contributions in other currencies are converted only where a rate has been recorded.</p>' +
      '<div class="eo-tablewrap"><table class="eo-table"><caption>Report by category</caption><thead><tr><th scope="col">Category</th><th scope="col" class="n">Value (USD, illustrative)</th><th scope="col">Basis</th></tr></thead><tbody>' +
      '<tr><th scope="row">Unrestricted contributions</th><td class="n">' + WSC.fmtInt(restricted.global || 0) + '</td><td>Committed or delivered support without a geographic restriction. Inquiries are never counted here.</td></tr>' +
      '<tr><th scope="row">Geographically restricted contributions</th><td class="n">' + WSC.fmtInt((restricted.region || 0) + (restricted.country || 0)) + '</td><td>Committed or delivered support restricted to a country or region</td></tr>' +
      '<tr><th scope="row">School-specific allocations (financial)</th><td class="n">' + WSC.fmtInt(fin) + '</td><td>Committed or delivered financial contributions to named schools</td></tr>' +
      '<tr><th scope="row">Programme-specific allocations</th><td class="n">—</td><td>Not yet reported separately</td></tr>' +
      '<tr><th scope="row">Equipment donations</th><td class="n">' + WSC.fmtInt(equip) + '</td><td>Committed or delivered new or refurbished equipment, at illustrative unit costs</td></tr>' +
      '<tr><th scope="row">Administrative and delivery expenses</th><td class="n">—</td><td>Not yet reported ' + T.future + '</td></tr>' +
      '</tbody><tfoot><tr><th scope="row">Offers under review (not counted above)</th><td class="n">' + WSC.fmtInt(open) + '</td><td>Pledged, under review or approved, not yet allocated</td></tr></tfoot></table></div></section>' +
      '</div></div>';
    return { title: 'Transparency and accountability', html: html };
  });

  /* ======================================================================================================== */
  /* /sponsors/packages — existing package information, preserved for later review                             */
  /* ======================================================================================================== */
  if (WSC.SURFACE !== 'public') route('/sponsors/packages', function () {   // review material: internal listener only
    var tiers = [
      ['Platinum', '$50,000+', ['Logo on main stage backdrop', 'Keynote speaking opportunity', 'VIP access to all events', 'Premium exhibition booth', 'All digital placements', 'Named scholarship program']],
      ['Gold', '$25,000+', ['Logo on stage backdrop', 'Workshop hosting opportunity', 'Priority exhibition booth', 'Website & app logo placement', 'Social media features']],
      ['Silver', '$10,000+', ['Logo on event banners', 'Standard exhibition booth', 'Website logo placement', 'Social media mentions', 'Newsletter recognition']],
      ['Bronze', '$5,000+', ['Logo on website', 'Social media mention', 'Certificate of partnership', 'Event program listing']]
    ];
    return { title: 'Existing sponsorship packages (for review)', html: head('Sponsors / For Product Owner review', 'Existing sponsorship package information',
      'Preserved unchanged from the current live Sponsors page (frontend c468ca9, SponsorsPage.tsx) for later review. It is not part of the new Equal Opportunity model.') +
      '<div class="eo-body"><div class="wrap"><div class="eo-note eo-note-warn">These amounts and benefits are shown exactly as they appear today. They have not been re-approved for the Equal Opportunity Initiative, and the new partnership models deliberately publish no prices or benefits until approved.</div>' +
      '<div class="eo-tiers"><div class="eo-cols">' + tiers.map(function (t) { return ruled(t[0] + ' <span class="eo-r-meta" style="display:inline">' + t[1] + '</span>', ul(t[2])); }).join('') + '</div></div></div></div>' };
  });

  /* ======================================================================================================== */
  /* /sponsors/guide — demonstration guide                                                                     */
  /* ======================================================================================================== */
  if (WSC.SURFACE !== 'public') route('/sponsors/guide', function () {      // demonstration guide (mentions sign-in): internal listener only
    var steps = [
      ['Open the map', 'Go to <a href="/sponsors/map">Global Needs Map</a>. Search “Turkey”, “Wan” or “Jamhuri ya Kenya”: alternative and local names are found in the database. Choose Kenya.'],
      ['Read the two indicators', 'Open a school. The profile shows <b>Outstanding Educational Needs</b> and <b>Competition Readiness</b> separately, with assessment date, 12-month validity and location accuracy.'],
      ['Become a sponsor', 'Press the gold <b>BECOME A SPONSOR</b> button on the school. The country, region and school are carried into the application. Submit with a demo name: you receive a reference such as WSC-DEMO-SA-2026-00012. It is an inquiry, not a contribution.'],
      ['My Hometown, My School', 'Open <a href="/sponsors/hometown">My Hometown, My School</a>. Live in one country, support another. Search for a former school; if it is missing, use “I cannot find my school”: the suggestion goes to a verification queue and is never published or funded automatically.'],
      ['Sign in to the portal', 'Open <a href="/portal">Volunteer and Staff Portal</a>. Choose a demonstration account (no password). Each role sees only its own scope and actions.'],
      ['Sponsor Management Center', 'Sign in as <b>Sponsor Relations Officer</b>. Open CRM: search and filter sponsors, open your new inquiry, add a note, a follow-up and a simulated communication.'],
      ['Assessment workflow', 'Sign in as <b>School Administrator (KE-20)</b> and look at the submitted assessment; then as Country Coordinator, Regional Coordinator, Technical Assessment Officer and Global Administrator move KE-20 through the workflow. Nobody can review or approve their own submission. After publication KE-20 appears on the map without code changes.'],
      ['Commitments', 'As Country Coordinator review a pledge; as Global Administrator approve and allocate it. Allocation re-checks the assessment: an expired assessment puts the commitment on hold. Over-allocation is refused or capped.'],
      ['Import Center', 'Sign in as <b>School Database Manager</b>. Download the template, upload the 5,000-row demo file, validate, read the counts, download the rejected-rows report. Approval must come from a different person (Global Administrator); execute, then roll back.'],
      ['Reports', 'Open Reports: dashboard by continent, country and resource; download Excel or CSV exports and the weekly report.'],
      ['Reset', 'The database is reset only by the operator (seed script). Your changes stay until then, so the demonstration can continue across sessions.']
    ];
    return { title: 'Demonstration guide', html: head('Local platform v1.5', 'Demonstration guide', 'A walkthrough of the Global Education Opportunity platform (local v1.5), backed by a local database with demo data.') +
      '<div class="eo-body"><div class="wrap"><ol class="eo-list-num">' + steps.map(function (s) { return '<li><b>' + s[0] + '.</b> ' + s[1] + '</li>'; }).join('') + '</ol>' +
      '<div class="eo-cols-2" style="margin-top:var(--s6)">' +
      ruled('Content labels', '<p>' + T.demo + ' fictional records &nbsp; ' + T.proposed + ' needs approval &nbsp; ' + T.future + ' not built &nbsp; ' + T.sim + ' stored in the local database, nothing sent</p>') +
      ruled('What is real', '<p>The geography (boundaries from licensed open data), the country list, the software and the workflow rules. Every school, sponsor, person, quantity, cost and date is fictional. No email, payment or outside connection takes place.</p>') +
      '</div></div></div>' };
  });

  /* ======================================================================================================== */
  /* /sponsors/about-data — geographic sources and licences                                                   */
  /* ======================================================================================================== */
  route('/sponsors/about-data', function () {
    var gi = M.geoIndex, rows = '';
    M.demoCountries.forEach(function (iso) {
      ['ADM1', 'ADM2'].forEach(function (lv, i) {
        var f = gi[iso].files[lv]; if (!f) return;
        rows += '<tr><th scope="row">' + esc(M.countryName(iso)) + '</th><td>' + esc(gi[iso].levels[i]) + '</td><td class="n">' + f.count + '</td><td>' + esc(f.source || '—') + '</td><td>' + esc(f.license) + '</td><td>' + esc(f.boundaryYear || '—') + '</td><td><a href="' + esc(f.licenseSource || f.downloadUrl) + '" target="_blank" rel="noopener">Source</a> · <a href="' + esc(f.path.indexOf('{') < 0 ? f.path : '/sponsors-geo/index.json') + '" download>Data</a></td></tr>';
      });
    });
    var fixes = (gi._nameCorrections || []).map(function (x) { return '<li>' + esc(M.countryName(x.country)) + ': “' + esc(x.source) + '” → ' + esc(x.shown) + '</li>'; }).join('');
    return { title: 'Map data, sources and licences', html: head('Equal Opportunity Initiative', 'Map data, sources and licences', 'Every boundary on the map comes from published open data.') +
      '<div class="eo-body"><div class="wrap">' +
      '<div class="eo-cols-2">' +
      ruled('Software', ul(['<b>Leaflet 1.9.4</b>, BSD-2-Clause, © Volodymyr Agafonkin and contributors. Served locally; no map tiles, no API key, no third-party requests.', '<b>topojson-client 3.1.0</b>, ISC, © Michael Bostock.'])) +
      ruled('World boundaries', ul(['<b>Natural Earth</b> 1:110m and 1:50m admin-0 countries (public domain), packaged as <b>world-atlas 2.0.2</b> (ISC). ' + esc((gi._world || {}).note || '') + '',
        'The 195 countries are the 193 UN member states plus the two UN observer states. Tuvalu has no 1:50m polygon and is shown as a point.'])) +
      '</div><div class="eo-tablewrap" style="margin-top:var(--s5)"><table class="eo-table"><caption>Administrative boundaries (geoBoundaries gbOpen, simplified for the web)</caption><thead><tr><th scope="col">Country</th><th scope="col">Level</th><th scope="col" class="n">Units</th><th scope="col">Original source</th><th scope="col">Licence</th><th scope="col">Boundary year</th><th scope="col">Link</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<div class="eo-cols-2" style="margin-top:var(--s5)">' +
      ruled('Notes and limitations', ul(['geoBoundaries: Runfola et al. (2020), <i>geoBoundaries: A global database of political administrative boundaries</i>, PLoS ONE 15(4). Licences are those of each original source.',
        'Kenya’s second level shown on the map is the IEBC constituency, an electoral unit. Constituencies are not sub-counties (administrative units); no openly licensed sub-county boundary set was available. The database records this as an electoral layer.', 'United States school district boundaries are not loaded; schools are grouped by city. NCES EDGE school district boundaries (public domain) are the proposed source.', 'Uganda’s district layer dates from 2006 (151 districts); Uganda has since created further districts.',
        'Indonesia’s data has 34 provinces (before the 2022–2023 creation of new provinces in Papua).', 'Some boundary sets come from OpenStreetMap (© OpenStreetMap contributors) under share-alike licences (CC BY-SA 2.0 or ODbL 1.0). The simplified boundary files derived from them are available under the same licences as their sources, from the Data links in the table. Second-level files are at /sponsors-geo/adm2/{country}/{first-level id}.json; the first-level ids are in each country’s first-level file.',
        'Boundaries were simplified with a fixed tolerance to keep downloads small. They are suitable for orientation, not for legal or cadastral use.'])) +
      ruled('Corrections applied to the source data', '<ul>' + fixes + '</ul><p class="eo-small">Spelling corrections change displayed names only. Each correction is recorded in geo/index.json.</p>') +
      '</div><p class="eo-small" style="margin-top:var(--s5)">Full licence texts are kept with this website’s map files.</p></div></div>' };
  });

  /* ======================================================================================================== */
  /* Home and pages outside the prototype                                                                     */
  /* ======================================================================================================== */
  route('/', function () {
    if (WSC.SURFACE === 'public') return { title: 'Sponsors section (local preview)', html: head('Local preview', 'Sponsors section', 'This local preview contains the Sponsors section only. The approved homepage is unchanged and is not part of it.') +
      '<div class="eo-body"><div class="wrap"><p class="btn-row"><a class="btn btn-primary" href="/sponsors">Open Sponsors</a></p></div></div>' };
    return { title: 'Internal staff area', html: head('Sponsors Completion working copy / internal', 'Internal staff area', 'Staff portal with demonstration sign-in: Sponsor Relations application review, school data, research and verification. Not reachable from the public site.') +
      '<div class="eo-body"><div class="wrap"><p class="btn-row"><a class="btn btn-primary" href="/portal/crm">Sponsor Relations: applications</a><a class="btn" href="/portal">Staff portal</a><a class="btn" href="/sponsors/guide">Demonstration guide</a></p></div></div>' };
  });
  /* Live site: an unknown address inside /sponsors (the engine renders nothing outside it). */
  WSC.NOT_IN_PROTOTYPE = function (ctx) {
    return { title: 'Page not found', html: head('Sponsors', 'This page could not be found',
      'There is no Sponsors page at “' + esc(ctx.path) + '”. It may have moved. The Sponsors overview lists every page of this section.') +
      '<div class="eo-body"><div class="wrap"><p class="btn-row"><a class="btn btn-primary" href="/sponsors">Return to Sponsors</a></p></div></div>' };
  };
})();
