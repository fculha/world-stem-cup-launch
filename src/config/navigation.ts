/* Site navigation: the single definition used by the shared header (desktop menu and mobile panel) and the footer.
   Navigation v1.1 with the menu-consistency update (Product Owner, 2026-12-19).

   Every destination is an existing route. Two entries point to a section of an existing page, because their own pages
   would need a new route in the protected AppRouter.tsx:
   - Recognition & Rewards -> the homepage section #rewards (corrected Homepage Integrity wording);
   - Integrity & Fair Play -> the How It Works section #integrity. */

export type NavLink = { label: string; href: string };
export type NavItem = NavLink | { label: string; id: string; items: NavLink[]; alignRight?: boolean };

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Parents & Schools', href: '/parents-schools' },
  { label: 'Education Fund', href: '/education-fund' },
  { label: 'Sponsors', href: '/sponsors' },
  {
    label: 'Students', id: 'students', items: [
      { label: 'For Students', href: '/students/for-students' },
      { label: 'Study & Practice', href: '/students/study-practice' },
      { label: 'Recognition & Rewards', href: '/#rewards' },
    ],
  },
  {
    label: 'Governance', id: 'governance', items: [
      { label: 'Overview', href: '/governance' },
      { label: 'Academic Independence', href: '/governance/academic-independence' },
      { label: 'Conflict of Interest', href: '/governance/conflict-of-interest' },
      { label: 'Data Protection & Child Safety', href: '/governance/data-protection-child-safety' },
      { label: 'Organizational Structure', href: '/governance/organizational-structure' },
    ],
  },
  {
    label: 'Competition', id: 'competition', alignRight: true, items: [
      { label: 'World Overview', href: '/world' },
      { label: 'All States', href: '/states' },
      { label: 'Maryland Pilot', href: '/state/MD' },
      { label: 'DoDEA Schools', href: '/dodea' },
      { label: 'Playoff Bracket', href: '/bracket/current' },
      { label: 'Leaderboard', href: '/leaderboard' },
      { label: 'Find Schools', href: '/find-schools' },
      { label: 'Integrity & Fair Play', href: '/how-it-works#integrity' },
    ],
  },
];

/* Upper row: Watch Live, Login, Registration (the Registration button is handled in SiteHeader). */
export const WATCH_LIVE: NavLink = { label: 'Watch Live', href: '/watch' };
export const LOGIN: NavLink = { label: 'Login', href: '/login' };
export const REGISTRATION_PATH = '/register/school-admin';

export const FOOTER_COLUMNS: { title: string; links: NavLink[] }[] = [
  {
    title: 'Competition', links: [
      { label: 'World Overview', href: '/world' },
      { label: 'Playoff Bracket', href: '/bracket/current' },
      { label: 'Leaderboard', href: '/leaderboard' },
      { label: 'Watch Live', href: '/watch' },
    ],
  },
  {
    title: 'Students', links: [
      { label: 'For Students', href: '/students/for-students' },
      { label: 'Study & Practice', href: '/students/study-practice' },
      { label: 'Recognition & Rewards', href: '/#rewards' },
    ],
  },
  {
    title: 'Parents & Schools', links: [
      { label: 'Parents & Schools', href: '/parents-schools' },
      { label: 'How It Works', href: '/how-it-works' },
      { label: 'Login', href: '/login' },
    ],
  },
  {
    title: 'Governance', links: [
      { label: 'Overview', href: '/governance' },
      { label: 'Academic Independence', href: '/governance/academic-independence' },
      { label: 'Conflict of Interest', href: '/governance/conflict-of-interest' },
      { label: 'Data Protection & Child Safety', href: '/governance/data-protection-child-safety' },
      { label: 'Organizational Structure', href: '/governance/organizational-structure' },
    ],
  },
  {
    title: 'Organization', links: [
      { label: 'About', href: '/about' },
      { label: 'Education Fund', href: '/education-fund' },
      { label: 'Digital Access', href: '/education-fund/digital-access' },
      { label: 'Sponsors', href: '/sponsors' },
    ],
  },
];
