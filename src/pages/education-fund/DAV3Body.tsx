/* World STEM Cup Digital Access Initiative page v3 body ("Institutional Premium"), visually approved by the Product
   Owner on 2026-12-14 (15:36 UTC, with three refinements applied at 15:37). A PROPOSED initiative of the Education Fund.
   Ported faithfully from the frozen reference (redesign/website-release/education-fund/approved-v3/da-v3.js), in its
   public view. Route: /education-fund/digital-access.
   Rules kept from the approved design (PO decisions, 2026-12-14):
   - The initiative is proposed and not operational. Africa is a proposed initial focus region, not an operational
     area; the long-term mission is worldwide (the 195-country vision, a goal not a result).
   - No country, school, partner, delivery or result is shown until verified (DA_LAYERS below are all empty).
   - No impact statistics, and no photographs: all imagery is line illustration drawn in code.
   - Equipment donations are not yet accepted. Enquiries go by email to partners@worldstemcup.com only: there is no
     form, no donation or payment collection and no data collection on this page.
   - The map dots come from Natural Earth (public domain), stored locally in daMapData.ts: no map or API requests.
   Public-release rules:
   - The internal TO CONFIRM markers (34, 35, 36) are not rendered.
   - The same link rules the PO set for the Education Fund page on 2026-12-17 (EF-L1, EF-L2) apply here, to be
     confirmed by the PO for this page: the "sponsorship tiers" words are shown as plain text, not linked to
     /sponsors#sp-tiers, until that anchor exists on the approved live Sponsors page (SHOW_SPONSORS_TIER_LINK); the
     "Why fund World STEM Cup" link is not shown until that page has been reviewed (SHOW_WHY_FUND_PAGE). Each flag
     restores the approved design exactly when set to true. */
import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import '@fontsource-variable/source-serif-4/opsz.css';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';
import '../about/about-v3.css';
import '../how-it-works/how-v3.css';
import './ef-v3.css';
import './da-v3.css';
import { DA_MAP } from './daMapData';

const SHOW_SPONSORS_TIER_LINK = false; /* EF-L1 applied here; see the header comment */
const SHOW_WHY_FUND_PAGE = false;      /* EF-L2 applied here; see the header comment */
const EMAIL = 'partners@worldstemcup.com';

/* Verified data only. Every list stays empty until the Foundation has verified the entry (PO decision 9). */
const DA_LAYERS: { verifiedCountries: string[]; schools: { name: string; country: string; lon: number; lat: number }[]; deliveries: { country: string; devices: number; date: string }[]; results: string[] } = {
  verifiedCountries: [], /* ISO 3166 alpha-3 codes, e.g. after a signed agreement and confirmed delivery */
  schools: [],           /* published only with the school's permission */
  deliveries: [],        /* verified by the receiving school */
  results: [],           /* measured, verified results */
};

const PendTag = ({ t }: { t?: string }) => <span className="hw-tag pend">{t || 'To be confirmed'}</span>;
const Kicker = ({ n, label }: { n: string; label: string }) => <span className="ab-kicker">{n + ' — ' + label}</span>;
const Svg = ({ children, vb, cls }: { children: ReactNode; vb: string; cls?: string }) => (
  <svg className={cls} viewBox={vb} aria-hidden="true" focusable="false">{children}</svg>
);

/* ---------- Dot map (as WSC.daMapSVG and WSC.daMapExtent in da-v3.js) ---------- */
const AF = new Set(DA_MAP.africa);
const VERIFIED = new Set(DA_LAYERS.verifiedCountries);
function bbox(filter?: (c: number) => boolean) {
  const b = [1e9, 1e9, -1e9, -1e9], d = DA_MAP.dots;
  for (let i = 0; i < d.length; i += 3) {
    if (filter && !filter(d[i + 2])) continue;
    b[0] = Math.min(b[0], d[i]); b[1] = Math.min(b[1], d[i + 1]); b[2] = Math.max(b[2], d[i]); b[3] = Math.max(b[3], d[i + 1]);
  }
  return b;
}
const VB_ALL = (() => { const b = bbox(), p = 1; return (b[0] - p) + ' ' + (b[1] - p) + ' ' + (b[2] - b[0] + 1 + 2 * p) + ' ' + (b[3] - b[1] + 1 + 2 * p); })();
/* On narrow screens the focus view zooms to Africa so the region stays legible. */
const VB_AF = (() => { const b = bbox((c) => AF.has(c)), p = 5; return (b[0] - p) + ' ' + (b[1] - p) + ' ' + (b[2] - b[0] + 1 + 2 * p) + ' ' + (b[3] - b[1] + 1 + 2 * p); })();
function MapDots() {
  const d = DA_MAP.dots, out: ReactNode[] = [];
  for (let i = 0; i < d.length; i += 3) {
    const cls = [AF.has(d[i + 2]) ? 'af' : '', VERIFIED.has(DA_MAP.countries[d[i + 2]]) ? 'vf' : ''].filter(Boolean).join(' ');
    out.push(<circle key={i} cx={d[i] + 0.5} cy={d[i + 1] + 0.5} r="0.37" className={cls || undefined} />);
  }
  return <g>{out}</g>;
}

