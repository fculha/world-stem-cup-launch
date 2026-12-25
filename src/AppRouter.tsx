import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';
import LandingPage from './App';
import LoginPage from './pages/LoginPage';
import RegisterSchoolAdminPage from './pages/RegisterSchoolAdminPage';
import RegisterTeacherPage from './pages/RegisterTeacherPage';
import RegisterStudentPage from './pages/RegisterStudentPage';
import DashboardPage from './pages/DashboardPage';
import AdminSchoolsPage from './pages/admin/AdminSchoolsPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';
import AdminStatsPage from './pages/admin/AdminStatsPage';
import AdminQuestionsPage from './pages/admin/AdminQuestionsPage';
import AdminTestArenaPage from './pages/admin/AdminTestArenaPage';
import AdminSponsorsPage from './pages/admin/AdminSponsorsPage';
import AdminSponsorApplicationsPage from './pages/admin/AdminSponsorApplicationsPage';
import AdminQuestionManagerPage from './pages/admin/AdminQuestionManagerPage';
import LeaderboardPage from './pages/LeaderboardPage';
// Teacher Pages
import TeacherStudentsPage from './pages/teacher/TeacherStudentsPage';
import TeacherTeamsPage from './pages/teacher/TeacherTeamsPage';
import TeacherCompetitionsPage from './pages/teacher/TeacherCompetitionsPage';
import TeacherResultsPage from './pages/teacher/TeacherResultsPage';
// Student Pages
import StudentTeamPage from './pages/student/StudentTeamPage';
import StudentCompetitionsPage from './pages/student/StudentCompetitionsPage';
import StudentGameplayPage from './pages/student/StudentGameplayPage';
import StudentResultsPage from './pages/student/StudentResultsPage';
// Spectator Pages
import WatchLivePage from './pages/WatchLivePage';
import LiveMatchPage from './pages/LiveMatchPage';
// State Qualifier Pages
import StateQualifierPage from './pages/StateQualifierPage';
// School Discovery Pages
import FindSchoolsPage from './pages/FindSchoolsPage';
// World Cup Style Public Pages
import WorldPage from './pages/WorldPage';
import StatePage from './pages/StatePage';
import StatesPage from './pages/StatesPage';
import DoDEAPage from './pages/DoDEAPage';
import GroupPage from './pages/GroupPage';
import MatchPage from './pages/MatchPage';
// About Page
import AboutPage from './pages/AboutPage';
// Public Info Pages
import HowItWorksPage from './pages/HowItWorksPage';
import ParentsSchoolsPage from './pages/ParentsSchoolsPage';
import EducationFundPage from './pages/EducationFundPage';
import DigitalAccessPage from './pages/DigitalAccessPage';
import SponsorsPage from './pages/SponsorsPage';
// Governance Pages
import GovernancePage from './pages/governance/GovernancePage';
import AcademicIndependencePage from './pages/governance/AcademicIndependencePage';
import ConflictOfInterestPage from './pages/governance/ConflictOfInterestPage';
import DataProtectionChildSafetyPage from './pages/governance/DataProtectionChildSafetyPage';
import OrganizationalStructurePage from './pages/governance/OrganizationalStructurePage';
import WhyFundWorldStemCupPage from './pages/WhyFundWorldStemCupPage';
// Student Learning Pages
import StudyPracticePage from './pages/students/StudyPracticePage';
import ForStudentsPage from './pages/students/ForStudentsPage';
import TopicPage from './pages/students/TopicPage';
// Team and Bracket Pages
import TeamPage from './pages/TeamPage';
import BracketPage from './pages/BracketPage';
// Play Match Page (Real Gameplay)
import PlayMatchPage from './pages/play/PlayMatchPage';
// Competition data integrity safeguard (temporary, PO authorisation 2026-12-18): each public competition route shows
// the neutral Coming Soon page until its flag in competitionPublication.ts is set to true. Imported last so the
// stylesheet order of the existing pages is unchanged.
import CompetitionComingSoonPage from './pages/competition/CompetitionComingSoonPage';
import { COMPETITION_PAGES_PUBLISHED, COMPETITION_SECTION_LABEL, type CompetitionPageKey } from './config/competitionPublication';
import type { ReactElement } from 'react';

