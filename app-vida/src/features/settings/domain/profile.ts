/** Display name as typed by the person: trimmed, single spaces, at most 40 characters. Null when empty. */
export function cleanName(raw: string): string | null {
  const name = raw.replace(/\s+/g, ' ').trim();
  return name.length > 0 ? name.slice(0, 40) : null;
}
