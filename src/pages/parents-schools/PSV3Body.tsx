/* Parents & Schools page v3 body ("Institutional Premium"), visually approved by the Product Owner on 2026-12-14 (14:25 UTC).
   Ported faithfully from the frozen reference (redesign/website-release/parents-schools/approved-v3/ps-v3.js).
   Wording is the approved wording: claims that are not yet verified are shown as planned, proposed or to be confirmed.
   Public-release rules:
   - The internal TO CONFIRM markers are not rendered.
   - Links that promote registration (/register/school-admin, /register/teacher, /register/student) are not shown,
     because school registration is not promoted until its readiness is verified (PO instruction of 2026-12-16;
     same treatment as About C-2 and How It Works H-1). Set SHOW_REGISTRATION to true to restore them exactly as designed.
   - The "National Coordinators" learn-more link is not shown: that page has no production route yet.
   - PO wording corrections of 2026-12-17 (implementation only; the frozen design is unchanged):
     PS-N1 the closing heading reads "Get Ready to Participate", and Easy Setup says registration information will be
     announced once confirmed. PS-N2 no unconditional claims that participation is free: the cost card and the cost
     FAQ say "Participation terms will be announced in the official competition rules."
   All imagery is line illustration drawn in code: no photographs, no emoji. */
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
import '../how-it-works/how-v3.css';
import './ps-v3.css';

/* Registration links stay hidden until the PO approves promoting registration (see the header comment). */
const SHOW_REGISTRATION = false;

const PendTag = ({ t }: { t?: string }) => <span className="hw-tag pend">{t || 'To be confirmed'}</span>;
const Kicker = ({ n, label }: { n: string; label: string }) => <span className="ab-kicker">{n + ' — ' + label}</span>;
const Svg = ({ children, vb, cls }: { children: ReactNode; vb?: string; cls?: string }) => (
  <svg className={cls} viewBox={vb || '0 0 48 48'} aria-hidden="true" focusable="false">{children}</svg>
);

const ICONS: Record<string, ReactNode> = {
  shield: (<><path d="M24 5l15 6v11c0 10-7 17-15 21C16 39 9 32 9 22V11z" /><path d="M17 24l5 5 9-10" /></>),
  book: (<><path d="M24 13c-5-4-11-5-17-4v26c6-1 12 0 17 4 5-4 11-5 17-4V9c-6-1-12 0-17 4z" /><path d="M24 13v26" /></>),
  scales: (<><path d="M24 7v33M15 40h18M9 14h30" /><circle cx="24" cy="10" r="2.5" /><path d="M9 14l-5 11h10zM39 14l-5 11h10z" /></>),
  coin: (<><circle cx="24" cy="24" r="16" /><path d="M24 14v20M29 18.5c-1-1.5-3-2.5-5-2.5-3 0-5 1.6-5 3.9 0 5.2 10 2.6 10 7.8 0 2.4-2.2 4.1-5 4.1-2.5 0-4.5-1.1-5.4-2.7" /></>),
  cap: (<><path d="M4 19l20-9 20 9-20 9z" /><path d="M12 23v9c0 3 5.4 6 12 6s12-3 12-6v-9M44 19v12" /></>),
  globe: (<><circle cx="24" cy="24" r="17" /><ellipse cx="24" cy="24" rx="7.5" ry="17" /><path d="M7 24h34M10 15h28M10 33h28" /></>),
  team: (<><circle cx="16" cy="16" r="5" /><circle cx="32" cy="16" r="5" /><path d="M6 36c0-6 4.5-10 10-10s10 4 10 10M22 36c0-6 4.5-10 10-10s10 4 10 10" /></>),
  medal: (<><circle cx="24" cy="29" r="11" /><path d="M17 20L11 6h9l4 9M31 20l6-14h-9l-4 9" /><path d="M24 24l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" /></>),
};

