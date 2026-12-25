/* Education Fund page v3 body ("Institutional Premium"), visually approved by the Product Owner on 2026-12-14
   (14:40 UTC, with six safeguards); the Digital Access band was approved with Digital Access Initiative v3 (15:36 UTC).
   Ported faithfully from the frozen reference (redesign/website-release/education-fund/approved-v3/ef-v3.js and the
   band helper in da-v3.js), in its public view.
   Rules kept from the approved design: goals are never shown as results; the fund is not described as operating; no
   donations, funded students, partnerships or financial results are stated; the original page's unverified impact
   figures stay withdrawn.
   Public-release rules:
   - The internal TO CONFIRM markers are not rendered.
   - The allocation percentages exist only in the internal review view of the design and are not part of this page
     (PO safeguard 2): the page shows the four categories and "allocation policy pending approval".
   - The two links to the Digital Access Initiative page (/education-fund/digital-access) are shown as designed: "About
     the initiative" in the band, marked "Proposed initiative · Not yet operational", and "Digital Access Initiative"
     under Technology. The page was released on 2026-12-17 (SHOW_DIGITAL_ACCESS_PAGE). The .ef-area-link style is in
     ./da-v3.css, which the Digital Access page imports into the shared stylesheet.
   - Nothing on this page collects data or payments: contact is by email to partners@worldstemcup.com only.
   PO decisions of 2026-12-17 (implementation only; the frozen design is unchanged):
   - EF-D1 the Digital Access page stays a separate release; its two links stay hidden until it is live. Superseded by
     the PO integration authorisation after the Digital Access release (2026-12-17): the two links are shown (above).
   - EF-W1 no unconditional promise of free participation: the goal tile that read "Free · for all students" keeps
     its place and layout ("Terms · to be announced", short enough to stay on one line at 320 px) and says
     "Participation terms will be announced in the official competition rules."
   - EF-T1 the provisional sponsorship tiers (amounts and benefits) are not shown until the Sponsors page and its
     commercial terms are approved (SHOW_SPONSORSHIP_TIERS).
   - EF-L1 "All benefits, by tier" is not shown until /sponsors#sp-tiers exists on the approved live Sponsors page.
   - EF-L2 the "Why fund World STEM Cup" button is not shown: that page has not been reviewed.
   - EF-L3 the Institutional Catalog PDF is not listed until its inconsistencies are corrected.
   - $1,000,000 tile (PO wording approval): one sentence added, "It is a proposed target, not money already raised,
     committed or distributed." The amount, the existing clarification and the tile layout are unchanged.
   - CT-3 (final decision) the whole "Foundation documents" block is not shown: the Why Fund PDF still promises free
     participation. D-20 (26 Dec): both PDFs are archived privately and removed from public/docs (SHOW_FOUNDATION_DOCUMENTS). With nothing to show, the
     right-hand column of Partner With Us is not rendered; the left column keeps its approved width.
   All imagery is line illustration drawn in code: no photographs, no emoji. */
import { useEffect, useRef, useState } from 'react';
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
import { DA_MAP } from './daMapData';

/* The Digital Access Initiative page is live, so its two approved links are shown (see the header comment). */
const SHOW_DIGITAL_ACCESS_PAGE = true;
const DA_HREF = '/education-fund/digital-access';
/* PO decisions EF-T1, EF-L1, EF-L2 and EF-L3 (2026-12-17); see the header comment. Each restores the approved design when true. */
const SHOW_SPONSORSHIP_TIERS = false;
const SHOW_SPONSORS_TIER_LINK = false;
const SHOW_WHY_FUND_PAGE = false;
const SHOW_INSTITUTIONAL_CATALOG = false;
const SHOW_FOUNDATION_DOCUMENTS = false; /* CT-3 */

const OkTag = ({ t }: { t: string }) => <span className="hw-tag ok">{t}</span>;
const PendTag = ({ t }: { t?: string }) => <span className="hw-tag pend">{t || 'To be confirmed'}</span>;
const Kicker = ({ n, label }: { n: string; label: string }) => <span className="ab-kicker">{n + ' — ' + label}</span>;
const Svg = ({ children, vb, cls }: { children: ReactNode; vb: string; cls?: string }) => (
  <svg className={cls} viewBox={vb} aria-hidden="true" focusable="false">{children}</svg>
);

