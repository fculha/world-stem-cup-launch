import { Link } from 'react-router-dom';
import SiteHeader from '../../components/site/SiteHeader';
import SiteFooter from '../../components/site/SiteFooter';

export default function DataProtectionChildSafetyPage() {

  const DownloadButton = () => (
    <a 
      href="/docs/WSC_Data_Protection_Child_Safety_Statement.pdf" 
      target="_blank"
      rel="noopener noreferrer"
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
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
      Download PDF
    </a>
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
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <span style={{ color: '#f72585', fontWeight: '500' }}>Governance & Transparency</span>
        </div>

        <h1 style={{
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          fontWeight: 'bold',
          marginBottom: '1.5rem',
          lineHeight: 1.2
        }}>
          Data Protection &<br />
          <span style={{ color: '#ffd700' }}>Child Safety Statement</span>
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
            The protection of students is our highest priority. World STEM Cup Education Foundation 
            maintains comprehensive policies and procedures to safeguard student data and ensure 
            child safety across all programs and activities.
          </p>
          
          <p style={{
            fontSize: '1.1rem',
            color: 'rgba(255,255,255,0.9)',
            lineHeight: 1.8,
            marginBottom: '1.5rem'
          }}>
            Our data protection framework complies with applicable privacy regulations and educational 
            data protection standards, ensuring that student information is collected, stored, and 
            processed responsibly.
          </p>

          <p style={{
            fontSize: '1.1rem',
            color: 'rgba(255,255,255,0.9)',
            lineHeight: 1.8
          }}>
            For complete details on our data protection and child safety policies, please download 
            the full statement document.
          </p>
        </div>

        {/* Bottom Download Button */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <DownloadButton />
        </div>

        {/* Back to Governance */}
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link to="/governance" style={{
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
            Back to Governance & Transparency
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
