/* Sponsors section (Equal Opportunity Initiative) on the live site. Sponsors integration, 22 Dec 2026.

   The approved pages (local module 5218, accepted 22 Dec 2026) are kept as they are and run inside this component
   ("island"): ./engine renders the Initiative sub-navigation and the page into the elements below, and React Router
   owns the address bar and the history. The shared SiteHeader and SiteFooter come from SponsorsPage.
   Styles: ./sponsors.css, generated from the approved CSS and scoped under :where(.sp), so nothing outside this area
   changes. Data: static public files in /sponsors-data (no demonstration records); the Become a Sponsor form posts to
   the backend (POST /api/public/sponsors/applications). */
import { useEffect, useRef } from 'react';
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';
import './sponsors.css';
import './engine';

interface Shell {
  mount(opts: { root: HTMLElement; nav: HTMLElement; main: HTMLElement; navigate: (to: string) => void }): void;
  render(isNav: boolean): void;
  isRendered(): boolean;
  unmount(): void;
  failed(retryHref: string): void;
}
interface Engine { shell: Shell; M: { load(): Promise<unknown> } }
const engine = (): Engine => (window as unknown as { WSC: Engine }).WSC;

type State = 'loading' | 'ready' | 'failed';

export default function SponsorsModule() {
  const rootRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const navType = useNavigationType();
  const navigate = useNavigate();
  const navigateRef = useRef(navigate);
  navigateRef.current = navigate;
  const state = useRef<State>('loading');
  const alive = useRef(false);

  const load = () => {
    state.current = 'loading';
    engine().M.load().then(
      () => { if (!alive.current) return; state.current = 'ready'; engine().shell.render(false); },
      () => {
        if (!alive.current) return;
        state.current = 'failed';
        engine().shell.failed(window.location.pathname + window.location.search);
      },
    );
  };

  useEffect(() => {
    const root = rootRef.current, nav = navRef.current, main = mainRef.current;
    if (!root || !nav || !main) return;
    alive.current = true;
    engine().shell.mount({ root, nav, main, navigate: (to: string) => navigateRef.current(to) });
    load();
    return () => { alive.current = false; state.current = 'loading'; engine().shell.unmount(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (state.current === 'failed') { load(); return; }   // "try again", or any new address after a failed load
    if (state.current !== 'ready') return;                 // the first render follows the data load
    const shell = engine().shell;
    if (location.hash && shell.isRendered()) return;       // same page, new #section: the site's ScrollToTop scrolls to it
    shell.render(navType === 'PUSH');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key]);

  return (
    <div className="sp" ref={rootRef}>
      <nav className="eo-subnav" id="eo-subnav" aria-label="Equal Opportunity Initiative" ref={navRef} />
      <main id="main" tabIndex={-1} ref={mainRef} />
      <div id="toast" role="status" aria-live="polite" />
    </div>
  );
}
