/* About page v3 body ("Institutional Premium"), provisionally approved by the Product Owner on 2026-12-14.
   Ported faithfully from the frozen reference (redesign/website-release/about/approved-v3/about-v3.js).
   Wording is preserved from the original About page. PO decisions of 2026-12-16 applied: C-1 (fact list),
   C-2 (no registration promotion), C-4 (self-hosted fonts). All imagery is line illustration drawn in code. */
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
import './about-v3.css';

const NAVY = '#101A32', NAVY2 = '#192742', GOLD = '#C5A46D', BLUE = '#477B9D';

function Globe() {
  return (
    <svg className="ab-globe" viewBox="0 0 480 480" aria-hidden="true" focusable="false">
      <g transform="rotate(-16 240 240)"><ellipse cx="240" cy="240" rx="228" ry="64" fill="none" stroke={GOLD} strokeOpacity=".3" strokeWidth="1.2" /></g>
      <circle cx="240" cy="240" r="170" fill={NAVY2} stroke={BLUE} strokeWidth="1.4" />
      {[29, 85, 131, 160].map((rx) => <ellipse key={rx} cx="240" cy="240" rx={rx} ry="170" fill="none" stroke={BLUE} strokeOpacity=".5" />)}
      <line x1="240" y1="70" x2="240" y2="410" stroke={BLUE} strokeOpacity=".5" />
      {[[0, 170], [58, 160], [-58, 160], [120, 120], [-120, 120], [154, 72], [-154, 72]].map(([dy, r]) => (
        <ellipse key={dy} cx="240" cy={240 + dy} rx={r} ry={(r * 0.14).toFixed(1)} fill="none" stroke={BLUE} strokeOpacity={dy === 0 ? '.85' : '.45'} />
      ))}
      <g transform="rotate(38 240 240)"><ellipse cx="240" cy="240" rx="212" ry="96" fill="none" stroke={BLUE} strokeOpacity=".8" strokeDasharray="2 6" /></g>
      <g transform="rotate(-16 240 240)"><path d="M12 240A228 64 0 0 0 468 240" fill="none" stroke={GOLD} strokeWidth="1.4" /><circle cx="354" cy="295.4" r="5" fill={GOLD} /></g>
      <text x="240" y="56" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="11" letterSpacing="1.5" fill="#7F93B0">90°N</text>
      <text x="240" y="432" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="11" letterSpacing="1.5" fill="#7F93B0">90°S</text>
    </svg>
  );
}

const RUNGS: [number, string, string][] = [];
[302, 315, 328].forEach((x0) => {
  [0, 50, 100, 150].forEach((d) => {
    const x = x0 + d, off = 45 * Math.abs(Math.sin(2 * Math.PI * (x - 290) / 100));
    RUNGS.push([x, (300 - off).toFixed(1), (300 + off).toFixed(1)]);
  });
});

function TreeNode({ x, y, label, on }: { x: number; y: number; label: string; on?: boolean }) {
  return (
    <>
      <circle cx={x} cy={y} r="14" fill={on ? '#F4EBDA' : '#fff'} stroke={NAVY} strokeWidth="1.5" />
      <text className="pl-node" x={x} y={y + 4}>{label}</text>
    </>
  );
}

