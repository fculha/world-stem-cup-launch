import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';
import './home-v11.css';
import PracticeQuestionCard from './PracticeQuestionCard';
import { HOME_SUBJECTS } from './practicePool';
import { REGISTRATION_CLOSED_TITLE, REGISTRATION_CLOSED_TEXT } from '../../config/registration';

/* Homepage body, Navigation v1.1 design (Product Owner corrective directive "Homepage Design Implementation", 2026-12-19).
   Layout, section order, typography and spacing follow the Navigation v1.1 clean demo (js/pages.js home route with the
   js/nav-v1.js hero). Wording is the corrected public wording of the Homepage Integrity work (f1aac13): no participant
   figures, dates, scholarships, prizes, sponsor agreements, operating AI proctoring or open registration are stated.
   Every style is scoped to .wsc-home (home-v11.css), so nothing here can change another page. */

const HERO_SIZES = '(min-width: 1024px) min(52vw, 900px), calc(100vw - 32px)';

/* Stage names and texts: word for word from the approved How It Works page, as on f1aac13. */
const STAGES = [
  ['School Championship', 'Teams form at your school. Compete against classmates to qualify for city-level competition.'],
  ['City / Provincial Championship', 'Top school teams compete against other schools in your city or province. Winners advance to the National Championship.'],
  ['National Championship', 'Represent your city or province at the national level. The best teams earn a place at the Continental Championship.'],
  ['Continental Championship', 'National champions meet teams from across their continent.'],
  ['World Championship', 'Compete against the brightest minds from around the globe. Champions are crowned.'],
];

/* Planned integrity measures: the f1aac13 summary (three of the planned measures listed on How It Works). */
const INTEGRITY = [
  ['Proctored Environment', 'Competitions are planned to be monitored, to ensure fair play and prevent unauthorized assistance.'],
  ['Time-Locked Rounds', 'Strict time limits are planned, so that all teams compete under the same conditions.'],
  ['Verified Results', 'Scores are planned to be verified before advancement to the next level.'],
];

const DOCS = [
  ['WSC_Academic_Independence_Statement.pdf', 'Academic Independence Statement', 'Published statement · PDF'],
  ['WSC_Data_Protection_Child_Safety_Statement.pdf', 'Data Protection & Child Safety Statement', 'Published statement · PDF'],
  ['WSC_Conflict_of_Interest_Public_Statement.pdf', 'Conflict of Interest Public Statement', 'Published statement · PDF'],
  ['WSC_Organizational_Structure_Governance.pdf', 'Organizational Structure & Governance', 'Published document · PDF'],
];

type Resource = { id?: string; title: string; text: string; available: boolean; state: string; to?: string; action?: string };
const RESOURCES: Resource[] = [
  { title: 'Study & Practice', text: 'Concept notes, worked examples and practice questions by grade, subject and topic.', available: true, state: 'Available', to: '/students/study-practice', action: 'Start practising' },
  { title: 'For Students', text: 'Information for students on taking part and preparing for the competition.', available: true, state: 'Available', to: '/students/for-students', action: 'Read more' },
  { title: 'Find Schools', text: 'Participating schools by country and region, listed once schools are approved.', available: false, state: 'Not yet available', to: '/find-schools', action: 'Find Schools' },
  { id: 'rewards', title: 'Recognition & Rewards', text: 'A recognition programme for students is being designed. No points, prizes or rewards are offered at this time; details will be published only once confirmed.', available: false, state: 'Details to follow' },
  { title: 'Playoff Bracket & Leaderboard', text: 'Standings and pairings for each stage, published only once results have been verified.', available: false, state: 'Not yet available', to: '/leaderboard', action: 'Leaderboard' },
  { title: 'Watch Live', text: 'Matches will be shown here once competition rounds begin.', available: false, state: 'Not yet available', to: '/watch', action: 'Watch Live' },
];