/* Three-step illustrations (line drawings) */
const ART: Record<string, ReactNode> = {
  revenue: (<>
    <path className="l" d="M38 30h44v10c0 16-10 26-22 26S38 56 38 40z" /><path className="l" d="M38 36H28c0 10 5 16 12 17M82 36h10c0 10-5 16-12 17M60 66v14M46 90h28M50 80h20v10H50z" />
    <path className="g" d="M108 56h26" /><path className="g" d="M128 50l6 6-6 6" />
    <ellipse className="f" cx="172" cy="84" rx="22" ry="6" /><path className="l" d="M150 84v-8M194 84v-8" /><ellipse className="f" cx="172" cy="76" rx="22" ry="6" /><path className="l" d="M150 76v-8M194 76v-8" /><ellipse className="f" cx="172" cy="68" rx="22" ry="6" />
    <text className="pc" x="172" y="44">%</text>
  </>),
  schools: (<>
    <path className="l" d="M50 96V54l50-22 50 22v42" /><path className="l" d="M40 96h120M66 96V62M86 96V62M114 96V62M134 96V62M58 58h84" /><path className="l" d="M94 96V78h12v18" />
    <path className="g2" d="M100 6c-8 0-14 6-14 14 0 10 14 22 14 22s14-12 14-22c0-8-6-14-14-14z" /><circle className="gd" cx="100" cy="20" r="4.5" />
  </>),
  impact: (<>
    <path className="l" d="M28 96h144" /><path className="l" d="M44 92V60h56v32M38 96l6-4h56l6 4" /><path className="l" d="M52 68h40M52 76h28" />
    <path className="l" d="M120 92h40M122 86h36M124 80h32" /><path className="g2" d="M140 30v18l-12 22c-2 4 1 8 5 8h14c4 0 7-4 5-8l-12-22V30M134 30h12" /><path className="gd" d="M131 64h18l4 8c1 2 0 4-3 4h-20c-3 0-4-2-3-4z" />
  </>),
};
const STEPS: [string, string, string][] = [
  ['revenue', 'Revenue Allocation', 'A dedicated percentage of all World STEM Cup revenue is to be set aside for the Education Fund.'],
  ['schools', 'Partner Schools', 'We will identify schools in underserved communities that need support for STEM programs.'],
  ['impact', 'Direct Impact', 'Funds will go directly to equipment, training, and resources that help students learn.'],
];

const ICONS: Record<string, ReactNode> = {
  tech: (<><rect x="8" y="10" width="32" height="22" rx="2" /><path d="M4 38h40M18 32l-2 6M30 32l2 6" /></>),
  book: (<><path d="M24 13c-5-4-11-5-17-4v26c6-1 12 0 17 4 5-4 11-5 17-4V9c-6-1-12 0-17 4z" /><path d="M24 13v26" /></>),
  train: (<><rect x="6" y="8" width="36" height="22" rx="1" /><path d="M14 16h14M14 22h20" /><circle cx="16" cy="36" r="4" /><path d="M8 46c0-5 3.6-8 8-8s8 3 8 8M30 38l6-8" /></>),
  award: (<><circle cx="24" cy="18" r="11" /><path d="M17 27l-4 15 11-6 11 6-4-15" /><path d="M24 12l1.8 3.7 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z" /></>),
};
/* The four funding categories. No percentages: the allocation policy is pending approval (PO safeguard 2). */
const AREAS: { id: string; icon: string; title: string; desc: string }[] = [
  { id: 'tech', icon: 'tech', title: 'Technology', desc: 'Computers, tablets, and lab equipment' },
  { id: 'materials', icon: 'book', title: 'Materials', desc: 'Textbooks, supplies, and learning resources' },
  { id: 'training', icon: 'train', title: 'Training', desc: 'Teacher professional development' },
  { id: 'scholarships', icon: 'award', title: 'Scholarships', desc: 'Student competition support' },
];

const COMMIT: [string, string, string][] = [
  /* D-20: proposed principles, not established controls; the 2025 documents they were quoted from are archived. */
  ['Independent of funders', 'Donors and sponsors are not to influence competition content, scoring or outcomes.', 'Proposed principle'],
  ['Program before administration', 'Program services and administration are to be accounted for separately.', 'Proposed principle'],
  ['Restricted funds kept separate', 'Restricted and unrestricted funds are to be kept separate.', 'Proposed principle'],
  ['Open to review', 'Financial records are to be prepared so that they can be independently reviewed.', 'Proposed principle'],
];
const PARTNERS: [string, string][] = [
  ['Foundations & Philanthropic Organizations', 'Support educational equity at scale. Fund infrastructure that enables fair access to STEM recognition for students regardless of language or geography.'],
  ['Universities & Research Institutions', 'Identify emerging STEM talent from diverse global regions.'],
  ['Governments & Ministries of Education', 'Integrate World STEM Cup into national STEM strategies, while maintaining alignment with local curricula and standards.'],
  ['Corporate Partners', 'Align with a credible, academically governed educational initiative.'],
];
/* Foundation documents, in the demo's document order. D-20: both 2025 PDFs are archived and removed from public/docs;
   this list stays hidden (SHOW_FOUNDATION_DOCUMENTS = false) until approved replacements are published. */
