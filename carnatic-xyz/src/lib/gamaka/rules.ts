import type { RagaGamakas, RagaRules } from "./types";

/**
 * Gamaka rules for playing a raga's arohanam and avarohanam.
 *
 * Each rule is a list of focal pitches [semitones above the note's own Sa, dwell weight].
 * The engine works out the slides; a weight of 0 is a pitch touched in passing.
 *
 * Where the rules come from: M. Subramanian's AddGamakam definition strings and his
 * measured pitch studies, as collected in the research notes
 * "per_raga_swara_rendering.md" (the section named above each raga). The strings were
 * read for notes of about one second (duration bands 3 and 4). Conventions used in
 * the transcription, all of them a reading of the source and not part of it:
 * - a bracketed grace that only restates the previous note of the scale is dropped,
 *   but an anchor the movement keeps returning to is kept with its dwell;
 * - a "sharp" mark on Sa or Pa is dropped where the same string also exists without
 *   it, because the measured violin did not overshoot;
 * - where the source offers alternatives the simpler one is used and named in the comment.
 */

/** Size in semitones of one "slightly flat" or "slightly sharp" step (`<` or `>` in the source). A design choice: the source gives no cents value. */
export const STEP = 0.25;

/** The usual shallow dip: two steps. */
const dip = 2 * STEP;
/** A deeper dip: three steps. */
const deep = 3 * STEP;
/** Measured range of a violin's kampita on G3 in Mayamalavagowla: 80 cents. */
const violinGa = 0.8;

/**
 * Fallback used for any raga without its own entry: one rule per swara name.
 *
 * Follows the report's three anchor types, kept shallow: one movement per note and
 * nothing wider than a semitone. The report marks no whole swara class as wide
 * outside the documented ragas, so none is wide here.
 * Sa and Pa are plain. Swaras a semitone from Sa or Pa (R1, D1, M2, N3) touch that
 * neighbour once. Flattened swaras (G2, N2) dip once to the position below.
 * R2, G3 and D2 sit on the note with one slight dip.
 */
export const GENERAL_RULES: RagaRules = {
	S: { up: [[0, 1]], down: [[0, 1]] }, // plain
	R1: { up: [[0, 0.4], [1, 1]], down: [[1, 1], [0, 0], [1, 0.6]] }, // anchored below: lingers on sa then rises; coming down, one dip to sa
	R2: { up: [[2, 1], [2 - STEP, 0], [2, 0.8]], down: [[2, 1], [2 - STEP, 0], [2, 0.8]] }, // on the note, one slight dip
	R3: { up: [[3, 1]], down: [[3, 1]] }, // vivadi swara: the report says nothing, played plain
	G1: { up: [[2, 1]], down: [[2, 1]] }, // vivadi swara: the report says nothing, played plain
	G2: { up: [[3, 0.8], [2, 0], [3, 1]], down: [[3, 0.8], [2, 0], [3, 1]] }, // anchored below: one dip to the position a semitone under it
	G3: { up: [[4, 1], [4 - STEP, 0], [4, 0.8]], down: [[4, 1], [4 - STEP, 0], [4, 0.8]] }, // on the note, one slight dip
	M1: { up: [[5, 1]], down: [[5, 1]] }, // plain: the sources disagree raga by raga (steady in some, very wide in others)
	M2: { up: [[6, 0.7], [7, 0], [6, 1]], down: [[6, 0.7], [7, 0], [6, 1]] }, // anchor above: one touch of pa, not a dwell, in case the raga has no pa
	P: { up: [[7, 1]], down: [[7, 1]] }, // plain
	D1: { up: [[8, 0.6], [7, 0], [8, 1]], down: [[8, 0.6], [7, 0], [8, 1]] }, // anchored below: one dip to pa, not a dwell, in case the raga has no pa
	D2: { up: [[9, 1], [9 - STEP, 0], [9, 0.8]], down: [[9, 1], [9 - STEP, 0], [9, 0.8]] }, // on the note, one slight dip
	D3: { up: [[10, 1]], down: [[10, 1]] }, // vivadi swara: the report says nothing, played plain
	N1: { up: [[9, 1]], down: [[9, 1]] }, // vivadi swara: the report says nothing, played plain
	N2: { up: [[10, 0.8], [9, 0], [10, 1]], down: [[10, 0.8], [9, 0], [10, 1]] }, // anchored below: one dip to the position a semitone under it
	N3: { up: [[11, 0.7], [12, 0], [11, 1]], down: [[11, 0.7], [12, 0], [11, 1]] }, // anchor above: one touch of upper sa
};

