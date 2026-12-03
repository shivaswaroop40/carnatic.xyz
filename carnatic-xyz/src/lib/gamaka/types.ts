/**
 * A focal pitch: [semitones above the Sa of the note's own octave, dwell weight].
 * Upper Sa is 12. A weight of 0 means the pitch is only touched in passing.
 * The slides between focal pitches are computed by the engine, not stored.
 */
export type Focal = [pitch: number, weight: number];

/** How one swara moves in ascent and in descent. A missing direction is played plain. */
export interface SwaraRule {
	up?: Focal[];
	down?: Focal[];
}

/** Rules for a raga, keyed by swara name with its variant: "S", "R2", "G3", "M2", "P", "D2", "N3". */
export type RagaRules = Record<string, SwaraRule>;

export interface RagaGamakas {
	/** Where the rules come from, shown to the listener. */
	source: string;
	rules: RagaRules;
}