const DOCS: [string, string, string][] = ([
  ['WSC_Institutional_Catalog.pdf', 'Institutional Catalog', 'About the organization · PDF'],
  ['WSC_Why_Fund_World_STEM_Cup.pdf', 'Why Fund World STEM Cup', 'For funders · PDF'],
] as [string, string, string][]).filter(([file]) => SHOW_INSTITUTIONAL_CATALOG || file !== 'WSC_Institutional_Catalog.pdf');
/* Sponsorship tiers: the shared, PROVISIONAL structure from the design's funding.js (same tiers and amounts as the
   existing Sponsors page). No tier, amount or benefit is approved yet; the page tags them "Provisional". */
const TIERS: { name: string; amount: string; benefits: string[] }[] = [
  { name: 'Platinum', amount: '$50,000+', benefits: ['Logo on main stage backdrop', 'Keynote speaking opportunity', 'VIP access to all events', 'Premium exhibition booth', 'All digital placements', 'Named scholarship program'] },
  { name: 'Gold', amount: '$25,000+', benefits: ['Logo on stage backdrop', 'Workshop hosting opportunity', 'Priority exhibition booth', 'Website & app logo placement', 'Social media features'] },
  { name: 'Silver', amount: '$10,000+', benefits: ['Logo on event banners', 'Standard exhibition booth', 'Website logo placement', 'Social media mentions', 'Newsletter recognition'] },
  { name: 'Bronze', amount: '$5,000+', benefits: ['Logo on website', 'Social media mention', 'Certificate of partnership', 'Event program listing'] },
];
const SECTIONS: [string, string][] = [['ef-mission', 'Mission'], ['ef-how', 'How the fund works'], ['ef-support', 'Where support goes'], ['ef-goals', 'Goals and results'], ['ef-partner', 'Partner with us']];
const MORE: [string, string][] = [['/sponsors', 'Sponsors'], ['/governance', 'Governance'], ['/about', 'About'], ['/how-it-works', 'How It Works']];
const EMAIL = 'partners@worldstemcup.com';

/* Digital Access band: the dot map cropped to Africa, the proposed initial focus region (as WSC.daBand in da-v3.js). */
const AF = new Set(DA_MAP.africa);
const BAND_VB = (() => {
  const b = [1e9, 1e9, -1e9, -1e9], d = DA_MAP.dots, pad = 6;
  for (let i = 0; i < d.length; i += 3) {
    if (!AF.has(d[i + 2])) continue;
    b[0] = Math.min(b[0], d[i]); b[1] = Math.min(b[1], d[i + 1]); b[2] = Math.max(b[2], d[i]); b[3] = Math.max(b[3], d[i + 1]);
  }
  return (b[0] - pad) + ' ' + (b[1] - pad) + ' ' + (b[2] - b[0] + 1 + pad * 2) + ' ' + (b[3] - b[1] + 1 + pad * 2);
})();
function DotMap() {
  const d = DA_MAP.dots, out: ReactNode[] = [];
  for (let i = 0; i < d.length; i += 3) {
    out.push(<circle key={i} cx={d[i] + 0.5} cy={d[i + 1] + 0.5} r="0.37" className={AF.has(d[i + 2]) ? 'af' : undefined} />);
  }
  return <svg className="da-dots da-mini" viewBox={BAND_VB} aria-hidden="true" focusable="false"><g>{out}</g></svg>;
}
function DaBand({ text }: { text: string }) {
  return (
    <aside className="da-band" aria-labelledby="da-band-h"><div className="da-band-map"><DotMap /></div>
      <div className="da-band-body"><span className="da-band-k">Proposed initiative <PendTag t="Not yet operational" /></span>
        <h3 id="da-band-h">World STEM Cup Digital Access Initiative</h3><p>{text}</p>
        {SHOW_DIGITAL_ACCESS_PAGE && <Link className="ps-link ef-link" to={DA_HREF}>About the initiative</Link>}</div></aside>
  );
}

