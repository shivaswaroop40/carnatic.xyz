/**
 * Lyrics as stored, or "" when the field only holds a placeholder
 * ("… to be added") or an unfinished stub with "..." standing in for lines.
 */
export function realLyrics(text: string | null | undefined): string {
	const t = (text ?? "").trim();
	if (!t) return "";
	if (/to be added/i.test(t)) return "";
	if (t.split("\n").some((line) => /^\s*(\.{3}|…)\s*$/.test(line))) return "";
	return t;
}