/** Documented ragas, keyed by the site's raga slug. */
export const RAGA_GAMAKAS: Record<string, RagaGamakas> = {
	// Notes section "In Kalyani, how are R2, G3, M2, D2 and N3 rendered". Transcribed from Kalyaani.gkd
	// and approved by ear by the site owner; do not change without listening.
	mechakalyani: {
		source: "M. Subramanian's gamaka definitions for Kalyani",
		rules: {
			S: { up: [[0, 1]], down: [[0, 1]] }, // plain
			R2: { up: [[2, 0.4], [4, 0], [2, 1]], down: [[2, 1]] }, // up: ri, flick to ga, back on ri; down: plain, slid into
			G3: { up: [[4, 1], [4 - dip, 0], [4, 0.6], [4 - dip, 0], [4, 0.8]], down: [[4, 1], [4 - dip, 0], [4, 0.8], [4 - dip, 0]] }, // sits on ga with two shallow dips
			M2: { up: [[7, 0.8], [6 - dip, 0], [7, 0.6], [6 - dip, 0], [7, 0.8]], down: [[7, 0.8], [6 - dip, 0], [7, 0.7], [6 - dip, 0.2]] }, // hangs from pa, dips to flat ma; never held on ma
			P: { up: [[7, 1]], down: [[7, 1]] }, // plain
			D2: { up: [[9, 0.2], [11, 0], [9, 0.8], [9 - dip, 0], [9, 0.8]], down: [[9, 1], [9 - dip, 0], [9, 0.8]] }, // up: touch of ni, lands on da, one shallow dip; down: da with one shallow dip
			N3: { up: [[11 - dip, 0], [12, 0.8], [11 - dip, 0], [12, 0.8]], down: [[11 - dip, 0.4], [11, 0.5], [11 - dip, 0.6]] }, // up: hangs from upper sa, dips to flat ni; down: narrow wobble around ni
		},
	},

	// Notes section "Shankarabharanam" (Sankaraabharanam.gkd). The report's prose says N3 takes a single dip;
	// the one-second string (N4LH) written out in the notes has two, and that string is followed here.
	dheerasankarabharanam: {
		source: "M. Subramanian's gamaka definitions for Shankarabharanam",
		rules: {
			S: { up: [[0, 1]], down: [[0, 1]] }, // plain
			R2: { up: [[4, 0], [2, 0.6], [2 - deep, 0], [2, 1]], down: [[2, 1], [2 - deep, 0], [2, 0.8], [2 - deep, 0.2]] }, // up: touch of ga, lands on ri, one deeper dip; down: ri with two dips (first alternative; the other adds a ga flick)
			G3: { up: [[4, 1]], down: [[4, 1]] }, // plain, the mark of the raga (alternatives add a slow slide or a flick to ma at the end)
			M1: { up: [[4, 0.4], [7, 0.9], [4 - dip, 0], [5, 0.3], [7, 0.3]], down: [[5, 0.8], [4 - dip, 0], [5, 1]] }, // up: from ga a slide to pa, back to flat ga, up through ma to pa; down: ma, flick to flat ga, ma
			P: { up: [[7, 1]], down: [[7, 1]] }, // plain (the file's only pa figure is for pa after ni, which the scale does not have)
			D2: { up: [[11, 0.3], [9 - dip, 0.2], [9, 1], [9 - dip, 0.2]], down: [[9, 1], [9 - dip, 0], [9, 0.8], [9 - dip, 0.2]] }, // up: comes in from ni, da with two dips (second alternative; the first leaps to upper sa); down: da with two dips
			N3: { up: [[12, 1], [11 - STEP, 0], [12, 0.7], [11 - STEP, 0.4]], down: [[12, 1], [11 - STEP, 0], [12, 0.7], [11 - STEP, 0.4]] }, // hangs from upper sa, shallow dips to slightly flat ni; the file gives one rule for both directions
		},
	},

	// Notes section "Todi (Hanumatodi)": measured vocal alapana ranges, M. Subramanian 2007; no definition file exists.
	// The source gives ranges and tendencies, not note-by-note rules, so every shape here is an interpretation:
	// the narrow end of each vocal range is used, since the violin was measured narrower. Ga and ni launched from
	// the R2 and D2 positions follows veena practice and Krishnaswamy; Vidya Shankar rejects that for ga.
	hanumatodi: {
		source: "Measured vocal and violin pitch ranges, M. Subramanian 2007",
		rules: {
			S: { up: [[0, 1]], down: [[0, 1]] }, // steady
			R1: { up: [[0, 0.4], [1, 0.9]], down: [[0, 0.5], [1, 0.3], [0, 0.7]] }, // one rise from sa; settles higher going up, stays near sa coming down
			G2: { up: [[2, 0.4], [4, 0.3], [2, 0], [4, 0.4]], down: [[4, 0.2], [2, 0.5], [4, 0], [2, 0.5]] }, // never held: swings between the position below and the position above, lower on average coming down
			M1: { up: [[5, 0.8], [4, 0], [5, 0.8]], down: [[5, 1]] }, // up: one dip toward ga; down: held plain
			P: { up: [[7, 1]], down: [[7, 1]] }, // steady
			D1: { up: [[7, 0.6], [8, 0.3], [7, 0.3], [8, 0.5]], down: [[8, 0.4], [7, 0.6], [8, 0], [7, 0.5]] }, // oscillates from pa, two swings, within the semitone the violin kept to
			N2: { up: [[9, 0.4], [11, 0.3], [9, 0], [11, 0.4]], down: [[11, 0.3], [9, 0.5], [11, 0], [9, 0.4]] }, // never held: swings between the position below and the position above
		},
	},

	// Notes section "Bhairavi" (Bhairavi.gkd). D2 is used only going up and D1 only coming down.
	bhairavi: {
		source: "M. Subramanian's gamaka definitions for Bhairavi",
		rules: {
			S: { up: [[0, 1]], down: [[0, 1]] }, // plain
			R2: { up: [[2, 1]] }, // up: plain; down: no rule in the source, left plain
			G2: { up: [[2, 1], [5, 0], [2, 1], [5, 0.2]], down: [[2, 0.5], [3, 0.5], [2, 0.5], [3, 0.5]] }, // up: rests on ri, long slides to a touch of ma, ends rising to ma; down: ri, ga, ri, ga
			M1: { up: [[5, 1]], down: [[5, 1], [5 - dip, 0], [5, 0.5]] }, // up: plain; down: ma with one small dip (first alternative; the other is a da grace then plain)
			P: { up: [[7, 1]], down: [[7, 1]] }, // plain
			D2: {}, // ascent only, and the source has no rule for da in "pa da ni sa": left plain
			D1: { down: [[8, 0.5], [7, 0.5], [8, 0.5], [7, 0.5]] }, // descent only: slides da, pa, da, pa
			N2: { up: [[9, 0.8], [12, 0.4], [9, 0.8], [12, 0.4], [9, 0.8]], down: [[9, 0.2], [10 - dip, 0.5], [9, 0.5], [10, 0.25], [9, 0.25]] }, // up: swings from the da position to upper sa, never stopping on ni; down: drops to the da position, touches flat ni, then ni
		},
	},

	// Notes section "Kharaharapriya" (Kharaharapriya.gkd). Only ga and ni are well covered; the notes warn the
	// file may be incomplete, so the plain swaras here are "no rule", not "known to be plain".
	kharaharapriya: {
		source: "M. Subramanian's gamaka definitions for Kharaharapriya",
		rules: {
			S: { up: [[0, 1]], down: [[0, 1]] }, // plain
			R2: {}, // no rule in the source for the scale in either direction: left plain
			G2: { up: [[2, 0.6], [5 + dip, 0], [2, 0.9], [3 + STEP, 0], [2, 0.3]], down: [[2, 1], [3 + STEP, 0], [2, 1], [3 + STEP, 0]] }, // rests on ri; up: slide to slightly sharp ma and back, then one touch of ga; down: two touches of ga
			M1: { up: [[5, 1]] }, // up: plain (first alternative; the other adds a ri grace); down: no rule in the source, left plain
			P: { up: [[7, 1]], down: [[7, 1]] }, // plain (the alternative is a long slide in)
			D2: { down: [[9, 1], [10 + dip, 0]] }, // up: no rule in the source, left plain; down: da, short flick toward ni at the very end
			N2: { up: [[9, 0.3], [12, 0.6], [9, 0.6], [12, 0.6], [9, 0.3]], down: [[9, 0.75], [10, 1], [9, 0.75], [10, 0.75], [9, 0.75]] }, // rests on da; up: two swings to upper sa; down: slow swings between da and ni
		},
	},

	// Notes section "Mayamalavagowla": measured, four voices and one violin, M. Subramanian 2002; no definition file.
	// The violin figures are used (ri peaks at its own position, ga moves 80 cents, da stays within a semitone).
	// The number of swings per note (two) is the paper's count for a one-second sung note; the weights are an interpretation.
	mayamalavagowla: {
		source: "Measured vocal and violin pitch ranges, M. Subramanian 2002",
		rules: {
			S: { up: [[0, 1]], down: [[0, 1]] }, // plain
			R1: { up: [[0, 0.6], [1, 0.3], [0, 0.5], [1, 0.3]], down: [[1, 0.3], [0, 0.5], [1, 0.3], [0, 0.6]] }, // sits on sa and rises to ri in spurts; the same in reverse coming down
			G3: { up: [[5, 0], [4, 1], [4 + violinGa, 0], [4, 0.8]], down: [[4, 0.8], [4 + violinGa, 0], [4, 0.6], [4 + violinGa, 0], [4, 0.6]] }, // up: reaches ma first, then sits on ga with a short burst upward; down: ga with two short bursts upward
			M1: { up: [[5, 1]], down: [[5, 1]] }, // held constant
			P: { up: [[7, 1]], down: [[7, 1]] }, // plain
			D1: { up: [[7, 0.5], [8, 0.4], [7, 0.3], [8, 0.4]], down: [[8, 0.4], [7, 0.4], [8, 0.3], [7, 0.5]] }, // oscillates from pa, like ri from sa, within a semitone
			N3: { up: [[11, 0.8], [12, 0], [11, 0.6], [12, 0.2]], down: [[12, 0.8], [11, 0], [12, 0.6], [11, 0.2]] }, // violin: up, sits on ni and touches upper sa quickly; down, hangs from upper sa and dips to ni
		},
	},

	// Notes section "Mohanam" (Mohanam.gkd). Ri and da use the same strings as Kalyani, so the approved Kalyani
	// transcriptions are reused. Ga and da touch pa, ni and ma, which are outside the raga; the source says so.
	mohanam: {
		source: "M. Subramanian's gamaka definitions for Mohanam",
		rules: {
			S: { up: [[0, 1]], down: [[0, 1]] }, // plain
			R2: { up: [[2, 0.4], [4, 0], [2, 1]], down: [[2, 1]] }, // up: ri, flick to ga, back on ri; down: plain, slid into
			G3: { up: [[4, 0.6], [7, 0], [4, 1]], down: [[4, 1], [4 - dip, 0], [4, 0.8], [4 - dip, 0]] }, // up: ga, slide to a touch of pa, back to ga (first alternative; the other is Kalyani's two dips); down: two shallow dips
			P: { up: [[7, 1]], down: [[7, 1]] }, // plain
			D2: { up: [[9, 0.2], [11, 0], [9, 0.8], [9 - dip, 0], [9, 0.8]], down: [[9, 1], [9 - dip, 0], [9, 0.8]] }, // up: touch of the ni position, lands on da, one shallow dip; down: da with one shallow dip
		},
	},

	// Notes section "Kambhoji" (Kaambodhi.gkd, agreeing with Schachter's transcription). Ni occurs only coming down.
	kambhoji: {
		source: "M. Subramanian's gamaka definitions for Kambhoji",
		rules: {
			S: { up: [[0, 1]], down: [[0, 1]] }, // plain
			R2: { up: [[4, 0], [2, 1], [2 - dip, 0], [2, 0.8]], down: [[2, 1], [2 - deep, 0], [2, 0.4], [2 - deep, 0], [2, 0.8]] }, // up: slide up to ga first, drop onto ri, one shallow wobble (the source has two; one dropped to leave time on ri); down: ri held with two dips
			G3: { up: [[4, 1], [4 - deep, 0], [4, 0.5]], down: [[4, 1], [4 - deep, 0.2]] }, // up: on the note, one small dip; down: held, short dip at the end
			M1: { up: [[4, 0.5], [7, 0.75], [4, 0.25], [7, 0.25], [4, 0.25]], down: [[5, 0.5], [4 - dip, 0.5], [5, 1], [4 - dip, 0.5], [5, 1], [4 - dip, 0.5]] }, // up: never on ma, swings between ga and pa; down: three swings from ma to flat ga, ma held longer
			P: { up: [[7, 1]], down: [[7, 1]] }, // plain (the alternative coming down is a da flick at the end)
			D2: { up: [[12, 0.5], [9, 1]] }, // up: leaps to upper sa and falls back onto da; down: no rule in the source, left plain
			N2: { down: [[10, 0.5], [9, 1], [10, 0.5], [9, 1], [10, 0.5], [9, 0.5]] }, // descent only: three swings from ni to da, da held longer
		},
	},

	// Notes section "Saveri" (Saaveri.gkd). Ga and ni occur only coming down. The file's ga is a narrow wobble on
	// the note; the one measured sample in the notes was lower and wider (322 to 530 cents). The file is followed.
	saveri: {
		source: "M. Subramanian's gamaka definitions for Saveri",
		rules: {
			S: { up: [[0, 1]], down: [[0, 1]] }, // plain
			R1: { up: [[0, 1], [1 + STEP, 0], [0, 1], [1 + STEP, 0], [0, 0.6]], down: [[0, 1], [1 + STEP, 0], [0, 1], [1 + STEP, 0], [0, 0.6]] }, // lives on sa with two very short touches of ri (second alternative; the first gives ri and sa equal time); the file gives the same figure both ways
			G3: { down: [[4 + dip, 0.75], [4 - STEP, 0.25], [4 + dip, 0.75], [4 - STEP, 0.25]] }, // descent only: narrow wobble between slightly sharp and slightly flat ga
			M1: { up: [[5, 0.5], [7, 0.3], [5, 1]], down: [[8, 0], [5, 1]] }, // up: ma, pa, back to ma (second alternative; the first starts from a ri grace); down: a da flick off pa, then ma held
			P: { up: [[7, 1]], down: [[7, 1]] }, // plain (the alternative coming down is a da flick at the end)
			D1: { up: [[7, 1], [8, 0], [7, 1], [8, 0], [7, 0.6]], down: [[8 + deep, 0.5], [8, 0.5], [8 + deep, 0.25], [8, 0.25]] }, // up: lives on pa with two very short touches of da; down: long slide to a raised da, da, raised da, da
			N3: { down: [[11 - dip, 0.75], [11, 0.25], [11 - dip, 0.75]] }, // descent only: comes off upper sa to flat ni, touches ni, back to flat ni
		},
	},

	// Notes section "Sahana" (Sahaana.gkd). The scale is vakra, so ma, ga and ri each occur more than once per
	// direction and get the same rule each time. Several ascent contexts are undefined in the file.
	sahana: {
		source: "M. Subramanian's gamaka definitions for Sahana",
		rules: {
			S: { up: [[0, 1]], down: [[0, 1]] }, // plain
			R2: { up: [[2, 1], [4 + dip, 0], [2, 0.8]], down: [[2, 1]] }, // up: ri, flick to slightly sharp ga, back (the short form; the long form adds a second flick); down: slid into, plain
			G3: { up: [[5 + STEP, 0.5], [4 - dip, 0.5], [5 + STEP, 1], [4 - dip, 1], [5 + STEP, 1]], down: [[4 - dip, 0.25], [5, 0.75], [4 - dip, 0], [5, 1], [4 - dip, 0.25], [5, 1]] }, // hangs from ma and swings down to flat ga, never held on ga; the source's last slide down to ri is left to the next note
			M1: { down: [[5, 0.6], [4 - STEP, 0.2], [5, 1]] }, // up: no rule in the source, left plain; down: ma, one dip to slightly flat ga, ma held
			P: { up: [[7, 1]], down: [[7, 1]] }, // plain (the alternative coming down is a very short da flick at the end, the unwritten touch of "paa maa")
			D2: { up: [[9, 1]], down: [[9, 1]] }, // slid into, then plain
			N2: { up: [[9, 0.5], [12, 0.25], [9, 0.75], [12, 0.25], [9, 0.25]], down: [[9, 0.5], [10 + STEP, 0.5], [9, 0.5], [10 + STEP, 0.5]] }, // rests on da; up: two swings to upper sa; down: da, ni, da, ni (the short form; the long form ends with a sa flick)
		},
	},

	// Notes section "Hindolam" (Hindolam.gkd). The raga has no pa, so da is not rendered from pa.
	hindolam: {
		source: "M. Subramanian's gamaka definitions for Hindolam",
		rules: {
			S: { up: [[0, 1]], down: [[0, 1]] }, // plain
			G2: { up: [[5, 0], [3, 1]], down: [[3, 0.5], [5, 0.5], [3, 1]] }, // up: ma grace, then ga held (first alternative; the other adds a dip); down: ga, ma, ga (first alternative)
			M1: { down: [[5, 1]] }, // up: no rule in the source, left plain; down: slid into from da, plain
			D1: { up: [[8, 1]], down: [[10, 0.3], [8, 0.2], [10, 0.3], [8, 1]] }, // up: plain (second alternative; the first slides up to ni and falls onto da); down: ni, da, ni, da held
			N2: { up: [[12, 0.4], [10, 1]], down: [[10, 1], [12, 0], [10, 1]] }, // up: slides up through upper sa onto ni (the short form; the long forms repeat it); down: ni, a sa grace, ni
		},
	},

	// Notes section "Madhyamavati" (Madhyamaavathi.gkd). Ni is launched from the D2 position, which is outside the raga.
	madhyamavati: {
		source: "M. Subramanian's gamaka definitions for Madhyamavati",
		rules: {
			S: { up: [[0, 1]], down: [[0, 1]] }, // plain
			R2: { up: [[2, 1], [2 - STEP, 0.2], [2, 0.6]], down: [[2, 1], [2 - dip, 0], [2, 1], [2 - STEP, 0], [2, 1]] }, // up: ri held, one slight dip (first alternative; the other starts from a ma grace); down: ri with two shallow dips
			M1: { up: [[5, 1]], down: [[5, 1]] }, // plain (first alternative up, second down; the others add a ga-pa or a pa grace)
			P: { up: [[7, 1]], down: [[7, 1]] }, // plain
			N2: { up: [[12, 1], [9, 0.75], [12, 0.75]], down: [[9 - dip, 0.5], [10, 1], [9 - dip, 0.75], [10, 0.5], [9 - STEP, 0.5]] }, // up: the file's "pa ni sa" figure, upper sa swinging down to the da position (two swings and a sharp sa in the source; one swing kept so it fits); down: flat da, ni held, flat da, ni, da
		},
	},

	// Notes section "Pantuvarali (Kamavardhani)" (PanthuVaraali.gkd). Ma uses the same strings as Kalyani, so the
	// approved Kalyani transcription is reused. The ascending ni string printed in the notes is the short form only.
	kamavardhini: {
		source: "M. Subramanian's gamaka definitions for Pantuvarali",
		rules: {
			S: { up: [[0, 1]], down: [[0, 1]] }, // plain
			R1: { up: [[1, 0.5], [1 + dip, 0.5], [1, 1]], down: [[1 + deep, 0.5], [1, 0.5], [1 + dip, 0.5], [1, 0.5]] }, // narrow and on the note: ri, slightly raised ri, ri
			G3: { down: [[6 - deep, 0], [4, 1]] }, // up: no rule in the source, left plain; down: from a flattened ma a long slide into ga, held
			M2: { up: [[7, 0.8], [6 - dip, 0], [7, 0.6], [6 - dip, 0], [7, 0.8]], down: [[7, 0.8], [6 - dip, 0], [7, 0.7], [6 - dip, 0.2]] }, // hangs from pa, dips to flat ma; never held on ma
			P: { up: [[7, 1]], down: [[7, 1]] }, // plain
			D1: { up: [[8, 0], [7, 0.7], [8, 0], [7, 1], [8, 0.2]], down: [[7, 0.4], [8, 1]] }, // up: rests on pa with quick flicks to da; down: a long slide from ni to pa, then up to da
			N3: { up: [[12, 1], [11 - STEP, 0.3]], down: [[12, 0.8], [11 - dip, 0], [12, 0.7], [11 - dip, 0.2]] }, // hangs from upper sa and dips to slightly flat ni (one dip up, as printed; two of the source's three coming down)
		},
	},

	// Notes section "Shanmukhapriya" (Shanmukhapriya.gkd). Ri is undefined in the file. Ma reuses the Kalyani transcription.
	shanmukhapriya: {
		source: "M. Subramanian's gamaka definitions for Shanmukhapriya",
		rules: {
			S: { up: [[0, 1]], down: [[0, 1]] }, // plain
			R2: {}, // no rule in the source in either direction: left plain
			G2: { up: [[2, 0.75], [3, 0.25], [2 - dip, 0.75], [3, 0.25]], down: [[3, 1], [2, 0.25], [3, 0.25]] }, // up: rests on ri with two touches of ga; down: long slide into ga, held, then a quick ri-ga turn
			M2: { up: [[7, 0.8], [6 - dip, 0], [7, 0.6], [6 - dip, 0], [7, 0.8]], down: [[7, 0.8], [6 - dip, 0], [7, 0.7], [6 - dip, 0.2]] }, // hangs from pa, dips to flat ma; never held on ma
			P: { up: [[7, 1]], down: [[7, 1]] }, // plain
			D1: { up: [[8, 0], [7 - STEP, 0.75], [8, 0.25], [8 + STEP, 0.5], [8, 0.25]], down: [[8, 1]] }, // up: narrow movement around da, touching slightly flat pa and slightly sharp da; down: slid into, plain (first alternative; the other adds a pa grace)
			N2: { up: [[10, 0.2], [9, 0], [10, 1]], down: [[10, 1]] }, // up: a quick turn through the da position, then ni held (first alternative; the other swings from that position to upper sa); down: slid into, plain (second alternative; the first adds a grace from the da position)
		},
	},

	// Notes section "Begada" (Begada.gkd, written for mela 29). The file leaves most of the ascent undefined, and
	// the notes say the scale spelling was not checked against a source. The file's only ascending ni rule is for
	// ni going on up to sa and mixes both nishadams; the site's "da ni da" has no rule.
	begada: {
		source: "M. Subramanian's gamaka definitions for Begada, which leave most of the ascent undefined",
		rules: {
			S: { up: [[0, 1]], down: [[0, 1]] }, // plain
			R2: { down: [[2, 1]] }, // up: no rule in the source, left plain; down: slid into, plain (second alternative; the first adds one small dip)
			G3: { down: [[4, 1]] }, // up: no rule in the source, left plain; down: plain (second alternative; the first adds a flat ga and a ma flick), and measured as a steady note
			M1: { up: [[4 - dip, 0.4], [5, 0.4], [7 + STEP, 0.4], [4 - dip, 0.4], [5, 0.6]], down: [[5, 1], [7, 0.5], [5, 0.75], [7, 0.75], [5, 0.5]] }, // up: flat ga, ma, slide up to slightly sharp pa, back to flat ga, ma (the source's second swing to pa is dropped to fit); down: swings between ma and pa
			P: { up: [[7, 1]], down: [[7, 1]] }, // plain
			D2: { down: [[9, 1]] }, // up: no rule in the source, left plain; down: slid into, plain
			N2: {}, // ascent only, between two da: no rule in the source for that context, left plain
			N3: { down: [[11 - dip, 0.3], [12, 1]] }, // descent only: flat ni, then upper sa held (the short form; the long form's notation is unclear)
		},
	},
};

/** Site slugs that are the same raga under another name: alias slug -> slug in RAGA_GAMAKAS. */
export const RAGA_ALIASES: Record<string, string> = {
	kalyani: "mechakalyani",
	shankarabharanam: "dheerasankarabharanam",
	todi: "hanumatodi",
	pantuvarali: "kamavardhini",
};
