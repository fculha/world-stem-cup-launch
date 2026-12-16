/* How It Works page v3 body ("Institutional Premium"), visually approved by the Product Owner on 2026-12-14 (13:49 UTC).
   Ported faithfully from the frozen reference (redesign/website-release/how-it-works/approved-v3/how-v3.js).
   Wording is preserved from the original How It Works page; team and round wording from the homepage and
   Parents & Schools page. The five-stage structure is the PO-approved official model; operational details are
   shown as proposals ("To be confirmed"), never as final regulations.
   Public-release rules: the internal TO CONFIRM markers are not rendered (safeguard 1 of 2026-12-14), and the
   "Register your school" button and its note are not shown, because school registration is not promoted until
   its readiness is verified (PO instruction of 2026-12-16; same treatment as About decision C-2).
   All imagery is line illustration drawn in code. */
import { Fragment, useEffect, useRef, useState } from 'react';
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
import './how-v3.css';

const NAVY = '#101A32', GOLD = '#C5A46D', BLUE = '#477B9D';

/* Status labels: approved structure vs details still awaiting confirmation. */
const OkTag = () => <span className="hw-tag ok">Official structure</span>;
const TbcTag = ({ t }: { t?: string }) => <span className="hw-tag pend">{t || 'To be confirmed'}</span>;
const Kicker = ({ n, label }: { n: string; label: string }) => <span className="ab-kicker">{n + ' — ' + label}</span>;

const STAGES = [
  { name: 'School Championship', scope: 'Within your school', ring: 'SCHOOL',
    text: 'Teams form at your school. Compete against classmates to qualify for city-level competition.' },
  { name: 'City / Provincial Championship', scope: 'Your city or province', ring: 'CITY · PROVINCE',
    text: 'Top school teams compete against other schools in your city or province. Winners advance to the National Championship.' },
  { name: 'National Championship', scope: 'Your country', ring: 'NATIONAL',
    text: 'Represent your city or province at the national level. The best teams earn a place at the Continental Championship.' },
  { name: 'Continental Championship', scope: 'Your continent', ring: 'CONTINENTAL',
    text: 'National champions meet teams from across their continent.' },
  { name: 'World Championship', scope: 'The world', ring: 'WORLD',
    text: 'Compete against the brightest minds from around the globe. Champions are crowned.' },
];
const R = [40, 80, 120, 160, 200];
const RING_A = 38 * Math.PI / 180;
const RING_PTS = R.map((r) => [220 + r * Math.cos(RING_A), 220 + r * Math.sin(RING_A)]);

function ringCls(base: string, j: number, k: number) {
  return base + (j === k ? ' on' : '') + (j < k ? ' past' : '');
}

function Rings({ k }: { k: number }) {
  return (
    <svg className="hw-rings" viewBox="0 0 440 440" aria-hidden="true" focusable="false">
      {[4, 3, 2, 1, 0].map((j) => <circle key={j} className={ringCls('hw-ring', j, k)} data-k={j} cx="220" cy="220" r={R[j]} />)}
      <path d="M220 20V186" stroke={BLUE} strokeOpacity=".35" strokeDasharray="2 4" />
      <path d={'M220 220L' + RING_PTS[4][0].toFixed(1) + ' ' + RING_PTS[4][1].toFixed(1)} stroke={GOLD} strokeWidth="1.4" strokeDasharray="3 5" />
      <circle cx="220" cy="220" r="6" fill={GOLD} />
      {RING_PTS.map((p, j) => <circle key={j} className={ringCls('hw-node', j, k)} data-k={j} cx={p[0].toFixed(1)} cy={p[1].toFixed(1)} r="7" />)}
      <text className={ringCls('hw-rl', 0, k)} data-k={0} x="220" y="206">SCHOOL</text>
      {[1, 2, 3, 4].map((j) => <text key={j} className={ringCls('hw-rl', j, k)} data-k={j} x="220" y={220 - R[j] + 24}>{STAGES[j].ring}</text>)}
    </svg>
  );
}

