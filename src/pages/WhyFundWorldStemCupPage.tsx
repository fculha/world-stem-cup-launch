import { Link } from 'react-router-dom';
import SiteHeader from '../components/site/SiteHeader';
import SiteFooter from '../components/site/SiteFooter';

export default function WhyFundWorldStemCupPage() {

  /* D-20: the 2025 "Why Fund" PDF (incorrect organisation name, unsupported claims) is archived and no longer public.
     Until an approved replacement exists, the button leads to the Education Fund page, so it is not labelled as a PDF. */
  const DownloadButton = () => (
    <Link
      to="/education-fund"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        background: 'rgba(247, 37, 133, 0.2)',
        border: '1px solid rgba(247, 37, 133, 0.5)',
        color: 'white',
        padding: '1rem 2rem',
        borderRadius: '0.5rem',
        textDecoration: 'none',
        fontWeight: '600',
        fontSize: '1rem',
        transition: 'all 0.2s'
      }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
      Read about the Education Fund
    </Link>
  );

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a1a 0%, #1a1a3a 50%, #0a0a1a 100%)',
      color: 'white',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <SiteHeader />

      {/* Hero Section */}
      <section style={{
        padding: '4rem 2rem',
        textAlign: 'center',
        background: 'linear-gradient(180deg, rgba(247, 37, 133, 0.15) 0%, transparent 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'rgba(247, 37, 133, 0.2)',
          padding: '0.5rem 1rem',
          borderRadius: '2rem',
          marginBottom: '1.5rem'
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f72585" strokeWidth="2">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
          <span style={{ color: '#f72585', fontWeight: '500' }}>Education Fund</span>
        </div>

        <h1 style={{
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          fontWeight: 'bold',
          marginBottom: '1.5rem',
          lineHeight: 1.2
        }}>
          Why Fund<br />
          <span style={{ color: '#ffd700' }}>World STEM Cup</span>
        </h1>

        {/* Top Download Button */}
        <div style={{ marginTop: '2rem' }}>
          <DownloadButton />
        </div>
      </section>

      {/* Content Section */}
      <section style={{
        padding: '4rem 2rem',
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '1.5rem',
          padding: '3rem'
        }}>
          <p style={{
            fontSize: '1.1rem',
            color: 'rgba(255,255,255,0.9)',
            lineHeight: 1.8,
            marginBottom: '1.5rem'
          }}>
            World STEM Cup offers donors, foundations and grant-makers an opportunity to support global
            STEM education through competitive learning.
          </p>
          
          <p style={{
            fontSize: '1.1rem',
            color: 'rgba(255,255,255,0.9)',
            lineHeight: 1.8,
            marginBottom: '1.5rem'
          }}>
            Support is intended to help students worldwide gain access to quality STEM education,
            competition resources and opportunities for academic growth, regardless of geographic
            or economic circumstances.
          </p>

          <p style={{
            fontSize: '1.1rem',
            color: 'rgba(255,255,255,0.9)',
            lineHeight: 1.8
          }}>
            Funding priorities, partnership options and how support is governed are described on the
            Education Fund page.
          </p>
        </div>

        {/* Bottom Download Button */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <DownloadButton />
        </div>

        {/* Back to Education Fund */}
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link to="/education-fund" style={{
            color: 'rgba(255,255,255,0.7)',
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.9rem'
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to Education Fund
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
