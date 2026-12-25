/* Public text of the five Governance pages (PO instruction of 26 December 2026, D-18).

   PUBLIC CONTENT FOR PRODUCT OWNER REVIEW. The four governance documents (WSC-GOV-001 to 004) stay internal review
   drafts and are not part of this build; these pages are the accurate public account until a policy is formally
   adopted. Rules:
   - Brand only: "World STEM Cup" (current corporate formation period). No incorporation, IRS recognition, tax
     deductibility, audit, appointment or operational control is claimed.
   - Every section states what it is: an objective, a proposed principle (under review, not adopted), an established
     practice (only with evidence: none is claimed at present), an adopted policy (none yet) or general safety
     guidance.
   - No personal names, no reporting channel until one is verified, no compliance claim. */

import { p, table, ul, type GovContentStatus, type PublicOverview, type PublicPage } from './governanceTypes';

export const STATUS_LABELS: Record<GovContentStatus, { label: string; meaning: string }> = {
  objective: { label: 'Objective', meaning: 'What World STEM Cup aims to achieve.' },
  proposed: { label: 'Proposed principle', meaning: 'Under review. Not yet formally adopted.' },
  practice: { label: 'Established practice', meaning: 'Already in place, with supporting evidence.' },
  adopted: { label: 'Adopted policy', meaning: 'Formally approved by the Board of Directors.' },
  guidance: { label: 'Safety guidance', meaning: 'General advice. Not a policy.' },
};

/* Shown on every page while nothing has been formally adopted. */
export const PAGE_STATUS_NOTE =
  'No governance policy has been formally adopted yet, and no appointment is implied. When the Board of Directors adopts a policy, it will be published here with its version and approval date, together with a PDF to view and download.';

export const OVERVIEW: PublicOverview = {
  heroLead: 'World STEM Cup is committed to academic independence, ethical governance, transparency, and the protection of students worldwide.',
  intro: 'World STEM Cup is in its corporate formation period. These pages explain what World STEM Cup aims to achieve and the governance principles it proposes. Each section says whether it describes an objective, a proposed principle, an established practice or a formally adopted policy.',
  purposeHeading: 'Our purpose',
  purposeIntro: 'World STEM Cup is set up to pursue educational and scientific purposes, including:',
  purposes: [
    'Advancing science, technology, engineering and mathematics (STEM) education worldwide',
    'Organizing international academic competitions',
    'Promoting equal access to quality education',
    'Providing scholarships and educational grants',
    'Supporting students and educators',
    'Establishing educational laboratories and digital learning platforms',
    'Providing computers, educational equipment, internet connectivity and related infrastructure to schools in need',
    'Fostering educational partnerships with schools, universities, research institutions and other organizations, in the United States and internationally',
  ],
  purposeNote: 'These purposes describe what World STEM Cup is set up to do. They do not state that each activity is already in operation.',
  pagesHeading: 'Governance pages',
  pagesNote: 'Formally adopted policies, and their PDF versions, will be published on these pages after approval by the Board of Directors.',
  principlesHeading: 'Proposed governance principles',
  principlesIntro: 'Prepared for formal review. They are not yet adopted procedures.',
  emergency: { lead: 'If a child is in immediate danger,', text: 'contact your local emergency services first.' },
};

/* Item 7 of the instruction: principles prepared for formal review. Shown on the overview and the Organizational
   Structure page. */
export const GOVERNANCE_PRINCIPLES = [
  { lead: 'Annual governance review.', text: 'Governance documents and practices are to be reviewed at least once a year.' },
  { lead: 'Anonymous reporting where practicable.', text: 'It is to be possible to raise a concern anonymously wherever it can still be properly looked into.' },
  { lead: 'Protection from retaliation.', text: 'No one is to be penalized for raising a concern in good faith.' },
  { lead: 'Independent escalation where conflicts exist.', text: 'A concern involving a person with a conflict, including senior leadership, is to be handled by Board members who have no conflict.' },
  { lead: 'Formal Board approval.', text: 'Governance documents take effect only after formal approval by the Board of Directors.' },
  { lead: 'Version and approval history.', text: 'Each governance document is to carry its version and approval history.' },
];

