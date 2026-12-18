/* Competition data integrity safeguard (temporary). PO authorisation, 2026-12-18:
   "Competition Data Integrity: Local Frontend Safeguard Authorization".

   The public competition pages below show built-in sample data (invented statistics, rankings, real school names
   with invented points, rosters, match scores, viewer counts and simulated live events), and the World page calls
   backend endpoints that are not deployed. Until genuine, verified data and approved functionality exist, each route
   shows the neutral CompetitionComingSoonPage instead, at the same URL.

   Every original page file is kept unchanged. To restore one page, set its flag to true: its route then renders the
   original page again. Nothing else needs to change. */
export type CompetitionPageKey =
  | 'world' | 'leaderboard' | 'states' | 'state' | 'dodea' | 'bracket' | 'team' | 'match' | 'group'
  | 'watch' | 'watchMatch' | 'findSchools' | 'stateQualifier';

export const COMPETITION_PAGES_PUBLISHED: Record<CompetitionPageKey, boolean> = {
  world: false,          /* /world (WorldPage) */
  leaderboard: false,    /* /leaderboard (LeaderboardPage) */
  states: false,         /* /states (StatesPage) */
  state: false,          /* /state/:stateCode, e.g. /state/MD (StatePage) */
  dodea: false,          /* /dodea (DoDEAPage) */
  bracket: false,        /* /bracket, /bracket/:tournamentId (BracketPage) */
  team: false,           /* /team/:teamId (TeamPage) */
  match: false,          /* /match/:matchId (MatchPage) */
  group: false,          /* /group/:groupId (GroupPage) */
  watch: false,          /* /watch (WatchLivePage) */
  watchMatch: false,     /* /watch/:matchId (LiveMatchPage) */
  findSchools: false,    /* /find-schools, /schools (FindSchoolsPage) */
  stateQualifier: false, /* /state-qualifier/:tournamentId, /tournament/:tournamentId (StateQualifierPage) */
};

/* The section name shown on the neutral page for each route. */
export const COMPETITION_SECTION_LABEL: Record<CompetitionPageKey, string> = {
  world: 'Overview',
  leaderboard: 'Leaderboard',
  states: 'States',
  state: 'State competition',
  dodea: 'DoDEA schools',
  bracket: 'Playoff bracket',
  team: 'Team profile',
  match: 'Match',
  group: 'Group',
  watch: 'Watch',
  watchMatch: 'Watch',
  findSchools: 'Find schools',
  stateQualifier: 'State qualifier',
};
