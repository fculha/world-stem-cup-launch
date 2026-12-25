import { Link } from 'react-router-dom';
import './site-nav.css';
import { FOOTER_COLUMNS } from '../../config/navigation';
import Brand from './Brand';

/* Shared site footer: the five approved columns of Navigation v1.1. The legal row (Privacy, Terms, Cookies) is not
   shown: those documents and their routes do not exist yet. */
export default function SiteFooter() {
  return (
    <footer className="wsc-footer">
      <div className="wsc-wrap">
        <div className="wsc-fbrand-row"><Brand className="wsc-fbrand" variant="footer" /></div>
        <nav className="wsc-fcols" aria-label="Footer">
          {FOOTER_COLUMNS.map((c) => (
            <div className="wsc-fcol" key={c.title}>
              <h2>{c.title}</h2>
              <ul>
                {c.links.map((l) => <li key={l.href}><Link to={l.href}>{l.label}</Link></li>)}
              </ul>
            </div>
          ))}
        </nav>
        {/* G-5: the year follows the visitor's clock, so the notice never goes out of date. */}
        <div className="wsc-fbottom"><span>© {new Date().getFullYear()} World STEM Cup</span></div>
      </div>
    </footer>
  );
}