const SECTIONS: [string, string][] = [['da-why', 'Why access matters'], ['da-vision', 'Global vision'], ['da-support', 'Areas of support'], ['da-process', 'How it could work'], ['da-partner', 'Partner with us'], ['da-transparency', 'Transparency']];

const ICON: Record<string, ReactNode> = {
  laptop: (<><rect x="11" y="11" width="26" height="18" rx="1" /><path d="M6 35h36l-3-6H9z" /><path d="M16 24l5-5 4 3 6-7" /></>),
  learn: (<><rect x="8" y="8" width="32" height="24" rx="1" /><path d="M24 32v6M16 40h16" /><path d="M14 22c3-7 6-7 9 0s6 7 9 0" /><circle cx="14" cy="14" r="1.5" /></>),
  school: (<><path d="M6 40h36M10 40V20l14-8 14 8v20" /><rect x="19" y="27" width="10" height="13" /><path d="M16 22h4M28 22h4" /><circle cx="24" cy="19" r="2" /></>),
  teacher: (<><path d="M8 12h22v16H8z" /><path d="M12 18h10M12 23h7" /><circle cx="37" cy="17" r="4" /><path d="M30 40c0-7 3-11 7-11s7 4 7 11M33 29l-6-3" /></>),
  signal: (<><circle cx="24" cy="34" r="2.5" /><path d="M17 27a10 10 0 0 1 14 0M11 21a18 18 0 0 1 26 0M5 15a26 26 0 0 1 38 0" /></>),
  practice: (<><rect x="10" y="8" width="28" height="34" rx="1" /><path d="M16 17h16M16 24h16M16 31h9" /><path d="M30 33l3 3 6-7" /></>),
  compete: (<><path d="M16 8h16v8a8 8 0 0 1-16 0z" /><path d="M16 11H9c0 6 3 8 7 8M32 11h7c0 6-3 8-7 8M24 24v8M17 40h14l-2-8H19z" /></>),
  tools: (<><circle cx="24" cy="24" r="4" /><path d="M24 8v8M24 32v8M8 24h8M32 24h8" /><circle cx="24" cy="8" r="2" /><circle cx="24" cy="40" r="2" /><circle cx="8" cy="24" r="2" /><circle cx="40" cy="24" r="2" /></>),
  /* Future learning opportunities (owner refinement, 2026-12-14): possibilities, not delivered programmes */
  code: (<><rect x="6" y="9" width="36" height="28" rx="1" /><path d="M6 16h36M18 23l-5 4 5 4M30 23l5 4-5 4M26 21l-4 12" /></>),
  ai: (<><rect x="15" y="15" width="18" height="18" rx="2" /><path d="M20 15V9M28 15V9M20 39v-6M28 39v-6M15 20H9M15 28H9M39 20h-6M39 28h-6" /><circle cx="24" cy="24" r="3" /></>),
  eng: (<><circle cx="24" cy="24" r="6" /><path d="M24 8v6M24 34v6M8 24h6M34 24h6M12.7 12.7l4.2 4.2M31.1 31.1l4.2 4.2M12.7 35.3l4.2-4.2M31.1 16.9l4.2-4.2" /></>),
  research: (<><path d="M19 8h10M21 8v12L11 38a2 2 0 0 0 2 3h22a2 2 0 0 0 2-3L27 20V8" /><path d="M15 31h18" /><circle cx="22" cy="35" r="1.5" /><circle cx="28" cy="34" r="1" /></>),
};
const POSS: [string, string, string][] = [
  ['practice', 'Study and practise', 'Use digital study materials and practice questions in each subject.'],
  ['tools', 'Learn with digital tools', 'Work with simulations, data and coding, as STEM is practised today.'],
  ['compete', 'Take part', 'Join school teams and competition rounds that are designed to run online.'],
];
const FUTURE: [string, string, string][] = [
  ['code', 'Programming', 'Writing and testing code, from first programs to solving real problems.'],
  ['ai', 'Artificial intelligence', 'Understanding how AI systems work, and how to use them responsibly.'],
  ['eng', 'Engineering', 'Designing, modelling and testing solutions with digital tools.'],
  ['research', 'Scientific research', 'Finding, analysing and presenting data, as researchers do.'],
];
const AREAS: { icon: string; title: string; text: string; cat?: string; planned?: boolean }[] = [
  { icon: 'laptop', title: 'Computers and tablets', text: 'New computers, and professionally refurbished computers that meet defined technical and security standards, for students to learn and practise on.', cat: 'Technology' },
  { icon: 'learn', title: 'Access to digital STEM learning', text: 'Digital study materials, practice resources and learning platforms for mathematics, science, engineering and technology.', cat: 'Materials' },
  { icon: 'school', title: 'School technology resources', text: 'Shared equipment that lets a school use digital learning in class, such as projectors, storage and charging, and maintenance.', cat: 'Technology' },
  { icon: 'teacher', title: 'Teacher support', text: 'Training and guidance for teachers and teacher mentors on using digital tools in STEM teaching.', cat: 'Training' },
  { icon: 'signal', title: 'Internet connectivity', text: 'A possible future area of support, to be considered once the first areas are in place.', planned: true },
];
const STEPS: { t: string; what: string; guard: string }[] = [
  { t: 'Assess needs', what: 'A school, or a local education partner, describes the equipment, learning resources and teacher support it needs.', guard: 'School-level information only. No student personal data is collected.' },
  { t: 'Identify support', what: 'Needs are matched with sponsors, technology companies and educational institutions that have expressed interest.', guard: 'Every arrangement is subject to Foundation governance. Supporters gain no influence over the competition.' },
  { t: 'Supply equipment', what: 'New or professionally refurbished computers are prepared and delivered, with learning resources and teacher support.', guard: 'Donated equipment must meet technical and security standards, which are still being defined. Equipment donations are not yet accepted.' },
  { t: 'Verify', what: 'The receiving school confirms delivery, set-up and that teachers are ready to use the equipment.', guard: 'Confirmed by the school itself, not reported by the supplier.' },
  { t: 'Report results', what: 'Verified results are published in the transparency report, and verified project countries are added to the map.', guard: 'Only verified, school-level results. No student images without consent.' },
];
const PRINCIPLES: [string, string, string?, string?][] = [
  ['Dignity and respect', 'Students are described by what access makes possible, not by what they lack. No images of students are used without verified consent.'],
  ['Built to last', 'Support plans consider maintenance, power, teacher training and the responsible recycling of old equipment, not only delivery.'],
  ['Local partnership', 'Work would be planned with schools, local educators and education authorities. No local partners have been confirmed yet.'],
  ['Student data protection', 'The initiative works with schools, not individual students, and collects no student personal data.', '/governance/data-protection-child-safety', 'Data protection and child safety'],
  ['Academic independence', 'Receiving equipment gives a school no advantage in selection, scoring or advancement. Supporting the initiative gives no influence over the competition.', '/governance/academic-independence', 'Academic independence'],
];
const TIERS_ITEM: ReactNode = SHOW_SPONSORS_TIER_LINK
  ? <>Recognition through the <Link to="/sponsors#sp-tiers">sponsorship tiers</Link> (provisional)</>
  : 'Recognition through the sponsorship tiers (provisional)';