function Plate() {
  return (
    <svg viewBox="0 0 520 400" role="img" aria-labelledby="ab-plate-title">
      <title id="ab-plate-title">Line drawings: a parabola with a tangent line, vector addition, a binary search tree and a DNA double helix</title>
      <defs>
        <pattern id="abGrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke={BLUE} strokeOpacity=".14" /></pattern>
        <marker id="abArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill={NAVY} /></marker>
        <marker id="abArrG" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#A88850" /></marker>
      </defs>
      <rect width="520" height="400" fill="#FCFBF8" /><rect width="520" height="400" fill="url(#abGrid)" />
      <path d="M260 16V384M16 200H504" stroke={GOLD} />
      {/* Mathematics: parabola and tangent */}
      <path d="M30 170H238" stroke={NAVY} strokeWidth="1.2" markerEnd="url(#abArr)" /><path d="M145 190V32" stroke={NAVY} strokeWidth="1.2" markerEnd="url(#abArr)" />
      <path d="M85 45Q145 285 205 45" fill="none" stroke={NAVY} strokeWidth="2" />
      <path d="M160 165L200 85" stroke={BLUE} strokeWidth="1.6" strokeDasharray="5 4" />
      <circle cx="175" cy="135" r="4.5" fill={GOLD} stroke={NAVY} />
      <text className="pl-it" x="212" y="54">y = x²</text><text className="pl-sm" x="186" y="160">f′(x) = 2x</text>
      <text className="pl-mono" x="24" y="192">MATHEMATICS</text>
      {/* Physics: vector addition */}
      <path d="M400 150L440 55M340 70L440 55" stroke="#5D6680" strokeDasharray="4 4" />
      <path d="M300 165L398 150" stroke={NAVY} strokeWidth="2" markerEnd="url(#abArr)" />
      <path d="M300 165L339 72" stroke={NAVY} strokeWidth="2" markerEnd="url(#abArr)" />
      <path d="M300 165L438 57" stroke="#A88850" strokeWidth="2.2" markerEnd="url(#abArrG)" />
      <circle cx="300" cy="165" r="3" fill={NAVY} />
      <text className="pl-it" x="352" y="178">a</text><text className="pl-it" x="304" y="112">b</text><text className="pl-it" x="394" y="124">a + b</text>
      <text className="pl-mono" x="284" y="192">PHYSICS</text>
      {/* Computer science: binary search tree, path to 6 highlighted */}
      <g strokeWidth="1.5"><path d="M130 240L180 290M180 290L205 340M80 290L55 340" stroke={NAVY} /><path d="M130 240L80 290L105 340" stroke={GOLD} strokeWidth="2.6" fill="none" /></g>
      <TreeNode x={130} y={240} label="8" on /><TreeNode x={80} y={290} label="3" on /><TreeNode x={180} y={290} label="10" />
      <TreeNode x={55} y={340} label="1" /><TreeNode x={105} y={340} label="6" on /><TreeNode x={205} y={340} label="14" />
      <text className="pl-mono" x="24" y="385">COMPUTER SCIENCE</text><text className="pl-mono" x="236" y="385" textAnchor="end" style={{ fill: '#8A6A32' }}>FIND 6</text>
      {/* Biology: DNA double helix */}
      <g stroke={GOLD} strokeWidth="1.5">{RUNGS.map(([x, y1, y2]) => <line key={x} x1={x} y1={y1} x2={x} y2={y2} />)}</g>
      <path d="M290 300C307.5 241.5 322.5 241.5 340 300C357.5 358.5 372.5 358.5 390 300C407.5 241.5 422.5 241.5 440 300C457.5 358.5 472.5 358.5 490 300" fill="none" stroke={NAVY} strokeWidth="2" />
      <path d="M290 300C307.5 358.5 322.5 358.5 340 300C357.5 241.5 372.5 241.5 390 300C407.5 358.5 422.5 358.5 440 300C457.5 241.5 472.5 241.5 490 300" fill="none" stroke={BLUE} strokeWidth="2" />
      <text className="pl-mono" x="284" y="385">BIOLOGY</text><text className="pl-mono" x="496" y="385" textAnchor="end">A–T · C–G</text>
      <text className="pl-mono" x="496" y="32" textAnchor="end" style={{ fill: '#8A6A32' }}>PL. I</text>
    </svg>
  );
}

