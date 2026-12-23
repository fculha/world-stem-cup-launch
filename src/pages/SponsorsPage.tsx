/* /sponsors and every page below it: the approved Sponsors section (Equal Opportunity Initiative), accepted by the
   Product Owner on 22 Dec 2026 (local module 5218). Sponsors integration, 22 Dec 2026.

   This replaces the previous Sponsors page (sponsorship tiers with amounts and benefits, and a tier request form), which
   the approved design retires (FE-8). The previous page is kept in version control (commit c468ca9). Its backend endpoint
   (POST /api/public/sponsorship/request, GET /api/public/sponsorship/summary) is unchanged.
   The section is loaded on demand, so other pages do not download it. Header and footer are the shared site ones. */
import { lazy, Suspense } from 'react';
import SiteHeader from '../components/site/SiteHeader';
import SiteFooter from '../components/site/SiteFooter';

const SponsorsModule = lazy(() => import('./sponsors/SponsorsModule'));

export default function SponsorsPage() {
  return (
    <div className="wsc-sponsors-page">
      <SiteHeader />
      <Suspense fallback={<div style={{ minHeight: '70vh', background: '#FAF8F4' }} aria-busy="true" />}>
        <SponsorsModule />
      </Suspense>
      <SiteFooter />
    </div>
  );
}
