import { GovernanceTopicPage } from './GovernanceParts';
import { CONFLICT_OF_INTEREST } from './governancePublic';

export default function ConflictOfInterestPage() {
  return <GovernanceTopicPage docKey="conflict-of-interest" title="Conflict of Interest" accent="Public Statement" page={CONFLICT_OF_INTEREST} />;
}
