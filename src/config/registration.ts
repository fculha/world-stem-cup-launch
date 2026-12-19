/* Temporary public registration pause (PO directive "Phase 1: Temporary Registration Safety Pause", 2026-12-19).

   While PUBLIC_REGISTRATION_OPEN is false:
   - /register/school-admin, /register/teacher and /register/student show the neutral notice below instead of
     their forms (the routes in the protected AppRouter.tsx are unchanged);
   - the homepage registration section shows the same notice instead of its form.
   No registration form is rendered, so no information can be entered or submitted from the website.

   The registration forms are kept unchanged in their files. To reopen registration, set PUBLIC_REGISTRATION_OPEN to
   true; every form then renders exactly as before. The backend has its own switch (WSC_PUBLIC_REGISTRATION_OPEN),
   which also blocks direct API calls; both must be opened together, and only with Product Owner authorisation. */
export const PUBLIC_REGISTRATION_OPEN = false;

export const REGISTRATION_CLOSED_TITLE = 'Registration is not yet open.';

export const REGISTRATION_CLOSED_TEXT =
  'World STEM Cup is preparing its international registration system for students, teachers and schools. ' +
  'Registration information will be published here when available.';
