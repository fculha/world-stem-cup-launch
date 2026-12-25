import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../../components/site/SiteHeader';
import SiteFooter from '../../components/site/SiteFooter';
import {
  CONFIDENTIAL_REPORTING,
  governanceDoc,
  hasPublishedPdf,
  type GovernanceDoc,
  type GovernanceDocKey,
  type GovernanceDocStatus,
} from '../../config/governanceDocuments';
import type { GovBlock, GovContentStatus, GovItem, PublicPage } from './governanceTypes';
import { PAGE_STATUS_NOTE, STATUS_LABELS } from './governancePublic';
import { BODY, GOLD, NAVY, ON_NAVY, cardStyle, pageStyle } from './governanceStyles';
import './governance.css';

/* Shared building blocks of the five Governance pages. Visual identity: the About page palette already used by
   these pages (navy #101A32/#192742, gold #C5A46D, light text #D9DFE9), same hero, card, button and back-link
   shapes as the approved design. */

const h2Style: CSSProperties = { fontSize: '1.35rem', fontWeight: 'bold', color: GOLD, margin: 0, lineHeight: 1.3 };
const pStyle: CSSProperties = { fontSize: '1.05rem', color: BODY, lineHeight: 1.8, margin: '0 0 1rem' };
const listStyle: CSSProperties = { margin: '0 0 1rem', paddingLeft: '1.4rem', color: BODY, fontSize: '1.05rem', lineHeight: 1.75 };

const buttonBase: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  padding: '0.9rem 1.5rem',
  borderRadius: '0.5rem',
  textDecoration: 'none',
  fontWeight: 600,
  fontSize: '1rem',
  minHeight: '48px',
  boxSizing: 'border-box',
};

/* G-2, kept for the future (D-18): "View PDF" opens the approved file in the browser's viewer in a new tab;
   "Download PDF" saves it. Renders nothing unless the document is formally adopted and has an approved PDF, so no
   button ever leads to a draft, a missing file or an HTML page. */