const PARENTS: { icon: string; title: string; tag: ReactNode; text: string; link: [string, string] | null }[] = [
  { icon: 'shield', title: 'Safe Environment', tag: <PendTag t="Planned" />,
    text: 'Competitions are planned to be supervised by teachers, and personal information is not to be shared publicly.',
    link: ['/governance/data-protection-child-safety', 'Data Protection & Child Safety Statement'] },
  { icon: 'book', title: 'Academic Focus', tag: null,
    text: 'Questions are designed by educators. Your child learns while competing.',
    link: ['/governance/academic-independence', 'Academic Independence Statement'] },
  { icon: 'scales', title: 'Fair Competition', tag: <PendTag t="Proposed" />,
    text: 'Under the proposed format, students compete within their grade level, so everyone has an equal chance.',
    link: ['/how-it-works#hw-grades', 'Proposed grade bands'] },
  { icon: 'coin', title: 'Participation Costs', tag: <PendTag t="To be confirmed" />,
    text: 'Participation terms will be announced in the official competition rules.',
    link: null },
];
const SCHOOLS: [string, string, ReactNode][] = [
  ['Easy Setup', 'Registration information will be announced once it is confirmed. We provide all the tools you need.', <PendTag t="Opening to be confirmed" />],
  ['Curriculum Aligned', 'Questions are to be aligned with standard STEM curricula, under the Academic Council’s responsibility for curriculum alignment. Supports classroom learning.', <PendTag t="To be confirmed" />],
  ['Teacher Dashboard', 'Manage teams, track progress, and view results all in one place.', null],
  ['Recognition', 'Participating schools receive certificates and recognition for their students.', <PendTag t="To be confirmed" />],
];
const ROLES: [string, string][] = [['admin', 'School administrator'], ['wsc', 'World STEM Cup team'], ['teacher', 'Teacher'], ['student', 'Student'], ['parent', 'Parent or guardian']];
const STEPS: { r: string; title: string; text: string; link?: [string, string]; tag?: ReactNode }[] = [
  { r: 'admin', title: 'Register the school', text: 'A school administrator creates the school account.', link: ['/register/school-admin', 'Register your school'] },
  { r: 'wsc', title: 'Registration is reviewed', text: 'The World STEM Cup team reviews the registration. Review times will be confirmed before registration opens.', tag: <PendTag t="Timing to be confirmed" /> },
  { r: 'admin', title: 'Share the invite code', text: 'Once the school is approved, the administrator shares the school’s invite code with its teachers.' },
  { r: 'teacher', title: 'Teachers join', text: 'Teachers create their accounts with the school’s invite code.', link: ['/register/teacher', 'Join as a teacher'] },
  { r: 'student', title: 'Students join', text: 'Students join with the invite code from their teacher.', link: ['/register/student', 'Join as a student'] },
  { r: 'parent', title: 'A parent or guardian approves', text: 'Students under 18 will need approval from a parent or guardian. How approval is given will be confirmed before registration opens.', tag: <PendTag t="Planned" /> },
  { r: 'teacher', title: 'Teams are formed', text: 'Teachers form teams. The proposed format is 4 students + 1 teacher mentor.', tag: <PendTag t="Proposed" /> },
];
const WHY: [string, string, string][] = [
  ['cap', 'Educational', 'Builds real STEM skills'],
  ['globe', 'Global', 'Connect with students worldwide'],
  ['team', 'Teamwork', 'Learn to collaborate'],
  ['medal', 'Achievement', 'Earn recognition and rewards'],
];
const FAQ: [string, ReactNode][] = [
  ['Is it safe for my child?', <>Competitions are planned to be supervised by teachers, and personal information is not to be shared publicly. The <Link to="/governance/data-protection-child-safety">Data Protection &amp; Child Safety Statement</Link> sets out how student data is handled.</>],
  ['Does it cost anything?', 'Participation terms will be announced in the official competition rules.'],
  ['What grades can participate?', 'Currently, we support high school students in grades 9-12.'],
  ['How much time does it take?', 'Each competition round is expected to take about 30-45 minutes, and students would be able to participate during school hours. The round length will be set in the competition rules.'],
  ['How do students join?', <>A school administrator registers the school. Teachers and students then join with the school’s invite code. Students under 18 will need approval from a parent or guardian. <a href="#ps-start">See the steps</a>.</>],
];
const SECTIONS: [string, string][] = [['ps-parents', 'For parents'], ['ps-schools', 'For schools'], ['ps-start', 'Getting started'], ['ps-why', 'Why World STEM Cup'], ['ps-faq', 'Common questions']];
const MORE: [string, string][] = [['/how-it-works', 'How It Works'], ['/students/for-students', 'For students'], ['/students/study-practice', 'Study & Practice'], ['/education-fund', 'Education Fund']];