export const ACADEMIC_INDEPENDENCE: PublicPage = {
  intro: 'Academic decisions at World STEM Cup are meant to rest on academic grounds alone. This page sets out that objective and the principles proposed to protect it. The principles are under review and have not yet been formally adopted.',
  sections: [
    {
      id: 'merit', heading: 'Merit-based competition', status: 'objective',
      blocks: [p('Participation and success in World STEM Cup competitions are to depend only on merit, knowledge and academic performance.')],
    },
    {
      id: 'academic-decisions', heading: 'Academic decisions stay independent', status: 'proposed',
      blocks: [p('Academic content, question development, evaluation standards, scoring and competition results are to be decided by the academic bodies, on academic grounds alone. They are to remain independent from sponsors, donors, business partners and any other non-academic influence.')],
    },
    {
      id: 'administrative-coordination', heading: 'Administrative coordination is not academic control', status: 'proposed',
      blocks: [
        p('The Academic Council is to coordinate administratively with the Executive Director on matters such as planning, schedules, budgets, resources, logistics and communications.'),
        p('This coordination gives no authority to direct or change academic content, question development, evaluation standards, scoring or results. The Board of Directors is expected to oversee through governance and policy, not by changing individual academic decisions.'),
      ],
    },
    {
      id: 'no-outside-influence', heading: 'No outside influence', status: 'proposed',
      blocks: [p('Financial or in-kind support is to give no academic control, preferential treatment or decision-making authority. Sponsors, donors and business partners are to have no access to unreleased questions, scoring data or results.')],
    },
    {
      id: 'safeguards', heading: 'Safeguards', status: 'proposed',
      blocks: [ul(
        'Question writing, review and evaluation assigned to different people',
        'Conflicts of interest declared, with recusal where a conflict exists',
        'Questions and scoring materials kept confidential until their planned release',
        'Academic decisions and corrections recorded, so that they can be reviewed',
      )],
    },
    {
      id: 'appeals', heading: 'Academic appeals', status: 'proposed',
      blocks: [p('Participants are to be able to ask for a review of how the competition rules were applied, of a scoring or recording error, or of a procedural irregularity. The route and deadline will be set out in the rules of each competition. Appeals are to be reviewed by people who were not involved in the original decision and have no conflict of interest.')],
    },
  ],
};

export const CONFLICT_OF_INTEREST: PublicPage = {
  intro: 'World STEM Cup intends to identify and manage conflicts of interest openly, including those involving business partners. The principles on this page are proposed and have not yet been formally adopted.',
  sections: [
    {
      id: 'aim', heading: 'Decisions in the interest of education', status: 'objective',
      blocks: [p('Decisions are to be made only in furtherance of World STEM Cup’s educational purposes, protecting academic integrity and fairness to every participant.')],
    },
    {
      id: 'scope', heading: 'Who the principles would cover', status: 'proposed',
      blocks: [ul(
        'Members of the Board of Directors, the Executive Director and other officers',
        'The Academic Council and all academic contributors, including question writers, reviewers and judges',
        'Employees, volunteers and contractors',
        'Business partners, including sponsors, donors acting through a partnership, suppliers and institutional partners',
      )],
    },
    {
      id: 'definition', heading: 'What counts as a conflict', status: 'proposed',
      blocks: [p('A conflict of interest exists when a personal, financial, family, academic, professional or business interest could influence, or could reasonably appear to influence, a decision made for World STEM Cup. This includes actual, potential and perceived conflicts.')],
    },
    {
      id: 'disclosure', heading: 'Disclosure', status: 'proposed',
      blocks: [p('Conflicts are to be disclosed in writing on appointment or engagement, once a year, and as soon as a new conflict arises. Disclosures and the decisions taken on them are to be kept in a confidential register.')],
    },
    {
      id: 'recusal', heading: 'Recusal', status: 'proposed',
      blocks: [p('A person with a conflict is to take no part in the discussion, vote or decision on the matter. Academic contributors are not to write, review or judge questions or entries connected with a participant, team or school they have a relationship with.')],
    },
    {
      id: 'business-partners', heading: 'Business partners, sponsors and donors', status: 'proposed',
      blocks: [ul(
        'Partnership agreements to include a commitment not to seek influence over academic content, evaluation, scoring or results',
        'Partners to disclose relationships that could create a conflict',
        'No partner access to unreleased questions, scoring data, results or individual student records',
      )],
    },
    {
      id: 'escalation', heading: 'Independent escalation', status: 'proposed',
      blocks: [p('Where a conflict involves senior leadership, the matter is to be handled by Board members who have no conflict.')],
    },
  ],
};

