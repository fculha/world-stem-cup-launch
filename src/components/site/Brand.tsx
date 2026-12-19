import { Link } from 'react-router-dom';

/* Logo, gold rule, name and subtitle: used by the shared header and footer. The logo image is the approved
   transparent master, unchanged; only its displayed height differs by width (site-nav.css). */
export default function Brand({ className = '' }: { className?: string }) {
  return (
    <Link className={'wsc-brand ' + className} to="/" aria-label="World STEM Cup, home">
      <img className="wsc-logo" src="/wsc-logo-3d-transparent.png" alt="" width={1211} height={1299} />
      <span className="wsc-sep" aria-hidden="true" />
      <span className="wsc-brand-text">
        <span className="wsc-title">World STEM Cup</span>
        <span className="wsc-subtitle">International STEM Championship</span>
      </span>
    </Link>
  );
}
