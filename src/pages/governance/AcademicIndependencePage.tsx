import { GovernanceTopicPage } from './GovernanceParts';
import { ACADEMIC_INDEPENDENCE } from './governancePublic';

export default function AcademicIndependencePage() {
  return <GovernanceTopicPage docKey="academic-independence" title="Academic Independence" accent="Statement" page={ACADEMIC_INDEPENDENCE} />;
}
