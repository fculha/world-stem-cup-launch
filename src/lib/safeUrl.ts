/* Security RC 2026-12-19: links built from stored, user-supplied values (sponsor applications, school records).
   Only plain absolute http(s) URLs with a host and no embedded credentials may become clickable; anything else
   (javascript:, data:, vbscript:, relative paths, "www.example.com" without a scheme, whitespace tricks) is shown as
   text. This is independent of the backend check, so historical records stay safe without being modified. */
export function safeExternalUrl(value: string | null | undefined): string | null {
  if (typeof value !== 'string') return null;
  const raw = value.trim();
  // Reject control characters and whitespace anywhere: browsers strip some of them, which hides a scheme.
  // eslint-disable-next-line no-control-regex
  if (!raw || raw.length > 255 || /[\u0000-\u0020\u007f-\u009f\u2028\u2029]/.test(raw)) return null;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
  if (!url.hostname || url.username || url.password) return null;
  return url.href;
}