const TEAM_ST = [[60, 150], [130, 150], [200, 150], [270, 150]];

function Team() {
  return (
    <svg viewBox="0 0 330 200" aria-hidden="true" focusable="false">
      {TEAM_ST.map((p) => <path key={'l' + p[0]} d={'M165 62L' + p[0] + ' ' + (p[1] - 18)} stroke={GOLD} strokeWidth="1.5" />)}
      <path d="M60 150H270" stroke={NAVY} strokeOpacity=".35" strokeDasharray="2 4" />
      <circle cx="165" cy="44" r="20" fill={GOLD} stroke={NAVY} strokeWidth="1.6" /><circle cx="165" cy="39" r="6" fill="none" stroke={NAVY} strokeWidth="1.6" /><path d="M154 55q11-10 22 0" fill="none" stroke={NAVY} strokeWidth="1.6" />
      {TEAM_ST.map((p) => (
        <Fragment key={'s' + p[0]}>
          <circle cx={p[0]} cy={p[1]} r="17" fill="#fff" stroke={NAVY} strokeWidth="1.6" /><circle cx={p[0]} cy={p[1] - 4} r="5" fill="none" stroke={NAVY} strokeWidth="1.5" /><path d={'M' + (p[0] - 9) + ' ' + (p[1] + 9) + 'q9-9 18 0'} fill="none" stroke={NAVY} strokeWidth="1.5" />
        </Fragment>
      ))}
      <text className="pl-mono" x="200" y="40" style={{ fill: '#8A6A32' }}>MENTOR</text>
      <text className="pl-mono" x="165" y="194" textAnchor="middle">4 STUDENTS</text>
    </svg>
  );
}

const CX = 110, CY = 104, CR = 72;
function pt(min: number, rr: number) {
  const a = (min / 60) * 2 * Math.PI - Math.PI / 2;
  return [(CX + rr * Math.cos(a)).toFixed(1), (CY + rr * Math.sin(a)).toFixed(1)];
}

function Clock() {
  const p30 = pt(30, CR), p45 = pt(45, CR);
  const ticks = [];
  for (let m = 0; m < 60; m += 5) {
    const a = pt(m, CR - 4), b = pt(m, CR - (m % 15 === 0 ? 14 : 9));
    ticks.push(<line key={m} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={NAVY} strokeWidth={m % 15 === 0 ? 1.8 : 1} />);
  }
  return (
    <svg viewBox="0 0 330 200" aria-hidden="true" focusable="false">
      <circle cx={CX} cy={CY} r={CR} fill="#fff" stroke={NAVY} strokeWidth="1.6" />
      {ticks}
      <path d={'M' + CX + ' ' + CY + 'L' + CX + ' ' + (CY - CR + 18) + 'A' + (CR - 18) + ' ' + (CR - 18) + ' 0 1 1 ' + pt(30, CR - 18).join(' ') + 'Z'} fill={GOLD} fillOpacity=".22" />
      <path d={'M' + pt(30, CR - 18).join(' ') + 'A' + (CR - 18) + ' ' + (CR - 18) + ' 0 0 1 ' + pt(45, CR - 18).join(' ') + 'L' + CX + ' ' + CY + 'Z'} fill={GOLD} fillOpacity=".5" />
      <line x1={CX} y1={CY} x2={p45[0]} y2={p45[1]} stroke={NAVY} strokeWidth="2" /><circle cx={CX} cy={CY} r="4" fill={NAVY} />
      <text className="pl-mono" x={+p30[0] + 2} y={+p30[1] + 16} textAnchor="middle">30</text><text className="pl-mono" x={+p45[0] - 16} y={+p45[1] + 4} textAnchor="end">45</text>
      <text className="pl-mono" x="214" y="84">PROPOSED</text><text className="hw-big" x="214" y="118">30–45</text><text className="pl-mono" x="214" y="138">MINUTES</text>
    </svg>
  );
}