const ICONS: Record<string, ReactNode> = {
  climate: (<><circle cx="31" cy="15" r="6" /><path d="M31 4v3M31 23v3M20 15h3M39 15h3M23.2 7.2l2.1 2.1M36.7 20.7l2.1 2.1M38.8 7.2l-2.1 2.1M25.3 20.7l-2.1 2.1" /><path d="M4 36c4-5 8-5 12 0s8 5 12 0 8-5 12 0" /><path d="M4 43c4-4 8-4 12 0s8 4 12 0 8-4 12 0" stroke={GOLD} /></>),
  ai: (<><path d="M9 12L24 24M9 36L24 24M24 24L39 12M24 24L39 36M9 12V36M39 12V36" /><circle cx="9" cy="12" r="3.5" fill="#fff" /><circle cx="9" cy="36" r="3.5" fill="#fff" /><circle cx="39" cy="12" r="3.5" fill="#fff" /><circle cx="39" cy="36" r="3.5" fill="#fff" /><circle cx="24" cy="24" r="4.5" fill={GOLD} stroke={GOLD} /></>),
  space: (<><circle cx="17" cy="31" r="9" /><ellipse cx="17" cy="31" rx="15" ry="5" transform="rotate(-20 17 31)" /><path d="M27 19Q34 10 42 6" stroke={GOLD} strokeDasharray="2 3" /><circle cx="42" cy="6" r="2.2" fill={GOLD} stroke="none" /></>),
  defense: (<><circle cx="29" cy="30" r="12" /><ellipse cx="29" cy="30" rx="5" ry="12" /><path d="M17 30h24" /><circle cx="7" cy="8" r="3" /><path d="M10 10l7 5q6 4 18-9" stroke={GOLD} strokeDasharray="2 3" /></>),
  security: (<><circle cx="18" cy="19" r="9" /><circle cx="30" cy="19" r="9" /><circle cx="24" cy="30" r="9" /><circle cx="24" cy="23" r="2.2" fill={GOLD} stroke="none" /></>),
};

const CHALLENGES: [string, string, string][] = [
  ['Climate & Energy', 'Physics · Chemistry · Data', 'climate'],
  ['Artificial Intelligence', 'Computer science · Mathematics', 'ai'],
  ['Space Exploration', 'Physics · Engineering', 'space'],
  ['Planetary Defense', 'Astronomy · Mathematics', 'defense'],
  ['Global Security', 'Systems thinking · Ethics', 'security'],
];

/* Star field: the same seeded sequence as the reference, so the drawing is identical. */
const STARS: { x: string; y: string; r: number; o: string }[] = [];
(() => {
  let seed = 7;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (let i = 0; i < 70; i++) {
    const x = rnd() * 1200, y = rnd() * 340;
    const limb = Math.abs(x - 300) < 1400 ? 1700 - Math.sqrt(1400 * 1400 - (x - 300) * (x - 300)) : 9999;
    if (y < limb - 18) {
      const r = rnd() < 0.2 ? 1.4 : 0.9;
      const o = (0.25 + rnd() * 0.35).toFixed(2);
      STARS.push({ x: x.toFixed(0), y: y.toFixed(0), r, o });
    }
  }
})();

