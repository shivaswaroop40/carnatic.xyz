/** Semitones above Sa for each swara name. Some names share a pitch (R3 = G2, D3 = N2, G1 = R2, N1 = D2). */
export const SWARA_SEMITONES: Record<string, number> = {
	S: 0, R1: 1, R2: 2, R3: 3, G1: 2, G2: 3, G3: 4, M1: 5, M2: 6,
	P: 7, D1: 8, D2: 9, D3: 10, N1: 9, N2: 10, N3: 11,
};

export interface ScaleNote {
	/** Swara name with variant, without octave marks: "G3". */
	name: string;
	/** Semitones above middle Sa. Upper Sa is 12; lower-octave notes are negative. */
	semi: number;
}

/**
 * Parse a scale written as "S R2 G3 M2 P D2 N3 S'".
 * A trailing apostrophe marks the upper octave and a trailing comma the lower one.
 * When no marks are used, a final Sa in an ascent and a first Sa in a descent are read as upper Sa.
 * Returns null if any swara has no variant number (the pitch would be a guess).
 */
export function parseScale(text: string, direction: "up" | "down"): ScaleNote[] | null {
	const tokens = text.trim().split(/\s+/).filter(Boolean);
	if (tokens.length < 2) return null;
	const marked = tokens.some((t) => /[',]$/.test(t));
	const notes: ScaleNote[] = [];
	for (let i = 0; i < tokens.length; i++) {
		const m = /^([SRGMPDN][1-3]?)([',]?)$/.exec(tokens[i]);
		if (!m) return null;
		const name = m[1];
		const base = SWARA_SEMITONES[name];
		if (base === undefined) return null;
		let octave = m[2] === "'" ? 1 : m[2] === "," ? -1 : 0;
		if (!marked && name === "S") {
			if (direction === "up" && i === tokens.length - 1 && i > 0) octave = 1;
			if (direction === "down" && i === 0) octave = 1;
		}
		notes.push({ name, semi: base + 12 * octave });
	}
	return notes;
}

/** 1 for the upper octave, -1 for the lower one, 0 for the middle. */
export function octaveOf(note: ScaleNote): number {
	return Math.floor((note.semi - SWARA_SEMITONES[note.name]) / 12);
}

const RG = ["R1G1", "R1G2", "R1G3", "R2G2", "R2G3", "R3G3"];
const DN = ["D1N1", "D1N2", "D1N3", "D2N2", "D2N3", "D3N3"];

/** The melakarta number (1 to 72) of a full seven-note scale, or null if it is not one. */
export function melakartaNumber(arohanam: string): number | null {
	const names = arohanam.trim().split(/\s+/).map((t) => t.replace(/[',]$/, ""));
	if (names.length !== 8 || names[0] !== "S" || names[4] !== "P" || names[7] !== "S") return null;
	const rg = RG.indexOf(names[1] + names[2]);
	const dn = DN.indexOf(names[5] + names[6]);
	const m = names[3] === "M1" ? 0 : names[3] === "M2" ? 36 : -1;
	if (rg < 0 || dn < 0 || m < 0) return null;
	return m + rg * 6 + dn + 1;
}

const SUBSCRIPT = ["", "₁", "₂", "₃"];

/** "G3" at the upper octave becomes "Ġ₃" for display. */
export function displaySwara(note: ScaleNote): string {
	const letter = note.name[0];
	const variant = SUBSCRIPT[Number(note.name[1] ?? 0)];
	const octave = octaveOf(note);
	const mark = octave > 0 ? "̇" : octave < 0 ? "̣" : "";
	return `${letter}${mark}${variant}`;
}
