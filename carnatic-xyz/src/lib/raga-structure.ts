import { parseScale, type ScaleNote } from "@/lib/gamaka/scale";

const SWARA_NAMES: Record<string, string> = {
	S: "Shadjam",
	R1: "Shuddha Rishabham",
	R2: "Chatusruti Rishabham",
	R3: "Shatsruti Rishabham",
	G1: "Shuddha Gandharam",
	G2: "Sadharana Gandharam",
	G3: "Antara Gandharam",
	M1: "Shuddha Madhyamam",
	M2: "Prati Madhyamam",
	P: "Panchamam",
	D1: "Shuddha Dhaivatam",
	D2: "Chatusruti Dhaivatam",
	D3: "Shatsruti Dhaivatam",
	N1: "Shuddha Nishadam",
	N2: "Kaisiki Nishadam",
	N3: "Kakali Nishadam",
};

const ORDER = ["S", "R1", "R2", "R3", "G1", "G2", "G3", "M1", "M2", "P", "D1", "D2", "D3", "N1", "N2", "N3"];
const COUNT_NAME: Record<number, string> = { 5: "audava", 6: "shadava", 7: "sampurna" };

function distinctLetters(notes: ScaleNote[]): number {
	return new Set(notes.map((n) => n.name[0])).size;
}

function isVakra(notes: ScaleNote[], direction: "up" | "down"): boolean {
	for (let i = 1; i < notes.length; i++) {
		const step = notes[i].semi - notes[i - 1].semi;
		if (direction === "up" ? step < 0 : step > 0) return true;
	}
	return false;
}

export interface RagaStructure {
	/** "Audava-sampurna", when both halves have five, six or seven swaras. */
	jati: string | null;
	/** Plain-words version: "five notes up, seven down". */
	counts: string;
	vakra: "ascent" | "descent" | "both" | null;
	/** Swaras the raga uses, in scale order, with their full names. */
	swaras: { name: string; full: string }[];
}

const WORDS = ["", "one", "two", "three", "four", "five", "six", "seven"];

/** What can be read straight off a raga's two scales, or null if they cannot be parsed. */
export function ragaStructure(arohanam: string, avarohanam: string): RagaStructure | null {
	const up = parseScale(arohanam, "up");
	const down = parseScale(avarohanam, "down");
	if (!up || !down) return null;
	const nUp = distinctLetters(up);
	const nDown = distinctLetters(down);
	const cap = (w: string) => w[0].toUpperCase() + w.slice(1);
	const jati =
		COUNT_NAME[nUp] && COUNT_NAME[nDown]
			? nUp === nDown
				? cap(COUNT_NAME[nUp])
				: `${cap(COUNT_NAME[nUp])}-${COUNT_NAME[nDown]}`
			: null;
	const vUp = isVakra(up, "up");
	const vDown = isVakra(down, "down");
	const used = new Set([...up, ...down].map((n) => n.name));
	return {
		jati,
		counts: `${WORDS[nUp] ?? nUp} notes up, ${WORDS[nDown] ?? nDown} down`,
		vakra: vUp && vDown ? "both" : vUp ? "ascent" : vDown ? "descent" : null,
		swaras: ORDER.filter((name) => used.has(name)).map((name) => ({ name, full: SWARA_NAMES[name] })),
	};
}

/** The twelve chakras that group the 72 melakartas, six to a chakra. */
export const CHAKRAS = [
	"Indu", "Netra", "Agni", "Veda", "Bana", "Rutu",
	"Rishi", "Vasu", "Brahma", "Disi", "Rudra", "Aditya",
];

export function chakraOf(melakartaNumber: number): { index: number; name: string } {
	const index = Math.floor((melakartaNumber - 1) / 6);
	return { index: index + 1, name: CHAKRAS[index] };
}