const ICONS: Record<string, ReactNode> = {
  eye: (<><path d="M4 24s7-12 20-12 20 12 20 12-7 12-20 12S4 24 4 24z" /><circle cx="24" cy="24" r="6.5" /><circle cx="24" cy="24" r="2.2" fill={GOLD} stroke="none" /></>),
  shuffle: (<><path d="M5 14h8c9 0 12 20 21 20h9M37 28l6 6-6 6" /><path d="M5 34h8c3 0 5-2 7-5M27 19c2-3 4-5 7-5h9M37 8l6 6-6 6" stroke={GOLD} /></>),
  timer: (<><circle cx="24" cy="27" r="16" /><path d="M19 6h10M24 6v5M37 13l3-3" /><path d="M24 17v10l7 5" stroke={GOLD} /></>),
  verified: (<><path d="M24 5l15 6v11c0 10-7 17-15 21C16 39 9 32 9 22V11z" /><path d="M17 24l5 5 10-11" stroke={GOLD} /></>),
};
const MEASURES: [string, string, string][] = [
  ['Proctored Environment', 'Competitions are planned to be monitored, to ensure fair play and prevent unauthorized assistance.', 'eye'],
  ['Randomized Questions', 'Each team is planned to receive a unique set of questions, preventing answer sharing.', 'shuffle'],
  ['Time-Locked Rounds', 'Strict time limits are planned, so that all teams compete under the same conditions.', 'timer'],
  ['Verified Results', 'Scores are planned to be verified before advancement to the next level.', 'verified'],
];

const SECTIONS: [string, string][] = [['hw-path', 'The path'], ['hw-teams', 'Teams & rounds'], ['hw-grades', 'Grade-based fairness'], ['integrity', 'Integrity & fairness'], ['hw-fund', 'Education Fund']];
const GRADES = [9, 10, 11, 12];

