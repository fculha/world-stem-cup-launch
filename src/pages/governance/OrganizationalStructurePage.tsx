import { GovernanceTopicPage, ReportingChannel } from './GovernanceParts';
import { ORGANIZATIONAL_STRUCTURE } from './governancePublic';

export default function OrganizationalStructurePage() {
  return <GovernanceTopicPage docKey="organizational-structure" title={'Organizational Structure &'} accent="Governance" page={ORGANIZATIONAL_STRUCTURE} after={<ReportingChannel />} />;
}
