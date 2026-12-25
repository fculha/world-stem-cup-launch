import { GovernanceTopicPage } from './GovernanceParts';
import { DATA_PROTECTION_CHILD_SAFETY } from './governancePublic';

export default function DataProtectionChildSafetyPage() {
  return <GovernanceTopicPage docKey="data-protection-child-safety" title={'Data Protection &'} accent="Child Safety Statement" page={DATA_PROTECTION_CHILD_SAFETY} />;
}
