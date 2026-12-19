import type { NavLink } from '../../config/navigation';

/* Active-page rules of Navigation v1.1 (ported from the approved demo).
   - A link is the current page when its path equals the current path (links to a section, with "#", never are).
   - A top-level link also marks its section for deeper paths (for example /governance/... under /governance).
   - A dropdown is marked when one of its links (not a "#" section link) is the current page or shares its first
     path segment, so Integrity & Fair Play (/how-it-works#integrity) does not mark Competition on How It Works. */

export function normalisePath(pathname: string): string {
  return pathname.replace(/\/+$/, '') || '/';
}

export function isCurrentPage(href: string, path: string): boolean {
  return !href.includes('#') && href === path;
}

export function isCurrentSection(href: string, path: string): boolean {
  return !href.includes('#') && href.length > 1 && href !== path && path.startsWith(href + '/');
}

export function isCurrentDropdown(items: NavLink[], path: string): boolean {
  const seg = path.split('/')[1];
  return items.some(({ href }) => !href.includes('#') && (href === path || (!!seg && href.split('/')[1] === seg)));
}