export const DATA_PROTECTION_CHILD_SAFETY: PublicPage = {
  intro: 'Protecting students is World STEM Cup’s highest priority. This page sets out the objective and the principles proposed for data protection and child safety. They are under review, have not yet been formally adopted, and do not claim compliance with any particular law.',
  sections: [
    {
      id: 'aim', heading: 'Privacy, safety and well-being', status: 'objective',
      blocks: [p('Every student who takes part in World STEM Cup programs and competitions is to have their privacy, safety and well-being protected.')],
    },
    {
      id: 'data-principles', heading: 'Data protection principles', status: 'proposed',
      blocks: [ul(
        { lead: 'Minimum data.', text: 'Only the data needed to run educational programs and competitions is to be collected.' },
        { lead: 'Purpose.', text: 'Student data is to be used only for educational and operational purposes.' },
        { lead: 'No sale.', text: 'Student data is never to be sold, or shared with third parties for commercial purposes.' },
        { lead: 'Security.', text: 'Data is to be protected with role-based access controls and audit logs.' },
        { lead: 'Retention.', text: 'Data is to be kept only as long as needed, then deleted or anonymized.' },
        { lead: 'Transparency.', text: 'Students, parents, guardians and schools are to be told what is collected and why, before collection.' },
      )],
    },
    {
      id: 'applicable-law', heading: 'Applicable law', status: 'proposed',
      blocks: [p('Which data protection and child protection laws apply depends on where programs run and where data is processed. Specific legal commitments will be set out after legal review.')],
    },
    {
      id: 'child-safety', heading: 'Child safety principles', status: 'proposed',
      blocks: [ul(
        'A code of conduct for every adult who works with students',
        'No private one-to-one online contact between adults and students outside official channels',
        'Safeguarding training, and background checks where they are lawful and appropriate',
        'Any concern about a child reported without delay to a designated safeguarding lead',
        'Independent safeguarding escalation to the Board of Directors',
      )],
    },
    {
      id: 'emergency', heading: 'If a child is in danger', status: 'guidance',
      blocks: [p('If a child is in immediate danger, contact your local emergency services first.')],
    },
  ],
};

export const ORGANIZATIONAL_STRUCTURE: PublicPage = {
  intro: 'World STEM Cup is in its corporate formation period. This page describes the proposed governance structure. No position on this page has been established, no appointment is shown, and no names are published.',
  sections: [
    {
      id: 'board', heading: 'Board of Directors', status: 'proposed',
      blocks: [p('Under the proposed governing documents, the organization would be managed by or under the direction of a Board of Directors. The number of directors would be set by the Board; no directors are listed here.')],
    },
    {
      id: 'structure', heading: 'Proposed structure', status: 'proposed',
      blocks: [
        table(['Position or function', 'Reports to', 'Status'], [
          ['Board of Directors', '—', 'Proposed'],
          ['Executive Director', 'Board of Directors', 'Proposed'],
          ['Academic and Ethics Oversight', 'Board of Directors', 'Proposed'],
          ['Independent safeguarding escalation', 'Board of Directors', 'Proposed'],
          ['Academic Council', 'Executive Director, for administrative coordination only', 'Proposed'],
          ['Global Operations', 'Executive Director', 'Proposed'],
          ['Volunteer Management', 'Executive Director', 'Proposed'],
          ['University Partnerships', 'Executive Director', 'Proposed'],
          ['Technology and IT', 'Executive Director', 'Proposed'],
          ['Global School Data Center', 'Executive Director', 'Proposed'],
          ['Country Operations', 'Executive Director', 'Proposed'],
          ['Finance', 'Executive Director', 'Proposed'],
        ]),
        p('Academic decision-making stays independent: the Academic Council’s link to the Executive Director covers administration only (see Academic Independence).'),
      ],
    },
    {
      id: 'status-categories', heading: 'How positions will be described', status: 'proposed',
      blocks: [table(['Status', 'Meaning'], [
        ['Established', 'Created by an effective governing document or a decision of the Board'],
        ['Proposed', 'Part of the proposed structure; not yet established'],
        ['Appointed', 'An individual has been appointed by the competent body; names are published only with consent'],
        ['Vacant', 'Established, but no one is currently appointed'],
        ['Future department', 'Planned to be added as programs grow'],
      ])],
    },
    {
      id: 'principles', heading: 'Proposed governance principles', status: 'proposed',
      blocks: [ul(...GOVERNANCE_PRINCIPLES)],
    },
    {
      id: 'reporting', heading: 'Raising a concern', status: 'proposed',
      blocks: [p('A confidential reporting channel is to be designated by the Board of Directors and published here once it is verified. If a child is in immediate danger, contact your local emergency services first.')],
    },
  ],
};