export default function HowV3Body() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [stage, setStage] = useState(0);
  const [grade, setGrade] = useState<number | null>(null);

  useEffect(() => {
    const page = rootRef.current;
    if (!page) return;
    /* The existing production header is the fixed <nav> that precedes this body in HowItWorksPage. */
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
         short of the line; mark it there, as the approved demo does when its Education Fund link is followed. */
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) cur = SECTIONS[SECTIONS.length - 1][0];
      setActive(cur);
    };
    window.addEventListener('scroll', markIndex, { passive: true });
    window.addEventListener('resize', measure);
    markIndex();
    /* A deep link such as /how-it-works#integrity is scrolled by the shared ScrollToTop before this page has set its
       scroll padding and before the web fonts have settled, which leaves the section under the fixed header.
       Scroll again, once, after the fonts are ready (this page only; the shared component is unchanged). */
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

  const band = grade === null ? null : grade <= 10 ? 'a' : 'b';

  return (
    <div className="ab hw" ref={rootRef}>
      {/* 1. Hero */}
      <section className="ab-hero hw-hero" aria-labelledby="hw-h1"><div className="wrap"><div>
        <span className="ab-kicker">Competition Flow</span>
        <h1 id="hw-h1">How It Works</h1>
        <p className="ab-lede">From your school to the world stage. Follow the journey of a World STEM Cup competitor.</p>
        <a className="hw-jump" href="#hw-path">Follow the five stages</a>
      </div>
      <aside className="hw-glance" aria-labelledby="hw-glance-h"><h2 id="hw-glance-h">At a glance</h2>
        <div className="hw-g-block"><OkTag /><p className="hw-g-title">Five championship stages</p><ol className="hw-g-stages">
          {STAGES.map((st) => <li key={st.name}>{st.name}</li>)}
        </ol></div>
        <div className="hw-g-block"><TbcTag t="Proposed · to be confirmed" /><dl>
          <div><dt>Teams</dt><dd>4 students + 1 teacher mentor</dd></div>
          <div><dt>Grade bands</dt><dd>Grades 9–10 and 11–12</dd></div>
          <div><dt>Round length</dt><dd>About 30–45 minutes</dd></div>
          <div><dt>Advancement</dt><dd>Rules to be published</dd></div>
          <div><dt>Season 1</dt><dd>Dates to be announced</dd></div>
        </dl></div>
      </aside></div></section>

      {/* In-page index */}
      <nav className="ab-index" aria-label="On this page"><div className="wrap"><ol>
        {SECTIONS.map(([id, label], i) => (
          <li key={id}><a href={'#' + id} aria-current={active === id ? 'location' : undefined}><span>{'0' + (i + 1)}</span>{label}</a></li>
        ))}
      </ol></div></nav>

      {/* 2. The Path to Glory */}
      <section className="ab-sec hw-path" id="hw-path" aria-labelledby="hw-path-h"><div className="wrap">
        <div className="ab-why-head"><div><Kicker n="01" label="Competition flow" /><h2 id="hw-path-h">The Path to Glory</h2></div>
          <p>Five stages, each one wider than the last: from classmates at your own school to the brightest minds from around the globe. Select a stage to see where it sits on the path.</p></div>
        <div className="hw-status">
          <p><OkTag /><span>The five championship stages and their order are the approved World STEM Cup structure.</span></p>
          <p><TbcTag /><span>Season dates, and how many teams advance from each stage and on what basis, will be published in the competition rules.</span></p>
        </div>
        <div className="hw-path-grid">
          <figure className="hw-map" data-active={stage}><Rings k={stage} />
            <figcaption id="hw-map-cap" aria-live="polite"><span>{'Stage ' + (stage + 1) + ' of 5'}</span> <b>{STAGES[stage].name}</b> <span>{STAGES[stage].scope}</span></figcaption></figure>
          <div><ol className="hw-stages">
            {STAGES.map((st, i) => (
              <li key={st.name} data-k={i} className={stage === i ? 'on' : undefined}>
                <h3><button type="button" aria-pressed={stage === i ? 'true' : 'false'} data-k={i} onClick={() => setStage(i)}>
                  <span className="hw-snum">{'STAGE 0' + (i + 1)}</span> <span className="hw-sname">{st.name}</span> <span className="hw-sscope">{st.scope}</span>
                </button></h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol></div>
        </div>
      </div></section>

      {/* 3. Teams and rounds */}
      <section className="ab-sec hw-teams" id="hw-teams" aria-labelledby="hw-teams-h"><div className="wrap">
        <div className="ab-why-head"><div><Kicker n="02" label="Teams & rounds" /><h2 id="hw-teams-h">Teams and rounds</h2></div>
          <p><TbcTag t="Proposed format" /><br />The format below is described on the existing site. It is a proposal, not a final regulation, and will be confirmed in the competition rules before Season 1.</p></div>
        <div className="hw-pair">
          <figure className="hw-fig"><Team /><figcaption><div className="hw-fig-head"><h3>The team</h3><TbcTag t="Proposed" /></div><p>Form a team of 4 students + 1 mentor. Compete against other teams in your school.</p></figcaption></figure>
          <figure className="hw-fig"><Clock /><figcaption><div className="hw-fig-head"><h3>The round</h3><TbcTag t="Proposed" /></div><p>Each competition round is expected to take about 30–45 minutes. Students would be able to participate during school hours.</p></figcaption></figure>
        </div>
      </div></section>

      {/* 4. Grade-based fairness */}
      <section className="ab-sec hw-grades" id="hw-grades" aria-labelledby="hw-grades-h"><div className="wrap">
        <div><Kicker n="03" label="Grade-based fairness" /><h2 id="hw-grades-h">Grade-Based Fairness</h2>
          <p className="hw-intro">We believe in fair competition. Under the proposed format, students compete within their grade bands, ensuring everyone faces age-appropriate challenges and has an equal opportunity to succeed.</p>
          <blockquote className="hw-quote">Questions are to be carefully calibrated for each grade band, ensuring fair and meaningful competition for all participants.</blockquote></div>
        <div className="hw-bands-box">
          <div className="hw-box-head"><TbcTag t="Proposed grade bands" /><p>Which grades belong to each band will be confirmed in the competition rules.</p></div>
          <div className="hw-pick" role="group" aria-labelledby="hw-pick-l"><span id="hw-pick-l">Which grade are you in?</span><div>
            {GRADES.map((g) => <button key={g} type="button" data-g={g} aria-pressed={grade === g ? 'true' : 'false'} onClick={() => setGrade(g)}>{'Grade ' + g}</button>)}
          </div></div>
          <div className="hw-scale" aria-hidden="true">
            {GRADES.map((g) => {
              const cls = grade === null ? undefined : [grade === g ? 'on' : '', (g <= 10) === (grade <= 10) ? 'in' : ''].filter(Boolean).join(' ') || undefined;
              return <span key={g} data-g={g} className={cls}>{g}</span>;
            })}
          </div>
          <ol className="hw-bands">
            <li data-band="a" className={band === 'a' ? 'on' : undefined}><span className="hw-bl">Proposed band I</span><h3>Grades 9-10</h3><p>Foundation level challenges</p></li>
            <li data-band="b" className={band === 'b' ? 'on' : undefined}><span className="hw-bl">Proposed band II</span><h3>Grades 11-12</h3><p>Advanced level challenges</p></li>
          </ol>
          <p className="hw-band-out" id="hw-band-out" aria-live="polite">{grade === null ? 'Select a grade to see which proposed band it falls in.' : 'Under the proposed bands, Grade ' + grade + ' falls in Grades ' + (band === 'a' ? '9-10, with foundation level challenges.' : '11-12, with advanced level challenges.')}</p>
        </div>
      </div></section>

      {/* 5. Integrity and fairness (id kept as "integrity", as approved) */}
      <section className="ab-sec ab-dark hw-integrity" id="integrity" aria-labelledby="hw-int-h"><div className="wrap">
        <div className="ab-two"><div><Kicker n="04" label="Integrity & fairness" /><h2 id="hw-int-h">Integrity &amp; Fairness</h2></div>
          <p>World STEM Cup is being built on a foundation of trust and fair play. The integrity measures below are planned so that every competition is honest and every achievement is earned.</p></div>
        <ol className="hw-measures">
          {MEASURES.map((m, i) => (
            <li key={m[0]}><span className="hw-mnum">{'0' + (i + 1)}</span><svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">{ICONS[m[2]]}</svg><h3>{m[0]}</h3><p>{m[1]}</p></li>
          ))}
        </ol>
        <p className="hw-int-note"><TbcTag t="Planned measures" /><span>None of these measures is presented here as operating today. Which ones apply, and how, will be confirmed in the competition rules before Season 1.</span></p>
        <p className="hw-gov">How questions are kept independent and how student data is protected: <Link to="/governance/academic-independence">Academic Independence</Link><Link to="/governance/data-protection-child-safety">Data Protection &amp; Child Safety</Link><Link to="/governance">Governance overview</Link></p>
      </div></section>

      {/* 6. Education Fund */}
      <section className="ab-sec hw-fund" id="hw-fund" aria-labelledby="hw-fund-h"><div className="wrap"><div>
        <Kicker n="05" label="Education Fund" /><h2 id="hw-fund-h">Making STEM Accessible Worldwide</h2><TbcTag t="Planned" />
        <p className="hw-fund-p">A portion of every competition is planned to go to our Education Fund, to help students around the world access quality STEM education regardless of their background.</p></div>
        <div className="ab-invite-side"><div className="ab-cta"><Link className="btn ab-btn-gold" to="/education-fund">Learn About the Education Fund</Link></div>
          <nav className="ab-more" aria-label="Learn more"><Link to="/students/for-students">For students</Link><Link to="/students/study-practice">Study &amp; Practice</Link><Link to="/parents-schools">Parents &amp; Schools</Link><Link to="/about">About</Link></nav>
        </div></div></section>
    </div>
  );
}
