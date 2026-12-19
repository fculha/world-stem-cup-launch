/* Homepage practice question: the question pool.
   The questions are the existing Study & Practice content, read directly from the pages that already publish it
   (src/pages/students/TopicPage.tsx and StudyPracticePage.tsx); nothing is copied, generated or edited here.
   The filter is the one reviewed in the Navigation v1.1 demo (WSC.questionPool): English questions only, short enough
   for the homepage card, and none that refers to a figure the card cannot show. Subjects are interleaved in a fixed order. */
import { subjects, topicsBySubject } from '../students/StudyPracticePage';
import { topicContent } from '../students/TopicPage';

export interface PracticeItem {
  subject: string;
  grade: string;
  topicId: string;
  topicName: string;
  q: { question: string; options: string[]; correctIndex: number; explanation: string };
}

const SUBJECT_ORDER = ['math', 'physics', 'cs', 'reasoning', 'data', 'biology', 'critical'];

function findTopic(topicId: string) {
  let found: { subject: string; grade: string; nameEn: string } | null = null;
  Object.keys(topicsBySubject).forEach((subject) => {
    Object.keys(topicsBySubject[subject]).forEach((grade) => {
      topicsBySubject[subject][grade].forEach((t) => {
        if (t.id === topicId) found = { subject, grade, nameEn: t.nameEn };
      });
    });
  });
  return found as { subject: string; grade: string; nameEn: string } | null;
}

export function buildPracticePool(): PracticeItem[] {
  const bySubject: Record<string, PracticeItem[]> = {};
  Object.keys(topicContent).forEach((topicId) => {
    const loc = findTopic(topicId);
    if (!loc) return;
    (topicContent[topicId].practiceQuestions || []).forEach((q) => {
      const okLength = q.question.length <= 180 && q.options.every((o) => o.length <= 80);
      const turkish = /[çğışÇĞİŞ]|\b(nedir|nelerdir|hangisi|kaçtır)\b/.test(q.question);
      const needsFigure = /\b(shown|imagine|figure|diagram|graph below)\b/i.test(q.question);
      if (!okLength || turkish || needsFigure) return;
      (bySubject[loc.subject] = bySubject[loc.subject] || []).push({
        subject: loc.subject, grade: loc.grade, topicId, topicName: loc.nameEn, q,
      });
    });
  });
  const pool: PracticeItem[] = [];
  for (let i = 0; i < 40; i++) {
    SUBJECT_ORDER.forEach((s) => { if (bySubject[s] && bySubject[s][i]) pool.push(bySubject[s][i]); });
  }
  return pool;
}

export function subjectName(id: string): string {
  const s = subjects.find((x) => x.id === id);
  return s ? s.name : id;
}

/* The subject list shown on the homepage: the same names, descriptions and "Optional" flag as Study & Practice. */
export const HOME_SUBJECTS = subjects.map((s) => ({
  id: s.id, name: s.name, description: s.description, optional: Boolean((s as { optional?: boolean }).optional),
}));