/* Swimlane: one lane per role, one column per step. */
const LW = 1000, X0 = 250, DX = 122, Y0 = 58, DY = 58;
const ROLE_IDS = ROLES.map((x) => x[0]);
const PTS = STEPS.map((st, i) => [X0 + i * DX, Y0 + ROLE_IDS.indexOf(st.r) * DY]);
const onOff = (base: string, r: string, role: string) => base + (role !== 'all' && r === role ? ' on' : '') + (role !== 'all' && r !== role ? ' off' : '');

function Lanes({ role }: { role: string }) {
  return (
    <Svg vb={'0 0 ' + LW + ' ' + (Y0 + 4 * DY + 30)} cls="ps-lanes">
      {ROLES.map((ro, r) => {
        const y = Y0 + r * DY;
        return (
          <g key={ro[0]} className={onOff('ps-lane', ro[0], role)} data-r={ro[0]}>
            <rect x="0" y={y - 24} width={LW} height="48" rx="2" />
            <text className="ps-ll" x="18" y={y + 4}>{ro[1].toUpperCase()}</text>
          </g>
        );
      })}
      {STEPS.map((_, i) => <text key={'c' + i} className="ps-cn" x={X0 + i * DX} y="20">{'0' + (i + 1)}</text>)}
      <polyline className="ps-route" points={PTS.map((p) => p[0] + ',' + p[1]).join(' ')} />
      {STEPS.map((st, i) => (
        <g key={'n' + i} className={onOff('ps-node', st.r, role)} data-r={st.r}>
          <circle cx={PTS[i][0]} cy={PTS[i][1]} r="15" />
          <text x={PTS[i][0]} y={PTS[i][1] + 4}>{i + 1}</text>
        </g>
      ))}
    </Svg>
  );
}

/* Teacher dashboard: a schematic drawing, labelled as an illustration (not a screenshot). */
function Board() {
  return (
    <Svg vb="0 0 400 260" cls="ps-board">
      <rect className="ps-b-frame" x="1" y="1" width="398" height="258" rx="4" /><path className="ps-b-rule" d="M1 34h398" />
      <circle className="ps-b-dot" cx="18" cy="17.5" r="3.5" /><circle className="ps-b-dot" cx="30" cy="17.5" r="3.5" /><circle className="ps-b-dot" cx="42" cy="17.5" r="3.5" />
      <text className="ps-b-tab on" x="78" y="22">TEAMS</text><text className="ps-b-tab" x="148" y="22">PROGRESS</text><text className="ps-b-tab" x="238" y="22">RESULTS</text>
      <path className="ps-b-under" d="M78 33h46" />
      {[0, 1, 2, 3].map((i) => {
        const y = 58 + i * 46;
        return (
          <Fragment key={'r' + i}>
            <rect className={'ps-b-row' + (i === 0 ? ' on' : '')} x="18" y={y - 16} width="190" height="36" rx="2" />
            <circle className="ps-b-av" cx="38" cy={y + 2} r="8" /><path className="ps-b-line" d={'M56 ' + (y - 2) + 'h' + (110 - i * 14) + 'M56 ' + (y + 7) + 'h' + (70 + i * 8)} />
          </Fragment>
        );
      })}
      {[62, 96, 74, 120, 88].map((h, i) => <rect key={'b' + i} className={'ps-b-bar' + (i === 3 ? ' on' : '')} x={236 + i * 30} y={220 - h} width="18" height={h} />)}
      <path className="ps-b-rule" d="M228 221h156" /><text className="ps-b-lab" x="306" y="244">ILLUSTRATION</text>
    </Svg>
  );
}

function roleSentence(r: string) {
  if (r === 'all') return '';
  const nums: number[] = [];
  STEPS.forEach((st, i) => { if (st.r === r) nums.push(i + 1); });
  const name = ROLES.filter((x) => x[0] === r)[0][1];
  return name + ': step' + (nums.length > 1 ? 's ' + nums.slice(0, -1).join(', ') + ' and ' + nums[nums.length - 1] : ' ' + nums[0]) + ' of 7.';
}