export function PdfActions({ doc, align = 'center' }: { doc: GovernanceDoc; align?: 'center' | 'start' }) {
  if (!hasPublishedPdf(doc)) return null;
  return (
    <div className="gov-pdf-actions" style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : 'flex-start' }}>
      <a
        className="gov-btn gov-btn-outline"
        href={doc.pdf.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View PDF: ${doc.title}, opens in a new tab`}
        data-pdf-action="view"
        style={{ ...buttonBase, background: 'rgba(197, 164, 109, 0.08)', border: '1px solid rgba(197, 164, 109, 0.5)', color: 'white' }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        View PDF
      </a>
      <a
        className="gov-btn gov-btn-solid"
        href={doc.pdf.href}
        download={doc.pdf.fileName}
        aria-label={`Download PDF: ${doc.title}, ${doc.pdf.sizeKb} KB`}
        data-pdf-action="download"
        style={{ ...buttonBase, background: GOLD, border: `1px solid ${GOLD}`, color: NAVY }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        Download PDF <span style={{ fontWeight: 400, fontSize: '0.85rem' }}>({doc.pdf.sizeKb} KB)</span>
      </a>
    </div>
  );
}

function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

const OPTIONAL_FIELDS: { key: Exclude<keyof GovernanceDocStatus, 'stage'>; label: string; isDate?: boolean }[] = [
  { key: 'version', label: 'Version' },
  { key: 'approvalDate', label: 'Approval date', isDate: true },
  { key: 'effectiveDate', label: 'Effective date', isDate: true },
  { key: 'lastReviewDate', label: 'Last review date', isDate: true },
  { key: 'approvingAuthority', label: 'Approving authority' },
];

/* G-4: document control for an adopted document. Renders nothing while a document is not adopted; empty fields are
   hidden, never shown as "pending" or "to be confirmed". */
export function DocumentDetails({ doc }: { doc: GovernanceDoc }) {
  if (doc.status.stage !== 'adopted') return null;
  const rows: [string, string][] = [['Status', 'Adopted policy']];
  for (const f of OPTIONAL_FIELDS) {
    const v = doc.status[f.key];
    if (v) rows.push([f.label, f.isDate ? formatDate(v) : v]);
  }
  return (
    <section aria-labelledby={`details-${doc.key}`} data-doc-details={doc.key} style={{ ...cardStyle, marginTop: '2rem' }}>
      <h2 id={`details-${doc.key}`} style={{ ...h2Style, marginBottom: '1rem' }}>Document details</h2>
      <dl style={{ display: 'grid', gridTemplateColumns: 'max-content 1fr', gap: '0.35rem 1.25rem', margin: 0, fontSize: '0.95rem' }}>
        {rows.map(([k, v]) => [
          <dt key={`${k}-t`} style={{ color: GOLD, fontWeight: 600 }}>{k}</dt>,
          <dd key={`${k}-d`} style={{ margin: 0, color: ON_NAVY }}>{v}</dd>,
        ])}
      </dl>
    </section>
  );
}

/* Item 2: every section says what kind of content it is. The label is text, never colour alone. */
const TAG_STYLE: Record<GovContentStatus, CSSProperties> = {
  objective: { border: `1px solid ${ON_NAVY}`, color: ON_NAVY },
  proposed: { border: `1px solid ${GOLD}`, color: GOLD },
  practice: { border: '1px solid #8FD3A8', color: '#8FD3A8' },
  adopted: { border: `1px solid ${GOLD}`, color: NAVY, background: GOLD },
  guidance: { border: '1px solid rgba(255,255,255,0.6)', color: 'white' },
};

export function StatusTag({ status }: { status: GovContentStatus }) {
  return (
    <span data-status={status} style={{ display: 'inline-block', borderRadius: '0.35rem', padding: '0.15rem 0.55rem', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.04em', lineHeight: 1.5, whiteSpace: 'nowrap', ...TAG_STYLE[status] }}>
      {STATUS_LABELS[status].label}
    </span>
  );
}

/* The four kinds of governance content and what each means (shown on the overview). */
export function StatusKey() {
  const kinds: GovContentStatus[] = ['objective', 'proposed', 'practice', 'adopted'];
  return (
    <dl data-status-key className="gov-status-key" style={{ display: 'grid', gridTemplateColumns: 'max-content 1fr', gap: '0.6rem 1rem', margin: 0, alignItems: 'baseline' }}>
      {kinds.map((k) => [
        <dt key={`${k}-t`}><StatusTag status={k} /></dt>,
        <dd key={`${k}-d`} style={{ margin: 0, color: ON_NAVY, lineHeight: 1.6 }}>{STATUS_LABELS[k].meaning}</dd>,
      ])}
    </dl>
  );
}

/* Shown on every Governance page while no policy is formally adopted. */
export function PageStatusNote() {
  return (
    <div role="note" data-status-note style={{ border: '1px solid rgba(197, 164, 109, 0.6)', borderRadius: '0.75rem', padding: '1rem 1.25rem', background: 'rgba(197, 164, 109, 0.08)', marginBottom: '1.75rem' }}>
      <p style={{ ...pStyle, margin: 0, fontSize: '1rem' }}>{PAGE_STATUS_NOTE}</p>
    </div>
  );
}

function ItemText({ item }: { item: GovItem }) {
  if (typeof item === 'string') return <>{item}</>;
  return <><strong style={{ color: 'white' }}>{item.lead}</strong> {item.text}</>;
}

export function Blocks({ blocks }: { blocks: GovBlock[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'p':
            return <p key={i} style={pStyle}>{b.text}</p>;
          case 'ul':
            return <ul key={i} style={{ ...listStyle, listStyleType: 'disc' }}>{b.items.map((it, j) => <li key={j} style={{ marginBottom: '0.35rem' }}><ItemText item={it} /></li>)}</ul>;
          case 'ol':
            return <ol key={i} style={{ ...listStyle, listStyleType: 'decimal' }}>{b.items.map((it, j) => <li key={j} style={{ marginBottom: '0.45rem' }}><ItemText item={it} /></li>)}</ol>;
          case 'note':
            return <p key={i} style={{ ...pStyle, borderLeft: `3px solid ${GOLD}`, paddingLeft: '0.9rem', color: GOLD, fontWeight: 600 }}>{b.text}</p>;
          case 'table':
            return (
              <div key={i} className="gov-table-wrap" style={{ overflowX: 'auto', margin: '0 0 1rem' }}>
                <table role="table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.95rem', lineHeight: 1.5, color: BODY }}>
                  <thead>
                    <tr role="row">{b.head.map((h) => <th key={h} scope="col" role="columnheader" style={{ textAlign: 'left', color: GOLD, fontWeight: 600, padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(197, 164, 109, 0.5)', verticalAlign: 'bottom' }}>{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j} role="row">{r.map((c, k) => k === 0
                        ? <th key={k} scope="row" role="rowheader" style={{ textAlign: 'left', color: 'white', fontWeight: 600, padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(255,255,255,0.14)', verticalAlign: 'top' }}>{c}</th>
                        : <td key={k} role="cell" data-label={b.head[k]} style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(255,255,255,0.14)', verticalAlign: 'top' }}>{c}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </>
  );
}

/* The page text: status note, "On this page", then every section with its status label. */
export function PageBody({ page }: { page: PublicPage }) {
  return (
    <div className="gov-statement">
      <PageStatusNote />
      <nav aria-label="On this page" style={{ margin: '0 0 2rem', padding: '1rem 1.25rem', borderLeft: `3px solid ${GOLD}`, background: 'rgba(197, 164, 109, 0.06)', borderRadius: '0 0.5rem 0.5rem 0' }}>
        <p style={{ margin: '0 0 0.5rem', color: GOLD, fontWeight: 600, fontSize: '0.9rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>On this page</p>
        <ul style={{ listStyleType: 'none', margin: 0, paddingLeft: 0, lineHeight: 1.9 }}>
          {page.sections.map((s) => <li key={s.id}><a className="gov-link" href={`#${s.id}`} style={{ color: ON_NAVY }}>{s.heading}</a></li>)}
        </ul>
      </nav>
      {page.sections.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} data-content-status={s.status} style={{ marginTop: '2rem', scrollMarginTop: '7rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem 0.75rem', marginBottom: '1rem' }}>
            <h2 id={`${s.id}-h`} style={h2Style}>{s.heading}</h2>
            <StatusTag status={s.status} />
          </div>
          <Blocks blocks={s.blocks} />
        </section>
      ))}
    </div>
  );
}

