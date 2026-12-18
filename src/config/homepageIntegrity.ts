/*
 * Homepage integrity switches.
 *
 * Product Owner authorisation "Homepage Critical and High Integrity Corrections" (2026-12-18), based on the
 * Homepage Content Integrity Review v1.0 (finding numbers H-1 to H-15 below).
 *
 * false = the corrected public version is shown (current setting for every item).
 * true  = the original content of production commit cb33710 is shown again for that item only.
 *
 * The original homepage content has not been deleted: it remains in src/App.tsx behind these switches.
 * No switch here changes the backend, the database, the header or the footer.
 */
export type HomepageItem =
  | 'registrationForm'      // H-1  school registration form and "Registration Now Open" badge
  | 'sponsorNamesAndPrices' // H-2  invented sponsor names and tier amounts
  | 'leaderboard'           // H-3  invented "Live Leaderboards" section
  | 'heroStats'             // H-4  100+ / 5,000+ / 50,000+ / $1M+ tiles
  | 'countdown'             // H-5  countdown that restarts on every page load
  | 'heroWording'           // H-6, H-9  hero sentence and "Register Your School" button
  | 'fourRounds'            // H-11 four-round description and "team of 4 + 1 mentor"
  | 'rewardsShop'           // H-12 points table and rewards catalogue
  | 'integrityClaims'       // H-13 AI proctoring, locked browser, machine-learning claims
  | 'coordinatorCommission' // H-14 commission percentages and "Apply Now"
  | 'registrationCards';    // H-15 "Free to Participate", "100+ countries", "Win Prizes"

export const HOMEPAGE_SHOW_ORIGINAL: Record<HomepageItem, boolean> = {
  registrationForm: false,
  sponsorNamesAndPrices: false,
  leaderboard: false,
  heroStats: false,
  countdown: false,
  heroWording: false,
  fourRounds: false,
  rewardsShop: false,
  integrityClaims: false,
  coordinatorCommission: false,
  registrationCards: false,
};