export default function EFV3Body() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const page = rootRef.current;
    if (!page) return;
    /* The existing production header is the fixed <nav> that precedes this body in EducationFundPage. */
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
      /* The production footer is shorter than the demo's, so at the end of the page the last section can stop just
         short of the line; mark it there, as the approved demo does when its last index link is followed. */
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) cur = SECTIONS[SECTIONS.length - 1][0];
      setActive(cur);
    };
    window.addEventListener('scroll', markIndex, { passive: true });
    window.addEventListener('resize', measure);
    markIndex();
    /* A deep link such as /education-fund#ef-goals is scrolled by the shared ScrollToTop before this page has set its
       scroll padding and before the web fonts have settled. Scroll again, once, after the fonts are ready. */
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
      window.removeEventListener('resize', measure);
      document.documentElement.style.scrollPaddingTop = '';
    };
  }, []);

  return (
    <div className="ab ef" ref={rootRef}>
      {/* 1. Hero */}
      <section className="ab-hero ef-hero" aria-labelledby="ef-h1"><div className="wrap"><div>
        <span className="ab-kicker">Education Fund</span>
        <h1 id="ef-h1">World STEM Cup <em>Education Fund</em></h1>
        <p className="ab-lede">Every competition creates opportunity. A portion of our revenue is planned to go directly to expanding STEM education access for students around the world.</p>
        <a className="hw-jump" href="#ef-mission">Read the fund’s mission</a>
      </div>
      <aside className="ef-status" aria-labelledby="ef-status-h"><h2 id="ef-status-h">Fund status</h2><dl>
        <div><dt>Mission</dt><dd><OkTag t="Published" /><span>Set out on this page</span></dd></div>
        <div><dt>Revenue share</dt><dd><PendTag /><span>The percentage is to be set</span></dd></div>
        <div><dt>Allocation</dt><dd><PendTag t="Pending approval" /><span>Allocation policy pending approval</span></dd></div>
        <div><dt>Operation</dt><dd><PendTag /><span>Start date to be announced</span></dd></div>
        <div><dt>Results</dt><dd><span className="ef-none">None published yet</span><span>Shown only once verified</span></dd></div>
      </dl></aside></div></section>

      {/* In-page index */}
      <nav className="ab-index" aria-label="On this page"><div className="wrap"><ol>
        {SECTIONS.map(([id, label], i) => (
          <li key={id}><a href={'#' + id} aria-current={active === id ? 'location' : undefined}><span>{'0' + (i + 1)}</span>{label}</a></li>
        ))}
      </ol></div></nav>

      {/* 2. Mission */}
      <section className="ab-sec ef-mission" id="ef-mission" aria-labelledby="ef-mis-h"><div className="wrap">
        <div className="ef-mis-grid"><div><Kicker n="01" label="Mission" /><h2 id="ef-mis-h">Our Mission</h2>
          <p className="ef-mis-p">The World STEM Cup Education Fund exists to ensure that every student, regardless of where they live or their family’s financial situation, has access to quality STEM education. We believe that the next great scientist, engineer, or innovator could come from anywhere — and we’re committed to making sure they have the opportunity to shine.</p></div>
          <figure className="ef-problem"><span className="ef-flabel">The challenge</span><blockquote>Millions of talented students are excluded from advanced academic opportunities due to language barriers, geographic limitations, and lack of fair assessment systems.</blockquote>
            <figcaption>World STEM Cup</figcaption></figure></div>
        <figure className="ef-quote"><blockquote>“Education is the most powerful weapon which you can use to change the world.”</blockquote><figcaption>Attributed to Nelson Mandela</figcaption></figure>
      </div></section>

      {/* 3. How the fund works */}
      <section className="ab-sec ef-how" id="ef-how" aria-labelledby="ef-how-h"><div className="wrap">
        <div className="ab-why-head"><div><Kicker n="02" label="How the fund works" /><h2 id="ef-how-h">How the Fund Works</h2></div>
          <p><PendTag t="Planned process" /><br />The fund is designed to work in three steps. The share of revenue and how schools are selected will be published before the fund begins operating.</p></div>
        <ol className="ef-steps">
          {STEPS.map((s, i) => (
            <li key={s[0]}><figure><Svg vb="0 0 200 104" cls="ef-art">{ART[s[0]]}</Svg></figure><span className="ef-snum">{'STEP 0' + (i + 1)}</span><h3>{s[1]}</h3><p>{s[2]}</p></li>
          ))}
        </ol>
      </div></section>

      {/* 4. Where support goes */}
      <section className="ab-sec ef-support" id="ef-support" aria-labelledby="ef-sup-h"><div className="wrap">
        <div className="ab-why-head"><div><Kicker n="03" label="Where support goes" /><h2 id="ef-sup-h">Where Your Support Goes</h2></div>
          <p>Every dollar in the Education Fund is to be carefully allocated to maximize impact. Support will go to the four funding categories below; how it is divided between them will be set in the fund’s allocation policy, which is pending approval.</p></div>
        <div className="ef-sup-grid">
          {/* No percentages are published, only the policy status (PO safeguard 2). */}
          <figure className="ef-chart ef-policy"><div className="ef-chart-head"><h3>Allocation policy</h3><PendTag t="Pending approval" /></div>
            <p className="ef-chart-sub">No percentages are published until the allocation policy is approved.</p>
            <ol className="ef-pstep">
              <li><span className="ef-pn">1</span><div><h4>Funding categories</h4><p>Technology, materials, training and scholarships, as set out on this page.</p><OkTag t="Published" /></div></li>
              <li><span className="ef-pn">2</span><div><h4>Allocation policy</h4><p>How support is divided between the four categories.</p><PendTag t="Pending approval" /></div></li>
              <li><span className="ef-pn">3</span><div><h4>Spending reports</h4><p>Published once the fund is operating and its figures are verified.</p><PendTag t="Not yet reported" /></div></li>
            </ol></figure>
          <ul className="ef-areas">
            {AREAS.map((a) => (
              <li key={a.id} data-a={a.id}><Svg vb="0 0 48 48" cls="ef-ic">{ICONS[a.icon]}</Svg><div><h3>{a.title}</h3><p>{a.desc}</p>
                {SHOW_DIGITAL_ACCESS_PAGE && a.id === 'tech' && <Link className="ef-area-link" to={DA_HREF}>Digital Access Initiative</Link>}</div></li>
            ))}
          </ul>
        </div>
        <DaBand text="A proposed initiative of the Education Fund to help students who lack access to computers and essential digital learning resources. Africa is the proposed initial focus region; the long-term mission is worldwide." />
      </div></section>

      {/* 5. Goals and results */}
      <section className="ab-sec ab-dark ef-goals" id="ef-goals" aria-labelledby="ef-goals-h"><div className="wrap">
        <div className="ab-two"><div><Kicker n="04" label="Goals and results" /><h2 id="ef-goals-h">Goals and results</h2></div>
          <p>What we are working towards is kept apart from what has been achieved. Only verified, reported figures will ever appear as results.</p></div>
        <div className="ef-gr">
          <div className="ef-col"><div className="ef-col-head"><h3>Goals</h3><span className="ef-kind">Targets · not results</span></div>
            <h4 className="ef-ggroup">Education Fund <span>Direct support for students and schools</span></h4><ul className="ef-goal-list">
              <li><span className="ef-big ef-word">To be set</span><span className="ef-gl">fund budget</span><p>The Education Fund’s budget for direct student and school support has not been set. It is to come from a dedicated percentage of World STEM Cup revenue, once that percentage is decided.</p></li>
            </ul>
            <h4 className="ef-ggroup">World STEM Cup <span>The organization as a whole</span></h4><ul className="ef-goal-list">
              <li><span className="ef-big">$1,000,000</span><span className="ef-gl">a year</span><p>World STEM Cup’s annual institutional operating funding target: core personnel, academic governance, technology, facilities and compliance. It is an operating target for the organization as a whole, not the Education Fund’s budget. It is a proposed target, not money already raised, committed or distributed.</p><cite>World STEM Cup planning target</cite></li>
              <li><span className="ef-big">195</span><span className="ef-gl">countries</span><p>The long-term vision: students from every country able to take part.</p><cite>World STEM Cup vision</cite></li>
              {/* EF-W1: same policy as Parents & Schools (PS-N2); same layout as the "To be set" tile above. */}
              <li><span className="ef-big ef-word">Terms</span><span className="ef-gl">to be announced</span><p>Participation terms will be announced in the official competition rules.</p></li>
            </ul></div>
          <div className="ef-col ef-ledger"><div className="ef-col-head"><h3>Results to date</h3><span className="ef-kind">Verified and reported only</span></div><table><caption className="sr-only">Education Fund results reported to date</caption><tbody>
            {['Students supported', 'Schools supported', 'Countries reached', 'Funds distributed'].map((r) => (
              <tr key={r}><th scope="row">{r}</th><td><span className="ef-dash" aria-hidden="true"></span>Not yet reported</td></tr>
            ))}
          </tbody></table>
            <p className="ef-ledger-note">Results will be published here once the fund is operating and its figures have been verified.</p></div>
        </div>
      </div></section>

      {/* 6. Accountability */}
      <section className="ab-sec ef-commit" aria-labelledby="ef-com-h"><div className="wrap">
        <div className="ab-why-head"><div><span className="ab-kicker">Accountability</span><h2 id="ef-com-h">How support is governed</h2></div>
          <p><PendTag t="Proposed principles" /><br />Principles World STEM Cup proposes for donor, sponsor and partner support. They are not yet formally adopted.</p></div>
        <ul className="ef-commits">
          {COMMIT.map((c, i) => <li key={c[0]}><span className="ef-cn">{'0' + (i + 1)}</span><h3>{c[0]}</h3><p>{c[1]}</p><cite>{c[2]}</cite></li>)}
        </ul>
      </div></section>

      {/* 7. Partner with us */}
      <section className="ab-sec ef-partner" id="ef-partner" aria-labelledby="ef-par-h"><div className="wrap">
        <div className="ab-why-head"><div><Kicker n="05" label="Partner with us" /><h2 id="ef-par-h">Partner With Us</h2></div>
          <p>Are you a company, foundation, or individual who believes in the power of STEM education? Join us in our mission to make quality education accessible to every student on the planet.</p></div>
        <div className="ef-par-grid"><div><h3 className="ef-sub">Partnership opportunities</h3><ul className="ef-partners">
          {PARTNERS.map((p) => <li key={p[0]}><h4>{'For ' + p[0]}</h4><p>{p[1]}</p></li>)}
        </ul>
          <p className="ef-principle"><b>Partnership principle.</b> All partnerships are structured to maintain academic independence, governance integrity, and alignment with World STEM Cup’s educational purposes. <cite>Proposed principle</cite></p>
          <p className="ef-schools">Schools taking part: see <Link to="/parents-schools">Parents &amp; Schools</Link>.</p></div>
          {(SHOW_FOUNDATION_DOCUMENTS || SHOW_SPONSORSHIP_TIERS || SHOW_SPONSORS_TIER_LINK) && <div>
            {SHOW_FOUNDATION_DOCUMENTS && <><h3 className="ef-sub">Foundation documents</h3>
            <ul className="docs">
              {DOCS.map(([file, title, meta]) => (
                <li key={file}><a href={'/docs/' + file} target="_blank" rel="noopener"><span className="ic" aria-hidden="true">PDF</span><span><span className="t">{title}</span><span className="m">{meta}</span></span><span className="go">Open <span className="sr-only">(PDF, opens in a new tab)</span></span></a></li>
              ))}
            </ul></>}
            {SHOW_SPONSORSHIP_TIERS && <>
              <h3 className="ef-sub ef-sub2">Sponsorship opportunities</h3>
              <p className="ef-tier-note"><PendTag t="Provisional" /> Amounts and benefits are provisional until a single sponsorship structure is approved.</p><ul className="ef-tiers">
                {TIERS.map((t) => <li key={t.name}><div><b>{t.name}</b><span>{t.amount}</span></div><p>{t.benefits.slice(0, 3).join(' · ')}</p></li>)}
              </ul></>}
            {SHOW_SPONSORS_TIER_LINK && <Link className="ps-link ef-link" to="/sponsors#sp-tiers">All benefits, by tier</Link>}</div>}
        </div>
      </div></section>

      {/* 8. Closing */}
      <section className="ab-sec ef-close" aria-labelledby="ef-close-h"><div className="wrap"><div>
        <span className="ab-kicker">Get in touch</span><h2 id="ef-close-h">Become a Partner</h2>
        <p className="ef-close-p">Contact us at {EMAIL}</p></div>
        <div><div className="ab-cta"><a className="btn ab-btn-gold" href={'mailto:' + EMAIL}>Become a Partner</a>
          {SHOW_WHY_FUND_PAGE && <Link className="btn btn-secondary" to="/education-fund/why-fund-world-stem-cup">Why fund World STEM Cup</Link>}</div>
          <nav className="ab-more" aria-label="Learn more">{MORE.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</nav>
        </div></div></section>
    </div>
  );
}
