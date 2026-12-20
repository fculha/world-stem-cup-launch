import { Link } from 'react-router-dom';

/* Logo, gold rule, name and subtitle: used by the shared header and footer. The logo artwork is the approved
   transparent master (public/wsc-logo-3d-transparent.png, kept unchanged); the page loads a web version resampled from
   it at twice the largest displayed height (header 248 px, footer 336 px; lossless PNG). Displayed height by width:
   site-nav.css. */
const LOGO = {
  header: { src: '/brand/wsc-logo-header.png', width: 231, height: 248 },
  footer: { src: '/brand/wsc-logo-footer.png', width: 313, height: 336 },
};

export default function Brand({ className = '', variant = 'header' }: { className?: string; variant?: 'header' | 'footer' }) {
  const logo = LOGO[variant];
  return (
    <Link className={'wsc-brand ' + className} to="/" aria-label="World STEM Cup, home">
      <img className="wsc-logo" src={logo.src} alt="" width={logo.width} height={logo.height} decoding="async" />
      <span className="wsc-sep" aria-hidden="true" />
      <span className="wsc-brand-text">
        <span className="wsc-title">World STEM Cup</span>
        <span className="wsc-subtitle">International STEM Championship</span>
      </span>
    </Link>
  );
}