function Orbit() {
  return (
    <svg className="ab-orbit" viewBox="0 0 1200 360" aria-hidden="true" focusable="false">
      {STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" fillOpacity={s.o} />)}
      <circle cx="300" cy="1700" r="1412" fill="none" stroke={BLUE} strokeOpacity=".35" />
      <defs><linearGradient id="abEarth" gradientUnits="userSpaceOnUse" x1="0" y1="250" x2="0" y2="360"><stop offset="0" stopColor={NAVY2} /><stop offset="1" stopColor={NAVY} /></linearGradient></defs>
      <circle cx="300" cy="1700" r="1400" fill="url(#abEarth)" stroke={BLUE} strokeWidth="1.2" />
      <path d="M8 300C105 283 201 270 300 250C399 230 500 205 600 180C700 155 805 123 900 100C995 77 1080 60 1160 44" fill="none" stroke={GOLD} strokeWidth="1.6" strokeDasharray="3 7" />
      <circle cx="1172" cy="40" r="12" fill="none" stroke={GOLD} strokeWidth="1.4" />
      {([[8, 300, true], [300, 250, false], [600, 180, false], [900, 100, false]] as [number, number, boolean][]).map(([x, y, first]) => (
        <circle key={x} cx={x} cy={y} r="7" fill={first ? GOLD : NAVY} stroke={GOLD} strokeWidth="1.6" />
      ))}
    </svg>
  );
}

const NET_C = [[105, 85], [315, 85], [105, 215], [315, 215]], NET_D = [[0, -32], [32, 0], [0, 32], [-32, 0]];
const NET_POINTS = NET_C.map((c) => NET_D.map((d) => [c[0] + d[0], c[1] + d[1]]));
const NET_INTRA = NET_POINTS.map((p) => 'M' + p[0] + 'L' + p[1] + 'L' + p[2] + 'L' + p[3] + 'Z M' + p[0] + 'L' + p[2] + ' ').join('');

function Network() {
  return (
    <svg viewBox="0 0 420 300" aria-hidden="true" focusable="false">
      <path d={NET_INTRA} fill="none" stroke={NAVY} strokeWidth="1.6" strokeOpacity=".8" />
      <path className="ab-net-inter" d="M137 85H283M105 117V183M315 117V183M137 215H283" stroke={GOLD} strokeWidth="2" />
      <g className="ab-net-center">
        <path d="M210 150L137 85M210 150L283 85M210 150L137 215M210 150L283 215" stroke={GOLD} strokeWidth="2" />
        <circle cx="210" cy="150" r="12" fill={GOLD} stroke={NAVY} strokeWidth="1.8" />
        <rect x="152" y="168" width="116" height="17" fill="#fff" /><text className="pl-mono" x="210" y="180" textAnchor="middle" style={{ fill: '#8A6A32' }}>SHARED CHALLENGE</text>
      </g>
      {NET_POINTS.flat().map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r="7.5" fill="#fff" stroke={NAVY} strokeWidth="1.8" />)}
      {NET_C.map((c, k) => <text key={k} className="pl-mono" x={c[0]} y={k < 2 ? c[1] - 46 : c[1] + 56} textAnchor="middle">SCHOOL TEAM</text>)}
    </svg>
  );
}

const SECTIONS: [string, string][] = [['ab-who', 'Who we are'], ['ab-why', 'Why we exist'], ['ab-space', 'The Space Age'], ['ab-purpose', 'Greater purpose'], ['ab-vision', 'Our vision'], ['ab-invite', 'Our invitation']];
const NET_TEXT = {
  apart: 'Today: school teams compete, each working within its own team.',
  together: 'Tomorrow: the same students, working as one international team on a shared challenge.',
};

const Kicker = ({ n, label }: { n: string; label: string }) => <span className="ab-kicker">{n} — {label}</span>;