export default function HomeBody({ registrationForm }: { registrationForm?: ReactNode }) {
  return (
    <main className="wsc-home" id="main">
      {/* Hero */}
      <section className="nv-hero" id="hero" aria-labelledby="nv-hero-title">
        <div className="nv-wrap nv-hero-grid">
          <div className="nv-hero-text">
            <p className="nv-kicker"><span className="nv-dash" aria-hidden="true" />Grades 9–12</p>
            <h1 id="nv-hero-title">Rigorous problems, <span className="nv-nb">solved together.</span></h1>
            <p className="nv-hero-lede">A global STEM competition for high school teams, guided by their teachers.</p>
            <div className="nv-hero-btns">
              <Link className="nv-btn nv-btn-navy" to="/how-it-works">How It Works</Link>
              <Link className="nv-btn nv-btn-outline" to="/students/for-students">For Students</Link>
            </div>
          </div>
          {/* The Product Owner's supplied photograph, at its natural 3:2 proportions. A representative illustration:
              it is not captioned or presented as World STEM Cup participants. */}
          <div className="nv-hero-media">
            <picture className="nv-hero-photo">
              <source
                type="image/webp"
                srcSet="/images/hero/robotics-students-640x427.webp 640w, /images/hero/robotics-students-960x640.webp 960w, /images/hero/robotics-students-1280x853.webp 1280w, /images/hero/robotics-students-1536x1024.webp 1536w"
                sizes={HERO_SIZES}
              />
              <img
                src="/images/hero/robotics-students-960x640.jpg"
                srcSet="/images/hero/robotics-students-960x640.jpg 960w, /images/hero/robotics-students-1536x1024.jpg 1536w"
                sizes={HERO_SIZES}
                width={1536}
                height={1024}
                alt="Three high school students working together on a robotics project."
                decoding="async"
                fetchPriority="high"
              />
            </picture>
          </div>
        </div>
      </section>

      {/* Interactive practice question */}
      <section className="nv-practice" aria-label="Practice question">
        <div className="wrap nv-practice-inner"><PracticeQuestionCard /></div>
      </section>

      {/* Championship overview */}
      <div className="facts bg-ink on-ink" aria-label="The competition at a glance">
        <div className="wrap">
          <dl>
            <div><dt>Who</dt><dd>Students in Grades 9–12</dd></div>
            <div><dt>Teams</dt><dd>School teams guided by a teacher mentor</dd></div>
            <div><dt>Subjects</dt><dd>Mathematics, physics, computer science, biology and reasoning</dd></div>
            <div><dt>Progression</dt><dd>Five stages, from school to World Championship</dd></div>
            <div><dt>Season 1 dates</dt><dd>To be announced</dd></div>
          </dl>
        </div>
      </div>

      {/* Competition stages */}
      <section id="season">
        <div className="wrap">
          <div className="section-head">
            <div><span className="eyebrow">The season</span><h2>From your school to the world stage</h2></div>
            <p>The five championship stages and their order are the approved World STEM Cup structure. Season dates, team format and how teams advance will be published in the official competition rules.</p>
          </div>
          <ol className="stages">
            {STAGES.map(([title, text], i) => (
              <li key={title}>
                <span className="stage-num">STAGE {i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="when">Dates to be announced</span>
              </li>
            ))}
          </ol>
          <p className="after-stages">Each stage is described in full on How It Works. <Link className="link-arrow" to="/how-it-works">How It Works</Link></p>
        </div>
      </section>

      {/* International participation */}
      <section className="goal bg-ink on-ink">
        <div className="wrap">
          <div>
            <span className="eyebrow">Our global goal</span>
            <h2>A long-term goal: students from all 195 countries</h2>
            <p>World STEM Cup is being built so that school teams anywhere in the world can take part on equal terms.</p>
            <p>Participation figures will be published each season once they have been verified.</p>
            <span className="goal-label">Long-term goal · not yet achieved</span>
          </div>
          <div className="dots" role="img" aria-label="195 circles, one for each country: the long-term participation goal">
            {Array.from({ length: 195 }, (_, i) => <i key={i} />)}
            <span className="dots-cap"><b>195</b> countries · long-term participation goal</span>
          </div>
        </div>
      </section>

      {/* Competition subjects */}
      <section className="bg-white rule-top">
        <div className="wrap">
          <div className="section-head">
            <div><span className="eyebrow">What students work on</span><h2>Competition subjects</h2></div>
            <p>These subjects reflect the official World STEM Cup competition framework. Every subject has study material in Study &amp; Practice.</p>
          </div>
          <div className="subjects">
            {HOME_SUBJECTS.map((s) => (
              <Link key={s.id} className="subject" to="/students/study-practice">
                <h3>{s.name}{s.optional && <span className="opt-tag">Optional</span>}</h3>
                <p>{s.description}</p>
              </Link>
            ))}
            <Link className="subject more" to="/students/study-practice">
              <h3>Browse all topics</h3>
              <p>Grades 9–12, with concept notes, worked examples and practice questions.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Information for different audiences */}
      <section>
        <div className="wrap">
          <div className="section-head"><div><span className="eyebrow">Getting started</span><h2>Find the information you need</h2></div></div>
          <div className="paths">
            <div className="path">
              <span className="eyebrow">Students</span>
              <h3>Prepare and take part</h3>
              <p>Study by grade and subject, try practice questions, and read how students take part.</p>
              <ul>
                <li><Link to="/students/study-practice">Study &amp; Practice</Link></li>
                <li><Link to="/students/for-students">For Students</Link></li>
              </ul>
            </div>
            <div className="path">
              <span className="eyebrow">Teachers and schools</span>
              <h3>Prepare your school</h3>
              <p>Read how the competition is organized and what taking part involves for a school. School registration is not yet open.</p>
              <ul>
                <li><Link to="/parents-schools">Parents &amp; Schools</Link></li>
                <li><Link to="/how-it-works">How It Works</Link></li>
              </ul>
            </div>
            <div className="path">
              <span className="eyebrow">Parents and guardians</span>
              <h3>Understand participation</h3>
              <p>Read what participation involves and how students’ personal data is protected.</p>
              <ul>
                <li><Link to="/parents-schools">Information for parents</Link></li>
                <li><Link to="/governance/data-protection-child-safety">Data Protection &amp; Child Safety</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Student resources */}
      <section className="bg-stone">
        <div className="wrap">
          <div className="section-head">
            <div><span className="eyebrow">Student resources</span><h2>Resources for students and schools</h2></div>
            <p>Each item is shown with its current status. Results, brackets and live matches will appear only after the first verified rounds.</p>
          </div>
          <div className="mods">
            {RESOURCES.map((m) => (
              <div className="mod" key={m.title} id={m.id}>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
                <div className="meta">
                  <span className={`state ${m.available ? 'ok' : 'later'}`}>{m.state}</span>
                  {m.to && <Link className="link-arrow" to={m.to}>{m.action}</Link>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fair play and integrity */}
      <section id="integrity">
        <div className="wrap grid-2">
          <div>
            <span className="eyebrow">Governance</span>
            <h2 className="h2-gap">Fair Play &amp; Integrity</h2>
            <p className="intro">Planned measures so that every competition is honest and every achievement is earned. Which ones apply, and how, will be confirmed in the competition rules before Season 1.</p>
            <ul className="measures">
              {INTEGRITY.map(([title, text]) => <li key={title}><strong>{title}.</strong> {text}</li>)}
            </ul>
            <p className="links-row">
              <Link className="link-arrow" to="/how-it-works#integrity">Integrity measures</Link>
              <Link className="link-arrow" to="/governance">Governance &amp; transparency</Link>
            </p>
          </div>
          <ul className="docs">
            {DOCS.map(([file, title, meta]) => (
              <li key={file}>
                <a href={`/docs/${file}`} target="_blank" rel="noopener noreferrer">
                  <span className="ic" aria-hidden="true">PDF</span>
                  <span><span className="t">{title}</span><span className="m">{meta}</span></span>
                  <span className="go">Open <span className="sr-only">(PDF, opens in a new tab)</span></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Supporting the competition */}
      <section className="rule-top" id="sponsors">
        <div className="wrap grid-2">
          <div><span className="eyebrow">Sponsors and the Education Fund</span><h2 className="h2-gap">Supporting the competition</h2></div>
          <div>
            <p className="lede">The World STEM Cup welcomes organizations that wish to support STEM education worldwide. Sponsors will be listed here only once agreements are confirmed.</p>
            <div className="empty-box"><strong>No sponsors are listed yet.</strong>Names and logos are shown only once a sponsorship is confirmed.</div>
            <p className="links-row">
              <Link className="link-arrow" to="/sponsors">Sponsors</Link>
              <Link className="link-arrow" to="/education-fund">Education Fund</Link>
            </p>
            <div className="coordinators" id="coordinator">
              <h3>National Coordinators</h3>
              <p>National Coordinator roles are planned to help lead the World STEM Cup in each country, working with schools and organizing national competitions. Details of the role will be announced.</p>
            </div>
          </div>
        </div>
      </section>

      {/* School registration (registration pause: the approved notice; a form only if both switches open it) */}
      <section className="register-band bg-ink on-ink" id="register">
        <div className="wrap">
          <div>
            <span className="eyebrow">Registration</span>
            <h2 className="h2-gap">School Registration</h2>
            {registrationForm ? null : (
              <div className="reg-notice" role="status" data-registration-closed-notice>
                <h3>{REGISTRATION_CLOSED_TITLE}</h3>
                <p>{REGISTRATION_CLOSED_TEXT}</p>
              </div>
            )}
          </div>
          <nav className="btn-row" aria-label="Continue browsing">
            <Link className="btn btn-light" to="/how-it-works">How It Works</Link>
            <Link className="btn btn-ghost-light" to="/parents-schools">Parents &amp; Schools</Link>
          </nav>
        </div>
        {registrationForm && <div className="wrap reg-form">{registrationForm}</div>}
      </section>
    </main>
  );
}
