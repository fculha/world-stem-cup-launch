import { safeExternalUrl } from '../lib/safeUrl';

/* Renders a stored website value: a safe http(s) URL becomes a new-tab link with no opener, no referrer and no
   endorsement; any other value is shown as plain, non-clickable text marked "not a valid link". */
export default function SafeExternalLink({ value, className = '' }: { value: string | null | undefined; className?: string }) {
  if (!value) return null;
  const href = safeExternalUrl(value);
  if (!href) {
    return (
      <span style={{ wordBreak: 'break-all', opacity: 0.75, cursor: 'text' }} title="Stored value is not a valid http(s) address and is not clickable">
        {value} <span style={{ opacity: 0.6 }}>(not a valid link)</span>
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer nofollow ugc" referrerPolicy="no-referrer" className={className} style={{ wordBreak: 'break-all' }}>
      {value}
    </a>
  );
}
