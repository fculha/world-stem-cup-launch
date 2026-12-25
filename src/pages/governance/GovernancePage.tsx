import { Link } from 'react-router-dom';
import SiteHeader from '../../components/site/SiteHeader';
import SiteFooter from '../../components/site/SiteFooter';
import { governanceDoc } from '../../config/governanceDocuments';
import { EmergencyNote, GovBadge, PageStatusNote, StatusKey, StatusTag } from './GovernanceParts';
import { GOLD, ON_NAVY, cardStyle, pageStyle } from './governanceStyles';
import { GOVERNANCE_PRINCIPLES, OVERVIEW } from './governancePublic';

const bodyText = { fontSize: '1.05rem', color: 'rgba(255,255,255,0.9)', lineHeight: 1.8 } as const;
const cardH2 = { fontSize: '1.35rem', fontWeight: 'bold', color: GOLD, margin: '0 0 1rem' } as const;

export default function GovernancePage() {

  return (
    <div className="gov" style={pageStyle}>
      <SiteHeader />

      {/* Hero Section */}
      <section style={{
        padding: '6rem 2rem',
        textAlign: 'center',
        background: 'linear-gradient(180deg, rgba(71, 123, 157, 0.15) 0%, transparent 100%)',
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
          background: 'radial-gradient(circle, rgba(71, 123, 157, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />

        <GovBadge>Trust & Integrity</GovBadge>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: 'bold',
          marginBottom: '1.5rem',
          lineHeight: 1.2
        }}>
          Governance &<br />
          <span style={{ color: GOLD }}>Transparency</span>
        </h1>

        <p style={{
          fontSize: '1.35rem',
          color: 'rgba(255,255,255,0.85)',
          maxWidth: '750px',
          margin: '0 auto 1.25rem',
          lineHeight: 1.8
        }}>
          {OVERVIEW.heroLead}
        </p>
        <p data-page-intro style={{ fontSize: '1.05rem', color: ON_NAVY, maxWidth: '750px', margin: '0 auto 2rem', lineHeight: 1.75 }}>
          {OVERVIEW.intro}
        </p>

        {/* D-18: the four topics are HTML pages; no draft PDFs are published. */}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', position: 'relative' }}>
          <a
            className="gov-btn gov-btn-outline"
            href="#pages"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'rgba(197, 164, 109, 0.08)',
              border: '1px solid rgba(197, 164, 109, 0.5)',
              color: 'white',
              padding: '1rem 1.5rem',
              borderRadius: '0.5rem',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '0.95rem'
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
            Explore the governance pages
          </a>
        </div>
      </section>

      {/* Governance pages (the approved four-card design) */}
      <section id="pages" aria-labelledby="pages-h" style={{
        padding: '4rem 2rem',
        maxWidth: '1000px',
        margin: '0 auto',
        scrollMarginTop: '7rem'
      }}>
        <h2 id="pages-h" style={{
          fontSize: '2rem',
          fontWeight: 'bold',
          textAlign: 'center',
          marginBottom: '3rem'
        }}>
          Our Governance Pages
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem'
        }}>
          {[
            {
              title: 'Academic Independence',
              desc: governanceDoc('academic-independence').summary,
              link: '/governance/academic-independence',
              icon: '🎓',
              color: GOLD
            },
            {
              title: 'Conflict of Interest',
              desc: governanceDoc('conflict-of-interest').summary,
              link: '/governance/conflict-of-interest',
              icon: '⚖️',
              color: GOLD
            },
            {
              title: 'Data Protection & Child Safety',
              desc: governanceDoc('data-protection-child-safety').summary,
              link: '/governance/data-protection-child-safety',
              icon: '🛡️',
              color: GOLD
            },
            {
              title: 'Organizational Structure',
              desc: governanceDoc('organizational-structure').summary,
              link: '/governance/organizational-structure',
              icon: '🏛️',
              color: GOLD
            }
          ].map((item, i) => (
            <Link key={i} to={item.link} style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.14)',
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
              <p style={{ color: '#D9DFE9', lineHeight: 1.6, marginBottom: '1.5rem' }}>{item.desc}</p>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: item.color,
                fontWeight: '500'
              }}>
                Learn More
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
        <p data-pages-note style={{ color: ON_NAVY, textAlign: 'center', lineHeight: 1.7, margin: '2rem auto 0', maxWidth: '720px' }}>{OVERVIEW.pagesNote}</p>
      </section>

      {/* How to read these pages: the four kinds of governance content (item 2). */}
      <section aria-labelledby="read-h" style={{ padding: '0 clamp(1rem, 4vw, 2rem) 3rem', maxWidth: '1000px', margin: '0 auto' }}>
        <div style={cardStyle}>
          <h2 id="read-h" style={cardH2}>How to read these pages</h2>
          <p style={{ ...bodyText, margin: '0 0 1.25rem' }}>Each section on the Governance pages is labelled with what it describes:</p>
          <div style={{ marginBottom: '1.5rem' }}><StatusKey /></div>
          <PageStatusNote />
        </div>
      </section>

      {/* Purposes, status-neutral. */}
      <section aria-labelledby="purpose-h" style={{ padding: '0 clamp(1rem, 4vw, 2rem) 3rem', maxWidth: '1000px', margin: '0 auto' }}>
        <div style={cardStyle} data-purposes>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem 0.75rem', marginBottom: '1rem' }}>
            <h2 id="purpose-h" style={{ ...cardH2, margin: 0 }}>{OVERVIEW.purposeHeading}</h2>
            <StatusTag status="objective" />
          </div>
          <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.9)', lineHeight: 1.8, margin: '0 0 0.75rem' }}>{OVERVIEW.purposeIntro}</p>
          <ul style={{ listStyleType: 'disc', margin: '0 0 1rem', paddingLeft: '1.4rem', color: 'rgba(255,255,255,0.9)', fontSize: '1.05rem', lineHeight: 1.75 }}>
            {OVERVIEW.purposes.map((t) => <li key={t} style={{ marginBottom: '0.3rem' }}>{t}</li>)}
          </ul>
          <p style={{ fontSize: '0.95rem', color: '#D9DFE9', lineHeight: 1.7, margin: 0 }}>{OVERVIEW.purposeNote}</p>
        </div>
      </section>

      {/* Item 7: governance principles prepared for formal review; not adopted procedures. */}
      <section aria-labelledby="principles-h" data-principles style={{ padding: '0 clamp(1rem, 4vw, 2rem) 2rem', maxWidth: '1000px', margin: '0 auto' }}>
        <div style={cardStyle}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem 0.75rem', marginBottom: '1rem' }}>
            <h2 id="principles-h" style={{ ...cardH2, margin: 0 }}>{OVERVIEW.principlesHeading}</h2>
            <StatusTag status="proposed" />
          </div>
          <p style={{ ...bodyText, margin: '0 0 1rem' }}>{OVERVIEW.principlesIntro}</p>
          <ul style={{ listStyleType: 'disc', margin: 0, paddingLeft: '1.4rem', ...bodyText, lineHeight: 1.75 }}>
            {GOVERNANCE_PRINCIPLES.map((g) => <li key={g.lead} style={{ marginBottom: '0.35rem' }}><strong style={{ color: 'white' }}>{g.lead}</strong> {g.text}</li>)}
          </ul>
        </div>
      </section>

      <section aria-label="Child safety" style={{ padding: '1rem clamp(1rem, 4vw, 2rem) 4rem', maxWidth: '1000px', margin: '0 auto' }}>
        <div style={cardStyle}>
          <EmergencyNote lead={OVERVIEW.emergency.lead} text={OVERVIEW.emergency.text} />
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