const AUDIENCES: { icon: string; t: string; items: ReactNode[] }[] = [
  { icon: 'laptop', t: 'Technology companies', items: ['New computers and tablets', 'Professionally refurbished computers that meet defined standards', 'Software and learning platforms', 'Technical expertise'] },
  { icon: 'school', t: 'Educational institutions', items: ['Digital STEM learning content', 'Teacher training', 'Evaluation and research design', 'Connections with schools'] },
  { icon: 'learn', t: 'Sponsors and foundations', items: ['Funding through the Education Fund', 'Interest in supporting this initiative specifically', TIERS_ITEM] },
];
const LAYERS_OFF = ['Verified project countries', 'Participating schools', 'Computers delivered', 'Measured results'];
const MAP_TXT = {
  focus: 'Africa is a proposed initial focus region, not an operational area. No countries, schools or partners have been selected.',
  world: 'The long-term mission is worldwide, in line with the World STEM Cup’s 195-country vision: a goal, not a result.',
};
const MORE: [string, string][] = ([
  ['/sponsors', 'Sponsors'], ['/education-fund/why-fund-world-stem-cup', 'Why fund World STEM Cup'], ['/governance', 'Governance'],
] as [string, string][]).filter(([to]) => SHOW_WHY_FUND_PAGE || to !== '/education-fund/why-fund-world-stem-cup');

