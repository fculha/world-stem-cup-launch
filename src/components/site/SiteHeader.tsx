import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '@fontsource-variable/source-serif-4/opsz.css';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/ibm-plex-sans/700.css';
import './site-nav.css';
import { PRIMARY_NAV, WATCH_LIVE, LOGIN, REGISTRATION_PATH } from '../../config/navigation';
import { PUBLIC_REGISTRATION_OPEN, REGISTRATION_CLOSED_TITLE, REGISTRATION_CLOSED_TEXT } from '../../config/registration';
import Brand from './Brand';
import { isCurrentDropdown, isCurrentPage, isCurrentSection, normalisePath } from './isCurrent';

/* Shared site header: Navigation v1.1 with the menu-consistency update (Product Owner, 2026-12-19).
   The root element is a <nav> and must stay a direct child of the page wrapper: the approved v3 page bodies find the
   header with `:scope > nav` to measure its height. The mobile panel and the registration notice live inside it. */

const COMPACT_MAX = 1023; // at or below this width the compact (Menu) navigation is always used

/* Small static broadcast icon for Watch Live (gold via currentColor; no animation, no status dot). */
function BroadcastIcon() {
  return (
    <svg className="wsc-cast" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="1.9" fill="currentColor" />
      <path d="M8.6 8.6a4.8 4.8 0 0 0 0 6.8M15.4 8.6a4.8 4.8 0 0 1 0 6.8M5.5 5.5a9.2 9.2 0 0 0 0 13M18.5 5.5a9.2 9.2 0 0 1 0 13"
        fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function Chevron() {
  return (
    <svg className="wsc-chev" viewBox="0 0 12 8" aria-hidden="true" focusable="false">
      <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function SiteHeader() {
  const { pathname } = useLocation();
  const path = normalisePath(pathname);
  const headerRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const dialogCloseRef = useRef<HTMLButtonElement>(null);
  const regOpenerRef = useRef<HTMLElement | null>(null);

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSubs, setOpenSubs] = useState<Record<string, boolean>>({});
  const [regOpen, setRegOpen] = useState(false);

  /* Full or compact layout: compact at 1023 px and below, and whenever the full layout does not fit. */
  const updateLayout = useCallback(() => {
    const root = document.documentElement;
    const list = listRef.current, top = topRef.current, header = headerRef.current;
    if (!list || !top || !header) return;
    root.classList.remove('wsc-nav-compact', 'wsc-nav-tight');
    const compact = window.innerWidth <= COMPACT_MAX || list.scrollWidth > list.clientWidth + 1 || top.scrollWidth > top.clientWidth + 1;
    root.classList.toggle('wsc-nav-compact', compact);
    if (compact && top.scrollWidth > top.clientWidth + 1) root.classList.add('wsc-nav-tight');
    if (compact) setOpenDropdown(null); else setMenuOpen(false);
    root.style.setProperty('--wsc-header-h', Math.round(header.getBoundingClientRect().height) + 'px');
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.add('wsc-site');
    /* A v3 page body sets its own inline scroll padding; clear a value left by a previous page so the header's
       value applies. A v3 body on this page sets its own again after this. */
    root.style.removeProperty('scroll-padding-top');
    updateLayout();
    window.addEventListener('resize', updateLayout);
    window.addEventListener('load', updateLayout);
    let live = true;
    if (document.fonts?.ready) document.fonts.ready.then(() => { if (live) updateLayout(); });
    return () => {
      live = false;
      window.removeEventListener('resize', updateLayout);
      window.removeEventListener('load', updateLayout);
      root.classList.remove('wsc-site', 'wsc-nav-compact', 'wsc-nav-tight');
      root.style.removeProperty('--wsc-header-h');
      document.body.classList.remove('wsc-menu-open');
    };
  }, [updateLayout]);

  /* Close menus on navigation. */
  useEffect(() => { setOpenDropdown(null); setMenuOpen(false); }, [pathname]);

  /* Desktop dropdowns: close on outside click and on Escape. */
  useEffect(() => {
    if (!openDropdown) return;
    const onClick = (e: MouseEvent) => { if (!(e.target as Element).closest?.('.wsc-nav')) setOpenDropdown(null); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpenDropdown(null); };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); };
  }, [openDropdown]);

  /* Keep an open dropdown inside the viewport. */
  useLayoutEffect(() => {
    if (!openDropdown) return;
    const dd = document.getElementById('wsc-dd-' + openDropdown);
    if (!dd) return;
    dd.style.transform = '';
    const r = dd.getBoundingClientRect(), limit = document.documentElement.clientWidth - 8;
    let shift = 0;
    if (r.right > limit) shift = limit - r.right;
    if (r.left + shift < 8) shift = 8 - r.left;
    if (shift) dd.style.transform = 'translateX(' + Math.round(shift) + 'px)';
  }, [openDropdown]);

  const panelFocusables = () =>
    Array.from(panelRef.current?.querySelectorAll<HTMLElement>('a,button') ?? []).filter((el) => el.offsetParent !== null);

  const closeMenu = useCallback((returnFocus: boolean) => {
    setMenuOpen(false);
    if (returnFocus) menuBtnRef.current?.focus();
  }, []);

  const toggleMenu = () => {
    if (menuOpen) { closeMenu(true); return; }
    const bottom = headerRef.current ? Math.max(0, Math.round(headerRef.current.getBoundingClientRect().bottom)) : 84;
    document.documentElement.style.setProperty('--wsc-panel-top', bottom + 'px');
    setMenuOpen(true);
  };

  useEffect(() => {
    document.body.classList.toggle('wsc-menu-open', menuOpen);
    if (menuOpen) panelFocusables()[0]?.focus();
  }, [menuOpen]);

  /* Mobile panel: Escape closes it; Tab stays within the Menu button and the panel. */
  useEffect(() => {
    if (!menuOpen || regOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { closeMenu(true); return; }
      if (e.key !== 'Tab') return;
      const f = panelFocusables(), first = f[0], last = f[f.length - 1], btn = menuBtnRef.current, active = document.activeElement;
      if (!first || !btn) return;
      if (!e.shiftKey && active === last) { e.preventDefault(); btn.focus(); }
      else if (!e.shiftKey && active === btn) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && active === btn) { e.preventDefault(); last.focus(); }
      else if (e.shiftKey && active === first) { e.preventDefault(); btn.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen, regOpen, closeMenu]);

  /* Registration notice (registration is closed): nothing is collected or sent. */
  const openRegistration = (opener: HTMLElement) => { regOpenerRef.current = opener; setRegOpen(true); };
  const closeRegistration = useCallback(() => {
    setRegOpen(false);
    const opener = regOpenerRef.current;
    if (opener && document.contains(opener) && opener.offsetParent !== null) opener.focus();
  }, []);
  useEffect(() => {
    if (!regOpen) return;
    dialogCloseRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopPropagation(); closeRegistration(); }
      if (e.key === 'Tab') { e.preventDefault(); dialogCloseRef.current?.focus(); }
    };
    document.addEventListener('keydown', onKey, true);
    return () => document.removeEventListener('keydown', onKey, true);
  }, [regOpen, closeRegistration]);

  const onDropdownKey = (id: string) => (e: ReactKeyboardEvent<HTMLUListElement>) => {
    const links = Array.from(e.currentTarget.querySelectorAll('a'));
    const i = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); links[(i + 1) % links.length]?.focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); links[(i - 1 + links.length) % links.length]?.focus(); }
    if (e.key === 'Escape') { setOpenDropdown(null); document.querySelector<HTMLButtonElement>('[aria-controls="wsc-dd-' + id + '"]')?.focus(); }
  };

  const registrationControl = (className: string) =>
    PUBLIC_REGISTRATION_OPEN ? (
      <Link className={className} to={REGISTRATION_PATH}>Registration</Link>
    ) : (
      <button type="button" className={className} aria-haspopup="dialog" onClick={(e) => openRegistration(e.currentTarget)}>Registration</button>
    );

  const current = (href: string) => (isCurrentPage(href, path) ? ('page' as const) : undefined);

  return (
    <nav className="wsc-header" aria-label="Site" ref={headerRef}>
      <div className="wsc-top">
        <div className="wsc-wrap wsc-top-inner" ref={topRef}>
          <Brand />
          <div className="wsc-utility">
            <Link className="wsc-watch" to={WATCH_LIVE.href} aria-current={current(WATCH_LIVE.href)}><BroadcastIcon />{WATCH_LIVE.label}</Link>
            <Link className="wsc-btn wsc-btn-outline" to={LOGIN.href} aria-current={current(LOGIN.href)}>{LOGIN.label}</Link>
            {registrationControl('wsc-btn wsc-btn-gold')}
          </div>
          <button
            type="button" className="wsc-menu-btn" ref={menuBtnRef} aria-expanded={menuOpen} aria-controls="wsc-mobile-panel"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={toggleMenu}
          >
            <span className="wsc-burger" aria-hidden="true"><i /><i /><i /></span>
            <span className="wsc-menu-label">{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      <div className="wsc-nav">
        <div className="wsc-wrap">
          <ul className="wsc-primary-list" ref={listRef}>
            {PRIMARY_NAV.map((n) =>
              'items' in n ? (
                <li key={n.id} className={n.alignRight ? 'right' : undefined}
                  onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setOpenDropdown((o) => (o === n.id ? null : o)); }}>
                  <button
                    type="button" className={'top' + (isCurrentDropdown(n.items, path) ? ' section-current' : '')}
                    aria-expanded={openDropdown === n.id} aria-controls={'wsc-dd-' + n.id}
                    onClick={() => setOpenDropdown((o) => (o === n.id ? null : n.id))}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown') {
                        e.preventDefault(); setOpenDropdown(n.id);
                        requestAnimationFrame(() => document.querySelector<HTMLAnchorElement>('#wsc-dd-' + n.id + ' a')?.focus());
                      }
                    }}
                  >
                    {n.label}<Chevron />
                  </button>
                  <ul className={'wsc-dd' + (openDropdown === n.id ? ' open' : '')} id={'wsc-dd-' + n.id} onKeyDown={onDropdownKey(n.id)}>
                    {n.items.map((i) => (
                      <li key={i.href}><Link to={i.href} aria-current={current(i.href)} onClick={() => setOpenDropdown(null)}>{i.label}</Link></li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={n.href}>
                  <Link className={'top' + (isCurrentSection(n.href, path) ? ' section-current' : '')} to={n.href} aria-current={current(n.href)}>{n.label}</Link>
                </li>
              ),
            )}
          </ul>
        </div>
      </div>

      <div className="wsc-panel" id="wsc-mobile-panel" role="region" aria-label="Main menu" hidden={!menuOpen} ref={panelRef}>
        <div className="wsc-panel-inner">
          <ul className="wsc-panel-list">
            {PRIMARY_NAV.map((n) =>
              'items' in n ? (
                <li key={n.id}>
                  <button type="button" className="m" aria-expanded={!!openSubs[n.id]} aria-controls={'wsc-m-' + n.id}
                    onClick={() => setOpenSubs((s) => ({ ...s, [n.id]: !s[n.id] }))}>
                    {n.label}<span className="wsc-plus" aria-hidden="true" />
                  </button>
                  <div className={'sub' + (openSubs[n.id] ? ' open' : '')} id={'wsc-m-' + n.id}>
                    <ul>
                      {n.items.map((i) => (
                        <li key={i.href}><Link to={i.href} aria-current={current(i.href)} onClick={() => setMenuOpen(false)}>{i.label}</Link></li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={n.href}><Link className="m" to={n.href} aria-current={current(n.href)} onClick={() => setMenuOpen(false)}>{n.label}</Link></li>
              ),
            )}
            <li><Link className="m wsc-m-watch" to={WATCH_LIVE.href} aria-current={current(WATCH_LIVE.href)} onClick={() => setMenuOpen(false)}><BroadcastIcon />{WATCH_LIVE.label}</Link></li>
          </ul>
          <div className="wsc-panel-actions">
            <Link className="wsc-btn wsc-btn-outline wsc-btn-block" to={LOGIN.href} onClick={() => setMenuOpen(false)}>{LOGIN.label}</Link>
            {registrationControl('wsc-btn wsc-btn-gold wsc-btn-block')}
          </div>
        </div>
      </div>

      <div className="wsc-dialog-backdrop" hidden={!regOpen} onClick={(e) => { if (e.target === e.currentTarget) closeRegistration(); }}>
        <div className="wsc-dialog" role="dialog" aria-modal="true" aria-labelledby="wsc-reg-title" aria-describedby="wsc-reg-text">
          <p className="wsc-dialog-title" id="wsc-reg-title">{REGISTRATION_CLOSED_TITLE}</p>
          <p className="wsc-dialog-text" id="wsc-reg-text">{REGISTRATION_CLOSED_TEXT}</p>
          <button type="button" className="wsc-dialog-close" ref={dialogCloseRef} onClick={closeRegistration}>Close</button>
        </div>
      </div>
    </nav>
  );
}
