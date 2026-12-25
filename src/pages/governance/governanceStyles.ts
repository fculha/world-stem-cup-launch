import type { CSSProperties } from 'react';

/* Shared colours and surfaces of the Governance pages (About page palette). */
export const GOLD = '#C5A46D';
export const NAVY = '#101A32';
export const ON_NAVY = '#D9DFE9';
export const BODY = 'rgba(255,255,255,0.9)';

export const pageStyle: CSSProperties = {
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #101A32 0%, #192742 50%, #101A32 100%)',
  color: 'white',
  fontFamily: 'system-ui, -apple-system, sans-serif',
};

export const cardStyle: CSSProperties = {
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.14)',
  borderRadius: '1.5rem',
  padding: 'clamp(1.5rem, 5vw, 3rem)',
};