export default function AboutV3Body() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [net, setNet] = useState<'apart' | 'together'>('apart');

  useEffect(() => {
    const page = rootRef.current;
    if (!page) return;
    /* The existing production header is the fixed <nav> that precedes this body in AboutPage. */
    const header = page.parentElement?.querySelector(':scope > nav') as HTMLElement | null;
    const measure = () => {
      const h = header ? Math.round(header.getBoundingClientRect().height) : 0;
      const sticky = window.innerWidth > 860;
      page.style.setProperty('--ab-top', h + 'px');
      document.documentElement.style.scrollPaddingTop = (h + (sticky ? 52 : 0) + 16) + 'px';
      return h;
    };
    const h = measure();
    window.addEventListener('resize', measure);
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-' + (h + 80) + 'px 0px -55% 0px' });
    SECTIONS.forEach(([id]) => { const el = page.querySelector('#' + id); if (el) obs.observe(el); });
    return () => {
      obs.disconnect();
      window.removeEventListener('resize', measure);
      document.documentElement.style.scrollPaddingTop = '';
    };
  }, []);

  return (
    <div className="ab" ref={rootRef}>
      {/* 1. Hero */}
      <section className="ab-hero" aria-labelledby="ab-h1"><div className="wrap"><div>
        <span className="ab-kicker">About World STEM Cup</span>
        <h1 id="ab-h1">One World, <br /><em>One Future</em></h1>
        <p className="ab-lede">We are a global community bringing students from every corner of the world to the same table of ideas. Our languages, cultures and countries may be different — but our curiosity, intelligence and future are shared.</p>
        <blockquote className="ab-motto">“All students of the world are brothers and sisters.”</blockquote>
      </div><Globe /></div></section>

      {/* In-page index */}
      <nav className="ab-index" aria-label="On this page"><div className="wrap"><ol>
        {SECTIONS.map(([id, label], i) => (
          <li key={id}><a href={'#' + id} aria-current={active === id ? 'location' : undefined}><span>{'0' + (i + 1)}</span>{label}</a></li>
        ))}
      </ol></div></nav>

      {/* 2. Who we are */}
      <section className="ab-sec ab-who" id="ab-who" aria-labelledby="ab-who-h"><div className="wrap"><div>
        <Kicker n="01" label="Who we are" /><h2 id="ab-who-h">More than a competition</h2>
        <p className="ab-big">World STEM Cup is not just a competition. It is a platform designed to prepare the next generation not only to solve problems, but to <strong>solve them together</strong>.</p>
        <dl className="ab-brief">
          <div><dt>Who takes part</dt><dd>Secondary-school students. Eligibility will be set out in the official competition rules.</dd></div>
          <div><dt>How</dt><dd>School teams. Team composition and the role of teacher mentors will be set out in the official competition rules.</dd></div>
          <div><dt>The path</dt><dd>From the School Championship to the World Championship.</dd></div>
          <div><dt>Our goal</dt><dd>A competition open to students in all 195 countries — a long-term target, not yet achieved</dd></div>
        </dl></div>
        <figure className="ab-plate"><Plate /><figcaption><span>Illustration: the shared language of science across mathematics, physics, computer science and biology.</span><b>Plate I</b></figcaption></figure>
      </div></section>

      {/* 3. Why we exist */}
      <section className="ab-sec ab-why" id="ab-why" aria-labelledby="ab-why-h"><div className="wrap">
        <div className="ab-why-head"><div><Kicker n="02" label="Why we exist" /><h2 id="ab-why-h">The challenges of the future will not stop at borders</h2></div>
          <p>The students of today will become tomorrow’s scientists, engineers, explorers and leaders. The challenges they will face include:</p></div>
        <ol className="ab-challenges">
          {CHALLENGES.map(([title, fields, icon], i) => (
            <li key={icon}><span className="ab-ch-num">{'0' + (i + 1)}</span><svg className="ab-ch-ic" viewBox="0 0 48 48" aria-hidden="true" focusable="false">{ICONS[icon]}</svg><h3>{title}</h3><span className="ab-ch-fields">{fields}</span></li>
          ))}
        </ol>
        <div className="ab-capacities"><p className="lead">These challenges cannot be solved by one nation alone. They require a generation that already knows how to:</p><ol>
          {['Collaborate across cultures', 'Trust one another', 'Think critically under pressure', 'Act as one human civilization'].map((t, i) => <li key={t}><span>{['i', 'ii', 'iii', 'iv'][i]}</span>{t}</li>)}
        </ol></div>
      </div></section>

      {/* 4. Space Age */}
      <section className="ab-sec ab-space ab-dark" id="ab-space" aria-labelledby="ab-space-h"><div className="wrap">
        <div className="ab-two"><div><Kicker n="03" label="The Space Age" /><h2 id="ab-space-h">Preparing for the Space Age</h2></div>
          <p>As humanity moves deeper into the Space Age, new questions will emerge — not just scientific ones, but ethical and cooperative ones:</p></div>
        <ol className="ab-questions">
          {['How do we protect Earth?', 'How do we share space responsibly?', 'How do we prevent future conflicts beyond our planet?'].map((q, i) => <li key={q}><span>QUESTION {i + 1}</span><p>{q}</p></li>)}
        </ol>
        <p className="ab-training">World STEM Cup is a training ground for the future. Here, students challenge their minds, sharpen their problem-solving skills and learn how to work as international teams.</p>
        <Orbit />
        <ol className="ab-mission">
          {[['Today', 'Solving mathematics and physics problems'], ['Tomorrow', 'Deep space missions'], ['Future', 'Planetary protection'], ['Beyond', 'Technologies not yet imagined']].map(([when, what], i) => (
            <li key={when}><span className="t">{'0' + (i + 1)}</span><b>{when}</b><p>{what}</p></li>
          ))}
        </ol>
        <div className="ab-answer"><span className="ab-kicker">The answer</span><p>If humanity ever faces major challenges in space — whether competition, conflict or survival itself — the answer will not be fear. The answer will be <strong>unity, intelligence and cooperation</strong>. And those values must be learned early.</p></div>
      </div></section>

      {/* 5. Greater purpose */}
      <section className="ab-sec ab-purpose" id="ab-purpose" aria-labelledby="ab-purpose-h"><div className="wrap"><div>
        <Kicker n="04" label="Greater purpose" /><h2 id="ab-purpose-h">Competition with a greater purpose</h2>
        <div className="ab-pair">
          <div><h3>Yes, we compete.</h3><p>But we compete to grow — not to divide. Students here do not see each other as enemies. They see each other as <em>future teammates</em>.</p></div>
          <div><h3>Tomorrow’s partners</h3><p>A teammate you solve problems with today may one day stand beside you on an international research team, in a global mission control room, or even beyond Earth itself.</p></div>
        </div><Link className="link-arrow" to="/how-it-works">How the competition works</Link></div>
        <figure className={'ab-network' + (net === 'together' ? ' together' : '')} id="ab-net">
          <div className="ab-toggle" role="group" aria-label="Show">
            <button type="button" aria-pressed={net === 'apart'} onClick={() => setNet('apart')}>Competing teams</button>
            <button type="button" aria-pressed={net === 'together'} onClick={() => setNet('together')}>One team</button>
          </div>
          <Network />
          <figcaption><span id="ab-net-text" aria-live="polite">{NET_TEXT[net]}</span><b>Illustration</b></figcaption>
        </figure>
      </div></section>

      {/* 6. Vision */}
      <section className="ab-sec ab-vision" id="ab-vision" aria-labelledby="ab-vision-h"><div className="wrap">
        <Kicker n="05" label="Our vision" /><h2 id="ab-vision-h">Our vision</h2>
        <p className="ab-vision-intro">We are building more than winners. We are building:</p>
        <ol className="ab-builders">
          {['Thinkers', 'Innovators', 'Collaborators', 'Future Guardians'].map((w, i) => <li key={w}><span>{'0' + (i + 1)}</span><b>{w}</b></li>)}
        </ol>
        <div className="ab-lesson"><p>World STEM Cup is where young minds begin learning the most important lesson of all:</p><blockquote>The future belongs to those who can think together.</blockquote></div>
      </div></section>

      {/* 7. Invitation (C-2: no registration promotion; the catalog is the single primary action) */}
      <section className="ab-sec ab-invite ab-dark" id="ab-invite" aria-labelledby="ab-invite-h"><div className="wrap"><div>
        <Kicker n="06" label="Our invitation" /><h2 id="ab-invite-h" className="sr-only">Our invitation</h2>
        <p className="ab-invite-lines"><span>If you are <em>curious</em>,</span><span>if you <em>love learning</em>,</span><span>if you believe that <em>intelligence is strongest when it is shared</em>,</span><span className="belong">then you belong here.</span></p></div>
        <div className="ab-invite-side"><p>Because the future of Earth — and the future beyond it — will be written by those who learn today how to stand together tomorrow.</p>
          <div className="ab-cta"><a className="btn ab-btn-gold" href="/docs/WSC_Institutional_Catalog.pdf" target="_blank" rel="noopener">Institutional Catalog (PDF)<span className="sr-only"> (opens in a new tab)</span></a></div>
          <nav className="ab-more" aria-label="Learn more"><Link to="/how-it-works">How it works</Link><Link to="/students/for-students">For students</Link><Link to="/parents-schools">Parents &amp; Schools</Link><Link to="/governance">Governance</Link></nav>
        </div></div></section>
    </div>
  );
}