/* G-3: shown only once a verified channel is configured; otherwise nothing about a channel appears. */
export function ReportingChannel() {
  const ch = CONFIDENTIAL_REPORTING;
  if (!ch) return null;
  return (
    <div data-reporting="published" style={{ marginTop: '1rem' }}>
      <a className="gov-btn gov-btn-solid" href={ch.href} style={{ ...buttonBase, background: GOLD, border: `1px solid ${GOLD}`, color: NAVY }}>{ch.label}</a>
      {ch.responsibleRole && <p style={{ ...pStyle, marginTop: '1rem' }}>Reports are handled by: {ch.responsibleRole}.</p>}
    </div>
  );
}

export function EmergencyNote({ lead, text }: { lead: string; text: string }) {
  return (
    <p data-emergency style={{ ...pStyle, margin: 0 }}>
      <strong style={{ color: 'white' }}>{lead}</strong> {text}
    </p>
  );
}

export function BackToGovernance() {
  return (
    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
      <Link className="gov-link" to="/governance" style={{ color: ON_NAVY, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        Back to Governance & Transparency
      </Link>
    </div>
  );
}

export function GovBadge({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(197, 164, 109, 0.08)', padding: '0.5rem 1rem', borderRadius: '2rem', marginBottom: '1.5rem' }}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="2" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
      <span style={{ color: GOLD, fontWeight: 500 }}>{children}</span>
    </div>
  );
}

/* One Governance topic page: the approved hero (badge, two-line title), a concise public introduction, the page text
   with status labels, then (only for an adopted document) its details and PDF buttons, and the back link. */
export function GovernanceTopicPage({ docKey, title, accent, page, after }: {
  docKey: GovernanceDocKey;
  title: string;
  accent: string;
  page: PublicPage;
  after?: ReactNode;
}) {
  const doc = governanceDoc(docKey);
  return (
    <div className="gov" style={pageStyle}>
      <SiteHeader />

      <section style={{ padding: '4rem 2rem', textAlign: 'center', background: 'linear-gradient(180deg, rgba(71, 123, 157, 0.15) 0%, transparent 100%)', position: 'relative', overflow: 'hidden' }}>
        <GovBadge>Governance & Transparency</GovBadge>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 'bold', marginBottom: '1.5rem', lineHeight: 1.2 }}>
          {title}<br />
          <span style={{ color: GOLD }}>{accent}</span>
        </h1>
        <p data-page-intro style={{ fontSize: '1.15rem', color: 'rgba(255,255,255,0.88)', maxWidth: '720px', margin: '0 auto', lineHeight: 1.75 }}>{page.intro}</p>
        <div style={{ marginTop: '2rem' }}>
          <PdfActions doc={doc} />
        </div>
      </section>

      <section style={{ padding: '2rem clamp(1rem, 4vw, 2rem) 4rem', maxWidth: '860px', margin: '0 auto' }}>
        <article style={cardStyle} aria-label={`${title} ${accent}`}>
          <PageBody page={page} />
        </article>

        {after}

        <DocumentDetails doc={doc} />

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <PdfActions doc={doc} />
        </div>

        <BackToGovernance />
      </section>

      <SiteFooter />
    </div>
  );
}
