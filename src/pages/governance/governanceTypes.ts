/* Shared shape of the Governance document text. The same structure feeds the web pages (English), the draft PDFs and
   the Word documents (English and the Turkish review translation), so the three never drift apart. */

export type GovItem = string | { lead: string; text: string };

export type GovBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: GovItem[] }
  | { type: 'ol'; items: GovItem[] }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'note'; text: string };

export interface GovSection {
  id: string;
  heading: string;
  /* true for a proposed procedure: the page and the documents label it as such. */
  procedure?: boolean;
  blocks: GovBlock[];
}

export interface GovDocumentText {
  title: string;
  /* "Statement" or "Policy", shown with the document identifier. */
  kind: string;
  summary: string;
  draftNotice: string;
  intro: GovBlock[];
  sections: GovSection[];
}

export interface GovOverviewText {
  heroLead: string;
  purposeHeading: string;
  purposeIntro: string;
  purposes: string[];
  purposeNote: string;
  documentsHeading: string;
  aboutHeading: string;
  about: string[];
  emergency: { lead: string; text: string };
}

export const p = (text: string): GovBlock => ({ type: 'p', text });
export const ul = (...items: GovItem[]): GovBlock => ({ type: 'ul', items });
export const ol = (...items: GovItem[]): GovBlock => ({ type: 'ol', items });
export const note = (text: string): GovBlock => ({ type: 'note', text });
export const table = (head: string[], rows: string[][]): GovBlock => ({ type: 'table', head, rows });

/* ---- Public Governance pages (D-18): what the website shows. Every section states what kind of content it is. ---- */

/* objective: what World STEM Cup aims to achieve. proposed: a principle under review, not yet formally adopted.
   practice: an established operational practice (only with evidence). adopted: a policy formally approved by the
   Board of Directors. guidance: general safety advice that is not a policy. */
export type GovContentStatus = 'objective' | 'proposed' | 'practice' | 'adopted' | 'guidance';

export interface PublicSection {
  id: string;
  heading: string;
  status: GovContentStatus;
  blocks: GovBlock[];
}

export interface PublicPage {
  /* the concise public-facing introduction shown first on the page */
  intro: string;
  sections: PublicSection[];
}

export interface PublicOverview {
  heroLead: string;
  intro: string;
  purposeHeading: string;
  purposeIntro: string;
  purposes: string[];
  purposeNote: string;
  pagesHeading: string;
  pagesNote: string;
  principlesHeading: string;
  principlesIntro: string;
  emergency: { lead: string; text: string };
}
