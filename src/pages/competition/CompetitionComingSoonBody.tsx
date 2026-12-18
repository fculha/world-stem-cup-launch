/* Competition information coming soon: the temporary, neutral body shown at the public competition routes while
   COMPETITION_PAGES_PUBLISHED (src/config/competitionPublication.ts) keeps a page unpublished. PO authorisation,
   2026-12-18 ("Competition Data Integrity: Local Frontend Safeguard Authorization").
   - No statistics, school names, rankings, rosters, scores, viewer counts or live events are shown.
   - No backend request, form or data collection.
   - Built only from the approved Institutional Premium styles already used by the About, How It Works, Education Fund
     and Digital Access pages (about-v3.css, how-v3.css, ef-v3.css). It adds no CSS of its own. */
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
import '../education-fund/ef-v3.css';

const STATUS: [string, string, string][] = [
  ['Schedules', 'Not yet published', 'Announced once confirmed'],
  ['Participating schools', 'None published', 'Listed only once verified'],
  ['Results', 'None published', 'Published only once verified'],
  ['Rankings', 'None published', 'Published only once verified'],
];
const MORE: [string, string][] = [['/about', 'About'], ['/parents-schools', 'Parents & Schools'], ['/governance', 'Governance']];

export default function CompetitionComingSoonBody({ section }: { section: string }) {
  return (
    <div className="ab ef">
      <section className="ab-hero ef-hero" aria-labelledby="cs-h1"><div className="wrap"><div>
        <span className="ab-kicker">{'Competition · ' + section}</span>
        <h1 id="cs-h1">Competition information <em>coming soon</em></h1>
        <p className="ab-lede">Official competition information, including schedules, participating schools, results and rankings, will be published here only after it has been verified.</p>
      </div>
      <aside className="ef-status" aria-labelledby="cs-status-h"><h2 id="cs-status-h">Publication status</h2><dl>
        {STATUS.map(([k, v, note]) => (
          <div key={k}><dt>{k}</dt><dd><span className="ef-none">{v}</span><span>{note}</span></dd></div>
        ))}
      </dl></aside></div></section>

      <section className="ab-sec ef-close" aria-labelledby="cs-close-h"><div className="wrap"><div>
        <span className="ab-kicker">World STEM Cup</span><h2 id="cs-close-h">How the competition is planned to work</h2>
        <p className="ef-close-p">The competition format and the Foundation’s approach are described on the pages below.</p></div>
        <div><div className="ab-cta"><Link className="btn ab-btn-gold" to="/how-it-works">How It Works</Link></div>
          <nav className="ab-more" aria-label="Learn more">{MORE.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</nav>
        </div></div></section>
    </div>
  );
}
