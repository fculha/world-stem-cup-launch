/* Governance pages and their documents: routes, titles, the approved PDF (when one exists), document control (G-4)
   and the confidential reporting channel (G-3).

   D-18 (26 December 2026): the four governance documents are internal review drafts and are NOT part of the public
   build. Until the Board of Directors formally adopts a document, `pdf` stays null and nothing about the document is
   shown: the pages present the accurate public text instead. The View PDF / Download PDF functionality is kept and
   appears automatically once an adopted document with a PDF is entered here.

   RULE: only the Product Owner fills in a value here, and only from an approved record. Unknown values stay null and
   are not shown. */

export type GovernanceDocKey =
  | 'academic-independence'
  | 'conflict-of-interest'
  | 'data-protection-child-safety'
  | 'organizational-structure';

/* G-4: document control. Dates are ISO strings (YYYY-MM-DD). */
export interface GovernanceDocStatus {
  /* 'adopted' only after formal approval by the Board of Directors. */
  stage: 'not-adopted' | 'adopted';
  version: string | null;
  approvalDate: string | null;
  effectiveDate: string | null;
  lastReviewDate: string | null;
  approvingAuthority: string | null;
}

export interface GovernanceDoc {
  key: GovernanceDocKey;
  route: string;
  title: string;
  summary: string;
  /* The approved PDF in public/docs. Null until a document is formally adopted. */
  pdf: { href: string; fileName: string; sizeKb: number } | null;
  status: GovernanceDocStatus;
}

const NOT_ADOPTED: GovernanceDocStatus = {
  stage: 'not-adopted',
  version: null,
  approvalDate: null,
  effectiveDate: null,
  lastReviewDate: null,
  approvingAuthority: null,
};

export const GOVERNANCE_DOCUMENTS: GovernanceDoc[] = [
  {
    key: 'academic-independence', route: '/governance/academic-independence', title: 'Academic Independence',
    summary: 'Who makes academic decisions, and how they are to be kept independent from sponsors, donors and other non-academic influence.',
    pdf: null, status: { ...NOT_ADOPTED },
  },
  {
    key: 'conflict-of-interest', route: '/governance/conflict-of-interest', title: 'Conflict of Interest',
    summary: 'How conflicts of interest are to be disclosed and managed, including for business partners.',
    pdf: null, status: { ...NOT_ADOPTED },
  },
  {
    key: 'data-protection-child-safety', route: '/governance/data-protection-child-safety', title: 'Data Protection and Child Safety',
    summary: 'How student data is to be protected and children kept safe.',
    pdf: null, status: { ...NOT_ADOPTED },
  },
  {
    key: 'organizational-structure', route: '/governance/organizational-structure', title: 'Organizational Structure and Governance',
    summary: 'The proposed structure, how positions will be described, and the proposed governance principles.',
    pdf: null, status: { ...NOT_ADOPTED },
  },
];

export function governanceDoc(key: GovernanceDocKey): GovernanceDoc {
  const d = GOVERNANCE_DOCUMENTS.find((x) => x.key === key);
  if (!d) throw new Error(`Unknown governance document: ${key}`);
  return d;
}

/* True only for a formally adopted document that has an approved PDF: the only case in which PDF buttons appear. */
export function hasPublishedPdf(d: GovernanceDoc): d is GovernanceDoc & { pdf: NonNullable<GovernanceDoc['pdf']> } {
  return d.status.stage === 'adopted' && d.pdf !== null;
}

/* G-3: confidential reporting. Stays null until the Product Owner confirms a verified channel and the role that
   handles reports; while null, nothing about a channel is shown. Never put an unverified address here. */
export interface ConfidentialReportingChannel {
  label: string;
  href: string;
  responsibleRole: string | null;
}

export const CONFIDENTIAL_REPORTING: ConfidentialReportingChannel | null = null;