/* D-18/D-20: public documents removed from the build (archived privately) and the Governance page that replaces each. */
const RETIRED_DOCUMENTS: [string, string][] = [
  ['/docs/WSC_Academic_Independence_Statement.pdf', '/governance/academic-independence'],
  ['/docs/WSC_Conflict_of_Interest_Public_Statement.pdf', '/governance/conflict-of-interest'],
  ['/docs/WSC_Data_Protection_Child_Safety_Statement.pdf', '/governance/data-protection-child-safety'],
  ['/docs/WSC_Organizational_Structure_Governance.pdf', '/governance/organizational-structure'],
  ['/docs/WSC_Institutional_Catalog.pdf', '/governance'],
  ['/docs/WSC_Why_Fund_World_STEM_Cup.pdf', '/education-fund'],
  ['/docs/governance/WSC_Academic_Independence_Statement.pdf', '/governance/academic-independence'],
  ['/docs/governance/WSC_Conflict_of_Interest_Public_Statement.pdf', '/governance/conflict-of-interest'],
  ['/docs/governance/WSC_Data_Protection_Child_Safety_Statement.pdf', '/governance/data-protection-child-safety'],
];

/* The original page when its flag is true; otherwise the neutral page, at the same URL. */
function competitionPage(key: CompetitionPageKey, page: ReactElement) {
  return COMPETITION_PAGES_PUBLISHED[key] ? page : <CompetitionComingSoonPage section={COMPETITION_SECTION_LABEL[key]} />;
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register/school-admin" element={<RegisterSchoolAdminPage />} />
          <Route path="/register/teacher" element={<RegisterTeacherPage />} />
          <Route path="/register/student" element={<RegisterStudentPage />} />
                    <Route path="/leaderboard" element={competitionPage('leaderboard', <LeaderboardPage />)} />
                                        <Route path="/watch" element={competitionPage('watch', <WatchLivePage />)} />
                                        <Route path="/watch/:matchId" element={competitionPage('watchMatch', <LiveMatchPage />)} />
                                        <Route path="/state-qualifier/:tournamentId" element={competitionPage('stateQualifier', <StateQualifierPage />)} />
                    <Route path="/schools" element={competitionPage('findSchools', <FindSchoolsPage />)} />
          <Route path="/find-schools" element={competitionPage('findSchools', <FindSchoolsPage />)} />
          
                    {/* World Cup Style Public Pages */}
                    <Route path="/world" element={competitionPage('world', <WorldPage />)} />
                    <Route path="/states" element={competitionPage('states', <StatesPage />)} />
                    <Route path="/dodea" element={competitionPage('dodea', <DoDEAPage />)} />
                    <Route path="/state/:stateCode" element={competitionPage('state', <StatePage />)} />
                    <Route path="/state/MD/current" element={<Navigate to="/state/MD" replace />} />
                    <Route path="/tournament/:tournamentId" element={competitionPage('stateQualifier', <StateQualifierPage />)} />
                    <Route path="/group/:groupId" element={competitionPage('group', <GroupPage />)} />
                    <Route path="/match/:matchId" element={competitionPage('match', <MatchPage />)} />
                    <Route path="/team/:teamId" element={competitionPage('team', <TeamPage />)} />
                    <Route path="/bracket/:tournamentId" element={competitionPage('bracket', <BracketPage />)} />
                    <Route path="/bracket" element={competitionPage('bracket', <BracketPage />)} />
                    <Route path="/bracket/current" element={<Navigate to="/bracket" replace />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/who-we-are" element={<AboutPage />} />
                    <Route path="/how-it-works" element={<HowItWorksPage />} />
                    <Route path="/parents-schools" element={<ParentsSchoolsPage />} />
                                                                                <Route path="/education-fund" element={<EducationFundPage />} />
                                                                                <Route path="/education-fund/why-fund-world-stem-cup" element={<WhyFundWorldStemCupPage />} />
                                                                                <Route path="/education-fund/digital-access" element={<DigitalAccessPage />} />
                                                                                <Route path="/sponsors/*" element={<SponsorsPage />} />
                                                                                {/* Governance Routes */}
                                                                                <Route path="/governance" element={<GovernancePage />} />
                                                                                <Route path="/governance/academic-independence" element={<AcademicIndependencePage />} />
                                                                                <Route path="/governance/conflict-of-interest" element={<ConflictOfInterestPage />} />
                                                                                <Route path="/governance/data-protection-child-safety" element={<DataProtectionChildSafetyPage />} />
                                                                                <Route path="/governance/organizational-structure" element={<OrganizationalStructurePage />} />
                                                                                {/* D-18/D-20: retired document addresses. The host serves index.html for any missing file, so without these a
                                                                                    request for a removed PDF would show the homepage. Each one now opens the matching Governance page. */}
                                                                                {RETIRED_DOCUMENTS.map(([from, to]) => <Route key={from} path={from} element={<Navigate to={to} replace />} />)}
                                                                                {/* Student Learning Routes */}
                                                                                <Route path="/students/study-practice" element={<StudyPracticePage />} />
                                                                                <Route path="/students/for-students" element={<ForStudentsPage />} />
                                                                                <Route path="/students/topic/:subject/:grade/:topicId" element={<TopicPage />} />
          
                                        {/* Protected Routes */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            } 
          />
          
          {/* Admin Routes */}
          <Route 
            path="/admin/schools" 
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminSchoolsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/users" 
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminUsersPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/settings" 
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminSettingsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/stats" 
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminStatsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/questions" 
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminQuestionsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/questions/review" 
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminQuestionsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/questions/stats" 
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminQuestionsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/questions/new" 
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminQuestionsPage />
              </ProtectedRoute>
            } 
          />
                    <Route 
                      path="/admin/questions/import" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN']}>
                          <AdminQuestionsPage />
                        </ProtectedRoute>
                      } 
                    />
                                        <Route 
                                          path="/admin/test-arena" 
                                          element={
                                            <ProtectedRoute allowedRoles={['ADMIN']}>
                                              <AdminTestArenaPage />
                                            </ProtectedRoute>
                                          } 
                                        />
                                                                                <Route 
                                                                                  path="/admin/sponsors" 
                                                                                  element={
                                                                                    <ProtectedRoute allowedRoles={['ADMIN']}>
                                                                                      <AdminSponsorsPage />
                                                                                    </ProtectedRoute>
                                                                                  } 
                                                                                />
                                                                                                                        <Route 
                                                                                                                          path="/admin/sponsor-applications" 
                                                                                                                          element={
                                                                                                                            <ProtectedRoute allowedRoles={['ADMIN']}>
                                                                                                                              <AdminSponsorApplicationsPage />
                                                                                                                            </ProtectedRoute>
                                                                                                                          } 
                                                                                                                        />
                                                                                                                        <Route 
                                                                                                                          path="/admin/question-manager" 
                                                                                                                          element={
                                                                                                                            <ProtectedRoute allowedRoles={['ADMIN']}>
                                                                                                                              <AdminQuestionManagerPage />
                                                                                                                            </ProtectedRoute>
                                                                                                                          } 
                                                                                                                        />
          
                                                                                {/* Teacher Routes */}
          <Route 
            path="/teacher/students" 
            element={
              <ProtectedRoute allowedRoles={['ADMIN', 'TEACHER']}>
                <TeacherStudentsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/teacher/teams" 
            element={
              <ProtectedRoute allowedRoles={['ADMIN', 'TEACHER']}>
                <TeacherTeamsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/teacher/teams/:teamId" 
            element={
              <ProtectedRoute allowedRoles={['ADMIN', 'TEACHER']}>
                <TeacherTeamsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/teacher/competitions" 
            element={
              <ProtectedRoute allowedRoles={['ADMIN', 'TEACHER']}>
                <TeacherCompetitionsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/teacher/competitions/:tournamentId" 
            element={
              <ProtectedRoute allowedRoles={['ADMIN', 'TEACHER']}>
                <TeacherCompetitionsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/teacher/results" 
            element={
              <ProtectedRoute allowedRoles={['ADMIN', 'TEACHER']}>
                <TeacherResultsPage />
              </ProtectedRoute>
            } 
          />
          
          {/* Student Routes */}
          <Route 
            path="/student/team" 
            element={
              <ProtectedRoute allowedRoles={['ADMIN', 'TEACHER', 'STUDENT']}>
                <StudentTeamPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/student/competitions" 
            element={
              <ProtectedRoute allowedRoles={['ADMIN', 'TEACHER', 'STUDENT']}>
                <StudentCompetitionsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/student/play/:tournamentId" 
            element={
              <ProtectedRoute allowedRoles={['ADMIN', 'TEACHER', 'STUDENT']}>
                <StudentGameplayPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/student/results" 
            element={
              <ProtectedRoute allowedRoles={['ADMIN', 'TEACHER', 'STUDENT']}>
                <StudentResultsPage />
              </ProtectedRoute>
            } 
          />
                    <Route 
                      path="/student/profile" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'TEACHER', 'STUDENT']}>
                          <DashboardPage />
                        </ProtectedRoute>
                      } 
                    />
          
                    {/* Play Match Route (Real Gameplay with APIs) */}
                    <Route 
                      path="/play/match/:matchId" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'TEACHER', 'STUDENT']}>
                          <PlayMatchPage />
                        </ProtectedRoute>
                      } 
                    />
          
                    {/* Catch-all redirect to home */}
          <Route path="*" element={<LandingPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