function HeroArt() {
  /* Line art: a globe of meridians behind a laptop and tablet on a desk. No people. */
  return (
    <Svg vb="0 0 400 260" cls="da-art">
      <g className="da-art-globe"><circle cx="200" cy="120" r="92" /><ellipse cx="200" cy="120" rx="40" ry="92" /><ellipse cx="200" cy="120" rx="72" ry="92" /><path d="M108 120h184M120 74h160M120 166h160" /></g>
      <g className="da-art-dev"><rect x="134" y="132" width="112" height="72" rx="3" /><rect x="142" y="140" width="96" height="56" /><path d="M118 214h144l-12-10H130z" />
        <path d="M150 182l18-16 14 10 22-24 16 12" /><circle cx="204" cy="152" r="3" />
        <rect x="262" y="150" width="44" height="64" rx="5" /><path d="M270 164h28M270 172h20M270 180h24" /><circle cx="284" cy="206" r="2" /></g>
      <path className="da-art-desk" d="M70 214h270M96 214v38M314 214v38" />
      <g className="da-art-gold"><path d="M60 92h34l10-10h18" /><circle cx="56" cy="92" r="4" /><path d="M322 70h-22l-12 12" /><circle cx="326" cy="70" r="4" /></g>
    </Svg>
  );
}