export default function PSV3Body() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [role, setRole] = useState('all');

  useEffect(() => {
    const page = rootRef.current;
    if (!page) return;
    /* The existing production header is the fixed <nav> that precedes this body in ParentsSchoolsPage. */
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
    /* A deep link such as /parents-schools#ps-start is scrolled by the shared ScrollToTop before this page has set its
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
    <div className="ab ps" ref={rootRef}>
      {/* 1. Hero */}
      <section className="ab-hero ps-hero" aria-labelledby="ps-h1"><div className="wrap"><div>
        <span className="ab-kicker">Parents &amp; Schools</span>
        <h1 id="ps-h1">For Parents &amp; Schools</h1>
        <p className="ab-lede">Everything you need to know about World STEM Cup. Safe, fair, and focused on learning.</p>
      </div>
      <nav className="ps-guide" aria-labelledby="ps-guide-h"><h2 id="ps-guide-h">Choose your guide</h2><ul>
        <li><a href="#ps-parents"><span className="ps-gn">01</span><span><b>For parents and guardians</b><small>Safety, academic focus, fairness and cost</small></span></a></li>
        <li><a href="#ps-schools"><span className="ps-gn">02</span><span><b>For schools and teachers</b><small>Setup, curriculum, dashboard and recognition</small></span></a></li>
        <li><a href="#ps-start"><span className="ps-gn">03</span><span><b>Getting started</b><small>Who does what, from registration to the first team</small></span></a></li>
      </ul></nav></div></section>

      {/* In-page index */}
      <nav className="ab-index" aria-label="On this page"><div className="wrap"><ol>
        {SECTIONS.map(([id, label], i) => (
          <li key={id}><a href={'#' + id} aria-current={active === id ? 'location' : undefined}><span>{'0' + (i + 1)}</span>{label}</a></li>
        ))}
      </ol></div></nav>

      {/* 2. For parents */}
      <section className="ab-sec ps-parents" id="ps-parents" aria-labelledby="ps-par-h"><div className="wrap">
        <div className="ab-why-head"><div><Kicker n="01" label="For parents" /><h2 id="ps-par-h">For Parents</h2></div>
          <p>What taking part involves for your child, and where each commitment is set out. Items marked as planned or to be confirmed are not yet final.</p></div>
        <ul className="ps-commit">
          {PARENTS.map((p) => (
            <li key={p.title}><Svg cls="ps-ic">{ICONS[p.icon]}</Svg><div><div className="ps-head"><h3>{p.title}</h3>{p.tag}</div><p>{p.text}</p>
              {p.link && <Link className="ps-link" to={p.link[0]}>{p.link[1]}</Link>}</div></li>
          ))}
        </ul>
        <p className="ps-contact"><span>Questions?</span> Contact your child’s teacher or school administrator.</p>
      </div></section>

      {/* 3. For schools */}
      <section className="ab-sec ps-schools" id="ps-schools" aria-labelledby="ps-sch-h"><div className="wrap">
        <div className="ab-why-head"><div><Kicker n="02" label="For schools" /><h2 id="ps-sch-h">For Schools</h2></div>
          <p>What a school needs to take part, and the tools the platform provides for teachers.</p></div>
        <div className="ps-sch-grid"><ol className="ps-sch">
          {SCHOOLS.map((x, i) => (
            <li key={x[0]}><span className="ps-num">{'0' + (i + 1)}</span><div><div className="ps-head"><h3>{x[0]}</h3>{x[2]}</div><p>{x[1]}</p></div></li>
          ))}
        </ol>
        <figure className="ps-board-fig"><Board /><figcaption><b>Teacher dashboard</b> A schematic drawing of the signed-in teacher area: teams, progress and results. Not a screenshot, and no real data.</figcaption></figure></div>
        {SHOW_REGISTRATION && <div className="ps-sch-cta"><Link className="btn btn-primary" to="/register/school-admin">Register Your School</Link><span>Registration is completed by a school administrator.</span></div>}
      </div></section>

      {/* 4. Getting started */}
      <section className="ab-sec ps-start" id="ps-start" aria-labelledby="ps-start-h" data-role={role}><div className="wrap">
        <div className="ab-why-head"><div><Kicker n="03" label="Getting started" /><h2 id="ps-start-h">From registration to the first team</h2></div>
          <p>How a school, its teachers, students and parents will take part, step by step. Select a role to see its part. The steps follow the registration process being prepared on the platform; registration is not yet open.</p></div>
        <div className="ps-roles" role="group" aria-labelledby="ps-roles-l"><span id="ps-roles-l">Show the steps for</span><div>
          <button type="button" data-r="all" aria-pressed={role === 'all' ? 'true' : 'false'} onClick={() => setRole('all')}>Everyone</button>
          {ROLES.map((ro) => <button key={ro[0]} type="button" data-r={ro[0]} aria-pressed={role === ro[0] ? 'true' : 'false'} onClick={() => setRole(ro[0])}>{ro[1]}</button>)}
        </div></div>
        <div className="ps-lanes-box"><Lanes role={role} /></div>
        <ol className="ps-steps">
          {STEPS.map((st, i) => {
            const cls = onOff('', st.r, role).trim();
            return (
              <li key={st.title} data-r={st.r} className={cls || undefined}><span className="ps-snum">{'STEP 0' + (i + 1)}</span><span className="ps-srole">{ROLES.filter((x) => x[0] === st.r)[0][1]}</span>
                <div className="ps-head"><h3>{st.title}</h3>{st.tag}</div><p>{st.text}</p>
                {SHOW_REGISTRATION && st.link && <Link className="ps-link" to={st.link[0]}>{st.link[1]}</Link>}</li>
            );
          })}
          <li className="ps-next"><span className="ps-snum">THEN</span><h3>The School Championship</h3><p>Teams take part in Stage 01 of the five-stage World STEM Cup.</p><Link className="ps-link" to="/how-it-works#hw-path">See the five stages</Link></li>
        </ol>
        <p className="ps-out" id="ps-role-out" aria-live="polite">{roleSentence(role)}</p>
      </div></section>

      {/* 5. Why World STEM Cup? */}
      <section className="ab-sec ab-dark ps-why" id="ps-why" aria-labelledby="ps-why-h"><div className="wrap">
        <Kicker n="04" label="Why World STEM Cup" /><h2 id="ps-why-h">Why World STEM Cup?</h2>
        <ul className="ps-why-list">
          {WHY.map((w) => <li key={w[1]}><Svg cls="ps-ic">{ICONS[w[0]]}</Svg><h3>{w[1]}</h3><p>{w[2]}</p></li>)}
        </ul>
      </div></section>

      {/* 6. Common questions */}
      <section className="ab-sec ps-faq" id="ps-faq" aria-labelledby="ps-faq-h"><div className="wrap">
        <div><Kicker n="05" label="Common questions" /><h2 id="ps-faq-h">Common Questions</h2>
          <p className="ps-faq-p">Short answers to what parents and schools ask most. Where a detail is still to be confirmed, the answer says so.</p>
          <p className="ps-faq-p">Questions? Contact your child’s teacher or school administrator.</p></div>
        <div className="ps-acc">
          {FAQ.map((f, i) => <details key={f[0]} open={i === 0}><summary><span>{f[0]}</span></summary><p>{f[1]}</p></details>)}
        </div>
      </div></section>

      {/* 7. Closing */}
      <section className="ab-sec ps-close" aria-labelledby="ps-close-h"><div className="wrap"><div>
        <span className="ab-kicker">Take part</span><h2 id="ps-close-h">Get Ready to Participate</h2>
        <p className="ps-close-p">A school administrator registers the school. Teachers and students then join with the school’s invite code.</p></div>
        <div><div className="ab-cta">{SHOW_REGISTRATION && <Link className="btn ab-btn-gold" to="/register/school-admin">Register your school</Link>}
          <Link className="btn btn-secondary" to="/governance/data-protection-child-safety">Data Protection &amp; Child Safety</Link></div>
          <nav className="ab-more" aria-label="Learn more">{MORE.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</nav>
        </div></div></section>
    </div>
  );
}
