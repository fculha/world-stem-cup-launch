import { Link } from 'react-router-dom';
import SiteHeader from '../../components/site/SiteHeader';
import SiteFooter from '../../components/site/SiteFooter';

export default function GovernancePage() {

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
        padding: '6rem 2rem',
        textAlign: 'center',
        background: 'linear-gradient(180deg, rgba(67, 97, 238, 0.15) 0%, transparent 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '700px',
          height: '700px',
          background: 'radial-gradient(circle, rgba(67, 97, 238, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />
        
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'rgba(67, 97, 238, 0.2)',
          padding: '0.5rem 1rem',
          borderRadius: '2rem',
          marginBottom: '1.5rem'
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4361ee" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <span style={{ color: '#4361ee', fontWeight: '500' }}>Trust & Integrity</span>
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: 'bold',
          marginBottom: '1.5rem',
          lineHeight: 1.2
        }}>
          Governance &<br />
          <span style={{ color: '#ffd700' }}>Transparency</span>
        </h1>
        
        <p style={{
          fontSize: '1.35rem',
          color: 'rgba(255,255,255,0.85)',
          maxWidth: '750px',
          margin: '0 auto 2rem',
          lineHeight: 1.8
        }}>
          World STEM Cup Education Foundation is committed to academic independence, ethical governance, 
          transparency, and the protection of students worldwide.
        </p>

        {/* Download Buttons */}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a 
            href="/docs/WSC_Organizational_Structure_Governance.pdf" 
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'rgba(67, 97, 238, 0.2)',
              border: '1px solid rgba(67, 97, 238, 0.5)',
              color: 'white',
              padding: '1rem 1.5rem',
              borderRadius: '0.5rem',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '0.95rem',
              transition: 'all 0.2s'
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download Organizational Structure & Governance (PDF)
          </a>
        </div>
      </section>

      {/* Governance Documents */}
      <section style={{
        padding: '4rem 2rem',
        maxWidth: '1000px',
        margin: '0 auto'
      }}>
        <h2 style={{
          fontSize: '2rem',
          fontWeight: 'bold',
          textAlign: 'center',
          marginBottom: '3rem'
        }}>
          Our Governance Documents
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem'
        }}>
          {[
            {
              title: 'Academic Independence',
              desc: 'Our commitment to maintaining academic integrity and independence in all competition activities.',
              link: '/governance/academic-independence',
              icon: '🎓',
              color: '#4361ee'
            },
            {
              title: 'Conflict of Interest',
              desc: 'Public statement on our policies for identifying and managing conflicts of interest.',
              link: '/governance/conflict-of-interest',
              icon: '⚖️',
              color: '#7c3aed'
            },
            {
              title: 'Data Protection & Child Safety',
              desc: 'Our policies for protecting student data and ensuring child safety across all programs.',
              link: '/governance/data-protection-child-safety',
              icon: '🛡️',
              color: '#f72585'
            },
            {
              title: 'Organizational Structure',
              desc: 'Overview of our governance framework, leadership, and organizational accountability.',
              link: '/governance/organizational-structure',
              icon: '🏛️',
              color: '#38a169'
            }
          ].map((item, i) => (
            <Link key={i} to={item.link} style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '1.5rem',
              padding: '2rem',
              textAlign: 'center',
              textDecoration: 'none',
              color: 'white',
              transition: 'all 0.2s',
              display: 'block'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{item.icon}</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: item.color }}>{item.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, marginBottom: '1.5rem' }}>{item.desc}</p>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: item.color,
                fontWeight: '500'
              }}>
                Learn More
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