export default function DAV3Body() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [view, setView] = useState<'focus' | 'world'>('focus');
  const [narrow, setNarrow] = useState(() => window.innerWidth <= 760);
  const [step, setStep] = useState(0);
  const dots = useMemo(() => <MapDots />, []);

  useEffect(() => {
    const page = rootRef.current;
    if (!page) return;
    /* The existing production header is the fixed <nav> that precedes this body in DigitalAccessPage. */
    const header = page.parentElement?.querySelector(':scope > nav') as HTMLElement | null;
    const measure = () => {
      const h = header ? Math.round(header.getBoundingClientRect().height) : 0;
      const sticky = window.innerWidth > 860;
      page.style.setProperty('--ab-top', h + 'px');
      document.documentElement.style.scrollPaddingTop = (h + (sticky ? 52 : 0) + 16) + 'px';
    };
    measure();
    /* The current section is the last one whose top has scrolled past the header and index. */
    const markIndex = () => {
      const line = (header ? header.getBoundingClientRect().bottom : 0) + 52 + 40;
      let cur: string | null = null;
      SECTIONS.forEach(([id]) => { const sec = page.querySelector('#' + id); if (sec && sec.getBoundingClientRect().top <= line) cur = id; });
      setActive(cur);
    };
    const onResize = () => { measure(); setNarrow(window.innerWidth <= 760); };
    window.addEventListener('scroll', markIndex, { passive: true });
    window.addEventListener('resize', onResize);
    markIndex();
    /* A deep link such as /education-fund/digital-access#da-vision is scrolled by the shared ScrollToTop before this
       page has set its scroll padding and before the web fonts have settled. Scroll again, once, after the fonts are
       ready (as on the Education Fund page). */
    let live = true;
    const hashId = window.location.hash.slice(1);
    if (hashId && SECTIONS.some(([id]) => id === hashId)) {
      document.fonts.ready.then(() => requestAnimationFrame(() => {
        const target = live ? page.querySelector('#' + hashId) : null;
        if (target) { measure(); target.scrollIntoView({ behavior: 'smooth' }); }
      }));
    }
    return () => {
      live = false;
      window.removeEventListener('scroll', markIndex);
      window.removeEventListener('resize', onResize);
      document.documentElement.style.scrollPaddingTop = '';
    };
  }, []);

  const s = STEPS[step];
  return (
    <div className="ab ef da" ref={rootRef}>
      {/* 1. Hero */}
      <section className="ab-hero ef-hero da-hero" aria-labelledby="da-h1"><div className="wrap"><div>
        <nav className="da-crumb" aria-label="Breadcrumb"><Link to="/education-fund">Education Fund</Link><span aria-hidden="true">/</span><span aria-current="page">Digital Access Initiative</span></nav>
        <h1 id="da-h1">World STEM Cup <em>Digital Access Initiative</em></h1>
        <p className="ab-lede">A proposed initiative of the World STEM Cup Education Fund to help students who lack access to computers and essential digital learning resources take part in STEM learning and competition.</p>
        <p className="da-lede2">Africa is the proposed initial focus region. The long-term mission is worldwide.</p>
        <a className="hw-jump" href="#da-vision">See the global vision</a>
      </div>
      <aside className="ef-status da-status" aria-labelledby="da-status-h"><h2 id="da-status-h">Initiative status</h2><dl>
        <div><dt>Program</dt><dd><PendTag t="Proposed" /><span>Not yet operational</span></dd></div>
        <div><dt>Initial focus</dt><dd><span className="da-strong">Africa</span><span>A proposed region, not an operational area</span></dd></div>
        <div><dt>Mission</dt><dd><span className="da-strong">Worldwide</span><span>In line with the 195-country vision</span></dd></div>
        <div><dt>Participants</dt><dd><span className="ef-none">None yet</span><span>Countries and schools are shown only once verified</span></dd></div>
        <div><dt>Equipment</dt><dd><span className="ef-none">Not yet accepted</span><span>Donation standards are being defined</span></dd></div>
      </dl></aside></div></section>

      {/* In-page index */}
      <nav className="ab-index" aria-label="On this page"><div className="wrap"><ol>
        {SECTIONS.map(([id, label], i) => (
          <li key={id}><a href={'#' + id} aria-current={active === id ? 'location' : undefined}><span>{'0' + (i + 1)}</span>{label}</a></li>
        ))}
      </ol></div></nav>

      {/* 2. Why access matters */}
      <section className="ab-sec da-why" id="da-why" aria-labelledby="da-why-h"><div className="wrap">
        <div className="da-why-grid"><div><Kicker n="01" label="Why access matters" /><h2 id="da-why-h">Talent is everywhere. Access is not.</h2>
          <p className="da-p">Studying, practising and taking part in STEM competition increasingly depend on a computer. Students without one can be capable and motivated, and still be left out.</p></div>
          <figure className="ef-quote da-quote"><blockquote>“While STEM talent exists everywhere, access to fair, visible, and internationally recognized platforms does not.”</blockquote><figcaption>World STEM Cup Education Foundation, Institutional Catalog</figcaption></figure>
          <figure className="da-art-fig"><HeroArt /></figure>
        </div>
        <h3 className="da-sub">What a computer makes possible</h3>
        <ul className="da-poss">
          {POSS.map((p) => <li key={p[0]}><Svg vb="0 0 48 48" cls="da-ic">{ICON[p[0]]}</Svg><h4>{p[1]}</h4><p>{p[2]}</p></li>)}
        </ul>
        {/* Future opportunities: what access could open up. Not programmes the initiative delivers. */}
        <div className="da-fo-wrap"><div className="da-fo-head"><h3 className="da-fo-h">Future learning opportunities</h3><PendTag t="Future · not yet offered" /></div>
          <p className="da-fo-note">Fields that a computer would open up for students. They describe what access could make possible; the initiative does not deliver programmes in these fields.</p>
          <ul className="da-fo">
            {FUTURE.map((f) => <li key={f[0]}><Svg vb="0 0 48 48" cls="da-ic">{ICON[f[0]]}</Svg><h4>{f[1]}</h4><p>{f[2]}</p></li>)}
          </ul></div>
      </div></section>

      {/* 3. Global vision map */}
      <section className="ab-sec da-vision" id="da-vision" aria-labelledby="da-vis-h"><div className="wrap">
        <div className="ab-why-head"><div><Kicker n="02" label="Global vision" /><h2 id="da-vis-h">From a first region to every region</h2></div>
          <p>The initiative is planned to begin in one region and grow with the World STEM Cup’s worldwide mission. The map shows intentions only: no country, school or partner is shown as taking part until that has been verified.</p></div>
        <div className="da-mapgrid">
          <figure className="da-map" data-view={view}>
            <div className="da-views" role="group" aria-label="Map view">
              <button type="button" data-v="focus" aria-pressed={view === 'focus'} onClick={() => setView('focus')}>Proposed initial focus</button>
              <button type="button" data-v="world" aria-pressed={view === 'world'} onClick={() => setView('world')}>Worldwide mission</button>
            </div>
            <div className="da-map-box"><svg className="da-dots" viewBox={view === 'focus' && narrow ? VB_AF : VB_ALL} role="img" aria-labelledby="da-map-t">
              <title id="da-map-t">World map. Africa is highlighted as the proposed initial focus region; the long-term mission covers the whole world. No participating countries are shown.</title>{dots}</svg></div>
            <figcaption id="da-map-out" aria-live="polite">{MAP_TXT[view]}</figcaption>
          </figure>
          <div className="da-layers"><h3>Map layers</h3>
            <ul className="da-lay-on">
              <li><span className="da-key da-key-af" aria-hidden="true"></span><div><b>Proposed initial focus region</b><span>Africa</span></div></li>
              <li><span className="da-key da-key-w" aria-hidden="true"></span><div><b>Worldwide mission</b><span>The 195-country vision, a goal not a result</span></div></li>
            </ul>
            <h4>Added only once verified</h4>
            <ul className="da-lay-off">
              {LAYERS_OFF.map((l) => <li key={l}><span className="da-key da-key-off" aria-hidden="true"></span><b>{l}</b><span className="ef-none">None yet</span></li>)}
            </ul>
            <p className="da-credit">Equal Earth projection. Made with Natural Earth (public domain).</p>
          </div>
        </div>
      </div></section>

      {/* 4. Areas of support */}
      <section className="ab-sec da-support" id="da-support" aria-labelledby="da-sup-h"><div className="wrap">
        <div className="ab-why-head"><div><Kicker n="03" label="Areas of support" /><h2 id="da-sup-h">Planned areas of support</h2></div>
          <p><PendTag t="Planned" /><br />Each area falls within an existing Education Fund category, so the initiative follows the fund’s allocation policy once it is approved.</p></div>
        <ul className="da-areas">
          {AREAS.map((a) => (
            <li key={a.title} className={a.planned ? 'da-future' : undefined}><Svg vb="0 0 48 48" cls="da-ic">{ICON[a.icon]}</Svg><h3>{a.title}</h3><p>{a.text}</p>
              {a.planned ? <PendTag t="Planned · future area" /> : <span className="da-cat">Education Fund category<b>{a.cat}</b></span>}</li>
          ))}
        </ul>
      </div></section>

      {/* 5. Proposed process */}
      <section className="ab-sec da-process" id="da-process" aria-labelledby="da-pro-h"><div className="wrap">
        <div className="ab-why-head"><div><Kicker n="04" label="How it could work" /><h2 id="da-pro-h">From a school’s needs to verified results</h2></div>
          <p><PendTag t="Proposed · not operational" /><br />A proposed process for review. It is not yet in operation, and each step will be confirmed before the initiative begins.</p></div>
        <ol className="da-steps">
          {STEPS.map((x, i) => (
            <li key={x.t}><button type="button" aria-pressed={i === step} aria-controls="da-step-out" data-s={i} onClick={() => setStep(i)}><span className="da-sn">{i + 1}</span><span className="da-st">{x.t}</span></button></li>
          ))}
        </ol>
        <div className="da-step-out" id="da-step-out" aria-live="polite">
          <span className="da-so-n">{'Step ' + (step + 1) + ' of 5 · proposed'}</span><h3>{s.t}</h3>
          <div className="da-so-grid"><div><h4>What would happen</h4><p>{s.what}</p></div>
            <div className="da-so-guard"><h4>Safeguard</h4><p>{s.guard}</p></div></div>
        </div>
      </div></section>

      {/* 6. Responsible approach */}
      <section className="ab-sec da-approach" aria-labelledby="da-app-h"><div className="wrap">
        <div className="ab-why-head"><div><span className="ab-kicker">Responsible approach</span><h2 id="da-app-h">How the initiative would work with schools</h2></div>
          <p>Principles that apply from the start, in line with the Foundation’s published governance.</p></div>
        <ul className="da-princ">
          {PRINCIPLES.map((p, i) => (
            <li key={p[0]}><span className="ef-cn">{'0' + (i + 1)}</span><h3>{p[0]}</h3><p>{p[1]}</p>{p[2] && <Link className="ps-link ef-link" to={p[2]}>{p[3]}</Link>}</li>
          ))}
        </ul>
      </div></section>

      {/* 7. Partner with us */}
      <section className="ab-sec da-partner" id="da-partner" aria-labelledby="da-par-h"><div className="wrap">
        <div className="ab-why-head"><div><Kicker n="05" label="Partner with us" /><h2 id="da-par-h">Support students without computers</h2></div>
          <p>Technology companies, educational institutions, sponsors and foundations are invited to express their interest at this early stage.</p></div>
        <ul className="da-aud">
          {AUDIENCES.map((a) => (
            <li key={a.t}><Svg vb="0 0 48 48" cls="da-ic">{ICON[a.icon]}</Svg><h3>{a.t}</h3><span className="da-aud-k">Could offer</span><ul>{a.items.map((x, i) => <li key={i}>{x}</li>)}</ul></li>
          ))}
        </ul>
        <div className="da-mail-row">
          <div className="sp-mail da-mail"><h3>Express your interest</h3><a className="sp-addr" href={'mailto:' + EMAIL}>{EMAIL}</a>
            <p>Please include:</p><ol><li>Organization name and country</li><li>Contact person</li><li>The kind of support you could offer</li><li>Any region of particular interest</li></ol>
            <a className="btn ab-btn-gold" href={'mailto:' + EMAIL}>Email the partnerships team</a></div>
          <div className="da-terms"><h3>At this stage</h3><ul>
            <li><b>Expressions of interest only.</b> Any arrangement remains subject to Foundation governance, academic independence and approved funding policies.</li>
            <li><b>Equipment donations are not yet accepted.</b> New and professionally refurbished computers will be considered once technical and security standards are defined.</li>
            <li><b>No payments or donations are taken on this website,</b> and no form collects your details.</li>
          </ul></div>
        </div>
      </div></section>

      {/* 8. Governance and transparency */}
      <section className="ab-sec ab-dark da-trans" id="da-transparency" aria-labelledby="da-tr-h"><div className="wrap">
        <div className="ab-two"><div><Kicker n="06" label="Transparency" /><h2 id="da-tr-h">Governed through the Education Fund</h2></div>
          <p>The initiative would be funded and reported through the Education Fund, under the same governance as the rest of the Foundation’s work.</p></div>
        <div className="ef-gr da-tr-grid">
          <div className="ef-col"><div className="ef-col-head"><h3>How support would flow</h3><span className="ef-kind">Proposed</span></div>
            <ol className="da-flow">
              <li><b>Sponsors and partners</b><span>Funding, and in future, equipment that meets the standards</span></li>
              <li><b>World STEM Cup Education Foundation</b><span>Restricted and unrestricted funds are kept separate</span></li>
              <li><b>Education Fund</b><span>Technology, materials and training categories</span></li>
              <li className="da-flow-end"><b>Digital Access Initiative</b><span>Share of the fund to be set</span></li>
            </ol></div>
          <div className="ef-col ef-ledger"><div className="ef-col-head"><h3>Initiative to date</h3><span className="ef-kind">Verified and reported only</span></div><table><caption className="sr-only">Digital Access Initiative results reported to date</caption><tbody>
            {LAYERS_OFF.map((r) => <tr key={r}><th scope="row">{r}</th><td><span className="ef-dash" aria-hidden="true"></span>Not yet reported</td></tr>)}
          </tbody></table><p className="ef-ledger-note">Shown here, and on the map, only once verified.</p></div>
        </div>
      </div></section>

      {/* 9. Closing */}
      <section className="ab-sec ef-close da-close" aria-labelledby="da-close-h"><div className="wrap"><div>
        <span className="ab-kicker">Digital Access Initiative</span><h2 id="da-close-h">Help close the access gap</h2>
        <p className="ef-close-p">Organizations that share this goal are invited to help shape the initiative from the start.</p></div>
        <div><div className="ab-cta"><a className="btn ab-btn-gold" href={'mailto:' + EMAIL}>Express your interest</a>
          <Link className="btn btn-secondary" to="/education-fund">Education Fund</Link></div>
          <nav className="ab-more" aria-label="Learn more">{MORE.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</nav>
        </div></div></section>
    </div>
  );
}
