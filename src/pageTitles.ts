/* Browser-tab titles per public page (post-release improvements, 2026-12-19).
   The router lives in AppRouter.tsx, a protected file, so titles are set from outside it: this module follows the
   browser history (pushState/replaceState/popstate, which React Router uses) and sets document.title for the path.
   Labels follow the site navigation (src/config/navigation.ts). No page or protected file is changed. */

export const SITE_TITLE = 'World STEM Cup | International STEM Championship';
const SUFFIX = ' | World STEM Cup';

const EXACT: Record<string, string> = {
  '/about': 'About',
  '/who-we-are': 'About',
  '/how-it-works': 'How It Works',
  '/parents-schools': 'Parents & Schools',
  '/education-fund': 'Education Fund',
  '/education-fund/why-fund-world-stem-cup': 'Why Fund World STEM Cup',
  '/education-fund/digital-access': 'Digital Access',
  '/sponsors': 'Sponsors',
  '/governance': 'Governance',
  '/governance/academic-independence': 'Academic Independence',
  '/governance/conflict-of-interest': 'Conflict of Interest',
  '/governance/data-protection-child-safety': 'Data Protection & Child Safety',
  '/governance/organizational-structure': 'Organizational Structure',
  '/students/for-students': 'For Students',
  '/students/study-practice': 'Study & Practice',
  '/login': 'Login',
  '/register/school-admin': 'Registration',
  '/register/teacher': 'Registration',
  '/register/student': 'Registration',
  '/watch': 'Watch Live',
  '/leaderboard': 'Leaderboard',
  '/bracket': 'Playoff Bracket',
  '/schools': 'Find Schools',
  '/find-schools': 'Find Schools',
  '/world': 'World Overview',
  '/states': 'All States',
  '/dodea': 'DoDEA Schools',
  '/dashboard': 'Dashboard',
};

const PREFIX: Array<[string, string]> = [
  ['/students/topic/', 'Study & Practice Topic'],
  ['/watch/', 'Watch Live'],
  ['/state/', 'State Competition'],
  ['/state-qualifier/', 'State Qualifier'],
  ['/tournament/', 'Tournament'],
  ['/bracket/', 'Playoff Bracket'],
  ['/group/', 'Group'],
  ['/match/', 'Match'],
  ['/team/', 'Team'],
  ['/admin/', 'Administration'],
  ['/teacher/', 'Teacher'],
  ['/student/', 'Student'],
];

export function titleForPath(pathname: string): string {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (path === '/' || path === '') return SITE_TITLE;
  const exact = EXACT[path];
  if (exact) return exact + SUFFIX;
  const hit = PREFIX.find(([p]) => path.startsWith(p));
  return hit ? hit[1] + SUFFIX : SITE_TITLE;
}

export function installPageTitles(): void {
  const apply = () => { document.title = titleForPath(window.location.pathname); };
  for (const method of ['pushState', 'replaceState'] as const) {
    const original = window.history[method];
    window.history[method] = function (this: History, ...args: Parameters<History['pushState']>) {
      const result = original.apply(this, args);
      apply();
      return result;
    } as History[typeof method];
  }
  window.addEventListener('popstate', apply);
  apply();
}
